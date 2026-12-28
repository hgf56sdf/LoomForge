/* LEARNING MODE — Learn Quizzes and Learn SAAT.
   Flow per question: read → choose/enter → submit → reveal answer, full solution
   and rules → next. Work-type questions use honest self-marking against the
   model solution. Every step is persisted after each interaction. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var Cat = App.catalog;
  var Render = App.render;

  function S() { return App.storage.getState(); }
  function storeFor(kind) { var s = S(); return kind === 'saat' ? s.learn.saat : s.learn.quizzes; }
  function ensureRec(kind, id) {
    var store = storeFor(kind);
    if (!store[id]) store[id] = { attempts: [], active: null };
    if (!Array.isArray(store[id].attempts)) store[id].attempts = [];
    return store[id];
  }
  function routeStart(kind, id) { return (kind === 'saat' ? '#/learn-saat/' : '#/learn-quiz/') + id; }
  function hubRoute(kind) { return kind === 'saat' ? '#/learn-saat' : '#/learn-quizzes'; }
  function activityTypeOf(kind) { return kind === 'saat' ? 'saat' : 'quiz'; }

  function startSession(entry, opts) {
    opts = opts || {};
    var coll = entry.collection;
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, coll.id);
    var now = Date.now();
    rec.active = {
      attemptId: App.util.uid('la'),
      startedAt: now,
      updatedAt: now,
      index: 0,
      answers: {},
      drafts: {},
      hints: {},
      completed: false,
      completedAt: null
    };
    App.storage.save();
    return rec.active;
  }

  function ensureActive(entry) {
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, entry.collection.id);
    if (!rec.active) {
      // If a completed attempt somehow has no active record, show the latest completed attempt as a fresh active summary.
      startSession(entry);
    }
    return rec.active;
  }

  function countAnswered(active) { return Object.keys(active.answers || {}).length; }

  function statusChip(entry, rec) {
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var route = routeStart(kind, entry.collection.id);
    if (rec && rec.active && !rec.active.completed) {
      return '<span class="status-chip status-progress">In progress</span>';
    }
    if (rec && rec.attempts && rec.attempts.length) {
      var best = Math.max.apply(null, rec.attempts.map(function (a) { return a.accuracy || 0; }));
      return '<span class="status-chip status-done">Completed · best ' + App.util.pct(best) + '%</span>';
    }
    return '<span class="status-chip status-new">Not started</span>';
  }

  function actionButtons(entry, rec) {
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var route = routeStart(kind, entry.collection.id);
    var id = entry.collection.id;
    var html = '';
    if (rec && rec.active && !rec.active.completed) {
      html += '<a class="btn btn-primary" href="' + route + '">' + App.icon('play', 16) + ' Continue · Q' + (rec.active.index + 1) + '</a>';
      html += '<button type="button" class="btn btn-secondary" data-learn-restart="' + esc(id) + '" data-kind="' + kind + '">Start over</button>';
    } else if (rec && rec.active && rec.active.completed) {
      html += '<a class="btn btn-primary" href="' + route + '">' + App.icon('learn', 16) + ' Review &amp; results</a>';
      html += '<button type="button" class="btn btn-secondary" data-learn-restart="' + esc(id) + '" data-kind="' + kind + '">Retake</button>';
    } else if (rec && rec.attempts && rec.attempts.length) {
      html += '<a class="btn btn-primary" href="' + route + '">Review last attempt</a>';
    } else {
      html += '<a class="btn btn-primary" href="' + route + '">' + App.icon('play', 16) + ' Start learning</a>';
    }
    return html;
  }

  function assessmentCard(a) {
    var entry = { collection: a, catalogType: 'quiz' };
    var rec = ensureRec('quiz', a.id);
    var coverage = (a.coverage || []).map(function (c) { return '<span class="tag tag-soft">' + esc(c) + '</span>'; }).join('');
    return '<article class="assessment-card">' +
      '<div class="card-topline"><span class="eyebrow">Original assessment</span>' + statusChip(entry, rec) + '</div>' +
      '<h3 class="card-title">' + esc(a.title) + '</h3>' +
      '<p class="card-sub">' + esc(a.subtitle) + ' · ' + a.questions.length + ' questions</p>' +
      '<div class="tag-row">' + coverage + '<span class="tag">Date ' + esc(a.date) + '</span><span class="tag">Chapter ' + a.chapter + '</span></div>' +
      '<div class="card-actions">' + actionButtons(entry, rec) + '</div>' +
      '<div class="card-downloads"><span class="downloads-label">Printable papers</span><div class="btn-row">' + App.downloads.buttons(a.id, { small: true }) + '</div></div>' +
    '</article>';
  }

  function saatCard(coll) {
    var entry = { collection: coll, catalogType: 'saat' };
    var rec = ensureRec('saat', coll.id);
    var sections = coll.sections.map(function (sec) {
      var n = coll.questions.filter(function (q) { return q.sectionId === sec.id; }).length;
      return '<li><span class="saat-sec-label">' + esc(sec.label) + '</span><span class="saat-sec-title">' + esc(sec.title) + '</span><span class="saat-sec-count">' + n + ' Q</span></li>';
    }).join('');
    return '<article class="assessment-card assessment-card-saat">' +
      '<div class="card-topline"><span class="eyebrow">Original SAAT questions</span>' + statusChip(entry, rec) + '</div>' +
      '<h3 class="card-title">' + esc(coll.title) + '</h3>' +
      '<p class="card-sub">' + esc(coll.subtitle) + ' · ' + coll.questions.length + ' questions</p>' +
      '<ul class="saat-section-list">' + sections + '</ul>' +
      '<p class="card-source">' + App.icon('learn', 15) + '<span>' + esc(coll.sourceFile) + ' · ' + esc(coll.pages) + '. Answers and worked solutions are printed in the source.</span></p>' +
      '<div class="card-actions">' + actionButtons(entry, rec) + '</div>' +
      '<div class="card-downloads"><span class="downloads-label">Printable papers</span><div class="btn-row">' + App.downloads.buttons(coll.id, { small: true }) + '</div></div>' +
    '</article>';
  }

  function bindHubActions(view) {
    view.querySelectorAll('[data-learn-restart]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-learn-restart');
        var kind = btn.getAttribute('data-kind');
        var entry = Cat.getCollection(id);
        var rec = ensureRec(kind, id);
        var inProgress = rec.active && !rec.active.completed;
        App.ui.confirm({
          title: inProgress ? 'Start this activity over?' : 'Start a new attempt?',
          message: inProgress ? 'Your answers in the current attempt will be replaced. Completed attempts and best scores are kept.' : 'A fresh learning attempt will begin. Previous completed attempts and best scores are kept.',
          confirmLabel: inProgress ? 'Start over' : 'Start new attempt'
        }).then(function (ok) {
          if (!ok) return;
          startSession(entry);
          App.nav.go(routeStart(kind, id));
        });
      });
    });
  }

  function renderQuizHub(view) {
    var chapters = [
      { n: 4, title: 'Chapter 4 · Trigonometric Functions', desc: 'Angles and radian measure, right triangles, laws of sines and cosines, graphs, inverse functions.' },
      { n: 5, title: 'Chapter 5 · Trigonometric Identities and Equations', desc: 'Fundamental identities, sum and difference, double and half angles, trigonometric equations.' },
      { n: 7, title: 'Chapter 7 · Conic Sections', desc: 'Parabolas, circles, ellipses, hyperbolas and conic classification.' }
    ];
    var html = '<header class="page-head">' +
      '<div class="eyebrow">Learn · Quizzes</div>' +
      '<h1>Learn Quizzes</h1>' +
      '<p class="page-lead">Work through each original previous assessment one question at a time. Submit your answer to reveal the correct answer, a complete solution and the rules used.</p>' +
    '</header>' +
    '<div class="notice notice-info">' + App.icon('learn', 18) + '<div><strong>Source note.</strong> All AssessG12.pdf contains one combined Chapter 4 quiz (Lessons 1–3) and one combined Chapter 5 quiz (Lessons 1–3), not separate lesson papers. Both originals are shown here exactly as supplied; no separate lesson quizzes were invented.</div></div>';

    chapters.forEach(function (ch) {
      var items = App.data.assessments.filter(function (a) { return a.chapter === ch.n; });
      html += '<section class="hub-section">' +
        '<div class="section-heading"><div><h2>' + esc(ch.title) + '</h2><p>' + esc(ch.desc) + '</p></div></div>' +
        '<div class="card-grid card-grid-2">' + items.map(assessmentCard).join('') + '</div>' +
      '</section>';
    });
    view.innerHTML = html;
    bindHubActions(view);
  }

  function renderSaatHub(view) {
    var html = '<header class="page-head">' +
      '<div class="eyebrow">Learn · SAAT</div>' +
      '<h1>Learn SAAT</h1>' +
      '<p class="page-lead">Practice the original SAAT questions. Solve each question yourself first: the correct answer, detailed solution and rules are revealed only after you submit.</p>' +
    '</header>' +
    '<div class="notice notice-info">' + App.icon('learn', 18) + '<div><strong>63 original SAAT questions.</strong> The two collections below reproduce the questions, choices, diagrams and printed answers from the supplied SAAT PDFs. No replacement questions were added.</div></div>' +
    '<div class="card-grid card-grid-2 saat-grid">' + App.data.saat.map(saatCard).join('') + '</div>';
    view.innerHTML = html;
    bindHubActions(view);
  }

  /* ───────── Session rendering ───────── */
  function statsForActive(coll, active) {
    var total = coll.questions.length;
    var correct = 0, incorrect = 0;
    coll.questions.forEach(function (q) {
      var a = active.answers[q.id];
      if (!a) return;
      if (a.status === 'correct') correct++;
      else if (a.status === 'incorrect') incorrect++;
    });
    return { total: total, answered: countAnswered(active), correct: correct, incorrect: incorrect, pending: total - correct - incorrect };
  }

  function finishSession(entry, active) {
    var coll = entry.collection;
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, coll.id);
    var st = statsForActive(coll, active);
    var now = Date.now();
    active.completed = true;
    active.completedAt = now;
    active.updatedAt = now;
    var attempt = {
      attemptId: active.attemptId,
      startedAt: active.startedAt,
      completedAt: now,
      total: st.total,
      correct: st.correct,
      incorrect: st.incorrect,
      accuracy: st.total ? st.correct / st.total : 0,
      hintsUsed: Object.keys(active.hints || {}).length,
      answers: JSON.parse(JSON.stringify(active.answers || {}))
    };
    var existing = rec.attempts.findIndex(function (a) { return a.attemptId === attempt.attemptId; });
    if (existing === -1) rec.attempts.push(attempt); else rec.attempts[existing] = attempt;
    active.drafts = {};
    App.storage.save();
  }

  function reviewItemsHTML(entry, active) {
    var coll = entry.collection;
    return coll.questions.map(function (q, i) {
      var a = active.answers[q.id];
      if (!a) return '';
      var ok = a.status === 'correct';
      var heading = ok ? (a.selfMarked ? 'Self-marked correct' : 'Correct') : 'Incorrect' + (a.selfMarked ? ' (self-marked review)' : '');
      return '<details class="review-item ' + (ok ? 'review-correct' : 'review-wrong') + '"' + (ok ? '' : ' open') + '>' +
        '<summary class="review-summary">' +
          '<span class="review-num">Q' + (i + 1) + '</span>' +
          '<span class="review-title">' + App.rich(q.text) + '</span>' +
          '<span class="review-status">' + App.icon(ok ? 'check' : 'close', 16) + (ok ? 'Correct' : 'Review') + '</span>' +
        '</summary>' +
        '<div class="review-body">' +
          '<div class="review-tags">' + Render.tags(q) + '</div>' +
          Render.diagram(q) +
          Render.solutionPanel(q, { heading: heading, tone: ok ? 'correct' : 'incorrect', userResponse: a.response, showUser: true }) +
        '</div>' +
      '</details>';
    }).join('');
  }

  function summaryHTML(entry, active) {
    var coll = entry.collection;
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var st = statsForActive(coll, active);
    var acc = st.total ? st.correct / st.total : 0;
    var elapsedMs = Math.max(0, (active.completedAt || Date.now()) - active.startedAt);
    var timeText = elapsedMs < 60000 ? 'under 1 minute' : App.util.plural(Math.round(elapsedMs / 60000), 'minute');
    return '<div class="session-top">' +
        '<a class="back-link" href="' + hubRoute(kind) + '">' + App.icon('arrowLeft', 16) + (kind === 'saat' ? 'Learn SAAT' : 'Learn Quizzes') + '</a>' +
        '<div class="eyebrow">' + esc(entry.catalogType === 'saat' ? 'SAAT · Completed' : 'Learn Quiz · Completed') + '</div>' +
        '<h1>' + esc(coll.title) + '</h1>' +
        '<p class="page-lead">' + esc(coll.subtitle) + ' · ' + st.total + ' questions</p>' +
      '</div>' +
      '<section class="summary-card">' +
        '<div class="summary-head"><div><div class="eyebrow">Attempt summary</div><h2>' + (acc >= 0.8 ? 'Strong work.' : (acc >= 0.6 ? 'Good progress — review the gaps.' : 'Use the review below to strengthen this topic.')) + '</h2>' +
        '<p class="muted">Completed ' + esc(App.util.formatDate(active.completedAt, true)) + ' · ' + esc(timeText) + ' · ' + Object.keys(active.hints || {}).length + ' hint' + (Object.keys(active.hints || {}).length === 1 ? '' : 's') + ' used</p></div>' +
        '<div class="score-ring" style="--score:' + App.util.pct(acc) + '"><span>' + App.util.pct(acc) + '%</span><small>accuracy</small></div></div>' +
        '<div class="stat-strip stat-strip-4">' +
          '<div class="stat-mini"><span class="stat-mini-label">Questions completed</span><strong>' + st.answered + ' / ' + st.total + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Correct</span><strong class="text-success">' + st.correct + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Incorrect</span><strong class="text-danger">' + st.incorrect + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Final accuracy</span><strong>' + App.util.pct(acc) + '%</strong></div>' +
        '</div>' +
        '<div class="summary-actions">' +
          '<button type="button" class="btn btn-primary" data-session-action="restart">' + App.icon('refresh', 16) + ' Restart assessment</button>' +
          '<a class="btn btn-secondary" href="' + hubRoute(kind) + '">Back to ' + (kind === 'saat' ? 'SAAT sets' : 'quiz list') + '</a>' +
          App.downloads.buttons(coll.id, { small: true }) +
        '</div>' +
      '</section>' +
      '<section class="review-section">' +
        '<div class="review-head"><div><div class="eyebrow">Review</div><h2>All solutions</h2><p class="muted">Incorrect answers are expanded first. Open any question to see the full worked solution and rules.</p></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" data-review-expand="all">Expand all</button><button type="button" class="btn btn-secondary btn-sm" data-review-expand="none">Collapse all</button></div></div>' +
        '<div class="review-list">' + reviewItemsHTML(entry, active) + '</div>' +
      '</section>';
  }

  function bindSummaryActions(view, entry) {
    var coll = entry.collection;
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, coll.id);
    var restart = view.querySelector('[data-session-action="restart"]');
    if (restart) {
      restart.addEventListener('click', function () {
        App.ui.confirm({
          title: 'Restart this assessment?',
          message: 'A fresh attempt will begin at Question 1. Your completed attempt and review are kept in history.',
          confirmLabel: 'Restart'
        }).then(function (ok) {
          if (!ok) return;
          startSession(entry);
          renderSession(view, coll.id);
        });
      });
    }
    view.querySelectorAll('[data-review-expand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('data-review-expand') === 'all';
        view.querySelectorAll('details.review-item').forEach(function (d) { d.open = open; });
      });
    });
  }

  function solutionHeading(q, ans) {
    if (q.type === 'work' && ans.status === 'pending') {
      return { heading: 'Compare your work with the model solution', tone: 'manual' };
    }
    if (ans.status === 'correct') {
      return { heading: ans.selfMarked ? 'Self-marked correct' : 'Correct', tone: 'correct' };
    }
    return { heading: 'Not quite — study the solution', tone: 'incorrect' };
  }

  function renderSession(view, activityId) {
    var entry = Cat.getCollection(activityId);
    if (!entry || entry.catalogType === 'exam') { App.nav.notFound(); return; }
    var coll = entry.collection;
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, coll.id);
    if (!rec.active) startSession(entry);
    var active = rec.active;

    if (active.completed) {
      view.innerHTML = summaryHTML(entry, active);
      bindSummaryActions(view, entry);
      App.util.scrollTop();
      return;
    }

    var total = coll.questions.length;
    if (active.index < 0) active.index = 0;
    if (active.index >= total) active.index = total - 1;
    var q = coll.questions[active.index];
    var ans = active.answers[q.id] || null;
    var submitted = !!ans && ans.status !== 'pending';
    var pending = !!ans && ans.status === 'pending';
    var draft = active.drafts ? active.drafts[q.id] : null;
    var response = ans ? ans.response : draft;
    var hintUsed = !!(active.hints && active.hints[q.id]);
    var grade = ans ? App.math.gradeQuestion(q, ans.response) : null;
    var answeredCount = countAnswered(active);
    var pct = Math.round((answeredCount / total) * 100);

    var section = (coll.sections || []).find(function (s) { return s.id === q.sectionId; });
    var typeLabel = q.type === 'mcq' ? (q.format === 'Multiple Choice' ? 'Multiple choice' : (q.format || 'Multiple choice')) : (q.format || 'Written response');
    if (q.format === 'Complete the Sentence' || q.format === 'Open-Ended' || q.format === 'True or False') typeLabel = q.format;

    var html = '<div class="session-top">' +
        '<a class="back-link" href="' + hubRoute(kind) + '">' + App.icon('arrowLeft', 16) + (kind === 'saat' ? 'Learn SAAT' : 'Learn Quizzes') + '</a>' +
        '<div class="session-title-row">' +
          '<div><div class="eyebrow">' + esc(entry.catalogType === 'saat' ? coll.title + (section ? ' · ' + section.label : '') : coll.title + ' · ' + coll.subtitle) + '</div>' +
          '<h1 class="session-title">' + esc(q.topic || coll.title) + '</h1></div>' +
          '<div class="session-progress-label"><strong>' + (active.index + 1) + '</strong> / ' + total + '<small>questions</small></div>' +
        '</div>' +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (active.index + 1) + '" aria-label="Question progress"><span style="width:' + Math.round(((active.index + 1) / total) * 100) + '%"></span></div>' +
      '</div>' +
      '<article class="q-card" id="question-card">' +
        '<div class="q-card-top">' +
          '<div class="q-index-badge">' + (active.index + 1) + '</div>' +
          '<div class="q-card-meta"><div class="eyebrow">Question ' + (active.index + 1) + ' of ' + total + ' · ' + esc(q.format || 'Question') + (section && entry.catalogType === 'saat' ? ' · ' + esc(section.label) : '') + '</div>' +
          '<div class="tag-row">' + Render.chapterBadge(q.chapter) + (q.topic ? '<span class="tag">' + esc(q.topic) + '</span>' : '') + (q.difficulty ? '<span class="tag tag-diff tag-' + esc(q.difficulty) + '">' + esc(q.difficulty) + '</span>' : '') + '</div></div>' +
        '</div>' +
        '<div class="q-text">' + App.rich(q.text) + '</div>' +
        Render.diagram(q) +
        '<div class="answer-area" id="answer-area">' + Render.answerArea(q, response, { disabled: !!(submitted || pending), grade: (submitted && grade && grade.gradable) ? grade : null }) + '</div>' +
        '<div class="form-error" id="form-error" role="alert" hidden></div>' +
        (hintUsed ? '<div class="hint-box" id="hint-box"><div class="hint-head">' + App.icon('lightbulb', 17) + '<span>Hint</span></div><p>' + App.rich(q.hint) + '</p></div>' : '') +
        (submitted || pending ? (function () {
          var head = solutionHeading(q, ans);
          var panel = Render.solutionPanel(q, { heading: head.heading, tone: head.tone, userResponse: ans.response, showUser: true });
          if (pending) {
            panel += '<div class="self-mark"><div class="self-mark-prompt"><strong>How did your work compare?</strong><span>Self-mark honestly. This written response cannot be auto-graded.</span></div><div class="btn-row"><button type="button" class="btn btn-primary" data-self-mark="correct">' + App.icon('check', 16) + ' I got it right</button><button type="button" class="btn btn-secondary" data-self-mark="incorrect">I need to review this</button></div></div>';
          }
          return '<div id="feedback-region" aria-live="polite">' + panel + '</div>';
        })() : '') +
        '<div class="q-actions">' +
          (!submitted && !pending ?
            '<button type="button" class="btn btn-primary btn-lg" id="submit-answer">' + App.icon('check', 18) + ' Submit answer</button>' +
            (hintUsed ? '' : '<button type="button" class="btn btn-secondary" id="show-hint">' + App.icon('lightbulb', 17) + ' Show hint</button>') :
            (pending ?
              '<span class="action-note">Choose a self-mark above to continue.</span>' :
              '<button type="button" class="btn btn-primary btn-lg" id="next-question">' + (active.index === total - 1 ? 'Finish assessment' : 'Next question') + ' ' + App.icon('arrowRight', 18) + '</button>')
          ) +
        '</div>' +
      '</article>' +
      '<p class="session-footnote">' + App.icon('clock', 14) + 'Progress is saved automatically after every answer. You can leave and continue later.</p>';

    view.innerHTML = html;

    var area = view.querySelector('#answer-area');
    var errEl = view.querySelector('#form-error');

    function showError(msg) {
      if (!errEl) return;
      errEl.textContent = msg;
      errEl.hidden = false;
    }
    function clearError() { if (errEl) { errEl.hidden = true; errEl.textContent = ''; } }

    function saveDraft() {
      if (submitted || pending) return;
      var resp = Render.collectResponse(q, area);
      if (!active.drafts) active.drafts = {};
      active.drafts[q.id] = resp;
      active.updatedAt = Date.now();
      App.storage.save();
    }
    area.addEventListener('input', saveDraft);
    area.addEventListener('change', saveDraft);

    var hintBtn = view.querySelector('#show-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        saveDraft();
        if (!active.hints) active.hints = {};
        if (!active.hints[q.id]) {
          active.hints[q.id] = true;
          App.storage.addHint();
          active.updatedAt = Date.now();
          App.storage.save();
        }
        renderSession(view, activityId);
        var hb = view.querySelector('#hint-box');
        if (hb) hb.scrollIntoView({ block: 'nearest' });
      });
    }

    var submitBtn = view.querySelector('#submit-answer');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        var resp = Render.collectResponse(q, area);
        if (q.type === 'mcq' || q.type === 'tf') {
          if (!resp) { showError('Choose an answer before submitting.'); return; }
        } else if (q.type === 'short') {
          if (!resp.value || !resp.value.trim()) { showError('Enter your answer before submitting.'); return; }
        } else if (q.type === 'multi') {
          var missing = (q.fields || []).filter(function (f) { return !resp.fields[f.id] || !String(resp.fields[f.id]).trim(); });
          if (missing.length) { showError('Complete every answer box before submitting.'); return; }
        } else if (q.type === 'work') {
          if (!resp.text || !resp.text.trim()) { showError('Write your response before submitting.'); return; }
        }
        var g = App.math.gradeQuestion(q, resp);
        if (q.type === 'work') {
          active.answers[q.id] = { response: resp, status: 'pending', selfMarked: false, submittedAt: Date.now(), hintUsed: hintUsed };
        } else {
          active.answers[q.id] = { response: resp, status: g.correct ? 'correct' : 'incorrect', submittedAt: Date.now(), hintUsed: hintUsed };
          App.storage.addEvent({
            key: Cat.questionKey(coll.id, q.id),
            activityId: coll.id, activityType: activityTypeOf(kind), qid: q.id, correct: !!g.correct
          });
        }
        if (active.drafts) delete active.drafts[q.id];
        active.updatedAt = Date.now();
        App.storage.save();
        renderSession(view, activityId);
        var fb = view.querySelector('#feedback-region');
        if (fb) fb.scrollIntoView({ block: 'nearest' });
      });
    }

    view.querySelectorAll('[data-self-mark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var a = active.answers[q.id];
        if (!a || a.status !== 'pending') return;
        var val = btn.getAttribute('data-self-mark');
        a.status = val === 'correct' ? 'correct' : 'incorrect';
        a.selfMarked = true;
        active.updatedAt = Date.now();
        App.storage.addEvent({
          key: Cat.questionKey(coll.id, q.id), activityId: coll.id, activityType: activityTypeOf(kind), qid: q.id, correct: val === 'correct'
        });
        App.storage.save();
        renderSession(view, activityId);
        var fb = view.querySelector('#feedback-region');
        if (fb) fb.scrollIntoView({ block: 'nearest' });
      });
    });

    var nextBtn = view.querySelector('#next-question');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var a = active.answers[q.id];
        if (!a || a.status === 'pending') return;
        if (active.index >= total - 1) {
          finishSession(entry, active);
          renderSession(view, activityId);
          App.util.scrollTop();
        } else {
          active.index += 1;
          active.updatedAt = Date.now();
          App.storage.save();
          renderSession(view, activityId);
          App.util.scrollTop();
        }
      });
    }
  }

  App.learn = {
    renderQuizHub: renderQuizHub,
    renderSaatHub: renderSaatHub,
    renderSession: renderSession,
    ensureRec: ensureRec,
    startSession: startSession
  };
})();
