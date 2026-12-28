/* INDEPENDENT TEST MODE — Test Quizzes, Test SAAT and the shared engine used by
   Mistakes Review retries.
   Exact attempt rule for auto-graded questions:
     • correct 1st try  → correct on first attempt, no mistake
     • wrong 1st try    → relevant hint + concept, retry; NOT recorded as a mistake
     • correct 2nd try  → counted correct after hint, NOT a mistake
     • wrong 2nd try    → incorrect; correct answer + full solution; recorded as a mistake
   Written-response questions are self-marked honestly against the model solution. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var Cat = App.catalog;
  var Render = App.render;

  function S() { return App.storage.getState(); }
  function testStoreFor(kind) { var s = S(); return kind === 'saat' ? s.tests.saat : s.tests.quizzes; }
  function ensureRec(kind, id) {
    var store = testStoreFor(kind);
    if (!store[id]) store[id] = { attempts: [], active: null };
    if (!Array.isArray(store[id].attempts)) store[id].attempts = [];
    return store[id];
  }
  function routeFor(kind, id) { return (kind === 'saat' ? '#/test-saat/' : '#/test-quiz/') + id; }
  function hubRoute(kind) { return kind === 'saat' ? '#/test-saat' : '#/test-quizzes'; }

  function createAttempt() {
    var now = Date.now();
    return {
      attemptId: App.util.uid('ta'), startedAt: now, updatedAt: now,
      index: 0, states: {}, drafts: {}, hintsUsed: 0, completed: false, completedAt: null
    };
  }
  function startTest(entry) {
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, entry.collection.id);
    rec.active = createAttempt();
    App.storage.save();
    return rec.active;
  }
  function ensureTestActive(entry) {
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var rec = ensureRec(kind, entry.collection.id);
    if (!rec.active) startTest(entry);
    return rec.active;
  }

  function isFinal(st) {
    return !!(st && (st.status === 'correct-first' || st.status === 'correct-second' || st.status === 'incorrect'));
  }
  function countStates(active) {
    var first = 0, second = 0, incorrect = 0, pending = 0, resolved = 0, manual = 0;
    Object.keys(active.states || {}).forEach(function (k) {
      var st = active.states[k];
      if (st.status === 'correct-first') { first++; resolved++; if (st.selfMarked) manual++; }
      else if (st.status === 'correct-second') { second++; resolved++; }
      else if (st.status === 'incorrect') { incorrect++; resolved++; if (st.selfMarked) manual++; }
      else pending++;
    });
    return { first: first, second: second, incorrect: incorrect, pending: pending, resolved: resolved, manual: manual };
  }

  /* ───────── Shared form validation ───────── */
  function validateResponse(q, resp) {
    if (q.type === 'mcq' || q.type === 'tf') {
      if (!resp) return 'Choose an answer before submitting.';
      return '';
    }
    if (q.type === 'short') {
      if (!resp.value || !resp.value.trim()) return 'Enter your answer before submitting.';
      return '';
    }
    if (q.type === 'multi') {
      var missing = (q.fields || []).filter(function (f) { return !resp.fields[f.id] || !String(resp.fields[f.id]).trim(); });
      if (missing.length) return 'Complete every answer box before submitting.';
      return '';
    }
    if (q.type === 'work') {
      if (!resp.text || !resp.text.trim()) return 'Write your response before submitting.';
      return '';
    }
    return '';
  }

  /* ───────── Generic independent-session engine (used by Tests and Mistakes retry) ───────── */
  function stopTimer() {
    if (App.test && App.test._timer) { clearInterval(App.test._timer); App.test._timer = null; }
  }
  function startTimer(startedAt) {
    stopTimer();
    function tick() {
      var nodes = document.querySelectorAll('[data-elapsed]');
      if (!nodes.length) return;
      var txt = App.util.formatDuration(Math.max(0, (Date.now() - startedAt) / 1000));
      nodes.forEach(function (n) { n.textContent = txt; });
    }
    tick();
    App.test._timer = setInterval(tick, 1000);
  }

  function renderGenericSummary(view, cfg) {
    stopTimer();
    view.innerHTML = cfg.summaryHTML(cfg.active);
    cfg.bindSummary(view, cfg);
    App.util.scrollTop();
  }

  function genericHint(cfg, item, st) {
    if (typeof cfg.onFirstWrong === 'function') cfg.onFirstWrong(item, st, cfg.active);
  }

  function finishGeneric(cfg) {
    var active = cfg.active;
    active.completed = true;
    active.completedAt = Date.now();
    active.updatedAt = active.completedAt;
    active.drafts = {};
    if (typeof cfg.onFinish === 'function') cfg.onFinish(active);
    App.storage.save();
  }

  function renderGeneric(view, cfg) {
    stopTimer();
    var active = cfg.active, items = cfg.items, total = items.length;
    if (active.completed) { renderGenericSummary(view, cfg); return; }
    if (!active.states) active.states = {};
    if (!active.drafts) active.drafts = {};
    if (active.index == null || active.index < 0) active.index = 0;
    if (active.index >= total) active.index = total - 1;
    var item = items[active.index], q = item.q, key = item.key;
    var st = active.states[key] || null;
    var final = isFinal(st);
    var manualReview = !!(st && st.status === 'manual-review');
    var pending = !!(st && st.status === 'pending');
    var locked = final || manualReview;
    var tries = st && st.tries ? st.tries : [];
    var lastTry = tries.length ? tries[tries.length - 1] : null;
    var response = locked && lastTry ? lastTry.response : ((active.drafts[key] != null) ? active.drafts[key] : (lastTry ? lastTry.response : null));
    var counts = countStates(active);
    var isLast = active.index === total - 1;
    var section = (item.entry.collection.sections || []).find(function (s) { return s.id === q.sectionId; });
    var grade = null;
    if (final && lastTry) {
      var g = App.math.gradeQuestion(q, lastTry.response);
      if (st.selfMarked || st.status === 'incorrect') grade = g;
    }

    var feedback = '';
    if (pending) {
      feedback = '<div id="feedback-region" aria-live="polite">' +
        '<div class="hint-box hint-test">' +
          '<div class="hint-head">' + App.icon('lightbulb', 18) + '<span>First attempt not correct — hint</span></div>' +
          '<p>' + App.rich(q.hint) + '</p>' +
          '<div class="hint-concept"><strong>Relevant concept:</strong> ' + esc(q.topic || 'Chapter ' + q.chapter) +
            (q.ruleIds && q.ruleIds.length ? ' · <strong>Rule to review:</strong> ' + q.ruleIds.map(function (id) { var r = Cat.rule(id); return r ? esc(r.name) : ''; }).filter(Boolean).join('; ') : '') +
          '</div>' +
          '<div class="hint-reassure">The answer is not revealed yet. Try again; this question is not recorded as a mistake unless the second attempt is also incorrect.</div>' +
        '</div>' +
      '</div>';
    } else if (manualReview) {
      feedback = '<div id="feedback-region" aria-live="polite">' +
        Render.solutionPanel(q, { heading: 'Compare your work with the model solution', tone: 'manual', userResponse: lastTry.response, showUser: true }) +
        '<div class="self-mark"><div class="self-mark-prompt"><strong>Self-mark this written response</strong><span>Written reasoning cannot be auto-graded. Marking is honest and final for this attempt.</span></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-self-mark="correct">' + App.icon('check', 16) + ' I solved it correctly</button><button type="button" class="btn btn-secondary" data-self-mark="incorrect">I need to review this</button></div></div>' +
      '</div>';
    } else if (final) {
      var banner = '';
      if (st.status === 'correct-first' && !st.selfMarked) {
        banner = '<div class="result-banner result-correct">' + App.icon('check', 20) + '<div><strong>Correct — first attempt.</strong><span>Well done. Continue when you are ready.</span></div></div>';
      } else if (st.status === 'correct-second') {
        banner = '<div class="result-banner result-correct">' + App.icon('check', 20) + '<div><strong>Correct on your second attempt.</strong><span>Counted as correct after a hint. It is not recorded as a mistake.</span></div></div>';
      } else if (st.status === 'correct-first' && st.selfMarked) {
        banner = '<div class="result-banner result-correct">' + App.icon('check', 20) + '<div><strong>Self-marked correct.</strong><span>Written-response question — your honest self-mark was recorded.</span></div></div>';
      }
      var panel = '';
      if (st.status === 'incorrect') {
        panel = Render.solutionPanel(q, { heading: st.selfMarked ? 'Self-marked: needs review — model solution' : 'Second attempt incorrect — answer and solution revealed', tone: 'incorrect', userResponse: lastTry.response, showUser: true });
      } else if (st.selfMarked) {
        panel = Render.solutionPanel(q, { heading: 'Model solution', tone: 'correct', userResponse: lastTry.response, showUser: true });
      }
      feedback = '<div id="feedback-region" aria-live="polite">' + banner + panel + '</div>';
    }

    var html = '<div class="session-top">' +
        '<a class="back-link" href="' + cfg.backHref + '">' + App.icon('arrowLeft', 16) + esc(cfg.backLabel) + '</a>' +
        '<div class="session-title-row">' +
          '<div><div class="eyebrow">' + esc(cfg.eyebrow(active, item)) + '</div>' +
          '<h1 class="session-title">' + esc(cfg.heading(item, active)) + '</h1></div>' +
          '<div class="session-progress-side"><div class="session-progress-label"><strong>' + (active.index + 1) + '</strong> / ' + total + '<small>questions</small></div>' +
          '<div class="session-clock" title="Time elapsed">' + App.icon('clock', 15) + '<span data-elapsed>' + App.util.formatDuration((Date.now() - active.startedAt) / 1000) + '</span></div></div>' +
        '</div>' +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (active.index + 1) + '" aria-label="Question progress"><span style="width:' + Math.round(((active.index + 1) / total) * 100) + '%"></span></div>' +
        '<div class="session-progress-meta"><span>' + esc(cfg.modeName) + ' · answers are hidden until submission</span><span>' + counts.resolved + ' of ' + total + ' resolved</span></div>' +
      '</div>' +
      '<article class="q-card" id="question-card">' +
        '<div class="q-card-top">' +
          '<div class="q-index-badge">' + (active.index + 1) + '</div>' +
          '<div class="q-card-meta"><div class="eyebrow">Question ' + (active.index + 1) + ' of ' + total + ' · ' + esc(q.format || 'Question') + (section && q._catalogType === 'saat' ? ' · ' + esc(section.label) : '') + '</div>' +
          '<div class="tag-row">' + Render.chapterBadge(q.chapter) + (q.topic ? '<span class="tag">' + esc(q.topic) + '</span>' : '') + (q.difficulty ? '<span class="tag tag-diff tag-' + esc(q.difficulty) + '">' + esc(q.difficulty) + '</span>' : '') + (q.type === 'work' ? '<span class="tag tag-soft">Self-marked written response</span>' : '') + '</div></div>' +
        '</div>' +
        '<div class="q-text">' + App.rich(q.text) + '</div>' +
        Render.diagram(q) +
        '<div class="answer-area" id="answer-area">' + Render.answerArea(q, response, { disabled: locked, grade: grade }) + '</div>' +
        '<div class="form-error" id="form-error" role="alert" hidden></div>' +
        feedback +
        '<div class="q-actions">' +
          (manualReview ? '<span class="action-note">Self-mark above to continue.</span>' :
            (final ? '<button type="button" class="btn btn-primary btn-lg" id="next-question">' + (isLast ? cfg.finishLabel : 'Next question') + ' ' + App.icon('arrowRight', 18) + '</button>' :
              '<button type="button" class="btn btn-primary btn-lg" id="submit-answer">' + App.icon('check', 18) + (pending ? ' Try again' : ' Submit answer') + '</button>' +
              (pending ? '<span class="action-note">Hint shown · second attempt remaining</span>' : '<span class="action-note">' + esc(cfg.modeHint || 'Your answer stays hidden until it is graded.') + '</span>'))) +
        '</div>' +
      '</article>' +
      '<p class="session-footnote">' + App.icon('clock', 14) + 'Progress and timer are saved automatically. You can leave and resume this attempt later.</p>';

    view.innerHTML = html;
    startTimer(active.startedAt);

    var area = view.querySelector('#answer-area');
    var errEl = view.querySelector('#form-error');
    function showError(msg) { if (errEl) { errEl.textContent = msg; errEl.hidden = false; } }
    function clearError() { if (errEl) { errEl.hidden = true; errEl.textContent = ''; } }
    function saveDraft() {
      if (locked) return;
      active.drafts[key] = Render.collectResponse(q, area);
      active.updatedAt = Date.now();
      App.storage.save();
    }
    area.addEventListener('input', saveDraft);
    area.addEventListener('change', saveDraft);

    var submitBtn = view.querySelector('#submit-answer');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        var resp = Render.collectResponse(q, area);
        var err = validateResponse(q, resp);
        if (err) { showError(err); return; }
        var now = Date.now();
        if (q.type === 'work') {
          active.states[key] = { status: 'manual-review', tries: [{ response: resp, attempt: 1, ts: now }], hintShown: false };
          delete active.drafts[key];
          active.updatedAt = now;
          App.storage.save();
          renderGeneric(view, cfg);
          var fb = view.querySelector('#feedback-region'); if (fb) fb.scrollIntoView({ block: 'nearest' });
          return;
        }
        var g = App.math.gradeQuestion(q, resp);
        if (!st) st = { status: 'pending', tries: [], hintShown: false };
        var attemptNo = st.tries.length + 1;
        if (g.correct) {
          st.tries.push({ response: resp, correct: true, attempt: attemptNo, ts: now });
          st.status = attemptNo === 1 ? 'correct-first' : 'correct-second';
          active.states[key] = st;
          delete active.drafts[key];
          active.updatedAt = now;
          if (typeof cfg.onCorrect === 'function') cfg.onCorrect(item, st, active, attemptNo === 2);
          App.storage.save();
          renderGeneric(view, cfg);
          var fb2 = view.querySelector('#feedback-region'); if (fb2) fb2.scrollIntoView({ block: 'nearest' });
        } else {
          st.tries.push({ response: resp, correct: false, attempt: attemptNo, ts: now });
          active.states[key] = st;
          if (attemptNo === 1) {
            st.status = 'pending';
            st.hintShown = true;
            active.drafts[key] = resp;
            active.updatedAt = now;
            active.hintsUsed = (active.hintsUsed || 0) + 1;
            App.storage.addHint();
            if (typeof cfg.onFirstWrong === 'function') cfg.onFirstWrong(item, st, active);
            App.storage.save();
            renderGeneric(view, cfg);
            var fb3 = view.querySelector('#feedback-region'); if (fb3) fb3.scrollIntoView({ block: 'nearest' });
          } else {
            st.status = 'incorrect';
            st.revealed = true;
            delete active.drafts[key];
            active.updatedAt = now;
            if (typeof cfg.onIncorrect === 'function') cfg.onIncorrect(item, st, active);
            App.storage.save();
            renderGeneric(view, cfg);
            var fb4 = view.querySelector('#feedback-region'); if (fb4) fb4.scrollIntoView({ block: 'nearest' });
          }
        }
      });
    }

    view.querySelectorAll('[data-self-mark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cur = active.states[key];
        if (!cur || cur.status !== 'manual-review') return;
        var correct = btn.getAttribute('data-self-mark') === 'correct';
        cur.selfMarked = true;
        cur.tries[0].correct = correct;
        cur.status = correct ? 'correct-first' : 'incorrect';
        active.updatedAt = Date.now();
        if (typeof cfg.onManualMark === 'function') cfg.onManualMark(item, cur, active, correct);
        App.storage.save();
        renderGeneric(view, cfg);
        var fb = view.querySelector('#feedback-region'); if (fb) fb.scrollIntoView({ block: 'nearest' });
      });
    });

    var nextBtn = view.querySelector('#next-question');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var cur = active.states[key];
        if (!cur || !isFinal(cur)) return;
        if (isLast) {
          finishGeneric(cfg);
          renderGenericSummary(view, cfg);
        } else {
          active.index += 1;
          active.updatedAt = Date.now();
          App.storage.save();
          renderGeneric(view, cfg);
          App.util.scrollTop();
        }
      });
    }
  }

  /* ───────── Test hub cards ───────── */
  function testStatusChip(rec) {
    if (rec && rec.active && !rec.active.completed) return '<span class="status-chip status-progress">In progress</span>';
    if (rec && rec.attempts && rec.attempts.length) {
      var best = Math.max.apply(null, rec.attempts.map(function (a) { return a.accuracy || 0; }));
      return '<span class="status-chip status-done">Completed · best ' + App.util.pct(best) + '% · ' + rec.attempts.length + ' attempt' + (rec.attempts.length === 1 ? '' : 's') + '</span>';
    }
    return '<span class="status-chip status-new">Not started</span>';
  }
  function testActionButtons(entry, rec) {
    var kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var route = routeFor(kind, entry.collection.id);
    var id = entry.collection.id;
    var html = '';
    if (rec && rec.active && !rec.active.completed) {
      html += '<a class="btn btn-primary" href="' + route + '">' + App.icon('play', 16) + ' Continue test · Q' + (rec.active.index + 1) + '</a>';
      html += '<button type="button" class="btn btn-secondary" data-test-restart="' + esc(id) + '" data-kind="' + kind + '">Start over</button>';
    } else if (rec && rec.active && rec.active.completed) {
      html += '<a class="btn btn-primary" href="' + route + '">' + App.icon('test', 16) + ' View results</a>';
      html += '<button type="button" class="btn btn-secondary" data-test-restart="' + esc(id) + '" data-kind="' + kind + '">Retake test</button>';
    } else {
      html += '<a class="btn btn-primary" href="' + route + '">' + App.icon('play', 16) + ' Start test</a>';
    }
    return html;
  }
  function testAssessmentCard(a) {
    var entry = { collection: a, catalogType: 'quiz' };
    var rec = ensureRec('quiz', a.id);
    var coverage = (a.coverage || []).map(function (c) { return '<span class="tag tag-soft">' + esc(c) + '</span>'; }).join('');
    return '<article class="assessment-card">' +
      '<div class="card-topline"><span class="eyebrow">Original assessment · Test mode</span>' + testStatusChip(rec) + '</div>' +
      '<h3 class="card-title">' + esc(a.title) + '</h3>' +
      '<p class="card-sub">' + esc(a.subtitle) + ' · ' + a.questions.length + ' questions</p>' +
      '<div class="tag-row">' + coverage + '<span class="tag">Chapter ' + a.chapter + '</span><span class="tag">Date ' + esc(a.date) + '</span></div>' +
      '<div class="card-actions">' + testActionButtons(entry, rec) + '</div>' +
      '<div class="card-downloads"><span class="downloads-label">Printable papers</span><div class="btn-row">' + App.downloads.buttons(a.id, { small: true }) + '</div></div>' +
    '</article>';
  }
  function testSaatCard(coll) {
    var entry = { collection: coll, catalogType: 'saat' };
    var rec = ensureRec('saat', coll.id);
    var sections = coll.sections.map(function (sec) {
      var n = coll.questions.filter(function (q) { return q.sectionId === sec.id; }).length;
      return '<li><span class="saat-sec-label">' + esc(sec.label) + '</span><span class="saat-sec-title">' + esc(sec.title) + '</span><span class="saat-sec-count">' + n + ' Q</span></li>';
    }).join('');
    return '<article class="assessment-card assessment-card-saat">' +
      '<div class="card-topline"><span class="eyebrow">Original SAAT · Test mode</span>' + testStatusChip(rec) + '</div>' +
      '<h3 class="card-title">' + esc(coll.title) + '</h3>' +
      '<p class="card-sub">' + esc(coll.subtitle) + ' · ' + coll.questions.length + ' questions</p>' +
      '<ul class="saat-section-list">' + sections + '</ul>' +
      '<p class="card-source">' + App.icon('learn', 15) + '<span>' + esc(coll.sourceFile) + ' · ' + esc(coll.pages) + '</span></p>' +
      '<div class="card-actions">' + testActionButtons(entry, rec) + '</div>' +
      '<div class="card-downloads"><span class="downloads-label">Printable papers</span><div class="btn-row">' + App.downloads.buttons(coll.id, { small: true }) + '</div></div>' +
    '</article>';
  }
  function bindTestHub(view) {
    view.querySelectorAll('[data-test-restart]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-test-restart');
        var kind = btn.getAttribute('data-kind');
        var entry = Cat.getCollection(id);
        var rec = ensureRec(kind, id);
        var active = rec.active && !rec.active.completed;
        App.ui.confirm({
          title: active ? 'Start this test over?' : 'Start a new test attempt?',
          message: active ? 'Your current test answers will be replaced. Previous completed attempts are kept.' : 'A fresh timed-practice attempt will begin. Previous attempts remain in your test history.',
          confirmLabel: active ? 'Start over' : 'Start new attempt'
        }).then(function (ok) {
          if (!ok) return;
          startTest(entry);
          App.nav.go(routeFor(kind, id));
        });
      });
    });
  }
  function renderQuizHub(view) {
    var chapters = [
      { n: 4, title: 'Chapter 4 · Trigonometric Functions', desc: 'Independent practice on angles, radians, triangles, laws and graphs.' },
      { n: 5, title: 'Chapter 5 · Trigonometric Identities and Equations', desc: 'Independent practice on identities and trigonometric equations.' },
      { n: 7, title: 'Chapter 7 · Conic Sections', desc: 'Independent practice on parabolas, circles, ellipses, hyperbolas and classification.' }
    ];
    var html = '<header class="page-head">' +
      '<div class="eyebrow">Test · Quizzes</div>' +
      '<h1>Test Quizzes</h1>' +
      '<p class="page-lead">Solve each original assessment independently. Your first wrong answer earns a relevant hint — not the answer. A second wrong answer reveals the solution and records the question in Mistakes Review.</p>' +
    '</header>' +
    '<div class="rule-strip">' +
      '<div class="rule-step"><span class="rule-step-n">1</span><div><strong>Correct on the first try</strong><span>Counts as correct. Move on.</span></div></div>' +
      '<div class="rule-step"><span class="rule-step-n">2</span><div><strong>Wrong first try</strong><span>Get a hint and another attempt. Not a mistake yet.</span></div></div>' +
      '<div class="rule-step"><span class="rule-step-n">3</span><div><strong>Wrong second try</strong><span>Solution revealed; recorded in Mistakes Review.</span></div></div>' +
    '</div>' +
    '<div class="notice notice-info">' + App.icon('learn', 18) + '<div><strong>Source note.</strong> All AssessG12.pdf supplies combined Chapter 4 and Chapter 5 lesson quizzes (Lessons 1–3), plus the chapter tests. These are the original papers; no separate lesson papers exist in the source.</div></div>';
    chapters.forEach(function (ch) {
      var items = App.data.assessments.filter(function (a) { return a.chapter === ch.n; });
      html += '<section class="hub-section"><div class="section-heading"><div><h2>' + esc(ch.title) + '</h2><p>' + esc(ch.desc) + '</p></div></div>' +
        '<div class="card-grid card-grid-2">' + items.map(testAssessmentCard).join('') + '</div></section>';
    });
    view.innerHTML = html;
    bindTestHub(view);
  }
  function renderSaatHub(view) {
    var html = '<header class="page-head">' +
      '<div class="eyebrow">Test · SAAT</div>' +
      '<h1>Test SAAT</h1>' +
      '<p class="page-lead">Use the original SAAT question banks for independent practice under the same two-attempt rule: first wrong answer earns a hint; second wrong answer reveals the worked solution and records a mistake.</p>' +
    '</header>' +
    '<div class="rule-strip">' +
      '<div class="rule-step"><span class="rule-step-n">1</span><div><strong>First wrong</strong><span>Hint + concept only. No answer revealed.</span></div></div>' +
      '<div class="rule-step"><span class="rule-step-n">2</span><div><strong>Correct on retry</strong><span>Counted correct after hint — not a mistake.</span></div></div>' +
      '<div class="rule-step"><span class="rule-step-n">3</span><div><strong>Second wrong</strong><span>Solution revealed and mistake recorded.</span></div></div>' +
    '</div>' +
    '<div class="notice notice-info">' + App.icon('learn', 18) + '<div><strong>63 original SAAT questions.</strong> Answers are not shown until you submit. Every question keeps its original choices, wording and (where present) diagram.</div></div>' +
    '<div class="card-grid card-grid-2 saat-grid">' + App.data.saat.map(testSaatCard).join('') + '</div>';
    view.innerHTML = html;
    bindTestHub(view);
  }

  /* ───────── Regular Test summary + review ───────── */
  function summaryFromStates(active) {
    var c = countStates(active);
    var total = (active._total || Object.keys(active.states || {}).length);
    return {
      total: total, correctFirst: c.first, correctAfterHint: c.second, incorrect: c.incorrect,
      accuracy: total ? (c.first + c.second) / total : 0,
      resolved: c.resolved, manual: c.manual,
      timeTakenSec: Math.max(0, Math.round(((active.completedAt || Date.now()) - active.startedAt) / 1000)),
      hintsUsed: active.hintsUsed || 0
    };
  }
  function buildTestAttempt(entry, active) {
    var coll = entry.collection, kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var st = summaryFromStates(active);
    var attempt = {
      attemptId: active.attemptId, startedAt: active.startedAt, completedAt: active.completedAt,
      timeTakenSec: st.timeTakenSec, total: coll.questions.length,
      correctFirst: st.correctFirst, correctAfterHint: st.correctAfterHint, incorrect: st.incorrect,
      accuracy: st.accuracy, hintsUsed: st.hintsUsed,
      states: JSON.parse(JSON.stringify(active.states || {}))
    };
    var rec = ensureRec(kind, coll.id);
    var idx = rec.attempts.findIndex(function (a) { return a.attemptId === attempt.attemptId; });
    if (idx === -1) rec.attempts.push(attempt); else rec.attempts[idx] = attempt;
  }

  function statusLabel(st) {
    if (!st) return 'Unanswered';
    if (st.status === 'correct-first') return st.selfMarked ? 'Self-marked correct' : 'Correct · first attempt';
    if (st.status === 'correct-second') return 'Correct after hint';
    if (st.status === 'incorrect') return st.selfMarked ? 'Self-marked · needs review' : 'Incorrect after two attempts';
    if (st.status === 'manual-review') return 'Awaiting self-mark';
    return 'In progress';
  }
  function attemptHistoryHTML(q, st) {
    if (!st || !st.tries || !st.tries.length) return '';
    var rows = st.tries.map(function (t, i) {
      var outcome = t.correct === true ? 'Correct' : (t.correct === false ? 'Incorrect' : 'Submitted');
      return '<li><span class="attempt-label">Attempt ' + (i + 1) + ' · ' + outcome + '</span><div class="attempt-answer">' + Render.userAnswerHTML(q, t.response) + '</div></li>';
    }).join('');
    return '<div class="attempt-history"><div class="solution-label">Attempt history</div><ol class="attempt-list">' + rows + '</ol></div>';
  }
  function reviewItemHTML(q, st, index) {
    var status = st ? st.status : 'unanswered';
    var ok = status === 'correct-first' || status === 'correct-second';
    var man = st && st.status === 'manual-review';
    var tone = ok ? 'correct' : (st && st.selfMarked && ok ? 'correct' : (status === 'incorrect' ? 'incorrect' : 'manual'));
    var heading = statusLabel(st);
    var open = !ok ? ' open' : '';
    var panel = '';
    if (ok && !st.selfMarked) {
      panel = ''; // correct on first try or after hint: show just the brief result, full solution in details for review
      panel = '<div class="review-correct-note">' + App.icon('check', 18) + '<span>' + esc(heading) + '. Full solution is shown below for review.</span></div>' +
        Render.solutionPanel(q, { userResponse: st.tries.length ? st.tries[st.tries.length - 1].response : null, showUser: true });
    } else {
      panel = (st && st.tries && st.tries.length && st.status !== 'manual-review' ? Render.solutionPanel(q, { userResponse: st.tries[st.tries.length - 1].response, showUser: true }) : '');
    }
    return '<details class="review-item ' + (ok ? 'review-correct' : 'review-wrong') + '"' + open + '>' +
      '<summary class="review-summary"><span class="review-num">Q' + (index + 1) + '</span><span class="review-title">' + App.rich(q.text) + '</span><span class="review-status">' + App.icon(ok ? 'check' : 'close', 16) + esc(statusLabel(st)) + '</span></summary>' +
      '<div class="review-body"><div class="review-tags">' + Render.tags(q) + '</div>' + Render.diagram(q) + attemptHistoryHTML(q, st) + panel +
      (ok && st.selfMarked ? '<div class="review-note">Self-marked written response — honest self-assessment against the model solution.</div>' : '') +
      '</div></details>';
  }

  function testSummaryHTML(entry, active) {
    var coll = entry.collection, kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var st = summaryFromStates(active);
    var total = coll.questions.length;
    var acc = st.accuracy;
    var body = '<div class="session-top">' +
        '<a class="back-link" href="' + hubRoute(kind) + '">' + App.icon('arrowLeft', 16) + (kind === 'saat' ? 'Test SAAT' : 'Test Quizzes') + '</a>' +
        '<div class="eyebrow">Independent test · Submitted</div>' +
        '<h1>' + esc(coll.title) + ' · Results</h1>' +
        '<p class="page-lead">' + esc(coll.subtitle) + ' · Submitted ' + esc(App.util.formatDate(active.completedAt, true)) + '</p>' +
      '</div>' +
      '<section class="summary-card">' +
        '<div class="summary-head"><div><div class="eyebrow">Test summary</div><h2>' + (acc >= 0.8 ? 'Strong independent work.' : (acc >= 0.6 ? 'Solid base — clear gaps to close.' : 'Review this paper before your next attempt.')) + '</h2>' +
        '<p class="muted">' + (st.manual ? st.manual + ' written-response question' + (st.manual === 1 ? ' was' : 's were') + ' self-marked. ' : '') + 'Every attempt is stored on this device.</p></div>' +
        '<div class="score-ring" style="--score:' + App.util.pct(acc) + '"><span>' + App.util.pct(acc) + '%</span><small>final accuracy</small></div></div>' +
        '<div class="stat-grid stat-grid-6">' +
          '<div class="stat-mini"><span class="stat-mini-label">Total questions</span><strong>' + total + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Correct on first attempt</span><strong class="text-success">' + st.correctFirst + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Correct after hint</span><strong class="text-teal">' + st.correctAfterHint + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Incorrect after two attempts</span><strong class="text-danger">' + st.incorrect + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Final accuracy</span><strong>' + App.util.pct(acc) + '%</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Time taken</span><strong>' + esc(App.util.formatDuration(st.timeTakenSec)) + '</strong></div>' +
        '</div>' +
        '<p class="summary-formula">Final accuracy = (correct on first attempt + correct after hint) ÷ total questions. Hints used: ' + st.hintsUsed + '.</p>' +
        '<div class="summary-actions">' +
          '<button type="button" class="btn btn-primary" data-test-summary-action="retake">' + App.icon('refresh', 16) + ' Retake test</button>' +
          '<a class="btn btn-secondary" href="#/mistakes">Review mistakes</a>' +
          '<a class="btn btn-secondary" href="' + hubRoute(kind) + '">Back to ' + (kind === 'saat' ? 'SAAT sets' : 'test list') + '</a>' +
          App.downloads.buttons(coll.id, { small: true }) +
        '</div>' +
      '</section>' +
      '<section class="review-section">' +
        '<div class="review-head"><div><div class="eyebrow">Review</div><h2>Review mistakes &amp; all solutions</h2><p class="muted">Mistakes are expanded. Correct answers are available too, with the full worked solution.</p></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" data-review-expand="all">Expand all</button><button type="button" class="btn btn-secondary btn-sm" data-review-expand="none">Collapse all</button></div></div>' +
        '<div class="review-list">' + coll.questions.map(function (q, i) { return reviewItemHTML(q, active.states[q.id], i); }).join('') + '</div>' +
      '</section>';
    return body;
  }

  function bindTestSummary(view, cfg) {
    var entry = cfg.entry, active = cfg.active;
    view.querySelectorAll('[data-test-summary-action="retake"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.ui.confirm({
          title: 'Retake this test?',
          message: 'A fresh attempt will begin at Question 1. Your submitted attempt and its results stay in the test history.',
          confirmLabel: 'Start new attempt'
        }).then(function (ok) {
          if (!ok) return;
          startTest(entry);
          App.nav.go(routeFor(entry.catalogType === 'saat' ? 'saat' : 'quiz', entry.collection.id));
        });
      });
    });
    view.querySelectorAll('[data-review-expand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('data-review-expand') === 'all';
        view.querySelectorAll('details.review-item').forEach(function (d) { d.open = open; });
      });
    });
  }

  function buildRegularConfig(entry) {
    var coll = entry.collection, kind = entry.catalogType === 'saat' ? 'saat' : 'quiz';
    var active = ensureTestActive(entry);
    active._total = coll.questions.length;
    var items = coll.questions.map(function (q) { return { key: q.id, q: q, entry: entry }; });
    return {
      active: active, items: items, entry: entry,
      backHref: hubRoute(kind), backLabel: kind === 'saat' ? 'Test SAAT' : 'Test Quizzes',
      modeName: 'Independent test',
      modeHint: 'Secrets stay hidden: a hint follows only your first wrong answer.',
      finishLabel: 'Finish test',
      eyebrow: function (a, item) { return coll.title + ' · ' + coll.subtitle + (kind === 'saat' && item.q.sectionId ? ' · ' + (coll.sections.find(function (s) { return s.id === item.q.sectionId; }) || {}).label : ''); },
      heading: function (item) { return item.q.topic || coll.title; },
      onFirstWrong: function (item, st, a) { /* hint tracking handled by engine (global + active.hintsUsed) */ },
      onCorrect: function (item, st, a) {
        App.storage.addEvent({ key: Cat.questionKey(coll.id, item.q.id), activityId: coll.id, activityType: kind === 'saat' ? 'saat' : 'quiz', qid: item.q.id, correct: true });
      },
      onIncorrect: function (item, st, a) {
        App.storage.addEvent({ key: Cat.questionKey(coll.id, item.q.id), activityId: coll.id, activityType: kind === 'saat' ? 'saat' : 'quiz', qid: item.q.id, correct: false });
        App.mistakes.recordFromTest(item.q, entry, st.tries, { attemptId: a.attemptId, source: 'test' });
      },
      onManualMark: function (item, st, a, correct) {
        App.storage.addEvent({ key: Cat.questionKey(coll.id, item.q.id), activityId: coll.id, activityType: kind === 'saat' ? 'saat' : 'quiz', qid: item.q.id, correct: !!correct });
        if (!correct) App.mistakes.recordFromTest(item.q, entry, st.tries, { attemptId: a.attemptId, source: 'test', selfMarked: true });
      },
      onFinish: function (a) { buildTestAttempt(entry, a); },
      summaryHTML: function (a) { return testSummaryHTML(entry, a); },
      bindSummary: function (view, cfg2) { bindTestSummary(view, cfg2); }
    };
  }

  function renderTestSession(view, activityId) {
    var entry = Cat.getCollection(activityId);
    if (!entry || entry.catalogType === 'exam') { App.nav.notFound(); return; }
    var cfg = buildRegularConfig(entry);
    renderGeneric(view, cfg);
  }

  App.test = {
    renderQuizHub: renderQuizHub,
    renderSaatHub: renderSaatHub,
    renderTestSession: renderTestSession,
    renderGeneric: renderGeneric,
    stopTimer: stopTimer,
    isFinal: isFinal,
    summaryFromStates: summaryFromStates,
    statusLabel: statusLabel,
    attemptHistoryHTML: attemptHistoryHTML,
    reviewItemHTML: reviewItemHTML,
    ensureRec: ensureRec,
    testStatusChip: testStatusChip,
    testActionButtons: testActionButtons,
    startTest: startTest,
    createAttempt: createAttempt,
    routeFor: routeFor,
    hubRoute: hubRoute
  };
})();
