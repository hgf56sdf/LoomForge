/* FINAL EXAM SIMULATOR — Model 1 (teacher's original) and Model 2 (predicted practice).
   Timed, persisted, question navigation, flags, submit confirmation, scored results
   with section/chapter breakdowns, full review, and separate attempt histories. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var Cat = App.catalog;
  var Render = App.render;

  function S() { return App.storage.getState(); }
  function collFor(id) { return id === 'm1' ? App.data.finalModel1 : (id === 'm2' ? App.data.finalModel2 : null); }
  function modelState(id) {
    var s = S();
    if (!s.exams[id]) s.exams[id] = { attempts: [], active: null };
    if (!Array.isArray(s.exams[id].attempts)) s.exams[id].attempts = [];
    return s.exams[id];
  }
  function resultRoute(modelId, attemptId) { return '#/exam/' + modelId + '/results/' + attemptId; }
  function stopTimer() { if (App.exam && App.exam._timer) { clearInterval(App.exam._timer); App.exam._timer = null; } }
  function emptyResponse(q) {
    if (q.type === 'mcq' || q.type === 'tf') return '';
    if (q.type === 'short') return { value: '', work: '' };
    if (q.type === 'multi') return { fields: {}, work: '' };
    if (q.type === 'work') return { text: '' };
    return '';
  }
  function deepCopy(obj) { return JSON.parse(JSON.stringify(obj == null ? null : obj)); }
  function chapterName(ch) {
    if (ch === 4) return 'Chapter 4 · Trigonometric Functions';
    if (ch === 5) return 'Chapter 5 · Trigonometric Identities & Equations';
    if (ch === 7) return 'Chapter 7 · Conic Sections';
    return 'Chapter ' + ch;
  }
  function statusOf(q, resp) {
    var answered = App.math.isAnyResponse(q, resp);
    if (!answered) return 'unanswered';
    var g = App.math.gradeQuestion(q, resp);
    return g.correct ? 'correct' : 'incorrect';
  }

  function createActive(coll) {
    var now = Date.now();
    return {
      attemptId: App.util.uid('ex'), modelId: coll.id, startedAt: now, updatedAt: now,
      endsAt: now + coll.durationMin * 60 * 1000, index: 0,
      responses: {}, flags: {}, completed: false, submittedAt: null, autoSubmitted: false
    };
  }
  function startExam(modelId) {
    var coll = collFor(modelId), ms = modelState(modelId);
    ms.active = createActive(coll);
    App.storage.save();
    return ms.active;
  }

  function startWithConfirm(modelId, view) {
    var coll = collFor(modelId), ms = modelState(modelId);
    var inProgress = !!(ms.active && !ms.active.completed);
    var body = '<p>' + (inProgress
      ? 'You already have an exam in progress. Starting a new attempt will discard its current answers. Completed attempts stay in your history.'
      : 'The countdown starts immediately and runs for <strong>' + coll.durationMin + ' minutes</strong>. You can move between questions, flag questions, and change answers. The exam is submitted automatically when time expires.') + '</p>' +
      '<ul class="modal-list"><li>' + coll.questions.length + ' questions · ' + coll.totalMarks + ' marks</li><li>Correct answers, hints and solutions are hidden during the exam</li><li>Results and full solutions appear after submission</li></ul>';
    App.ui.confirm({
      title: inProgress ? 'Start a new attempt?' : 'Start ' + coll.title + '?',
      bodyHTML: body, confirmLabel: inProgress ? 'Start new attempt' : 'Start exam', danger: inProgress
    }).then(function (ok) {
      if (!ok) return;
      App.exam.stopTimer();
      startExam(modelId);
      App.nav.go('#/exam/' + modelId);
    });
  }

  /* ───────── Simulator hub ───────── */
  function sectionChips(coll) {
    return coll.sections.map(function (s) {
      var n = coll.questions.filter(function (q) { return q.sectionId === s.id; }).length;
      return '<li><span class="exam-sec-name">' + esc(s.title) + '</span><span class="exam-sec-count">' + n + '</span></li>';
    }).join('');
  }

  function historyHTML(modelId, coll, ms) {
    var rows = [];
    if (ms.active && !ms.active.completed) {
      rows.push('<li class="history-row history-active"><div><strong>Attempt in progress</strong><span>Started ' + esc(App.util.formatDate(ms.active.startedAt, true)) + ' · ' + App.util.formatClock((ms.active.endsAt - Date.now()) / 1000) + ' remaining</span></div><a class="btn btn-sm btn-primary" href="#/exam/' + modelId + '">Resume</a></li>');
    }
    ms.attempts.slice().reverse().forEach(function (a) {
      rows.push('<li class="history-row"><div><strong>' + a.score + ' / ' + a.total + ' · ' + Math.round(a.percentage) + '%</strong><span>' + esc(App.util.formatDate(a.submittedAt, true)) + ' · ' + esc(App.util.formatDuration(a.timeTakenSec)) + (a.autoSubmitted ? ' · auto-submitted' : '') + '</span></div><a class="btn btn-sm btn-secondary" href="' + resultRoute(modelId, a.attemptId) + '">View results</a></li>');
    });
    return '<div class="exam-history"><h4 class="exam-history-title">' + esc(modelId === 'm1' ? 'Model 1' : 'Model 2') + ' attempt history</h4>' +
      (rows.length ? '<ul class="history-list-simple">' + rows.join('') + '</ul>' : '<p class="muted small">No attempts yet. Each submitted attempt will be stored here separately.</p>') + '</div>';
  }

  function modelCard(modelId) {
    var coll = collFor(modelId), ms = modelState(modelId);
    var active = ms.active && !ms.active.completed ? ms.active : null;
    var isM2 = modelId === 'm2';
    var best = null;
    if (ms.attempts.length) best = Math.max.apply(null, ms.attempts.map(function (a) { return a.percentage; }));
    var actions = '';
    if (active) {
      actions += '<a class="btn btn-primary" href="#/exam/' + modelId + '">' + App.icon('play', 16) + ' Resume exam · Q' + (active.index + 1) + '</a>';
      actions += '<button type="button" class="btn btn-secondary" data-exam-start="' + modelId + '">Start new attempt</button>';
    } else {
      actions += '<button type="button" class="btn btn-primary" data-exam-start="' + modelId + '">' + App.icon('play', 16) + ' Start ' + coll.shortTitle + ' exam</button>';
    }
    return '<article class="exam-model-card' + (isM2 ? ' exam-model-predicted' : '') + '" id="model-' + modelId + '">' +
      '<div class="card-topline"><span class="eyebrow">' + (isM2 ? 'Model 2 · Predicted practice' : 'Model 1 · Teacher’s original') + '</span>' +
        (isM2 ? '<span class="status-chip status-warn">Not official</span>' : '<span class="status-chip status-done">Source-faithful</span>') + '</div>' +
      '<h2 class="exam-model-title">' + esc(coll.title) + '</h2>' +
      '<p class="exam-model-sub">' + esc(coll.subtitle) + '</p>' +
      '<p class="exam-model-desc">' + esc(coll.description) + '</p>' +
      (isM2 ? '<div class="predicted-callout"><strong>Practice prediction — not an official examination.</strong> ' + esc(coll.predictionNotice) + '</div>' : '') +
      '<div class="exam-facts">' +
        '<div><strong>' + coll.questions.length + '</strong><span>questions</span></div>' +
        '<div><strong>' + coll.totalMarks + '</strong><span>marks</span></div>' +
        '<div><strong>' + coll.sections.length + '</strong><span>sections</span></div>' +
        '<div><strong>' + coll.durationMin + ' min</strong><span>countdown</span></div>' +
      '</div>' +
      '<div class="exam-structure"><h4>Structure</h4><ul class="exam-structure-list">' + sectionChips(coll) + '</ul></div>' +
      (best != null ? '<p class="exam-best">Best score so far: <strong>' + Math.round(best) + '%</strong> · ' + ms.attempts.length + ' attempt' + (ms.attempts.length === 1 ? '' : 's') + '</p>' : '') +
      '<div class="card-actions">' + actions + '</div>' +
      '<div class="card-downloads"><span class="downloads-label">Printable papers</span><div class="btn-row">' + App.downloads.buttons(modelId, { small: true }) + '</div></div>' +
      historyHTML(modelId, coll, ms) +
      '<p class="card-source">' + App.icon('learn', 15) + '<span>' + esc(ms.attempts.length ? coll.answerKeySource : 'Answer key: ' + coll.answerKeySource) + '</span></p>' +
    '</article>';
  }

  function bindStartButtons(root) {
    root.querySelectorAll('[data-exam-start]').forEach(function (btn) {
      if (btn._examBound) return; btn._examBound = true;
      btn.addEventListener('click', function () { startWithConfirm(btn.getAttribute('data-exam-start'), root); });
    });
  }

  function renderHub(view) {
    var html = '<header class="page-head">' +
        '<div class="eyebrow">Final Exam Simulator</div>' +
        '<h1>Final Exam Simulator</h1>' +
        '<p class="page-lead">Sit full timed papers under exam conditions. Answers and solutions stay hidden until you submit; then review your score, every question and a complete solution. Attempts are stored separately for each model.</p>' +
      '</header>' +
      '<div class="exam-model-grid">' + modelCard('m1') + modelCard('m2') + '</div>' +
      '<div class="notice notice-info">' + App.icon('clock', 18) + '<div><strong>Before you start.</strong> The countdown begins as soon as you start an attempt and keeps running if you leave the page. Returning resumes the same attempt; if time has expired, it is submitted automatically. One mark is awarded per fully correct question.</div></div>';
    view.innerHTML = html;
    bindStartButtons(view);
  }

  /* ───────── Landing page when there is no active attempt ───────── */
  function renderLanding(view, modelId) {
    var coll = collFor(modelId), ms = modelState(modelId);
    var latest = ms.attempts.length ? ms.attempts[ms.attempts.length - 1] : null;
    var html = '<div class="session-top">' +
        '<a class="back-link" href="#/exam">' + App.icon('arrowLeft', 16) + 'Final Exam Simulator</a>' +
        '<div class="eyebrow">' + (modelId === 'm2' ? 'Model 2 · Predicted practice exam — not official' : 'Model 1 · Teacher’s original exam') + '</div>' +
        '<h1>' + esc(coll.title) + '</h1>' +
        '<p class="page-lead">' + esc(coll.description) + '</p>' +
      '</div>' +
      (modelId === 'm2' ? '<div class="predicted-callout predicted-callout-lg"><strong>Practice prediction — not an official examination.</strong> ' + esc(coll.predictionNotice) + '</div>' : '') +
      '<section class="exam-landing-card">' +
        '<div class="exam-landing-grid">' +
          '<div><h2>Paper overview</h2><ul class="exam-structure-list">' + sectionChips(coll) + '</ul></div>' +
          '<div><h2>Instructions</h2><ul class="instruction-list">' + coll.instructions.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          (modelId === 'm1' ? '<p class="muted small">' + esc(coll.coverNote) + '</p>' : '') + '</div>' +
        '</div>' +
        '<div class="exam-facts">' +
          '<div><strong>' + coll.questions.length + '</strong><span>questions</span></div>' +
          '<div><strong>' + coll.totalMarks + '</strong><span>marks</span></div>' +
          '<div><strong>' + coll.durationMin + ' min</strong><span>time limit</span></div>' +
          '<div><strong>1 mark</strong><span>per question</span></div>' +
        '</div>' +
        '<div class="summary-actions"><button type="button" class="btn btn-primary btn-lg" data-exam-start="' + modelId + '">' + App.icon('play', 18) + ' Start timed exam</button>' +
        '<a class="btn btn-secondary" href="#/exam">Back to simulator</a>' +
        (latest ? '<a class="btn btn-secondary" href="' + resultRoute(modelId, latest.attemptId) + '">View latest result</a>' : '') + '</div>' +
        '<p class="muted small">' + esc(coll.answerKeySource) + '</p>' +
        '<div class="card-downloads"><span class="downloads-label">Printable papers (practice offline)</span><div class="btn-row">' + App.downloads.buttons(modelId, { small: true }) + '</div></div>' +
      '</section>';
    view.innerHTML = html;
    bindStartButtons(view);
    App.util.scrollTop();
  }

  /* ───────── Taking the exam ───────── */
  function buildPalette(coll, active) {
    return coll.sections.map(function (sec, si) {
      var qs = coll.questions.map(function (q, idx) { return { q: q, idx: idx }; }).filter(function (x) { return x.q.sectionId === sec.id; });
      if (!qs.length) return '';
      return '<div class="palette-section">' +
        '<div class="palette-section-title"><span>Section ' + (si + 1) + ' · ' + esc(sec.title) + '</span><small>' + qs.length + ' Q</small></div>' +
        '<div class="palette-grid">' + qs.map(function (x) {
          return '<button type="button" class="palette-btn" data-palette-idx="' + x.idx + '" aria-label="Go to question ' + (x.idx + 1) + '">' + (x.idx + 1) + '</button>';
        }).join('') + '</div>' +
      '</div>';
    }).join('');
  }

  function renderExamSession(view, modelId, active) {
    stopTimer();
    var coll = collFor(modelId);
    var total = coll.questions.length;
    if (active.index == null || active.index < 0) active.index = 0;
    if (active.index >= total) active.index = total - 1;
    var idx = active.index;
    var q = coll.questions[idx];
    var secIndex = coll.sections.findIndex(function (s) { return s.id === q.sectionId; });
    var sec = coll.sections[secIndex] || { label: '', title: '', instruction: '' };
    var response = active.responses[q.id] != null ? active.responses[q.id] : emptyResponse(q);
    var flagged = !!(active.flags && active.flags[q.id]);
    var isLast = idx === total - 1;

    var html = '<div class="exam-shell">' +
      '<div class="session-top exam-session-top">' +
        '<a class="back-link" href="#/exam">' + App.icon('arrowLeft', 16) + 'Final Exam Simulator</a>' +
        '<div class="session-title-row"><div><div class="eyebrow">' + (modelId === 'm2' ? 'Model 2 · Predicted practice exam — not official' : 'Model 1 · Teacher’s original final exam') + ' · ' + coll.durationMin + ' minutes</div>' +
        '<h1 class="session-title">' + esc(coll.title) + '</h1></div>' +
        '<div class="exam-attempt-id">Attempt started ' + esc(App.util.formatDate(active.startedAt, true)) + '</div></div>' +
      '</div>' +
      '<div class="exam-toolbar" role="region" aria-label="Exam controls">' +
        '<div class="exam-toolbar-left">' +
          '<div class="exam-timer" id="exam-timer"><span class="timer-label">Time remaining</span><strong data-exam-timer>--:--</strong></div>' +
          '<div class="exam-counts"><span><strong data-exam-answered>0</strong> answered</span><span><strong data-exam-unanswered>0</strong> unanswered</span><span><strong data-exam-flagged-count>0</strong> flagged</span></div>' +
        '</div>' +
        '<div class="exam-toolbar-right">' +
          '<button type="button" class="btn btn-secondary" id="exam-flag" aria-pressed="' + flagged + '">' + App.icon('flag', 16) + '<span data-flag-label>' + (flagged ? 'Flagged' : 'Flag for review') + '</span></button>' +
          '<button type="button" class="btn btn-danger" id="exam-submit">' + App.icon('check', 16) + ' Submit Exam</button>' +
        '</div>' +
      '</div>' +
      '<div class="exam-layout">' +
        '<section class="exam-question-col" aria-label="Current question">' +
          '<article class="q-card exam-q-card" id="exam-question-card">' +
            '<div class="q-card-top">' +
              '<div class="q-index-badge">' + (idx + 1) + '</div>' +
              '<div class="q-card-meta"><div class="eyebrow">Question ' + (idx + 1) + ' of ' + total + ' · Section ' + (secIndex + 1) + ' of ' + coll.sections.length + '</div>' +
              '<h2 class="exam-section-title">' + esc(sec.label ? sec.label + ' · ' : '') + esc(sec.title) + '</h2>' +
              (sec.instruction ? '<p class="exam-section-instruction">' + esc(sec.instruction) + '</p>' : '') +
              '<div class="tag-row">' + Render.chapterBadge(q.chapter) + (q.topic ? '<span class="tag">' + esc(q.topic) + '</span>' : '') + (q.format ? '<span class="tag tag-soft">' + esc(q.format) + '</span>' : '') + (modelId === 'm2' ? '<span class="tag tag-warn">Prediction</span>' : '') + '</div></div>' +
            '</div>' +
            '<div class="q-text">' + App.rich(q.text) + '</div>' +
            Render.diagram(q) +
            '<div class="answer-area" id="answer-area">' + Render.answerArea(q, response, { name: 'exam-' + idx, disabled: false }) + '</div>' +
            '<div class="exam-q-footer">' +
              '<button type="button" class="btn btn-secondary" id="exam-prev"' + (idx === 0 ? ' disabled' : '') + '>' + App.icon('arrowLeft', 16) + ' Previous</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" id="exam-clear">Clear answer</button>' +
              (isLast
                ? '<button type="button" class="btn btn-primary" id="exam-review-submit">Review &amp; submit ' + App.icon('check', 16) + '</button>'
                : '<button type="button" class="btn btn-primary" id="exam-next">Next ' + App.icon('arrowRight', 16) + '</button>') +
            '</div>' +
          '</article>' +
          '<p class="session-footnote">' + App.icon('clock', 14) + 'Answers are saved automatically. No hints or solutions are shown during the exam. Questions flagged for review can be revisited from the navigator.</p>' +
        '</section>' +
        '<aside class="exam-palette" aria-label="Question navigator">' +
          '<div class="palette-head"><h2>Question navigator</h2><span>' + total + ' questions</span></div>' +
          '<div class="palette-scroll">' + buildPalette(coll, active) + '</div>' +
          '<div class="palette-legend"><span><i class="leg leg-current"></i>Current</span><span><i class="leg leg-answered"></i>Answered</span><span><i class="leg leg-unanswered"></i>Unanswered</span><span><i class="leg leg-flagged"></i>Flagged</span></div>' +
        '</aside>' +
      '</div>' +
    '</div>';

    view.innerHTML = html;
    var area = view.querySelector('#answer-area');
    var flagBtn = view.querySelector('#exam-flag');
    var clearBtn = view.querySelector('#exam-clear');

    function timerText(remainingSec) {
      remainingSec = Math.max(0, Math.ceil(remainingSec));
      var h = Math.floor(remainingSec / 3600), m = Math.floor((remainingSec % 3600) / 60), s = remainingSec % 60;
      if (h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function updateChrome() {
      var answered = 0, flaggedCount = 0;
      coll.questions.forEach(function (qq) {
        var r = active.responses[qq.id];
        if (App.math.isAnyResponse(qq, r)) answered++;
        if (active.flags && active.flags[qq.id]) flaggedCount++;
      });
      view.querySelectorAll('[data-exam-answered]').forEach(function (n) { n.textContent = answered; });
      view.querySelectorAll('[data-exam-unanswered]').forEach(function (n) { n.textContent = total - answered; });
      view.querySelectorAll('[data-exam-flagged-count]').forEach(function (n) { n.textContent = flaggedCount; });
      view.querySelectorAll('[data-palette-idx]').forEach(function (b) {
        var i = Number(b.getAttribute('data-palette-idx'));
        var qq = coll.questions[i];
        var r = active.responses[qq.id];
        b.classList.toggle('is-current', i === idx);
        b.classList.toggle('is-answered', App.math.isAnyResponse(qq, r));
        b.classList.toggle('is-flagged', !!(active.flags && active.flags[qq.id]));
        if (i === idx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      var isFlagged = !!(active.flags && active.flags[q.id]);
      if (flagBtn) {
        flagBtn.setAttribute('aria-pressed', String(isFlagged));
        flagBtn.classList.toggle('is-active', isFlagged);
        var lab = flagBtn.querySelector('[data-flag-label]');
        if (lab) lab.textContent = isFlagged ? 'Flagged' : 'Flag for review';
      }
    }

    function syncAreaVisual() {
      area.querySelectorAll('.choice').forEach(function (label) {
        var inp = label.querySelector('input[type="radio"]');
        label.classList.toggle('is-selected', !!(inp && inp.checked));
      });
    }

    function saveCurrent() {
      var resp = Render.collectResponse(q, area);
      active.responses[q.id] = resp;
      active.updatedAt = Date.now();
      App.storage.save();
      return resp;
    }

    function onAnswerChange() {
      saveCurrent();
      syncAreaVisual();
      updateChrome();
    }
    area.addEventListener('input', onAnswerChange);
    area.addEventListener('change', onAnswerChange);

    function goTo(newIndex) {
      saveCurrent();
      active.index = newIndex;
      active.updatedAt = Date.now();
      App.storage.save();
      renderExamSession(view, modelId, active);
      App.util.scrollTop();
    }

    view.querySelectorAll('[data-palette-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () { goTo(Number(btn.getAttribute('data-palette-idx'))); });
    });
    var prevBtn = view.querySelector('#exam-prev');
    if (prevBtn) prevBtn.addEventListener('click', function () { if (active.index > 0) goTo(active.index - 1); });
    var nextBtn = view.querySelector('#exam-next');
    if (nextBtn) nextBtn.addEventListener('click', function () { if (active.index < total - 1) goTo(active.index + 1); });
    var reviewSubmit = view.querySelector('#exam-review-submit');
    if (reviewSubmit) reviewSubmit.addEventListener('click', openSubmitConfirm);

    if (flagBtn) flagBtn.addEventListener('click', function () {
      saveCurrent();
      if (!active.flags) active.flags = {};
      active.flags[q.id] = !active.flags[q.id];
      active.updatedAt = Date.now();
      App.storage.save();
      updateChrome();
    });

    if (clearBtn) clearBtn.addEventListener('click', function () {
      active.responses[q.id] = emptyResponse(q);
      active.updatedAt = Date.now();
      App.storage.save();
      renderExamSession(view, modelId, active);
    });

    var submitBtn = view.querySelector('#exam-submit');
    if (submitBtn) submitBtn.addEventListener('click', openSubmitConfirm);

    function openSubmitConfirm() {
      saveCurrent();
      var answered = 0, flagged = 0;
      coll.questions.forEach(function (qq) {
        if (App.math.isAnyResponse(qq, active.responses[qq.id])) answered++;
        if (active.flags && active.flags[qq.id]) flagged++;
      });
      var unanswered = total - answered;
      var remainingSec = Math.max(0, Math.ceil((active.endsAt - Date.now()) / 1000));
      var body = '<div class="confirm-stats">' +
          '<div><strong>' + answered + '</strong><span>answered</span></div>' +
          '<div class="' + (unanswered ? 'text-danger' : '') + '"><strong>' + unanswered + '</strong><span>unanswered</span></div>' +
          '<div><strong>' + flagged + '</strong><span>flagged</span></div>' +
          '<div><strong>' + timerText(remainingSec) + '</strong><span>remaining</span></div>' +
        '</div>' +
        '<p>' + (unanswered ? '<strong>' + unanswered + ' question' + (unanswered === 1 ? ' is' : 's are') + ' still unanswered.</strong> Unanswered questions score zero.' : 'All questions have an answer entered.') + '</p>' +
        '<p class="muted">Once submitted, your answers are locked and the score, correct answers and full solutions are shown. Mistakes are recorded for answered questions that are incorrect; unanswered questions are not recorded as mistakes.</p>';
      App.ui.confirm({
        title: 'Submit ' + coll.title + '?', bodyHTML: body, confirmLabel: 'Submit exam', danger: true, cancelLabel: 'Keep working'
      }).then(function (ok) {
        if (!ok) return;
        submitExam(modelId, active, false);
      });
    }

    // countdown timer
    function tick() {
      var remaining = (active.endsAt - Date.now()) / 1000;
      var nodes = view.querySelectorAll('[data-exam-timer]');
      nodes.forEach(function (n) { n.textContent = timerText(remaining); });
      var timerBox = view.querySelector('#exam-timer');
      if (timerBox) {
        timerBox.classList.toggle('is-warning', remaining <= 300 && remaining > 60);
        timerBox.classList.toggle('is-critical', remaining <= 60);
      }
      if (remaining <= 0 && !active.completed) {
        stopTimer();
        submitExam(modelId, active, true);
      }
    }
    tick();
    App.exam._timer = setInterval(tick, 500);

    updateChrome();
    syncAreaVisual();
  }

  /* ───────── Submit + score + store ───────── */
  function submitExam(modelId, active, auto) {
    if (!active || active.completed) return null;
    stopTimer();
    var coll = collFor(modelId), ms = modelState(modelId);
    var now = Date.now();
    active.completed = true;
    active.submittedAt = now;
    active.autoSubmitted = !!auto;
    active.updatedAt = now;
    var results = {};
    var sectionMap = {};
    coll.sections.forEach(function (s) {
      sectionMap[s.id] = { id: s.id, label: s.label || '', title: s.title, range: s.range || '', total: 0, correct: 0, answered: 0 };
    });
    var chapterMap = {};
    var correct = 0, incorrect = 0, unanswered = 0, answeredCount = 0;
    coll.questions.forEach(function (q) {
      var resp = active.responses[q.id] != null ? active.responses[q.id] : emptyResponse(q);
      var answered = App.math.isAnyResponse(q, resp);
      var g = App.math.gradeQuestion(q, resp);
      var isCorrect = answered && g.correct === true;
      var status = !answered ? 'unanswered' : (isCorrect ? 'correct' : 'incorrect');
      if (status === 'correct') correct++;
      else if (status === 'incorrect') {
        incorrect++;
        App.mistakes.recordFromExam(q, coll, resp, { attemptId: active.attemptId, auto: !!auto });
      } else unanswered++;
      if (answered) {
        answeredCount++;
        App.storage.addEvent({ key: Cat.questionKey(modelId, q.id), activityId: modelId, activityType: 'exam', qid: q.id, correct: isCorrect });
      }
      results[q.id] = { status: status, correct: isCorrect, answered: answered };
      var sec = sectionMap[q.sectionId];
      if (sec) { sec.total++; if (isCorrect) sec.correct++; if (answered) sec.answered++; }
      if (!chapterMap[q.chapter]) chapterMap[q.chapter] = { chapter: q.chapter, name: chapterName(q.chapter), total: 0, correct: 0, answered: 0 };
      var ch = chapterMap[q.chapter];
      ch.total++; if (isCorrect) ch.correct++; if (answered) ch.answered++;
    });
    var total = coll.questions.length;
    var attempt = {
      attemptId: active.attemptId, modelId: modelId,
      startedAt: active.startedAt, submittedAt: now,
      timeTakenSec: Math.max(0, Math.min(coll.durationMin * 60, Math.round((now - active.startedAt) / 1000))),
      durationMin: coll.durationMin, autoSubmitted: !!auto,
      flagged: Object.keys(active.flags || {}).filter(function (k) { return active.flags[k]; }),
      total: total, maxScore: coll.totalMarks, score: correct,
      answered: answeredCount, correct: correct, incorrect: incorrect, unanswered: unanswered,
      percentage: total ? (correct / total) * 100 : 0,
      sectionStats: coll.sections.map(function (s) { return sectionMap[s.id]; }).filter(function (s) { return s && s.total > 0; }),
      chapterStats: Object.keys(chapterMap).map(function (k) { return chapterMap[k]; }).sort(function (a, b) { return a.chapter - b.chapter; }),
      responses: deepCopy(active.responses), results: results
    };
    ms.attempts.push(attempt);
    ms.active = null;
    App.storage.save();
    if (App.nav && App.nav.refreshBadges) App.nav.refreshBadges();
    App.nav.go(resultRoute(modelId, attempt.attemptId));
    if (auto) App.ui.toast('Time expired — your exam was submitted automatically.', 'default');
    return attempt;
  }

  function renderExamRoute(view, modelId) {
    var coll = collFor(modelId);
    if (!coll) { App.nav.notFound(); return; }
    var ms = modelState(modelId);
    var active = ms.active;
    if (active && !active.completed) {
      if (Date.now() >= active.endsAt) {
        submitExam(modelId, active, true);
        return;
      }
      renderExamSession(view, modelId, active);
      return;
    }
    if (active && active.completed) {
      // Older records may keep a completed active pointer; send it to results or clear.
      var existing = ms.attempts.find(function (a) { return a.attemptId === active.attemptId; });
      ms.active = null; App.storage.save();
      if (existing) { App.nav.go(resultRoute(modelId, existing.attemptId)); return; }
    }
    renderLanding(view, modelId);
  }

  /* ───────── Results page ───────── */
  function perfBar(percent) {
    return '<div class="perf-bar"><span style="width:' + Math.max(0, Math.min(100, Math.round(percent))) + '%"></span></div>';
  }
  function statusLabelFor(status) {
    if (status === 'correct') return 'Correct';
    if (status === 'incorrect') return 'Incorrect';
    return 'Unanswered';
  }

  function resultsHTML(coll, attempt, modelIdArg) {
    var modelId = modelIdArg || attempt.modelId || coll.id;
    var isM2 = modelId === 'm2';
    var pct = Math.round(attempt.percentage);
    var resultFor = function (q) { return attempt.results[q.id] || { status: 'unanswered', answered: false }; };
    var counts = { correct: attempt.correct, incorrect: attempt.incorrect, unanswered: attempt.unanswered, flagged: attempt.flagged.length };
    var headingMsg = pct >= 85 ? 'Excellent command of this paper.' : (pct >= 70 ? 'A solid result with targeted gaps to close.' : (pct >= 50 ? 'The foundation is there — review the misses carefully.' : 'Use the full review below before your next attempt.'));

    var html = '<div class="session-top">' +
        '<a class="back-link" href="#/exam">' + App.icon('arrowLeft', 16) + 'Final Exam Simulator</a>' +
        '<div class="eyebrow">' + (isM2 ? 'Model 2 · Predicted practice exam — not official' : 'Model 1 · Teacher’s original exam') + ' · Results</div>' +
        '<h1>' + esc(coll.title) + ' · Results</h1>' +
        '<p class="page-lead">' + esc(coll.subtitle) + ' · Submitted ' + esc(App.util.formatDate(attempt.submittedAt, true)) + (attempt.autoSubmitted ? ' · auto-submitted when time expired' : '') + '</p>' +
      '</div>' +
      (isM2 ? '<div class="predicted-callout"><strong>Practice prediction — not official.</strong> This result is for practice only and does not predict a guaranteed score on the real final.</div>' : '') +
      '<section class="result-hero">' +
        '<div class="result-score-block">' +
          '<div class="eyebrow">Final score</div>' +
          '<div class="result-score-line"><strong>' + attempt.score + '</strong><span>/ ' + attempt.total + '</span><em>' + pct + '%</em></div>' +
          perfBar(attempt.percentage) +
          '<p class="result-message">' + esc(headingMsg) + '</p>' +
        '</div>' +
        '<div class="result-stat-grid">' +
          '<div class="result-stat stat-correct"><span>Correct</span><strong>' + attempt.correct + '</strong></div>' +
          '<div class="result-stat stat-wrong"><span>Incorrect</span><strong>' + attempt.incorrect + '</strong></div>' +
          '<div class="result-stat stat-skipped"><span>Unanswered</span><strong>' + attempt.unanswered + '</strong></div>' +
          '<div class="result-stat"><span>Time used</span><strong>' + esc(App.util.formatDuration(attempt.timeTakenSec)) + '</strong><small>of ' + coll.durationMin + ' min</small></div>' +
          '<div class="result-stat"><span>Answered</span><strong>' + attempt.answered + ' / ' + attempt.total + '</strong></div>' +
          '<div class="result-stat"><span>Recorded in Mistakes</span><strong>' + attempt.incorrect + '</strong><small>incorrect answered questions</small></div>' +
        '</div>' +
      '</section>' +
      '<div class="result-breakdown-grid">' +
        '<section class="result-panel"><div class="eyebrow">Performance by section</div><h2>Section breakdown</h2>' +
          '<div class="perf-list">' + attempt.sectionStats.map(function (s) {
            var p = s.total ? (s.correct / s.total) * 100 : 0;
            return '<div class="perf-row"><div class="perf-row-head"><span><strong>' + esc((s.label ? s.label + ' · ' : '') + s.title) + '</strong><small>' + s.correct + ' / ' + s.total + ' correct · ' + s.answered + ' answered</small></span><em>' + Math.round(p) + '%</em></div>' + perfBar(p) + '</div>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="result-panel"><div class="eyebrow">Performance by chapter</div><h2>Chapter breakdown</h2>' +
          '<div class="perf-list">' + attempt.chapterStats.map(function (ch) {
            var p = ch.total ? (ch.correct / ch.total) * 100 : 0;
            return '<div class="perf-row"><div class="perf-row-head"><span><strong>' + esc(ch.name) + '</strong><small>' + ch.correct + ' / ' + ch.total + ' correct</small></span><em>' + Math.round(p) + '%</em></div>' + perfBar(p) + '</div>';
          }).join('') + '</div>' +
        '</section>' +
      '</div>' +
      '<div class="result-actions-bar">' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-primary" data-exam-start="' + modelId + '">' + App.icon('refresh', 16) + ' Retake ' + coll.shortTitle + '</button>' +
          '<a class="btn btn-secondary" href="#/mistakes">Review mistakes</a>' +
          '<a class="btn btn-secondary" href="#/exam">All attempts</a>' +
        '</div>' +
        '<div class="btn-row">' + App.downloads.buttons(modelId, { small: true }) + '</div>' +
      '</div>' +
      '<section class="review-section">' +
        '<div class="review-head"><div><div class="eyebrow">Detailed review</div><h2>Every question, answer &amp; solution</h2><p class="muted">Unanswered questions score zero and are not recorded as mistakes. Incorrect answered questions are saved in Mistakes Review. Written reasoning is not auto-graded.</p></div>' +
          '<div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" data-result-open="all">Expand shown</button><button type="button" class="btn btn-secondary btn-sm" data-result-open="none">Collapse all</button></div></div>' +
        '<div class="review-filters" role="group" aria-label="Filter reviewed questions">' +
          '<button type="button" class="filter-chip is-active" data-result-filter="all">All <span>' + attempt.total + '</span></button>' +
          '<button type="button" class="filter-chip" data-result-filter="incorrect">Incorrect <span>' + counts.incorrect + '</span></button>' +
          '<button type="button" class="filter-chip" data-result-filter="unanswered">Unanswered <span>' + counts.unanswered + '</span></button>' +
          '<button type="button" class="filter-chip" data-result-filter="correct">Correct <span>' + counts.correct + '</span></button>' +
          '<button type="button" class="filter-chip" data-result-filter="flagged">Flagged <span>' + counts.flagged + '</span></button>' +
        '</div>' +
        '<div class="review-list" id="result-review-list">' +
          coll.questions.map(function (q, i) {
            var r = resultFor(q);
            var resp = attempt.responses[q.id] != null ? attempt.responses[q.id] : emptyResponse(q);
            var stLabel = statusLabelFor(r.status);
            var flagged = attempt.flagged.indexOf(q.id) !== -1;
            var tone = r.status === 'correct' ? 'correct' : (r.status === 'incorrect' ? 'incorrect' : 'manual');
            var iconName = r.status === 'correct' ? 'check' : (r.status === 'incorrect' ? 'close' : 'clock');
            return '<details class="review-item result-review-item review-' + (r.status === 'correct' ? 'correct' : (r.status === 'incorrect' ? 'wrong' : 'skipped')) + '" data-result-status="' + r.status + '" data-result-flag="' + (flagged ? '1' : '0') + '">' +
              '<summary class="review-summary"><span class="review-num">Q' + (i + 1) + '</span><span class="review-title">' + App.rich(q.text) + '</span>' + (flagged ? '<span class="review-flag">' + App.icon('flag', 14) + 'Flagged</span>' : '') + '<span class="review-status">' + App.icon(iconName, 16) + esc(stLabel) + '</span></summary>' +
              '<div class="review-body">' +
                '<div class="review-tags">' + Render.tags(q) + '<span class="tag">' + esc(q.format || '') + '</span>' + '</div>' +
                Render.diagram(q) +
                Render.solutionPanel(q, { heading: stLabel, tone: tone, userResponse: resp, showUser: true }) +
              '</div>' +
            '</details>';
          }).join('') +
        '</div>' +
      '</section>';
    return html;
  }

  function bindResults(view, coll, attempt) {
    bindStartButtons(view);
    var list = view.querySelector('#result-review-list');
    var items = Array.prototype.slice.call(view.querySelectorAll('.result-review-item'));
    var filterBtns = view.querySelectorAll('[data-result-filter]');
    var currentFilter = 'all';

    function matches(item, filter) {
      if (filter === 'all') return true;
      if (filter === 'flagged') return item.getAttribute('data-result-flag') === '1';
      return item.getAttribute('data-result-status') === filter;
    }
    function applyFilter(filter) {
      currentFilter = filter;
      filterBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-result-filter') === filter); });
      var problemOpenCount = 0;
      items.forEach(function (it) {
        var show = matches(it, filter);
        it.hidden = !show;
        it.open = false;
        if (show && filter === 'all') {
          var st = it.getAttribute('data-result-status');
          if (st !== 'correct' && problemOpenCount < 2) { it.open = true; problemOpenCount++; }
        } else if (show && (filter === 'incorrect' || filter === 'unanswered' || filter === 'flagged')) {
          if (filter === 'flagged' || filter === 'unanswered' || filter === 'incorrect') it.open = true;
        } else if (show && filter === 'correct') {
          it.open = false;
        }
      });
    }
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () { applyFilter(btn.getAttribute('data-result-filter')); });
    });
    view.querySelectorAll('[data-result-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('data-result-open') === 'all';
        items.forEach(function (it) { if (!it.hidden) it.open = open; });
      });
    });
    // open the first two problem questions by default
    applyFilter('all');
  }

  function renderResults(view, modelId, attemptId) {
    var coll = collFor(modelId);
    var ms = modelState(modelId);
    if (!coll) { App.nav.notFound(); return; }
    var attempt = ms.attempts.find(function (a) { return a.attemptId === attemptId; });
    if (!attempt) {
      view.innerHTML = '<div class="session-top"><a class="back-link" href="#/exam">' + App.icon('arrowLeft', 16) + 'Final Exam Simulator</a><div class="eyebrow">Results not found</div><h1>This attempt could not be found</h1><p class="page-lead">It may belong to a different browser profile or the saved data was reset.</p></div><div class="btn-row"><a class="btn btn-primary" href="#/exam">Back to Final Exam Simulator</a></div>';
      App.util.scrollTop();
      return;
    }
    view.innerHTML = resultsHTML(coll, attempt, modelId);
    bindResults(view, coll, attempt);
    App.util.scrollTop();
  }

  App.exam = {
    renderHub: renderHub,
    renderExamRoute: renderExamRoute,
    renderResults: renderResults,
    startExam: startExam,
    startWithConfirm: startWithConfirm,
    submitExam: submitExam,
    stopTimer: stopTimer,
    collFor: collFor,
    modelState: modelState,
    resultRoute: resultRoute,
    _timer: null
  };
})();
