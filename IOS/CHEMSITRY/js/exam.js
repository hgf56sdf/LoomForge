/* FINAL EXAM view: setup, 42-question simulator, timer, submission, results and review. */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const Progress = window.CS.Progress;
  const U = window.CS.UI;

  const ui = {
    screen: 'setup',
    currentResultId: null,
    reviewFilter: 'all',
    setupScope: 'all',
    setupTimer: DATA.meta.defaultExamMinutes || 60
  };
  let submitting = false;

  function state() { return Progress.state.exam; }
  function activeExam() { return state().active; }

  /* ---------------- Core exam helpers (testable) ---------------- */
  function buildExam(config) {
    const cfg = config || {};
    const scope = String(cfg.scope == null ? 'all' : cfg.scope);
    const size = DATA.meta.examSize || 42;
    const picked = [];
    const errors = [];
    if (scope === 'all') {
      const base = Math.floor(size / DATA.parts.length);
      const rem = size % DATA.parts.length;
      DATA.parts.forEach(function (p, idx) {
        const need = base + (idx < rem ? 1 : 0);
        const pool = DATA.questionsByPart(p.id);
        if (pool.length < need) {
          errors.push({ part: p.id, need: need, have: pool.length });
        } else {
          U.shuffle(pool).slice(0, need).forEach(function (q) { picked.push(q); });
        }
      });
      if (errors.length) {
        return { ok: false, errors: errors, message: 'Not enough unique questions to build a ' + size + '-question exam without repeating questions. ' + errors.map(function (e) { return 'Part ' + e.part + ' needs ' + e.need + ' but has ' + e.have + '.'; }).join(' ') };
      }
    } else {
      const part = DATA.getPart(scope);
      if (!part) return { ok: false, errors: [{ part: scope, need: size, have: 0 }], message: 'That exam section is not available.' };
      const pool = DATA.questionsByPart(part.id);
      if (pool.length < size) {
        return { ok: false, errors: [{ part: part.id, need: size, have: pool.length }], message: 'Part ' + part.id + ' has only ' + pool.length + ' unique questions, but the final exam needs ' + size + '. Questions are never duplicated — please choose All Parts or another part.' };
      }
      U.shuffle(pool).slice(0, size).forEach(function (q) { picked.push(q); });
    }
    const seen = new Set();
    for (let i = 0; i < picked.length; i++) {
      if (seen.has(picked[i].id)) return { ok: false, errors: [], message: 'Duplicate question detected while building the exam.' };
      seen.add(picked[i].id);
    }
    if (picked.length !== size) return { ok: false, errors: [], message: 'The exam could not be built with exactly ' + size + ' questions.' };
    return { ok: true, questions: U.shuffle(picked) };
  }

  function createExam(config, nowMs) {
    const built = buildExam(config);
    if (!built.ok) return { ok: false, message: built.message, errors: built.errors };
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    const timerMinutes = U.clamp(parseInt(config.timerMinutes, 10) || 60, 5, 300);
    const scope = String(config.scope == null ? 'all' : config.scope);
    const partCounts = { 4: 0, 5: 0, 6: 0 };
    built.questions.forEach(function (q) { partCounts[q.part]++; });
    return {
      ok: true,
      exam: {
        id: U.uid('exam'),
        scope: scope,
        parts: scope === 'all' ? [4, 5, 6] : [Number(scope)],
        timerMinutes: timerMinutes,
        total: built.questions.length,
        questionIds: built.questions.map(function (q) { return q.id; }),
        answers: {},
        currentIndex: 0,
        startedAt: new Date(now).toISOString(),
        endsAt: new Date(now + timerMinutes * 60 * 1000).toISOString(),
        partCounts: partCounts
      }
    };
  }

  function remainingSeconds(exam, nowMs) {
    if (!exam) return 0;
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    return Math.max(0, Math.ceil((new Date(exam.endsAt).getTime() - now) / 1000));
  }

  function scoreExam(exam, nowMs) {
    const endMs = typeof nowMs === 'number' ? nowMs : Date.now();
    const details = exam.questionIds.map(function (qid, i) {
      const q = DATA.getQuestion(qid);
      const selected = exam.answers[qid] || null;
      const isCorrect = selected ? selected === q.correctAnswer : null;
      return { index: i + 1, questionId: qid, part: q.part, selected: selected, correctAnswer: q.correctAnswer, isCorrect: isCorrect };
    });
    let correct = 0, incorrect = 0, unanswered = 0;
    details.forEach(function (d) {
      if (d.selected == null) unanswered++;
      else if (d.isCorrect) correct++;
      else incorrect++;
    });
    const total = details.length;
    const partsIncluded = exam.parts || (String(exam.scope) === 'all' ? [4, 5, 6] : [Number(exam.scope)]);
    const partStats = partsIncluded.map(function (pid) {
      const rows = details.filter(function (d) { return d.part === pid; });
      const pc = rows.filter(function (d) { return d.isCorrect === true; }).length;
      const pi = rows.filter(function (d) { return d.isCorrect === false; }).length;
      const pu = rows.filter(function (d) { return d.selected == null; }).length;
      return {
        part: pid,
        name: DATA.getPart(pid) ? DATA.getPart(pid).name : 'Part ' + pid,
        total: rows.length,
        correct: pc,
        incorrect: pi,
        unanswered: pu,
        percent: rows.length ? U.round1((pc / rows.length) * 100) : 0
      };
    });
    const maxSec = exam.timerMinutes * 60;
    const rawTime = Math.round((endMs - new Date(exam.startedAt).getTime()) / 1000);
    const timeTakenSec = U.clamp(rawTime, 0, maxSec);
    return {
      id: U.uid('result'),
      examId: exam.id,
      date: new Date(endMs).toISOString(),
      scope: String(exam.scope),
      parts: partsIncluded,
      timerMinutes: exam.timerMinutes,
      total: total,
      correct: correct,
      incorrect: incorrect,
      unanswered: unanswered,
      percent: total ? U.round1((correct / total) * 100) : 0,
      timeTakenSec: timeTakenSec,
      partStats: partStats,
      details: details
    };
  }

  /* ---------------- Timer / global tick ---------------- */
  function updateTimerDom(remaining, exam) {
    const root = document;
    const ring = root.querySelector('[data-exam-timer-ring]');
    const clock = root.querySelector('[data-exam-clock]');
    const label = root.querySelector('[data-exam-timer-label]');
    if (!ring && !clock) return;
    const total = exam.timerMinutes * 60;
    const pct = U.clamp((remaining / total) * 100, 0, 100);
    if (ring) {
      ring.style.setProperty('--progress', pct.toFixed(2));
      ring.classList.toggle('is-warning', remaining <= 300 && remaining > 60);
      ring.classList.toggle('is-critical', remaining <= 60);
    }
    if (clock) clock.textContent = U.formatClock(remaining);
    if (label) label.textContent = remaining <= 60 ? 'Final minute' : remaining <= 300 ? 'Hurry — under 5 min' : 'Time remaining';
  }

  function tick() {
    const exam = activeExam();
    if (!exam) {
      if (window.CS.App && window.CS.App.updateExamRibbon) window.CS.App.updateExamRibbon();
      return;
    }
    const remaining = remainingSeconds(exam, Date.now());
    updateTimerDom(remaining, exam);
    if (window.CS.App && window.CS.App.updateExamRibbon) window.CS.App.updateExamRibbon();
    if (remaining <= 0 && !submitting) submitActive(true);
  }

  function submitActive(auto) {
    if (submitting) return null;
    const exam = activeExam();
    if (!exam) return null;
    submitting = true;
    try {
      if (auto && U.closeModal) U.closeModal();
      const endMs = auto ? new Date(exam.endsAt).getTime() : Date.now();
      const result = scoreExam(exam, endMs);
      Progress.recordExamFinished(result);
      ui.screen = 'result';
      ui.currentResultId = result.id;
      ui.reviewFilter = 'all';
      if (auto) U.toast('Time is up — your final exam was submitted automatically.', 'warn', 4500);
      const examView = document.getElementById('view-exam');
      if (examView && window.CS.App && window.CS.App.currentView() === 'exam') render(examView);
      else if (examView) render(examView); // keep the hidden view ready with the result
      if (window.CS.App && window.CS.App.updateExamRibbon) window.CS.App.updateExamRibbon();
      return result;
    } finally {
      submitting = false;
    }
  }

  /* ---------------- Top-level render ---------------- */
  function onEnter() {
    // If an active exam exists, resume it. Otherwise show setup or an open result if the user just submitted.
    const exam = activeExam();
    if (exam) ui.screen = 'exam';
  }

  function render(container) {
    if (!container) return;
    const exam = activeExam();
    if (exam) {
      if (remainingSeconds(exam, Date.now()) <= 0) {
        submitActive(true);
        return;
      }
      ui.screen = 'exam';
      renderExam(container, exam);
      return;
    }
    if (ui.screen === 'result') {
      const r = state().history.find(function (x) { return x.id === ui.currentResultId; });
      if (r) { renderResult(container, r); return; }
      ui.screen = 'setup';
    }
    renderSetup(container);
  }

  function scrollViewTop() {
    const main = document.getElementById('main');
    if (!main) { window.scrollTo(0, 0); return; }
    const y = Math.max(0, main.getBoundingClientRect().top + window.scrollY - 86);
    window.scrollTo(0, y);
  }

  /* ---------------- Setup screen ---------------- */
  function scopeLabel(scope) {
    return String(scope) === 'all' ? 'All Parts' : 'Part ' + scope;
  }

  function renderSetup(container) {
    const history = state().history || [];
    const last = history[0] || null;
    const best = Number(Progress.state.stats.bestExamScore) || 0;
    const setup = ui.setup || {};
    const currentScope = String(ui.setupScope || 'all');
    const timer = parseInt(ui.setupTimer, 10) || 60;

    const scopeCards = [
      { id: 'all', chip: 'All Parts', title: 'All Parts', desc: 'A balanced paper: 14 unique questions from each part.' },
      { id: '4', chip: 'Part 4', title: 'Chemical Calculations', desc: '42 unique questions drawn only from Part 4.' },
      { id: '5', chip: 'Part 5', title: 'Rate & Equilibrium', desc: '42 unique questions drawn only from Part 5.' },
      { id: '6', chip: 'Part 6', title: 'Mixtures & Solutions', desc: '42 unique questions drawn only from Part 6.' }
    ].map(function (o) {
      let need = 42, available = 0, ok = true, countNote = '';
      if (o.id === 'all') {
        ok = DATA.parts.every(function (p) { return DATA.questionsByPart(p.id).length >= 14; });
        countNote = '14 + 14 + 14 unique · ' + DATA.totalQuestions() + ' source questions available';
        available = DATA.totalQuestions();
      } else {
        available = DATA.questionsByPart(Number(o.id)).length;
        need = 42; ok = available >= 42;
        countNote = available + ' unique questions available · ' + need + ' needed';
      }
      return '<label class="scope-option' + (currentScope === o.id ? ' is-selected' : '') + (!ok ? ' is-disabled' : '') + '">' +
        '<input type="radio" name="examScope" value="' + o.id + '"' + (currentScope === o.id ? ' checked' : '') + (!ok ? ' disabled' : '') + '>' +
        '<span class="scope-radio" aria-hidden="true"></span>' +
        '<span class="scope-copy"><span class="scope-top"><strong>' + o.chip + (o.id === 'all' ? ' <em>recommended</em>' : '') + '</strong><span class="scope-count">' + (ok ? '42 questions' : 'Not enough') + '</span></span>' +
        '<span class="scope-title">' + o.title + '</span><span class="scope-note">' + countNote + '</span></span>' +
      '</label>';
    }).join('');

    const historyRows = history.length ? history.slice(0, 12).map(function (r) {
      return '<div class="history-row">' +
        '<div class="history-main"><span class="history-date">' + U.escapeHtml(U.formatDate(r.date)) + '</span><span class="history-scope">' + U.escapeHtml(scopeLabel(r.scope)) + ' · ' + r.total + ' questions · ' + U.escapeHtml(U.formatDuration(r.timeTakenSec)) + '</span></div>' +
        '<div class="history-score"><strong>' + U.fmtPct(r.percent) + '</strong><span>' + r.correct + ' correct · ' + r.incorrect + ' wrong · ' + r.unanswered + ' blank</span></div>' +
        '<div class="history-actions"><button type="button" class="btn btn-secondary btn-sm" data-exam-view-result="' + U.escapeHtml(r.id) + '">' + U.icon('eye') + '<span>Review</span></button><button type="button" class="icon-btn icon-btn-bordered" data-exam-download-result="' + U.escapeHtml(r.id) + '" aria-label="Download result report" title="Download result report">' + U.icon('download') + '</button></div>' +
      '</div>';
    }).join('') : '<div class="empty-inline">' + U.icon('exam') + '<div><strong>No exam attempts yet</strong><span>Your completed exams will appear here with scores, timing and full-review buttons.</span></div></div>';

    container.innerHTML =
      '<header class="page-head">' +
        '<div class="page-head-copy">' +
          '<span class="eyebrow">' + U.icon('exam') + 'Final exam simulator</span>' +
          '<h1>CHEMISTRY FINAL EXAM</h1>' +
          '<p>A 42-question mock exam built only from the original questions in Parts 4–6. No hints, no answers and no feedback until you submit — just like the real thing.</p>' +
        '</div>' +
        '<div class="page-head-actions learn-head-stats">' +
          '<div class="head-stat"><strong>' + U.fmtPct(best) + '</strong><span>best score</span></div>' +
          '<div class="head-stat"><strong>' + (Progress.state.stats.examsCompleted || 0) + '</strong><span>exams completed</span></div>' +
        '</div>' +
      '</header>' +
      '<div class="exam-setup-grid">' +
        '<section class="panel exam-setup-card">' +
          '<div class="exam-setup-head"><span class="kicker">Exam paper configuration</span><h2>Set up your final exam</h2><div class="exam-facts"><span>' + U.icon('list') + '42 questions</span><span>' + U.icon('checkCircle') + '1 mark each</span><span>' + U.icon('shield') + 'No negative marking</span></div></div>' +
          '<div class="exam-config-block">' +
            '<div class="config-label"><span class="config-step">1</span><div><strong>Choose the paper scope</strong><span>Each option still contains exactly 42 unique questions.</span></div></div>' +
            '<div class="scope-grid" role="radiogroup" aria-label="Exam scope">' + scopeCards + '</div>' +
          '</div>' +
          '<div class="exam-config-block">' +
            '<div class="config-label"><span class="config-step">2</span><div><strong>Set the examination timer</strong><span>Default is 60 minutes. The exam submits automatically when the timer reaches 00:00.</span></div></div>' +
            '<div class="timer-config-row">' +
              '<label for="examTimerSelect" class="sr-only">Exam timer</label>' +
              '<select id="examTimerSelect" class="select" data-exam-timer-select>' + [30, 45, 60, 90, 120].map(function (m) { return '<option value="' + m + '"' + (m === timer ? ' selected' : '') + '>' + m + ' minutes' + (m === 60 ? ' (default)' : '') + '</option>'; }).join('') + '</select>' +
              '<span class="timer-config-note">' + U.icon('clock') + '<span>Recommended pace: about ' + Math.round((timer * 60) / 42) + ' seconds per question.</span></span>' +
            '</div>' +
          '</div>' +
          '<div class="exam-instructions">' +
            '<h3>Exam instructions</h3>' +
            '<ol>' +
              '<li>The paper contains <strong>exactly 42 multiple-choice questions</strong>. Each question has four choices (A–D).</li>' +
              '<li>Each question is worth <strong>1 mark</strong>. There is no negative marking, so it is worth attempting every question.</li>' +
              '<li>Use the <strong>Previous / Next</strong> buttons or the question navigator to move around. You can change any answer before submitting.</li>' +
              '<li>During the exam you will see <strong>no hints, solutions or correctness feedback</strong>.</li>' +
              '<li>Submit manually with the <strong>Submit Exam</strong> button, or let the timer auto-submit the paper at 00:00.</li>' +
              '<li>After submission you get a score, part-by-part performance and a full worked-solution review for all 42 questions.</li>' +
              '<li>Have scratch paper and a simple calculator ready. All values you need are printed inside the questions.</li>' +
            '</ol>' +
          '</div>' +
          '<div class="exam-start-row"><button type="button" class="btn btn-primary btn-lg" id="examStartBtn">' + U.icon('play') + '<span>Start Exam</span></button><span class="start-note">' + U.icon('shield') + 'The timer starts as soon as you click Start Exam.</span></div>' +
        '</section>' +
        '<aside class="exam-side-setup">' +
          '<section class="panel exam-glance">' +
            '<span class="kicker">At a glance</span><h2>42 real questions. Zero filler.</h2>' +
            '<ul class="glance-list">' +
              '<li><span class="glance-icon">' + U.icon('list') + '</span><div><strong>42 unique questions</strong><span>Randomly selected from Parts 4–6 for this attempt; never duplicated.</span></div></li>' +
              '<li><span class="glance-icon">' + U.icon('clock') + '</span><div><strong>' + timer + '-minute timer</strong><span>Visual timer ring, warning colours and automatic submission at 00:00.</span></div></li>' +
              '<li><span class="glance-icon">' + U.icon('lock') + '</span><div><strong>Silent during the exam</strong><span>No correct answers, hints or worked solutions are shown before you submit.</span></div></li>' +
              '<li><span class="glance-icon">' + U.icon('eye') + '</span><div><strong>Complete post-exam review</strong><span>Every question, your answer, the correct answer and the full solution.</span></div></li>' +
            '</ul>' +
          '</section>' +
          (last ? '<section class="panel latest-result-card">' +
            '<span class="kicker">Most recent result</span>' +
            '<div class="latest-result-top"><div class="latest-score">' + U.fmtPct(last.percent) + '</div><div><strong>' + U.escapeHtml(scopeLabel(last.scope)) + ' · ' + last.correct + '/' + last.total + ' correct</strong><span>' + U.escapeHtml(U.formatDate(last.date)) + '</span></div></div>' +
            '<div class="latest-result-actions"><button type="button" class="btn btn-secondary btn-sm" data-exam-view-result="' + U.escapeHtml(last.id) + '">' + U.icon('eye') + '<span>View full result</span></button><button type="button" class="btn btn-ghost btn-sm" data-exam-download-result="' + U.escapeHtml(last.id) + '">' + U.icon('download') + '<span>Download report</span></button></div>' +
          '</section>' : '') +
        '</aside>' +
      '</div>' +
      '<section class="panel exam-history-panel">' +
        '<div class="panel-head"><div><span class="kicker">Exam history</span><h3>Your exam attempts</h3></div><div class="history-best">' + U.icon('trophy') + '<span>Best score: <strong>' + U.fmtPct(best) + '</strong></span></div></div>' +
        '<div class="history-list">' + historyRows + '</div>' +
      '</section>';

    bindSetup(container);
  }

  function bindSetup(container) {
    container.querySelectorAll('input[name="examScope"]').forEach(function (input) {
      input.addEventListener('change', function () {
        ui.setupScope = input.value;
        container.querySelectorAll('.scope-option').forEach(function (lbl) {
          const inp = lbl.querySelector('input');
          lbl.classList.toggle('is-selected', !!inp && inp.checked);
        });
      });
    });
    const timerSel = container.querySelector('[data-exam-timer-select]');
    if (timerSel) timerSel.addEventListener('change', function () { ui.setupTimer = parseInt(timerSel.value, 10) || 60; render(container); });
    const startBtn = container.querySelector('#examStartBtn');
    if (startBtn) startBtn.addEventListener('click', function () {
      const checked = container.querySelector('input[name="examScope"]:checked');
      const scope = checked ? checked.value : 'all';
      const t = timerSel ? parseInt(timerSel.value, 10) || 60 : 60;
      const res = createExam({ scope: scope, timerMinutes: t });
      if (!res.ok) {
        U.openModal({
          eyebrow: 'Exam configuration',
          title: 'Not enough unique questions for that paper',
          html: '<div class="confirm-message"><p>' + U.escapeHtml(res.message) + '</p><p class="muted">No questions were duplicated or invented. Please choose <strong>All Parts</strong> or another part.</p></div>',
          size: 'sm',
          actions: [{ label: 'Choose another scope', variant: 'primary', icon: 'check' }]
        });
        return;
      }
      Progress.state.exam.active = res.exam;
      Progress.commit();
      ui.screen = 'exam';
      render(container);
      scrollViewTop();
      if (window.CS.App && window.CS.App.updateExamRibbon) window.CS.App.updateExamRibbon();
      U.toast('Exam started — good luck. You have ' + res.exam.timerMinutes + ' minutes.', 'info');
    });
    bindHistoryButtons(container);
  }

  function bindHistoryButtons(container) {
    container.querySelectorAll('[data-exam-view-result]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-exam-view-result');
        ui.currentResultId = id;
        ui.screen = 'result';
        ui.reviewFilter = 'all';
        render(container);
        scrollViewTop();
      });
    });
    container.querySelectorAll('[data-exam-download-result]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.CS.Export) window.CS.Export.examReport(btn.getAttribute('data-exam-download-result'));
      });
    });
  }

  /* ---------------- Active exam screen ---------------- */
  function renderExam(container, exam) {
    const total = exam.total;
    const idx = U.clamp(exam.currentIndex || 0, 0, total - 1);
    exam.currentIndex = idx;
    const q = DATA.getQuestion(exam.questionIds[idx]);
    const qNumber = idx + 1;
    const remaining = remainingSeconds(exam, Date.now());
    const totalSec = exam.timerMinutes * 60;
    const timerPct = U.clamp((remaining / totalSec) * 100, 0, 100);
    const answeredCount = exam.questionIds.filter(function (id) { return !!exam.answers[id]; }).length;
    const unansweredCount = total - answeredCount;
    const positionPct = ((idx + 1) / total) * 100;
    const selected = exam.answers[q.id] || null;

    const navBtns = exam.questionIds.map(function (id, i) {
      const ans = !!exam.answers[id];
      let cls = 'exam-nav-btn';
      if (i === idx) cls += ' is-current';
      else if (ans) cls += ' is-answered';
      else cls += ' is-unanswered';
      return '<button type="button" class="' + cls + '" data-exam-go="' + i + '" aria-label="Question ' + (i + 1) + (i === idx ? ', current' : ans ? ', answered' : ', unanswered') + '"' + (i === idx ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>';
    }).join('');

    const optionsHtml = q.choices.map(function (c) {
      const isSel = selected === c.id;
      return '<button type="button" class="answer-option exam-option' + (isSel ? ' is-selected' : '') + '" role="radio" aria-checked="' + isSel + '" data-exam-choice="' + U.escapeHtml(c.id) + '">' +
        '<span class="option-key">' + U.escapeHtml(c.id) + '</span><span class="option-text">' + c.text + '</span><span class="option-state" aria-hidden="true"></span>' +
      '</button>';
    }).join('');

    const timerLabel = remaining <= 60 ? 'Final minute' : remaining <= 300 ? 'Hurry — under 5 min' : 'Time remaining';

    container.innerHTML =
      '<div class="exam-screen">' +
        '<section class="panel exam-header">' +
          '<div class="exam-header-copy">' +
            '<span class="eyebrow">' + U.icon('exam') + 'Final exam in progress</span>' +
            '<h1>CHEMISTRY FINAL EXAM</h1>' +
            '<div class="exam-meta-chips"><span>' + U.icon('list') + '42 questions</span><span>' + U.icon('checkCircle') + '1 mark each</span><span>' + U.icon('shield') + 'No negative marking</span><span>' + U.icon('layers') + U.escapeHtml(scopeLabel(exam.scope)) + '</span></div>' +
          '</div>' +
          '<div class="exam-timer-wrap">' +
            '<div class="timer-ring' + (remaining <= 60 ? ' is-critical' : remaining <= 300 ? ' is-warning' : '') + '" data-exam-timer-ring style="--progress:' + timerPct.toFixed(2) + '" role="timer" aria-label="Time remaining">' +
              '<div class="timer-ring-inner"><strong data-exam-clock>' + U.formatClock(remaining) + '</strong><span data-exam-timer-label>' + timerLabel + '</span></div>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<div class="exam-progress-panel panel">' +
          '<div class="row-between exam-progress-top"><span class="session-step">Question <strong>' + qNumber + '</strong> of ' + total + '</span><span class="exam-answer-counts"><span class="tally-good">' + U.icon('check') + ' <span data-exam-answered-count>' + answeredCount + '</span> answered</span><span class="tally-neutral">' + U.icon('list') + ' <span data-exam-unanswered-count>' + unansweredCount + '</span> unanswered</span></span></div>' +
          U.progressBar(positionPct, { className: 'exam-position-progress', label: 'Exam question progress' }) +
        '</div>' +
        '<div class="exam-layout">' +
          '<div class="exam-main">' +
            '<section class="panel exam-question-card">' +
              '<div class="exam-q-meta">' +
                '<span class="exam-q-index">Question ' + qNumber + ' of ' + total + '</span>' +
                U.partBadge(q.part, true) +
                '<span class="q-id">Original: ' + (q.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(q.number) + '</span>' +
                '<span class="q-topic">' + U.escapeHtml(q.topic) + '</span>' +
              '</div>' +
              '<div class="q-text exam-q-text">' + q.question + '</div>' +
              U.figureHtml(q.figure) +
              '<div class="answer-options exam-options" role="radiogroup" aria-label="Answer choices">' + optionsHtml + '</div>' +
              '<div class="exam-question-hint">' + U.icon('info') + '<span>Answers are saved as you go. Nothing is marked right or wrong until you submit the paper.</span></div>' +
            '</section>' +
            '<div class="exam-bottom-nav">' +
              '<button type="button" class="btn btn-secondary" data-exam-prev' + (idx === 0 ? ' disabled' : '') + '>' + U.icon('arrowLeft') + '<span>Previous</span></button>' +
              '<button type="button" class="btn btn-submit" data-exam-submit>' + U.icon('checkCircle') + '<span>Submit Exam</span></button>' +
              '<button type="button" class="btn btn-primary" data-exam-next' + (idx >= total - 1 ? ' disabled' : '') + '><span>Next</span>' + U.icon('arrowRight') + '</button>' +
            '</div>' +
          '</div>' +
          '<aside class="exam-navigator panel" aria-label="Question navigator">' +
            '<div class="navigator-head"><span class="kicker">Question navigator</span><h2>' + total + ' questions</h2><p>Jump to any question. You can change your answers before submitting.</p></div>' +
            '<div class="navigator-legend"><span><i class="dot-current"></i>Current</span><span><i class="dot-answered"></i>Answered</span><span><i class="dot-unanswered"></i>Unanswered</span></div>' +
            '<div class="exam-nav-grid">' + navBtns + '</div>' +
            '<div class="navigator-summary"><div><strong data-exam-answered-count>' + answeredCount + '</strong><span>answered</span></div><div><strong data-exam-unanswered-count>' + unansweredCount + '</strong><span>unanswered</span></div></div>' +
            '<button type="button" class="btn btn-submit btn-block" data-exam-submit>' + U.icon('checkCircle') + '<span>Submit Exam</span></button>' +
            '<p class="navigator-note">' + U.icon('shield') + 'No answers or explanations are revealed during the exam.</p>' +
          '</aside>' +
        '</div>' +
      '</div>';

    bindExam(container, exam, q, idx);
    updateTimerDom(remaining, exam);
  }

  function bindExam(container, exam, q, idx) {
    container.querySelectorAll('[data-exam-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const choiceId = btn.getAttribute('data-exam-choice');
        exam.answers[q.id] = choiceId;
        Progress.commit();
        container.querySelectorAll('[data-exam-choice]').forEach(function (b) {
          const on = b.getAttribute('data-exam-choice') === choiceId;
          b.classList.toggle('is-selected', on);
          b.setAttribute('aria-checked', String(on));
        });
        const navBtn = container.querySelector('[data-exam-go="' + idx + '"]');
        if (navBtn) {
          navBtn.classList.remove('is-unanswered');
          navBtn.classList.add('is-answered');
          navBtn.setAttribute('aria-label', 'Question ' + (idx + 1) + ', answered');
        }
        const answeredCount = exam.questionIds.filter(function (id) { return !!exam.answers[id]; }).length;
        container.querySelectorAll('[data-exam-answered-count]').forEach(function (el) { el.textContent = String(answeredCount); });
        container.querySelectorAll('[data-exam-unanswered-count]').forEach(function (el) { el.textContent = String(exam.total - answeredCount); });
      });
    });

    container.querySelectorAll('[data-exam-go]').forEach(function (btn) {
      btn.addEventListener('click', function () { goTo(container, exam, Number(btn.getAttribute('data-exam-go'))); });
    });
    const prev = container.querySelector('[data-exam-prev]');
    if (prev) prev.addEventListener('click', function () { goTo(container, exam, idx - 1); });
    const next = container.querySelector('[data-exam-next]');
    if (next) next.addEventListener('click', function () { goTo(container, exam, idx + 1); });

    container.querySelectorAll('[data-exam-submit]').forEach(function (btn) {
      btn.addEventListener('click', function () { openSubmitConfirm(container, exam); });
    });
  }

  function goTo(container, exam, index) {
    const next = U.clamp(index, 0, exam.total - 1);
    if (next === (exam.currentIndex || 0)) return;
    exam.currentIndex = next;
    Progress.commit();
    render(container);
    scrollViewTop();
  }

  function openSubmitConfirm(container, exam) {
    const answered = exam.questionIds.filter(function (id) { return !!exam.answers[id]; }).length;
    const unanswered = exam.total - answered;
    const remaining = remainingSeconds(exam, Date.now());
    U.openModal({
      eyebrow: 'Submit final exam',
      title: 'Submit your exam now?',
      size: 'sm',
      html: '<div class="confirm-message">' +
        '<p>Once submitted, your answers are locked and the exam is scored.</p>' +
        '<div class="submit-summary-box"><div><strong>' + answered + '</strong><span>answered</span></div><div><strong>' + unanswered + '</strong><span>unanswered</span></div><div><strong>' + U.formatClock(remaining) + '</strong><span>time left</span></div></div>' +
        (unanswered > 0 ? '<div class="feedback feedback-warn compact"><span class="feedback-icon">' + U.icon('alert') + '</span><div><strong>' + U.plural(unanswered, 'question is', 'questions are') + ' still unanswered.</strong><p>Unanswered questions score 0. You can cancel and keep working before submitting.</p></div></div>' : '<div class="feedback feedback-good compact"><span class="feedback-icon">' + U.icon('checkCircle') + '</span><div><strong>All 42 questions are answered.</strong><p>You can still cancel to review your answers before submitting.</p></div></div>') +
      '</div>',
      actions: [
        { label: 'Cancel', variant: 'ghost', onClick: function () { return true; } },
        { label: 'Submit Exam', variant: 'primary', icon: 'checkCircle', onClick: function () { submitActive(false); return true; } }
      ]
    });
  }

  /* ---------------- Result screen ---------------- */
  function scorePhrase(p) {
    if (p >= 90) return 'Excellent command of this paper.';
    if (p >= 75) return 'Strong performance — refine the remaining gaps.';
    if (p >= 60) return 'A solid base with clear topics to revisit.';
    return 'Keep building — your review below shows exactly what to study next.';
  }

  function statusLabel(d) {
    if (d.selected == null) return { cls: 'status-neutral', text: 'Unanswered' };
    if (d.isCorrect) return { cls: 'status-good', text: 'Correct' };
    return { cls: 'status-bad', text: 'Incorrect' };
  }

  function renderResult(container, result) {
    const best = Number(Progress.state.stats.bestExamScore) || 0;
    const filter = ui.reviewFilter || 'all';
    const details = result.details || [];
    const filtered = details.filter(function (d) {
      if (filter === 'correct') return d.isCorrect === true;
      if (filter === 'incorrect') return d.isCorrect === false;
      if (filter === 'unanswered') return d.selected == null;
      return true;
    });
    const counts = {
      all: details.length,
      correct: details.filter(function (d) { return d.isCorrect === true; }).length,
      incorrect: details.filter(function (d) { return d.isCorrect === false; }).length,
      unanswered: details.filter(function (d) { return d.selected == null; }).length
    };
    const scopeText = scopeLabel(result.scope);
    const scorePct = U.clamp(result.percent || 0, 0, 100);

    const metrics = [
      ['Total questions', result.total, 'list', 'neutral'],
      ['Correct answers', result.correct, 'checkCircle', 'good'],
      ['Incorrect answers', result.incorrect, 'xCircle', 'bad'],
      ['Unanswered', result.unanswered, 'alert', 'warn'],
      ['Final percentage', U.fmtPct(result.percent), 'target', 'accent'],
      ['Time taken', U.formatDuration(result.timeTakenSec), 'clock', 'neutral'],
      ['Best exam score', U.fmtPct(best), 'trophy', 'gold']
    ];

    const partCards = (result.partStats || []).map(function (p) {
      return '<div class="part-result-card part-' + p.part + '">' +
        '<div class="part-result-head">' + U.partBadge(p.part, true) + '<strong>' + U.fmtPct(p.percent) + '</strong></div>' +
        '<h3>' + p.name + '</h3>' +
        '<div class="part-result-nums"><span><strong>' + p.correct + '</strong> correct</span><span><strong>' + p.incorrect + '</strong> incorrect</span><span><strong>' + p.unanswered + '</strong> blank</span><span>' + p.total + ' questions</span></div>' +
        U.progressBar(p.percent, { className: 'part-' + p.part, label: 'Part ' + p.part + ' exam score' }) +
      '</div>';
    }).join('');

    const reviewItems = filtered.length ? filtered.map(function (d) {
      const q = DATA.getQuestion(d.questionId);
      if (!q) return '';
      const st = statusLabel(d);
      const yourAns = d.selected == null ? 'Not answered' : d.selected + ' — ' + DATA.choiceText(q, d.selected);
      const correctAns = d.correctAnswer + ' — ' + DATA.choiceText(q, d.correctAnswer);
      return '<details class="panel exam-review-item" data-exam-review-item>' +
        '<summary class="exam-review-summary">' +
          '<span class="review-num">' + d.index + '</span>' +
          '<span class="review-main">' +
            '<span class="review-tags">' + U.partBadge(q.part, true) + '<strong>' + (q.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(q.number) + '</strong><span class="status-pill ' + st.cls + '">' + st.text + '</span></span>' +
            '<span class="review-topic">' + U.escapeHtml(q.topic) + ' · your answer: ' + (d.selected == null ? 'none' : U.escapeHtml(d.selected)) + ' · correct: ' + U.escapeHtml(d.correctAnswer) + '</span>' +
            '<span class="review-preview">' + q.question + '</span>' +
          '</span>' + U.icon('chevronDown') +
        '</summary>' +
        '<div class="exam-review-body">' +
          '<div class="review-question">' +
            '<div class="q-text">' + q.question + '</div>' +
            U.figureHtml(q.figure) +
            U.choicesStaticHtml(q, { highlightCorrect: true, markSelected: d.selected != null && d.selected !== q.correctAnswer ? d.selected : null }) +
            '<div class="answer-compare">' +
              '<div class="compare-box ' + (d.selected == null ? 'is-blank' : d.isCorrect ? 'is-good' : 'is-bad') + '"><span>Your answer</span><strong>' + yourAns + '</strong></div>' +
              '<div class="compare-box is-good"><span>Correct answer</span><strong>' + correctAns + '</strong></div>' +
              '<div class="compare-box ' + st.cls + '"><span>Status</span><strong>' + st.text + '</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="review-solution"><div class="inline-solution-head"><span class="kicker">Worked solution</span><h3>Step by step</h3></div>' + U.solutionInner(q) + '</div>' +
        '</div>' +
      '</details>';
    }).join('') : '<div class="empty-state empty-state-sm"><div class="empty-icon">' + U.icon('checkCircle') + '</div><h3>No questions in this filter</h3><p>Try another review filter to see more of your exam.</p></div>';

    container.innerHTML =
      '<section class="panel result-hero">' +
        '<div class="result-hero-copy">' +
          '<span class="eyebrow">' + U.icon('checkCircle') + 'Exam submitted · ' + U.escapeHtml(U.formatDate(result.date)) + '</span>' +
          '<h1>Final exam result</h1>' +
          '<p>' + scorePhrase(scorePct) + ' This result is based only on your answers to this 42-question paper.</p>' +
          '<div class="result-meta"><span>' + U.icon('layers') + U.escapeHtml(scopeText) + '</span><span>' + U.icon('clock') + 'Timer: ' + result.timerMinutes + ' min</span><span>' + U.icon('refresh') + 'Time taken: ' + U.formatDuration(result.timeTakenSec) + '</span></div>' +
          '<div class="result-actions"><button type="button" class="btn btn-primary" data-result-download>' + U.icon('download') + '<span>Download result report</span></button><button type="button" class="btn btn-secondary" data-result-new>' + U.icon('refresh') + '<span>Set up a new exam</span></button></div>' +
        '</div>' +
        '<div class="score-ring score-ring-lg" style="--score:' + scorePct + '" role="img" aria-label="Final percentage ' + scorePct + '%"><div class="score-ring-inner"><strong>' + U.fmtPct(result.percent) + '</strong><span>' + result.correct + ' / ' + result.total + ' correct</span></div></div>' +
      '</section>' +
      '<section class="summary-metrics result-metrics" aria-label="Exam result summary">' + metrics.map(function (m) {
        return '<div class="metric-card metric-' + m[3] + '"><span class="metric-icon">' + U.icon(m[2]) + '</span><div><strong>' + m[1] + '</strong><span>' + m[0] + '</span></div></div>';
      }).join('') + '</section>' +
      '<section class="panel part-results-panel">' +
        '<div class="panel-head"><div><span class="kicker">Part-by-part performance</span><h3>How each part contributed</h3></div><span class="muted">' + (String(result.scope) === 'all' ? 'All three parts' : 'Single-part paper') + '</span></div>' +
        '<div class="part-result-grid">' + partCards + '</div>' +
      '</section>' +
      '<section class="exam-review-section" id="examReview">' +
        '<div class="review-toolbar panel">' +
          '<div><span class="kicker">Complete question-by-question review</span><h2>Review all 42 questions</h2><p>Every original question, your selected answer, the correct answer, the status and the full worked solution.</p></div>' +
          '<div class="review-tools">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-exam-expand="all">' + U.icon('chevronDown') + '<span>Expand all</span></button>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-exam-expand="none">' + U.icon('chevronRight') + '<span>Collapse all</span></button>' +
          '</div>' +
        '</div>' +
        '<div class="filter-bar" role="group" aria-label="Filter exam review">' +
          [['all', 'All questions', counts.all], ['incorrect', 'Incorrect', counts.incorrect], ['unanswered', 'Unanswered', counts.unanswered], ['correct', 'Correct', counts.correct]].map(function (f) {
            return '<button type="button" class="filter-chip' + (filter === f[0] ? ' is-active' : '') + '" data-exam-review-filter="' + f[0] + '" aria-pressed="' + (filter === f[0]) + '">' + f[1] + '<span class="chip-count">' + f[2] + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="exam-review-list">' + reviewItems + '</div>' +
      '</section>';

    bindResult(container, result);
  }

  function bindResult(container, result) {
    const dl = container.querySelector('[data-result-download]');
    if (dl) dl.addEventListener('click', function () { if (window.CS.Export) window.CS.Export.examReport(result.id); });
    const newBtn = container.querySelector('[data-result-new]');
    if (newBtn) newBtn.addEventListener('click', function () {
      ui.screen = 'setup'; ui.currentResultId = null; ui.reviewFilter = 'all';
      render(container); scrollViewTop();
    });
    container.querySelectorAll('[data-exam-review-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.reviewFilter = btn.getAttribute('data-exam-review-filter');
        render(container);
        const review = container.querySelector('#examReview');
        if (review) {
          const y = Math.max(0, review.getBoundingClientRect().top + window.scrollY - 90);
          window.scrollTo(0, y);
        }
      });
    });
    container.querySelectorAll('[data-exam-expand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const open = btn.getAttribute('data-exam-expand') === 'all';
        container.querySelectorAll('[data-exam-review-item]').forEach(function (d) { d.open = open; });
      });
    });
    const historyDl = container.querySelectorAll('[data-exam-download-result]');
    historyDl.forEach(function (btn) { btn.addEventListener('click', function () { if (window.CS.Export) window.CS.Export.examReport(btn.getAttribute('data-exam-download-result')); }); });
  }

  window.CS = window.CS || {};
  window.CS.ExamCore = {
    buildExam: buildExam,
    createExam: createExam,
    remainingSeconds: remainingSeconds,
    scoreExam: scoreExam
  };
  window.CS.Exam = {
    render: function (container) { if (container) render(container); },
    onEnter: onEnter,
    tick: tick,
    openResult: function (resultId) {
      const r = (Progress.state.exam.history || []).find(function (x) { return x.id === resultId; });
      if (!r) { U.toast('That exam result was not found.', 'info'); return; }
      ui.currentResultId = resultId;
      ui.screen = 'result';
      ui.reviewFilter = 'all';
      if (window.CS.App && window.CS.App.navigate) window.CS.App.navigate('exam');
    },
    resetUi: function () { ui.screen = 'setup'; ui.currentResultId = null; ui.reviewFilter = 'all'; ui.setupScope = 'all'; ui.setupTimer = DATA.meta.defaultExamMinutes || 60; submitting = false; }
  };
})();
