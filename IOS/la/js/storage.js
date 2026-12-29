/* Folio — centralized, versioned localStorage persistence
 * All durable state lives under one key. Corrupt or unreadable data is handled
 * without breaking the app, and the whole app remains usable if storage is blocked.
 */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;
  var KEY = Data.meta.storageKey;
  var VERSION = Data.meta.storageVersion;
  var VALID_SESSION_MODES = ['topic', 'mixed', 'vocabulary', 'review'];
  var VALID_VOCAB_STATUS = ['learned', 'needs-revision'];
  var VALID_TOPIC_STATUS = ['learning', 'completed'];
  var VALID_SELF_MARKS = [0, 0.5, 1];

  var loadNotice = '';
  var storageAvailable = true;
  var memoryState = null;

  function nowIso() {
    return new Date().toISOString();
  }

  function defaults() {
    return {
      version: VERSION,
      learning: { topics: {} },
      vocabulary: { words: {} },
      practice: { sessions: [], active: null },
      exam: { active: null, attempts: [] },
      mistakes: { items: {} },
      revision: { active: null }
    };
  }

  function isObject(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
  }

  function clampInt(value, min, max, fallback) {
    if (typeof value !== 'number' || !isFinite(value)) return fallback;
    return Math.max(min, Math.min(max, Math.floor(value)));
  }

  function safeText(value) {
    return typeof value === 'string' ? value : '';
  }

  function detectStorage() {
    try {
      var probe = KEY + '.probe';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return true;
    } catch (err) {
      return false;
    }
  }

  function backupCorrupt(raw) {
    try {
      window.localStorage.setItem(KEY + '.corrupt.' + Date.now(), String(raw).slice(0, 200000));
    } catch (err) {
      /* Backing up is best-effort only. */
    }
  }

  function migrate(raw) {
    // Version 1 is the first release. Future versions can be migrated here.
    if (!isObject(raw) || raw.version !== VERSION) return null;
    return raw;
  }

  function normalizeTopicProgress(rawTopics) {
    var out = {};
    if (!isObject(rawTopics)) return out;
    Object.keys(rawTopics).forEach(function (id) {
      if (!Data.getTopic(id)) return;
      var entry = rawTopics[id];
      if (!isObject(entry) || VALID_TOPIC_STATUS.indexOf(entry.status) === -1) return;
      out[id] = {
        status: entry.status,
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : nowIso()
      };
    });
    return out;
  }

  function normalizeVocabularyProgress(rawWords) {
    var out = {};
    if (!isObject(rawWords)) return out;
    Object.keys(rawWords).forEach(function (id) {
      if (!Data.getVocab(id)) return;
      var entry = rawWords[id];
      if (!isObject(entry) || VALID_VOCAB_STATUS.indexOf(entry.status) === -1) return;
      out[id] = {
        status: entry.status,
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : nowIso()
      };
    });
    return out;
  }

  function normalizeSummary(raw) {
    if (!isObject(raw)) return null;
    var total = Number(raw.total);
    var correct = Number(raw.correct);
    if (!isFinite(total) || !isFinite(correct) || total < 0 || correct < 0) return null;
    var needsRevision = [];
    if (Array.isArray(raw.needsRevision)) {
      raw.needsRevision.forEach(function (item) {
        if (!isObject(item)) return;
        var wrong = Number(item.wrong);
        if (!isFinite(wrong) || wrong < 1) return;
        needsRevision.push({
          topicId: safeText(item.topicId) || 'vocabulary',
          label: safeText(item.label) || 'Topic',
          wrong: Math.floor(wrong),
          total: isFinite(Number(item.total)) ? Math.floor(Number(item.total)) : Math.floor(wrong)
        });
      });
    }
    return {
      total: Math.floor(total),
      correct: Math.floor(correct),
      incorrect: Math.max(0, Math.floor(total) - Math.floor(correct)),
      accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      needsRevision: needsRevision
    };
  }

  function normalizePracticeSession(raw) {
    if (!isObject(raw) || typeof raw.id !== 'string' || VALID_SESSION_MODES.indexOf(raw.mode) === -1) return null;
    var summary = normalizeSummary(raw);
    if (!summary) return null;
    return {
      id: raw.id,
      mode: raw.mode,
      topicId: typeof raw.topicId === 'string' ? raw.topicId : null,
      title: safeText(raw.title) || 'Practice set',
      startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : nowIso(),
      finishedAt: typeof raw.finishedAt === 'string' ? raw.finishedAt : nowIso(),
      total: summary.total,
      correct: summary.correct,
      incorrect: summary.incorrect,
      accuracy: summary.accuracy,
      needsRevision: summary.needsRevision
    };
  }

  function normalizeActivePractice(raw) {
    if (!isObject(raw) || typeof raw.id !== 'string' || VALID_SESSION_MODES.indexOf(raw.mode) === -1) return null;
    if (!Array.isArray(raw.questionIds) || !raw.questionIds.length) return null;

    var seen = {};
    var questionIds = raw.questionIds.filter(function (id) {
      if (typeof id !== 'string' || seen[id] || !Data.getPracticeQuestion(id)) return false;
      seen[id] = true;
      return true;
    });
    if (!questionIds.length) return null;

    var answers = {};
    if (isObject(raw.answers)) {
      Object.keys(raw.answers).forEach(function (qid) {
        if (!seen[qid]) return;
        var a = raw.answers[qid];
        var q = Data.getPracticeQuestion(qid);
        if (!isObject(a) || !Number.isInteger(a.selected) || a.selected < 0 || a.selected >= q.options.length) return;
        answers[qid] = {
          selected: a.selected,
          correct: a.selected === q.correct,
          answeredAt: typeof a.answeredAt === 'string' ? a.answeredAt : nowIso()
        };
      });
    }

    var index = clampInt(raw.index, 0, questionIds.length - 1, 0);
    var pending = raw.pending;
    var currentQid = questionIds[index];
    if (!Number.isInteger(pending) || pending < 0 || pending >= 4 || answers[currentQid]) pending = null;

    var phase = raw.phase === 'results' ? 'results' : 'active';
    var summary = normalizeSummary(raw.summary);
    if (phase === 'results' && !summary) phase = 'active';

    return {
      id: raw.id,
      mode: raw.mode,
      topicId: typeof raw.topicId === 'string' ? raw.topicId : null,
      title: safeText(raw.title) || 'Practice set',
      startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : nowIso(),
      questionIds: questionIds,
      index: index,
      answers: answers,
      pending: pending,
      phase: phase,
      summary: summary,
      finishedAt: typeof raw.finishedAt === 'string' ? raw.finishedAt : null
    };
  }

  function normalizeExamAnswers(rawAnswers) {
    var out = {};
    var source = isObject(rawAnswers) ? rawAnswers : {};
    Data.examQuestions.forEach(function (q) {
      var a = source[q.id];
      if (q.type === 'mcq') {
        var selected = null;
        if (isObject(a) && Number.isInteger(a.selected) && a.selected >= 0 && a.selected < q.options.length) {
          selected = a.selected;
        }
        out[q.id] = { selected: selected, text: '' };
      } else {
        out[q.id] = { selected: null, text: isObject(a) ? safeText(a.text) : '' };
      }
    });
    return out;
  }

  function normalizeActiveExam(raw) {
    if (!isObject(raw) || typeof raw.id !== 'string') return null;
    return {
      id: raw.id,
      startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : nowIso(),
      currentIndex: clampInt(raw.currentIndex, 0, Data.examQuestions.length - 1, 0),
      answers: normalizeExamAnswers(raw.answers)
    };
  }

  function normalizeExamAttempt(raw) {
    if (!isObject(raw) || typeof raw.id !== 'string') return null;
    var answers = normalizeExamAnswers(raw.answers);
    var rawMarks = isObject(raw.selfMarks) ? raw.selfMarks : {};
    var selfMarks = {};
    Data.examQuestions.forEach(function (q) {
      if (q.type !== 'open') return;
      var hasResponse = safeText(answers[q.id].text).trim().length > 0;
      if (!hasResponse) {
        selfMarks[q.id] = 0;
        return;
      }
      var mark = rawMarks[q.id];
      selfMarks[q.id] = VALID_SELF_MARKS.indexOf(mark) !== -1 ? mark : null;
    });
    return {
      id: raw.id,
      startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : nowIso(),
      submittedAt: typeof raw.submittedAt === 'string' ? raw.submittedAt : nowIso(),
      answers: answers,
      selfMarks: selfMarks
    };
  }

  function normalizeMistakes(rawItems) {
    var out = {};
    if (!isObject(rawItems)) return out;
    Object.keys(rawItems).forEach(function (key) {
      var item = rawItems[key];
      if (!isObject(item) || typeof item.questionId !== 'string' || !item.questionId) return;
      if (item.source !== 'practice' && item.source !== 'exam') return;
      var copy = {};
      Object.keys(item).forEach(function (k) { copy[k] = item[k]; });
      copy.id = typeof item.id === 'string' && item.id ? item.id : key;
      copy.questionId = item.questionId;
      copy.source = item.source;
      copy.sourceLabel = safeText(item.sourceLabel) || (item.source === 'practice' ? 'Test Yourself' : 'Final Exam Simulator');
      copy.topicId = safeText(item.topicId) || 'vocabulary';
      copy.topicLabel = safeText(item.topicLabel) || Data.getTopicLabel(copy.topicId);
      copy.type = item.type === 'open' ? 'open' : 'mcq';
      copy.prompt = safeText(item.prompt);
      copy.options = Array.isArray(item.options) ? item.options.map(safeText) : [];
      copy.correctIndex = Number.isInteger(item.correctIndex) ? item.correctIndex : null;
      copy.correctText = safeText(item.correctText);
      copy.explanation = safeText(item.explanation);
      copy.selectedLabel = safeText(item.selectedLabel);
      copy.selectedIndex = Number.isInteger(item.selectedIndex) ? item.selectedIndex : null;
      copy.selectedText = safeText(item.selectedText);
      copy.timesMissed = isFinite(Number(item.timesMissed)) && Number(item.timesMissed) >= 1 ? Math.floor(Number(item.timesMissed)) : 1;
      copy.resolved = !!item.resolved;
      copy.resolvedAt = typeof item.resolvedAt === 'string' ? item.resolvedAt : null;
      copy.firstMissedAt = typeof item.firstMissedAt === 'string' ? item.firstMissedAt : nowIso();
      copy.lastMissedAt = typeof item.lastMissedAt === 'string' ? item.lastMissedAt : (typeof item.date === 'string' ? item.date : nowIso());
      copy.date = copy.lastMissedAt;
      copy.eventKeys = Array.isArray(item.eventKeys) ? item.eventKeys.filter(function (v) { return typeof v === 'string'; }) : [];
      copy.updatedAt = typeof item.updatedAt === 'string' ? item.updatedAt : copy.lastMissedAt;
      out[copy.id] = copy;
    });
    return out;
  }

  function normalizeRevision(rawRev, mistakes) {
    if (!isObject(rawRev)) return null;
    var phase = rawRev.phase === 'results' ? 'results' : 'active';
    var queue = Array.isArray(rawRev.queue) ? rawRev.queue.filter(function (id) { return typeof id === 'string' && mistakes[id]; }) : [];
    if (!queue.length) return null;
    var records = {};
    if (isObject(rawRev.records)) {
      Object.keys(rawRev.records).forEach(function (id) {
        if (!mistakes[id]) return;
        var rec = rawRev.records[id];
        if (!isObject(rec) || (rec.outcome !== 'correct' && rec.outcome !== 'incorrect')) return;
        records[id] = { outcome: rec.outcome, at: typeof rec.at === 'string' ? rec.at : nowIso() };
      });
    }
    var curRaw = isObject(rawRev.current) ? rawRev.current : {};
    var current = {
      selected: null,
      text: '',
      submitted: false,
      awaitingSelf: false,
      selfOutcome: null,
      mcCorrect: null
    };
    if (Number.isInteger(curRaw.selected) && curRaw.selected >= 0 && curRaw.selected < 4) current.selected = curRaw.selected;
    current.text = safeText(curRaw.text);
    current.submitted = !!curRaw.submitted;
    current.awaitingSelf = !!curRaw.awaitingSelf;
    if (curRaw.selfOutcome === 'correct' || curRaw.selfOutcome === 'incorrect') current.selfOutcome = curRaw.selfOutcome;
    if (typeof curRaw.mcCorrect === 'boolean') current.mcCorrect = curRaw.mcCorrect;

    return {
      id: typeof rawRev.id === 'string' ? rawRev.id : 'rev-' + Date.now(),
      startedAt: typeof rawRev.startedAt === 'string' ? rawRev.startedAt : nowIso(),
      queue: queue,
      index: clampInt(rawRev.index, 0, queue.length - 1, 0),
      records: records,
      current: current,
      phase: phase,
      finishedAt: typeof rawRev.finishedAt === 'string' ? rawRev.finishedAt : null
    };
  }

  function normalizeState(raw) {
    var base = defaults();
    if (!isObject(raw)) return base;

    base.learning.topics = normalizeTopicProgress(raw.learning && raw.learning.topics);
    base.vocabulary.words = normalizeVocabularyProgress(raw.vocabulary && raw.vocabulary.words);

    if (isObject(raw.practice)) {
      if (Array.isArray(raw.practice.sessions)) {
        base.practice.sessions = raw.practice.sessions
          .map(normalizePracticeSession)
          .filter(Boolean);
      }
      base.practice.active = normalizeActivePractice(raw.practice.active);
    }

    if (isObject(raw.exam)) {
      base.exam.active = normalizeActiveExam(raw.exam.active);
      if (Array.isArray(raw.exam.attempts)) {
        var seenAttempts = {};
        raw.exam.attempts.forEach(function (attempt) {
          var normalized = normalizeExamAttempt(attempt);
          if (!normalized || seenAttempts[normalized.id]) return;
          seenAttempts[normalized.id] = true;
          base.exam.attempts.push(normalized);
        });
      }
    }

    base.mistakes.items = normalizeMistakes(raw.mistakes && raw.mistakes.items);
    base.revision.active = normalizeRevision(raw.revision && raw.revision.active, base.mistakes.items);
    return base;
  }

  function load() {
    storageAvailable = detectStorage();
    if (!storageAvailable) {
      loadNotice = 'This browser is blocking local storage. You can use every section, but progress will not be saved after you close the tab.';
      return defaults();
    }

    var rawText;
    try {
      rawText = window.localStorage.getItem(KEY);
    } catch (err) {
      storageAvailable = false;
      loadNotice = 'Saved progress could not be read from this browser. A fresh study record has been started.';
      return defaults();
    }

    if (!rawText) return defaults();

    var parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      backupCorrupt(rawText);
      loadNotice = 'Saved study data was unreadable, so a fresh record was started.';
      return defaults();
    }

    if (!isObject(parsed) || parsed.version !== VERSION) {
      var migrated = migrate(parsed);
      if (!migrated) {
        backupCorrupt(rawText);
        loadNotice = 'Saved study data was from an unsupported format, so a fresh record was started.';
        return defaults();
      }
      parsed = migrated;
    }

    try {
      return normalizeState(parsed);
    } catch (err) {
      backupCorrupt(rawText);
      loadNotice = 'Part of the saved study data could not be restored, so a fresh record was started.';
      return defaults();
    }
  }

  function save() {
    if (!storageAvailable) return false;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(memoryState));
    } catch (err) {
      storageAvailable = false;
      loadNotice = 'Progress could not be saved in this browser. It will be kept only for this open tab.';
      return false;
    }
    return true;
  }

  function notify() {
    try {
      document.dispatchEvent(new CustomEvent('folio:statechange'));
    } catch (err) {
      /* CustomEvent is available in all target browsers; this is a safety net. */
    }
  }

  memoryState = load();
  // Persist the normalized/fresh state immediately so corrupt or outdated data
  // cannot keep triggering recovery on every reload. (A corrupt backup is kept.)
  if (storageAvailable) save();

  App.Store = {
    get state() {
      return memoryState;
    },
    get available() {
      return storageAvailable;
    },
    save: function () {
      var ok = save();
      notify();
      return ok;
    },
    update: function (mutator) {
      if (typeof mutator !== 'function') return undefined;
      var result = mutator(memoryState);
      save();
      notify();
      return result;
    },
    consumeNotice: function () {
      var msg = loadNotice;
      loadNotice = '';
      return msg;
    },
    peekNotice: function () {
      return loadNotice;
    },
    resetAll: function () {
      memoryState = defaults();
      save();
      notify();
    },
    // Exposed for QA and future migrations.
    normalizeState: normalizeState,
    key: KEY,
    version: VERSION
  };
})();
