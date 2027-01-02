/* ==========================================================================
   storage.js — versioned LocalStorage persistence with validation & recovery.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "biofinal.state.v1";
  const BACKUP_KEY = "biofinal.state.corrupt_backup";
  const CURRENT_VERSION = 1;
  const MAX_ACTIVITY = 60;

  function defaultState() {
    return {
      version: CURRENT_VERSION,
      theme: null,
      learning: {},
      practice: {},
      mistakes: {},
      exams: [],
      activeExam: null,
      sessions: {
        lastLearn: null,
        practice: { zama: null, abdulkareem: null, compilation: null },
        lastSummary: null
      },
      activity: [],
      meta: { createdAt: Date.now(), updatedAt: Date.now() }
    };
  }

  function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }

  /** Fill in missing top-level keys and discard malformed entries. */
  function normalize(raw) {
    const base = defaultState();
    if (!isObj(raw)) return { state: base, issues: ["Root value is not an object."] };
    const issues = [];
    const out = base;

    out.version = Number(raw.version) || 0;
    if (out.version > CURRENT_VERSION) issues.push("Saved data is from a newer version; preserved compatible fields.");
    if (typeof raw.theme === "string" && (raw.theme === "light" || raw.theme === "dark")) out.theme = raw.theme;

    if (isObj(raw.learning)) {
      for (const [id, rec] of Object.entries(raw.learning)) {
        if (!isObj(rec)) { issues.push("Dropped malformed learning record: " + id); continue; }
        out.learning[id] = {
          studied: !!rec.studied,
          understood: !!rec.understood,
          review: !!rec.review,
          lastStage: [1, 2, 3].includes(rec.lastStage) ? rec.lastStage : 1,
          visits: Number.isFinite(rec.visits) ? rec.visits : 0,
          firstStudiedAt: Number.isFinite(rec.firstStudiedAt) ? rec.firstStudiedAt : null,
          lastStudiedAt: Number.isFinite(rec.lastStudiedAt) ? rec.lastStudiedAt : null,
          updatedAt: Number.isFinite(rec.updatedAt) ? rec.updatedAt : Date.now()
        };
      }
    } else if (raw.learning !== undefined) issues.push("Learning data was malformed and reset.");

    if (isObj(raw.practice)) {
      for (const [id, rec] of Object.entries(raw.practice)) {
        if (!isObj(rec)) { issues.push("Dropped malformed practice record: " + id); continue; }
        const sessions = Number.isFinite(rec.sessions) ? rec.sessions : 0;
        const firstCorrect = Number.isFinite(rec.firstCorrect) ? rec.firstCorrect : 0;
        const secondCorrect = Number.isFinite(rec.secondCorrect) ? rec.secondCorrect : 0;
        const incorrect = Number.isFinite(rec.incorrect) ? rec.incorrect : 0;
        out.practice[id] = {
          sessions, firstCorrect, secondCorrect, incorrect,
          mastered: firstCorrect > 0,
          firstTryCorrect: !!rec.firstTryCorrect || firstCorrect > 0,
          lastAt: Number.isFinite(rec.lastAt) ? rec.lastAt : null
        };
      }
    } else if (raw.practice !== undefined) issues.push("Practice data was malformed and reset.");

    if (isObj(raw.mistakes)) {
      for (const [id, rec] of Object.entries(raw.mistakes)) {
        if (!isObj(rec)) { issues.push("Dropped malformed mistake record: " + id); continue; }
        out.mistakes[id] = {
          qid: rec.qid || id,
          source: rec.source || "zama",
          section: rec.section || 3,
          createdAt: Number.isFinite(rec.createdAt) ? rec.createdAt : Date.now(),
          updatedAt: Number.isFinite(rec.updatedAt) ? rec.updatedAt : Date.now(),
          resolved: !!rec.resolved,
          resolvedAt: Number.isFinite(rec.resolvedAt) ? rec.resolvedAt : null,
          count: Number.isFinite(rec.count) ? rec.count : 0,
          reopened: !!rec.reopened,
          practiceEvents: Array.isArray(rec.practiceEvents) ? rec.practiceEvents : [],
          examEvents: Array.isArray(rec.examEvents) ? rec.examEvents : [],
          retryEvents: Array.isArray(rec.retryEvents) ? rec.retryEvents : [],
          history: Array.isArray(rec.history) ? rec.history : []
        };
      }
    } else if (raw.mistakes !== undefined) issues.push("Mistake data was malformed and reset.");

    if (Array.isArray(raw.exams)) out.exams = raw.exams.filter(isObj);
    else if (raw.exams !== undefined) issues.push("Exam history was malformed and reset.");

    if (isObj(raw.activeExam) && Array.isArray(raw.activeExam.questionIds) && raw.activeExam.questionIds.length) out.activeExam = raw.activeExam;

    if (isObj(raw.sessions)) {
      if (isObj(raw.sessions.lastLearn)) out.sessions.lastLearn = raw.sessions.lastLearn;
      if (isObj(raw.sessions.practice)) {
        out.sessions.practice.zama = isObj(raw.sessions.practice.zama) ? raw.sessions.practice.zama : null;
        out.sessions.practice.abdulkareem = isObj(raw.sessions.practice.abdulkareem) ? raw.sessions.practice.abdulkareem : null;
        out.sessions.practice.compilation = isObj(raw.sessions.practice.compilation) ? raw.sessions.practice.compilation : null;
      }
      if (isObj(raw.sessions.lastSummary)) out.sessions.lastSummary = raw.sessions.lastSummary;
    }

    if (Array.isArray(raw.activity)) out.activity = raw.activity.filter(isObj).slice(0, MAX_ACTIVITY);

    if (isObj(raw.meta)) {
      out.meta.createdAt = Number.isFinite(raw.meta.createdAt) ? raw.meta.createdAt : Date.now();
      out.meta.updatedAt = Number.isFinite(raw.meta.updatedAt) ? raw.meta.updatedAt : Date.now();
      if (isObj(raw.meta.imported)) out.meta.imported = raw.meta.imported;
    }

    // Migration scaffold. Version 0 (unversioned) is treated as v1-compatible.
    if (out.version < CURRENT_VERSION) {
      issues.push("Migrated saved data from version " + out.version + " to " + CURRENT_VERSION + ".");
    }
    out.version = CURRENT_VERSION;
    return { state: out, issues };
  }

  function detectStorage() {
    try {
      const k = "__biofinal_test__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }

  const hasStorage = detectStorage();
  let memoryState = null;
  let loadIssues = [];
  let loadFailed = false;
  let saveFailed = false;

  function load() {
    let raw = null;
    if (hasStorage) {
      let text = null;
      try { text = localStorage.getItem(STORAGE_KEY); } catch (e) { loadFailed = true; }
      if (text) {
        try { raw = JSON.parse(text); }
        catch (e) {
          loadFailed = true;
          try { localStorage.setItem(BACKUP_KEY, text); } catch (_) { /* ignore */ }
          const fresh = defaultState();
          memoryState = fresh;
          // Persist a clean state right away so the app can recover.
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh)); } catch (_) { /* ignore */ }
          loadIssues = ["Saved data was corrupted (invalid JSON). A backup was kept and progress was reset."];
          return memoryState;
        }
      }
    }
    if (!raw) {
      memoryState = defaultState();
      if (hasStorage) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState)); } catch (e) { /* ignore */ } }
      return memoryState;
    }
    const normalized = normalize(raw);
    memoryState = normalized.state;
    loadIssues = normalized.issues || [];
    if (loadIssues.length && hasStorage) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState)); } catch (e) { /* ignore */ }
    }
    return memoryState;
  }

  const state = load();

  function save() {
    state.meta.updatedAt = Date.now();
    if (!hasStorage) return false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveFailed = false;
      return true;
    } catch (e) {
      if (!saveFailed) {
        saveFailed = true;
        if (window.UI && UI.toast) UI.toast("Could not save progress: browser storage is full or blocked.", "error", 5000);
      }
      return false;
    }
  }

  function resetProgress() {
    const fresh = defaultState();
    fresh.theme = state.theme;
    fresh.meta.createdAt = state.meta.createdAt;
    Object.keys(state).forEach(k => { delete state[k]; });
    Object.assign(state, fresh);
    // Reset nested objects in place for any modules holding references.
    save();
    return state;
  }

  function logActivity(type, text, extra = {}) {
    state.activity.unshift({ id: Utils.uid("act"), type, text, at: Date.now(), ...extra });
    if (state.activity.length > MAX_ACTIVITY) state.activity.length = MAX_ACTIVITY;
  }

  /* ---------------- Mistake record helpers ---------------- */
  function ensureMistake(q) {
    let m = state.mistakes[q.id];
    if (!m) {
      const now = Date.now();
      m = {
        qid: q.id, source: q.source, section: q.section,
        createdAt: now, updatedAt: now, resolved: false, resolvedAt: null,
        count: 0, reopened: false,
        practiceEvents: [], examEvents: [], retryEvents: [], history: []
      };
      state.mistakes[q.id] = m;
    }
    m.source = q.source; m.section = q.section;
    return m;
  }

  function _wrongAttempts(q, firstWrong, secondWrong) {
    return [
      { label: firstWrong, text: BIO_DATA.optionText(q, firstWrong) },
      { label: secondWrong, text: BIO_DATA.optionText(q, secondWrong) }
    ];
  }

  function recordPracticeMistake(q, firstWrong, secondWrong) {
    const m = ensureMistake(q);
    const now = Date.now();
    const attempts = _wrongAttempts(q, firstWrong, secondWrong);
    m.practiceEvents.push({ at: now, attempts });
    m.count += 2;
    m.resolved = false; m.resolvedAt = null; m.reopened = false;
    m.updatedAt = now;
    m.history.push({ type: "mistake", origin: "practice", at: now, attempts });
    return m;
  }

  function recordExamMistake(q, examId, selected, unanswered = false) {
    const m = ensureMistake(q);
    const now = Date.now();
    const ev = { at: now, examId, selected: selected || null, selectedText: selected ? BIO_DATA.optionText(q, selected) : null, unanswered };
    m.examEvents.push(ev);
    m.count += 1;
    m.resolved = false; m.resolvedAt = null; m.reopened = false;
    m.updatedAt = now;
    m.history.push({ type: "mistake", origin: "exam", at: now, ...ev });
    return m;
  }

  function recordRetryWrong(q, selected) {
    const m = ensureMistake(q);
    const now = Date.now();
    const ev = { at: now, selected, selectedText: BIO_DATA.optionText(q, selected) };
    const wasResolved = m.resolved;
    m.retryEvents.push(ev);
    m.count += 1;
    m.resolved = false; m.resolvedAt = null;
    m.reopened = wasResolved ? true : m.reopened;
    m.updatedAt = now;
    m.history.push({ type: "mistake", origin: "retry", at: now, ...ev, reopened: wasResolved });
    return m;
  }

  function recordRetryCorrect(q) {
    const m = ensureMistake(q);
    const now = Date.now();
    m.retryEvents.push({ at: now, correct: true });
    m.resolved = true; m.resolvedAt = now; m.reopened = false;
    m.updatedAt = now;
    m.history.push({ type: "resolved", origin: "retry", at: now });
    return m;
  }

  window.Store = {
    KEY: STORAGE_KEY, VERSION: CURRENT_VERSION,
    state, hasStorage, save, resetProgress, logActivity, ensureMistake,
    recordPracticeMistake, recordExamMistake, recordRetryWrong, recordRetryCorrect,
    getLoadIssues: () => loadIssues, didLoadFail: () => loadFailed, didSaveFail: () => saveFailed,
    defaultState
  };
})();
