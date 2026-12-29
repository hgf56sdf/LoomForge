/* Folio — Test Yourself: original topic, mixed, vocabulary, and review practice */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;
  var Store = App.Store;
  var UI = App.UI;

  var MODE_LABELS = {
    topic: 'Topic Practice',
    mixed: 'Mixed Practice',
    vocabulary: 'Vocabulary Practice',
    review: 'Review Practice'
  };

  function nowIso() {
    return new Date().toISOString();
  }

  function makeId(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function modeLabel(mode) {
    return MODE_LABELS[mode] || 'Practice';
  }

  function topicLabelForQuestion(q) {
    return q.topicId === 'vocabulary' ? 'Vocabulary' : Data.getTopicLabel(q.topicId);
  }

  function practiceSessions() {
    return (Store.state.practice && Store.state.practice.sessions) || [];
  }

  function bestByTopic() {
    var best = {};
    practiceSessions().forEach(function (s) {
      if (s.mode !== 'topic' || !s.topicId) return;
      if (!best[s.topicId] || s.correct > best[s.topicId]) best[s.topicId] = s.correct;
    });
    return best;
  }

  function bestAccuracyForMode(mode) {
    var best = null;
    practiceSessions().forEach(function (s) {
      if (s.mode !== mode) return;
      if (best === null || s.accuracy > best) best = s.accuracy;
    });
    return best;
  }

  function unresolvedPracticeMistakes() {
    return App.Mistakes.getUnresolved().filter(function (m) { return m.source === 'practice'; });
  }

  function buildTopicSession(topicId) {
    var topic = Data.getTopic(topicId);
    if (!topic) return null;
    var ids = Data.getPracticeForTopic(topicId).map(function (q) { return q.id; });
    if (!ids.length) return null;
    return {
      id: makeId('practice'),
      mode: 'topic',
      topicId: topicId,
      title: topic.title,
      startedAt: nowIso(),
      questionIds: ids,
      index: 0,
      answers: {},
      pending: null,
      phase: 'active',
      summary: null,
      finishedAt: null
    };
  }

  function buildMixedSession() {
    var topicQuestions = Data.practiceQuestions.filter(function (q) { return q.topicId !== 'vocabulary'; });
    var chosen = [];
    Data.topics.forEach(function (topic) {
      var qs = Data.getPracticeForTopic(topic.id);
      if (!qs.length) return;
      chosen.push(qs[Math.floor(Math.random() * qs.length)].id);
    });
    var remaining = UI.shuffle(topicQuestions.filter(function (q) { return chosen.indexOf(q.id) === -1; }).map(function (q) { return q.id; }));
    var ids = UI.shuffle(chosen.concat(remaining.slice(0, 4)));
    return {
      id: makeId('practice'),
      mode: 'mixed',
      topicId: null,
      title: 'Mixed Practice',
      startedAt: nowIso(),
      questionIds: ids,
      index: 0,
      answers: {},
      pending: null,
      phase: 'active',
      summary: null,
      finishedAt: null
    };
  }

  function buildVocabularySession() {
    var ids = UI.shuffle(Data.getPracticeForTopic('vocabulary').map(function (q) { return q.id; }));
    return {
      id: makeId('practice'),
      mode: 'vocabulary',
      topicId: null,
      title: 'Vocabulary Practice',
      startedAt: nowIso(),
      questionIds: ids,
      index: 0,
      answers: {},
      pending: null,
      phase: 'active',
      summary: null,
      finishedAt: null
    };
  }

  function buildReviewSession() {
    var mistakes = unresolvedPracticeMistakes();
    var ids = [];
    mistakes.forEach(function (m) {
      var q = Data.getPracticeQuestion(m.questionId);
      if (q && ids.indexOf(q.id) === -1) ids.push(q.id);
    });
    if (!ids.length) return null;
    ids = UI.shuffle(ids);
    return {
      id: makeId('practice'),
      mode: 'review',
      topicId: null,
      title: 'Review Practice',
      startedAt: nowIso(),
      questionIds: ids,
      index: 0,
      answers: {},
      pending: null,
      phase: 'active',
      summary: null,
      finishedAt: null
    };
  }

  function createSession(mode, opts) {
    if (mode === 'topic') return buildTopicSession(opts && opts.topicId);
    if (mode === 'mixed') return buildMixedSession();
    if (mode === 'vocabulary') return buildVocabularySession();
    if (mode === 'review') return buildReviewSession();
    return null;
  }

  async function beginSession(mode, opts) {
    var existing = Store.state.practice.active;
    if (existing && existing.phase === 'active') {
      var ok = await UI.confirm({
        title: 'Start a new practice set?',
        html: '<p>You have a practice set in progress. Starting a new set will replace it.</p>',
        confirmLabel: 'Start new set',
        cancelLabel: 'Keep current set'
      });
      if (!ok) return false;
    }

    var session = createSession(mode, opts || {});
    if (!session) {
      UI.toast(mode === 'review' ? 'No unresolved practice mistakes to review right now.' : 'That practice set is not available.', 'info');
      return false;
    }
    Store.update(function (state) {
      state.practice.active = session;
    });
    App.Router.navigate('practice/session');
    return true;
  }

  function summarizeSession(session) {
    var total = session.questionIds.length;
    var correct = 0;
    var groups = {};

    session.questionIds.forEach(function (qid) {
      var q = Data.getPracticeQuestion(qid);
      if (!q) return;
      var answer = session.answers[qid];
      var isCorrect = !!(answer && answer.correct);
      if (isCorrect) {
        correct += 1;
        return;
      }
      if (!answer) return; // unanswered before completion; still not correct
      var tid = q.topicId;
      if (!groups[tid]) {
        groups[tid] = {
          topicId: tid,
          label: topicLabelForQuestion(q),
          wrong: 0,
          total: 0
        };
      }
      groups[tid].wrong += 1;
    });

    // Count how many questions from each affected topic were in the set.
    var totalsByTopic = {};
    session.questionIds.forEach(function (qid) {
      var q = Data.getPracticeQuestion(qid);
      if (!q) return;
      totalsByTopic[q.topicId] = (totalsByTopic[q.topicId] || 0) + 1;
    });
    var needsRevision = Object.keys(groups).map(function (tid) {
      groups[tid].total = totalsByTopic[tid] || groups[tid].wrong;
      return groups[tid];
    });
    needsRevision.sort(function (a, b) { return b.wrong - a.wrong || a.label.localeCompare(b.label); });

    // "total" is the number of questions in the set; incorrect counts answered-wrong.
    var answeredWrong = 0;
    session.questionIds.forEach(function (qid) {
      var a = session.answers[qid];
      if (a && !a.correct) answeredWrong += 1;
    });

    return {
      total: total,
      correct: correct,
      incorrect: answeredWrong,
      accuracy: total ? Math.round((correct / total) * 100) : 0,
      needsRevision: needsRevision
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Test Yourself overview                                                  */
  /* ---------------------------------------------------------------------- */

  function overviewHtml() {
    var active = Store.state.practice.active;
    var activeInProgress = active && active.phase === 'active' ? active : null;
    var sessions = practiceSessions();
    var best = bestByTopic();
    var mixedBest = bestAccuracyForMode('mixed');
    var vocabBest = bestAccuracyForMode('vocabulary');
    var reviewCount = unresolvedPracticeMistakes().length;

    var html = '<div class="page practice-page">' +
      '<header class="page-header">' +
      '<p class="eyebrow">Test Yourself</p>' +
      '<h1>Practise until it clicks.</h1>' +
      '<p class="lede">Check what you actually understood. Topic practice has exactly three questions for each of the eight lessons; vocabulary practice tests all 21 words.</p>' +
      '<p class="practice-distinction">' + UI.icon('info', 16) + '<span>These are <strong>original practice questions</strong> written from the study guide. They are separate from the official Mock Exam questions.</span></p>' +
      '</header>';

    if (activeInProgress) {
      var answeredCount = Object.keys(activeInProgress.answers || {}).length;
      html += '<div class="resume-banner" role="status">' +
        '<div class="resume-copy"><span class="resume-label">Practice set in progress</span><span class="resume-title">' + UI.esc(modeLabel(activeInProgress.mode) + ' · ' + activeInProgress.title) + '</span><span class="small muted">Question ' + (activeInProgress.index + 1) + ' of ' + activeInProgress.questionIds.length + ' · ' + answeredCount + ' answered</span></div>' +
        '<div class="resume-actions"><a class="btn btn-primary btn-sm" href="#/practice/session">Resume practice</a><button type="button" class="btn btn-ghost btn-sm" id="discard-practice">Discard</button></div>' +
        '</div>';
    }

    html += '<section class="topic-practice-card card" aria-labelledby="topic-practice-title">' +
      '<div class="mode-card-head">' +
      '<div class="mode-card-top"><span class="mode-icon">' + UI.icon('book', 20) + '</span><div><p class="eyebrow">Topic Practice</p><h2 id="topic-practice-title">Focus on one lesson</h2></div></div>' +
      '<p class="mode-desc">Choose any topic below. Each set contains exactly three questions, moving from basic understanding to application and analysis.</p>' +
      '</div>' +
      '<div class="topic-practice-grid">' +
      Data.topics.map(function (t) {
        var bestScore = best[t.id];
        return '<button type="button" class="topic-practice-btn" data-start-topic="' + UI.esc(t.id) + '">' +
          '<span class="tpb-top"><span class="tpb-order">' + String(t.order).padStart(2, '0') + '</span><span class="tpb-best">' + (bestScore !== undefined ? 'Best ' + bestScore + '/3' : 'Not tried') + '</span></span>' +
          '<span class="tpb-title">' + UI.esc(t.title) + '</span>' +
          '<span class="tpb-meta">' + UI.esc(t.strandLabel) + ' · 3 questions</span>' +
          '<span class="tpb-action">Practise ' + UI.icon('arrowRight', 15) + '</span>' +
          '</button>';
      }).join('') +
      '</div>' +
      '</section>' +

      '<div class="mode-grid">' +
      '<article class="mode-card card">' +
      '<div class="mode-card-top"><span class="mode-icon">' + UI.icon('shuffle', 20) + '</span><div><p class="eyebrow">Mixed Practice</p><h2>All eight topics, shuffled</h2></div></div>' +
      '<p class="mode-desc">12 questions drawn from every topic—one from each, plus four more—in a new random order every time.</p>' +
      '<p class="mode-meta">' + (mixedBest === null ? 'Not tried yet' : 'Best accuracy: ' + mixedBest + '%') + '</p>' +
      '<button type="button" class="btn btn-primary" id="start-mixed">' + UI.icon('play', 16) + ' Start mixed practice</button>' +
      '</article>' +

      '<article class="mode-card card">' +
      '<div class="mode-card-top"><span class="mode-icon">' + UI.icon('book', 20) + '</span><div><p class="eyebrow">Vocabulary Practice</p><h2>Every word, tested</h2></div></div>' +
      '<p class="mode-desc">All 21 words from the four selections, one question for every word. No word is left out of the vocabulary set.</p>' +
      '<p class="mode-meta">21 questions' + (vocabBest === null ? ' · not tried yet' : ' · best accuracy: ' + vocabBest + '%') + '</p>' +
      '<button type="button" class="btn btn-primary" id="start-vocab">' + UI.icon('play', 16) + ' Start vocabulary practice</button>' +
      '</article>' +

      '<article class="mode-card card">' +
      '<div class="mode-card-top"><span class="mode-icon">' + UI.icon('rotate', 20) + '</span><div><p class="eyebrow">Review Practice</p><h2>Return to missed questions</h2></div></div>' +
      '<p class="mode-desc">Re-try questions you previously missed in Test Yourself. Answering one correctly resolves it in Mistakes Review.</p>' +
      '<p class="mode-meta">' + (reviewCount ? reviewCount + ' unresolved practice mistake' + (reviewCount === 1 ? '' : 's') : 'No practice mistakes waiting') + '</p>' +
      '<button type="button" class="btn btn-primary" id="start-review"' + (reviewCount ? '' : ' disabled') + '>' + UI.icon('rotate', 16) + ' Review practice mistakes</button>' +
      '</article>' +
      '</div>' +

      '<section class="history-section" aria-labelledby="history-title">' +
      '<div class="section-head-row">' +
      '<div><p class="eyebrow">Saved locally</p><h2 class="section-title" id="history-title">Practice history</h2></div>' +
      (sessions.length ? '<p class="section-note">Showing the latest ' + Math.min(8, sessions.length) + ' of ' + sessions.length + ' session' + (sessions.length === 1 ? '' : 's') + '</p>' : '') +
      '</div>';

    if (!sessions.length) {
      html += '<div class="empty-inline card"><p>No practice sessions yet. Your scores and the topics to revisit will appear here when you finish a set.</p></div>';
    } else {
      html += '<div class="history-list">' + sessions.slice().reverse().slice(0, 8).map(function (s) {
        var tags = '';
        if (s.mode === 'topic' && s.topicId) {
          tags = Data.getTopicStrandLabel(s.topicId);
        } else if (s.mode === 'vocabulary') {
          tags = 'All 21 words';
        } else if (s.mode === 'mixed') {
          tags = 'Across all eight topics';
        } else {
          tags = 'From Test Yourself mistakes';
        }
        var revisit = (s.needsRevision || []).length
          ? '<span class="small muted">To revisit</span> ' + s.needsRevision.slice(0, 3).map(function (r) { return '<span class="tag">' + UI.esc(r.label) + ' · ' + r.wrong + '</span>'; }).join(' ')
          : '<span class="status-pill status-resolved">' + UI.icon('check', 14) + 'No revision needed</span>';
        return '<article class="history-row card">' +
          '<div class="history-main">' +
          '<p class="eyebrow">' + UI.esc(modeLabel(s.mode)) + ' · ' + UI.esc(tags) + '</p>' +
          '<h3>' + UI.esc(s.title) + '</h3>' +
          '<p class="small muted">' + UI.esc(UI.formatDate(s.finishedAt, true)) + ' · ' + s.total + ' question' + (s.total === 1 ? '' : 's') + '</p>' +
          '</div>' +
          '<div class="history-score"><strong>' + s.correct + ' / ' + s.total + '</strong><span>' + s.accuracy + '% accuracy</span></div>' +
          '<div class="history-revise">' + revisit + '</div>' +
          '</article>';
      }).join('') + '</div>';
    }

    html += '</section>' +
      '<p class="source-footnote">Question bank: 24 topic questions (3 per lesson) + 21 vocabulary questions (1 per word) = 45 original practice questions. The official Mock Exam is in <a href="#/exam">Final Exam Simulator</a>.</p>' +
      '</div>';

    return html;
  }

  function renderOverview(main) {
    main.innerHTML = overviewHtml();
    bindOverview(main);
  }

  function bindOverview(main) {
    main.querySelectorAll('[data-start-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        beginSession('topic', { topicId: btn.getAttribute('data-start-topic') });
      });
    });

    var mixedBtn = document.getElementById('start-mixed');
    if (mixedBtn) mixedBtn.addEventListener('click', function () { beginSession('mixed'); });

    var vocabBtn = document.getElementById('start-vocab');
    if (vocabBtn) vocabBtn.addEventListener('click', function () { beginSession('vocabulary'); });

    var reviewBtn = document.getElementById('start-review');
    if (reviewBtn) reviewBtn.addEventListener('click', function () { beginSession('review'); });

    var discardBtn = document.getElementById('discard-practice');
    if (discardBtn) {
      discardBtn.addEventListener('click', async function () {
        var ok = await UI.confirm({
          title: 'Discard this practice set?',
          html: '<p>Your saved practice history and mistakes will stay. Only the unfinished set will be cleared.</p>',
          confirmLabel: 'Discard set',
          cancelLabel: 'Keep set',
          variant: 'danger'
        });
        if (!ok) return;
        Store.update(function (state) { state.practice.active = null; });
        UI.toast('Practice set discarded.', 'info');
        renderOverview(main);
      });
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Practice session                                                        */
  /* ---------------------------------------------------------------------- */

  function sessionKicker(session) {
    if (session.mode === 'topic') {
      var t = Data.getTopic(session.topicId);
      return 'Topic Practice · ' + (t ? t.strandLabel : 'Lesson');
    }
    if (session.mode === 'mixed') return 'Mixed Practice · All eight topics';
    if (session.mode === 'vocabulary') return 'Vocabulary Practice · 21 words';
    return 'Review Practice · Test Yourself mistakes';
  }

  function feedbackHtml(q, answer, session) {
    var correct = answer.correct;
    var note = '';
    if (correct) {
      note = session.mode === 'review' ? 'Marked as resolved in Mistakes Review.' : 'Well done.';
    } else {
      note = session.mode === 'review'
        ? 'Still on your Mistakes Review list — the missed count has gone up by one.'
        : 'Added to Mistakes Review so you can try it again.';
    }
    var body = '<div class="feedback-heading">' +
      '<span class="feedback-icon">' + UI.icon(correct ? 'check' : 'x', 20) + '</span>' +
      '<h3>' + (correct ? 'Correct.' : 'Not quite.') + '</h3>' +
      '</div>';
    if (!correct) {
      body += '<p class="feedback-correct-answer"><span class="label-inline">Correct answer</span> ' + UI.esc(UI.letterFor(q.correct) + '. ' + q.options[q.correct]) + '</p>';
    }
    body += '<div class="key-panel">' +
      '<div class="key-panel-head"><span class="key-panel-label">Why this is the answer</span></div>' +
      '<p>' + UI.esc(q.explanation) + '</p>' +
      '</div>' +
      '<p class="feedback-note">' + UI.esc(note) + '</p>';
    return '<section class="feedback ' + (correct ? 'feedback-correct' : 'feedback-incorrect') + '" id="practice-feedback" tabindex="-1" aria-live="polite">' + body + '</section>';
  }

  function sessionHtml(session) {
    var total = session.questionIds.length;
    var qid = session.questionIds[session.index];
    var q = Data.getPracticeQuestion(qid);
    var answer = session.answers[qid] || null;
    var answeredCount = Object.keys(session.answers || {}).length;
    var isLast = session.index >= total - 1;
    var selected = answer ? answer.selected : (Number.isInteger(session.pending) ? session.pending : null);

    var optionsHtml = UI.renderOptions({
      options: q.options,
      selected: selected,
      name: 'practice-option',
      disabled: !!answer,
      reveal: !!answer,
      correctIndex: q.correct,
      wrongSelectedIndex: answer && !answer.correct ? answer.selected : -1
    });

    var submitDisabled = !!answer || selected === null;
    var nextDisabled = !answer;

    return '<div class="page practice-session-page">' +
      '<div class="session-top">' +
      '<div class="session-heading">' +
      '<a class="back-link" href="#/practice">' + UI.icon('arrowLeft', 16) + ' Save &amp; exit</a>' +
      '<p class="eyebrow">' + UI.esc(sessionKicker(session)) + '</p>' +
      '<h1>' + UI.esc(session.title) + '</h1>' +
      '</div>' +
      '<div class="session-count"><span class="session-count-label">Question ' + (session.index + 1) + ' of ' + total + '</span><span class="small muted">' + answeredCount + ' answered</span></div>' +
      '</div>' +
      UI.progressBar(answeredCount, total, 'Practice progress') +

      '<article class="question-card session-card">' +
      '<div class="question-topline">' +
      '<span class="pill pill-accent">Question ' + (session.index + 1) + ' of ' + total + '</span>' +
      '<span class="pill pill-neutral">' + UI.esc(q.difficulty) + '</span>' +
      '<span class="pill pill-neutral">' + UI.esc(topicLabelForQuestion(q)) + '</span>' +
      '</div>' +
      '<h2 class="question-prompt" id="question-prompt" tabindex="-1">' + UI.esc(q.prompt) + '</h2>' +
      '<form id="practice-form" novalidate>' +
      '<fieldset class="options-fieldset"' + (answer ? ' disabled' : '') + '><legend class="sr-only">Choose one answer</legend>' +
      optionsHtml +
      '</fieldset>' +
      (answer ? feedbackHtml(q, answer, session) : '<div id="practice-feedback"></div>') +
      '<div class="question-actions">' +
      '<button type="button" class="btn ' + (answer ? 'btn-secondary' : 'btn-primary') + '" id="practice-submit"' + (submitDisabled ? ' disabled' : '') + '>' + (answer ? 'Answer submitted' : 'Submit Answer') + '</button>' +
      '<button type="button" class="btn ' + (answer ? 'btn-primary' : 'btn-secondary') + '" id="practice-next"' + (nextDisabled ? ' disabled' : '') + '>' + (isLast ? 'See Results' : 'Next Question') + (answer ? ' ' + UI.icon('arrowRight', 16) : '') + '</button>' +
      '</div>' +
      '</form>' +
      '</article>' +
      '</div>';
  }

  function renderSession(main) {
    var session = Store.state.practice.active;
    if (!session) {
      RouterFallback(main, 'practice', 'No practice set is in progress.');
      return;
    }
    if (session.phase === 'results') {
      App.Router.replace('practice/results');
      return;
    }

    var finishing = false;

    function paint(opts) {
      opts = opts || {};
      session = Store.state.practice.active;
      if (!session || session.phase !== 'active') {
        App.Router.replace('practice');
        return;
      }
      var scrollY = opts.keepScroll ? window.scrollY : 0;
      main.innerHTML = sessionHtml(session);
      bind();
      if (opts.keepScroll) window.scrollTo(0, scrollY);
      else window.scrollTo(0, 0);
      var focusEl = opts.focus ? document.getElementById(opts.focus) : null;
      if (focusEl && typeof focusEl.focus === 'function') {
        try { focusEl.focus({ preventScroll: true }); } catch (err) { focusEl.focus(); }
        if (opts.scrollTo) {
          try { focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err2) { focusEl.scrollIntoView(); }
        }
      }
    }

    function currentQuestion() {
      session = Store.state.practice.active;
      return Data.getPracticeQuestion(session.questionIds[session.index]);
    }

    function submitAnswer() {
      session = Store.state.practice.active;
      if (!session) return;
      var qid = session.questionIds[session.index];
      if (session.answers[qid]) return;
      if (!Number.isInteger(session.pending)) return;
      var q = Data.getPracticeQuestion(qid);
      var selected = session.pending;
      var correct = selected === q.correct;
      var wasReview = session.mode === 'review';

      Store.update(function (state) {
        var s = state.practice.active;
        s.answers[qid] = { selected: selected, correct: correct, answeredAt: nowIso() };
        s.pending = null;
      });

      if (correct) {
        if (wasReview) App.Mistakes.resolve('practice', qid);
      } else {
        App.Mistakes.recordPracticeMistake(q, selected, { sourceDetail: 'Test Yourself · ' + modeLabel(session.mode) });
      }

      paint({ keepScroll: true, focus: 'practice-feedback', scrollTo: true });
    }

    function nextQuestion() {
      session = Store.state.practice.active;
      if (!session || finishing) return;
      var qid = session.questionIds[session.index];
      if (!session.answers[qid]) return;

      if (session.index >= session.questionIds.length - 1) {
        finishing = true;
        var summary = summarizeSession(session);
        var finishedAt = nowIso();
        Store.update(function (state) {
          var s = state.practice.active;
          s.phase = 'results';
          s.finishedAt = finishedAt;
          s.summary = summary;
          s.pending = null;
          state.practice.sessions.push({
            id: s.id,
            mode: s.mode,
            topicId: s.topicId,
            title: s.title,
            startedAt: s.startedAt,
            finishedAt: finishedAt,
            total: summary.total,
            correct: summary.correct,
            incorrect: summary.incorrect,
            accuracy: summary.accuracy,
            needsRevision: summary.needsRevision
          });
        });
        App.Router.navigate('practice/results');
        return;
      }

      Store.update(function (state) {
        var s = state.practice.active;
        s.index = Math.min(s.index + 1, s.questionIds.length - 1);
        s.pending = null;
      });
      paint({ keepScroll: false, focus: 'question-prompt' });
    }

    function bind() {
      var form = document.getElementById('practice-form');
      var submitBtn = document.getElementById('practice-submit');
      var nextBtn = document.getElementById('practice-next');

      main.querySelectorAll('input[name="practice-option"]').forEach(function (input) {
        input.addEventListener('change', function () {
          if (!input.checked) return;
          var checkedAnswer = !!session.answers[session.questionIds[session.index]];
          if (checkedAnswer) return;
          session.pending = Number(input.value);
          Store.save();
          if (submitBtn) submitBtn.disabled = false;
        });
      });

      if (submitBtn) {
        submitBtn.addEventListener('click', submitAnswer);
      }

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          submitAnswer();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
      }
    }

    paint({ keepScroll: false });
  }

  function RouterFallback(main, route, message) {
    main.innerHTML = '<div class="page"><div class="empty-state card"><span class="empty-state-icon">' + UI.icon('info', 26) + '</span><h1>Nothing to show here</h1><p>' + UI.esc(message) + '</p><div class="empty-actions"><a class="btn btn-primary" href="#/' + UI.esc(route) + '">Back to Test Yourself</a></div></div></div>';
  }

  /* ---------------------------------------------------------------------- */
  /* Practice results                                                        */
  /* ---------------------------------------------------------------------- */

  function renderResults(main) {
    var session = Store.state.practice.active;
    if (!session || session.phase !== 'results') {
      RouterFallback(main, 'practice', 'No practice results are waiting. Start a practice set to see your results here.');
      return;
    }
    if (!session.summary) {
      session.summary = summarizeSession(session);
    }
    var sum = session.summary;
    var sessionMode = session.mode;
    var sessionTopicId = session.topicId;
    var isReview = sessionMode === 'review';
    var remainingReview = unresolvedPracticeMistakes().length;
    var canRetry = !isReview || remainingReview > 0;

    var lede = sum.total && sum.correct === sum.total
      ? (sum.total === 1
        ? 'You answered the question correctly. Nothing from this set needs another look.'
        : 'You answered all ' + sum.total + ' questions correctly. Nothing from this set needs another look.')
      : 'You answered ' + sum.correct + ' of ' + UI.plural(sum.total, 'question') + ' correctly. Use the notes below to decide what to revisit next.';

    var html = '<div class="page practice-results-page">' +
      '<header class="page-header">' +
      '<p class="eyebrow">Test Yourself · Results</p>' +
      '<h1>Practice complete.</h1>' +
      '<p class="lede">' + UI.esc(lede) + '</p>' +
      '<div class="meta-row">' +
      '<span class="tag tag-source">' + UI.esc(modeLabel(sessionMode)) + '</span>' +
      '<span class="meta-chip">' + UI.esc(session.title) + '</span>' +
      '<span class="meta-chip">' + UI.esc(UI.formatDate(session.finishedAt, true)) + '</span>' +
      '</div>' +
      '</header>' +

      '<div class="stat-grid stat-grid-4">' +
      '<div class="stat-card"><span class="stat-label">Questions answered</span><strong class="stat-value">' + sum.total + '</strong><span class="stat-note">in this practice set</span></div>' +
      '<div class="stat-card stat-card-success"><span class="stat-label">Correct answers</span><strong class="stat-value">' + sum.correct + '</strong><span class="stat-note">of ' + sum.total + '</span></div>' +
      '<div class="stat-card"><span class="stat-label">Incorrect answers</span><strong class="stat-value">' + sum.incorrect + '</strong><span class="stat-note">saved to Mistakes Review</span></div>' +
      '<div class="stat-card stat-card-accent"><span class="stat-label">Accuracy</span><strong class="stat-value">' + sum.accuracy + '%</strong><span class="stat-note">' + sum.correct + ' correct of ' + sum.total + '</span></div>' +
      '</div>' +

      '<div class="results-grid">' +
      '<section class="card results-panel">' +
      '<p class="eyebrow">Next time</p>' +
      '<h2 class="section-title-sm">Topics that need more revision</h2>';

    if (!sum.needsRevision.length) {
      html += '<div class="all-clear"><span class="all-clear-icon">' + UI.icon('check', 22) + '</span><div><strong>No topics need revision from this set.</strong><p>Every question in this practice set was answered correctly.</p></div></div>';
    } else {
      var maxWrong = Math.max.apply(null, sum.needsRevision.map(function (r) { return r.wrong; })) || 1;
      html += '<div class="revision-topics">' + sum.needsRevision.map(function (r) {
        var width = Math.max(12, Math.round((r.wrong / maxWrong) * 100));
        var lessonHref = r.topicId === 'vocabulary' ? '#/vocabulary' : '#/learn/' + UI.esc(r.topicId);
        var lessonLabel = r.topicId === 'vocabulary' ? 'Open vocabulary' : 'Review lesson';
        return '<div class="revision-topic-row">' +
          '<div class="revision-topic-head"><span class="revision-topic-name">' + UI.esc(r.label) + '</span><span class="revision-topic-count">' + r.wrong + ' of ' + r.total + ' wrong</span></div>' +
          '<div class="mini-bar" aria-hidden="true"><span style="width:' + width + '%"></span></div>' +
          '<a class="text-link small" href="' + lessonHref + '">' + lessonLabel + ' ' + UI.icon('arrowRight', 14) + '</a>' +
          '</div>';
      }).join('') + '</div>';
    }

    html += '</section>' +
      '<aside class="card results-panel results-next">' +
      '<p class="eyebrow">Keep going</p>' +
      '<h2 class="section-title-sm">What would you like to do next?</h2>' +
      '<p class="small muted">Practice results are saved in this browser. Wrong answers are waiting for you in Mistakes Review.</p>' +
      '<div class="results-actions">' +
      (canRetry
        ? '<button type="button" class="btn btn-primary btn-block" id="practice-retry">' + UI.icon('rotate', 17) + ' ' + (isReview ? 'Review remaining mistakes' : 'Practise again') + '</button>'
        : '<p class="small muted all-done-note">' + UI.icon('check', 15) + ' All practice mistakes from this set are resolved.</p>') +
      (sum.incorrect > 0 ? '<a class="btn btn-secondary btn-block" href="#/mistakes">Open Mistakes Review</a>' : '') +
      '<a class="btn btn-ghost btn-block" href="#/practice">Back to Test Yourself</a>' +
      '</div>' +
      '</aside>' +
      '</div>' +
      '</div>';

    main.innerHTML = html;

    var retryBtn = document.getElementById('practice-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        if (isReview) {
          if (!unresolvedPracticeMistakes().length) {
            UI.toast('All practice mistakes are resolved. Start a topic or mixed set instead.', 'info');
            renderResults(main);
            return;
          }
          beginSession('review');
        } else if (sessionMode === 'topic') {
          beginSession('topic', { topicId: sessionTopicId });
        } else {
          beginSession(sessionMode);
        }
      });
    }
  }

  App.Practice = {
    renderOverview: renderOverview,
    renderSession: renderSession,
    renderResults: renderResults,
    modeLabel: modeLabel,
    beginSession: beginSession,
    summarizeSession: summarizeSession,
    unresolvedPracticeMistakes: unresolvedPracticeMistakes
  };
})();
