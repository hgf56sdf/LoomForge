/* PRACTICE view: part selection, two-attempt sessions, summary and solutions review. */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const Progress = window.CS.Progress;
  const Mistakes = window.CS.Mistakes;
  const U = window.CS.UI;

  const ui = { screen: 'select', paused: false };
  let clockHandle = null;

  /* ---------------- Core session helpers (also used by logic tests) ---------------- */
  function scopeLabel(filter) {
    return String(filter) === 'all' ? 'All Parts' : 'Part ' + filter;
  }

  function idsForFilter(filter) {
    if (String(filter) === 'all') return DATA.questions.map(function (q) { return q.id; });
    return DATA.questionsByPart(Number(filter)).map(function (q) { return q.id; });
  }

  function createSession(filter, opts) {
    const o = opts || {};
    const ids = (o.ids || idsForFilter(filter)).slice();
    return {
      id: U.uid('practice'),
      partFilter: String(filter),
      mode: o.mode || 'full',
      questionIds: ids,
      sourceQuestionIds: ids.slice(),
      currentIndex: 0,
      results: {},
      selected: null,
      currentWrong: [],
      startedAt: new Date().toISOString()
    };
  }

  function resolveAnswer(session, q, choiceId) {
    if (session.results[q.id]) return { kind: 'already' };
    const wrong = Array.isArray(session.currentWrong) ? session.currentWrong : [];
    const isCorrect = choiceId === q.correctAnswer;
    const now = new Date().toISOString();
    if (wrong.length === 0) {
      if (isCorrect) {
        session.results[q.id] = { result: 'firstCorrect', attempts: 1, wrongAnswers: [], selected: choiceId, completedAt: now };
        session.selected = choiceId;
        return { kind: 'correct', result: 'firstCorrect', firstAttempt: true };
      }
      session.currentWrong = [choiceId];
      session.selected = null;
      return { kind: 'hint', wrongAnswers: [choiceId], attemptsLeft: 1 };
    }
    if (isCorrect) {
      session.results[q.id] = { result: 'secondCorrect', attempts: 2, wrongAnswers: wrong.slice(), selected: choiceId, completedAt: now };
      session.selected = choiceId;
      return { kind: 'correct', result: 'secondCorrect', firstAttempt: false };
    }
    const wrongs = wrong.concat([choiceId]);
    session.results[q.id] = { result: 'incorrect', attempts: 2, wrongAnswers: wrongs, selected: choiceId, completedAt: now };
    session.selected = choiceId;
    return { kind: 'incorrect', result: 'incorrect', wrongAnswers: wrongs };
  }

  function summaryOf(session, endIso) {
    const total = session.questionIds.length;
    let first = 0, second = 0, incorrect = 0, answered = 0;
    session.questionIds.forEach(function (id) {
      const r = session.results[id];
      if (!r) return;
      answered++;
      if (r.result === 'firstCorrect') first++;
      else if (r.result === 'secondCorrect') second++;
      else if (r.result === 'incorrect') incorrect++;
    });
    const endMs = endIso ? new Date(endIso).getTime() : Date.now();
    const startMs = new Date(session.startedAt).getTime();
    const timeSpentSec = Math.max(1, Math.round((endMs - startMs) / 1000));
    const correct = first + second;
    return {
      total: total,
      answered: answered,
      correct: correct,
      incorrect: incorrect,
      firstCorrect: first,
      secondCorrect: second,
      accuracy: total ? U.round1((correct / total) * 100) : 0,
      timeSpentSec: timeSpentSec
    };
  }

  function resultLabel(result) {
    if (result === 'firstCorrect') return 'Correct · 1st attempt';
    if (result === 'secondCorrect') return 'Correct · 2nd attempt';
    return 'Incorrect after 2 attempts';
  }

  /* ---------------- Rendering / control ---------------- */
  function stopClock() {
    if (clockHandle) { window.clearInterval(clockHandle); clockHandle = null; }
  }

  function startClock(session) {
    stopClock();
    clockHandle = window.setInterval(function () {
      const el = document.querySelector('[data-practice-clock]');
      if (!el) return;
      const sec = Math.max(0, Math.round((Date.now() - new Date(session.startedAt).getTime()) / 1000));
      el.textContent = U.formatDuration(sec);
    }, 1000);
  }

  function onEnter() {
    ui.paused = false;
    // Entering the Practice tab resumes an active session, otherwise start from part selection.
    ui.screen = Progress.state.practice.activeSession ? 'session' : 'select';
  }

  function render(container) {
    if (!container) return;
    const active = Progress.state.practice.activeSession;
    if (active && !ui.paused) {
      ui.screen = 'session';
      renderSession(container, active);
      return;
    }
    stopClock();
    if (ui.screen === 'summary' && Progress.state.practice.lastSession) {
      renderSummary(container, Progress.state.practice.lastSession);
      return;
    }
    if (ui.screen === 'review' && Progress.state.practice.lastSession) {
      renderReview(container, Progress.state.practice.lastSession);
      return;
    }
    ui.screen = 'select';
    renderSelection(container);
  }

  function rerender(container, keepScroll) {
    const y = window.scrollY;
    render(container);
    if (keepScroll) window.scrollTo(0, y);
  }

  function practiceCounts() {
    const states = Progress.state.questions;
    return function (ids) {
      let done = 0;
      ids.forEach(function (id) { if (states[id] && states[id].practice && states[id].practice.attemptsTotal > 0) done++; });
      return done;
    };
  }

  /* ---------------- Selection screen ---------------- */
  function renderSelection(container) {
    stopClock();
    const st = Progress.computeStats();
    const active = Progress.state.practice.activeSession;
    const lastSession = Progress.state.practice.lastSession;
    const practised = practiceCounts();
    const cards = [
      { id: 'all', cls: 'all', icon: 'layers', chip: 'All Parts', title: 'Mixed Practice', desc: 'Every question from Parts 4, 5 and 6 in source order.', count: DATA.questions.length, ids: DATA.questions.map(function (q) { return q.id; }) },
      { id: '4', cls: '4', icon: 'chart', chip: 'Part 4', title: 'Chemical Calculations', desc: 'Moles, formulas, gas laws, stoichiometry, KMT and enthalpy.', count: DATA.questionsByPart(4).length, ids: DATA.questionsByPart(4).map(function (q) { return q.id; }) },
      { id: '5', cls: '5', icon: 'practice', chip: 'Part 5', title: 'Reaction Rate & Chemical Equilibrium', desc: 'Collision theory, rate laws, Keq, Le Chatelier and Ksp.', count: DATA.questionsByPart(5).length, ids: DATA.questionsByPart(5).map(function (q) { return q.id; }) },
      { id: '6', cls: '6', icon: 'layers', chip: 'Part 6', title: 'Mixtures and Solutions', desc: 'Separation methods, concentrations, solubility and colligative properties.', count: DATA.questionsByPart(6).length, ids: DATA.questionsByPart(6).map(function (q) { return q.id; }) }
    ];

    let activeBanner = '';
    if (active) {
      activeBanner = '<div class="resume-banner">' +
        '<span class="resume-icon">' + U.icon('clock') + '</span>' +
        '<div class="resume-copy"><strong>Practice session paused</strong><span>' + U.escapeHtml(scopeLabel(active.partFilter)) + (active.mode === 'retryIncorrect' ? ' · retry incorrect' : '') + ' · Question ' + (active.currentIndex + 1) + ' of ' + active.questionIds.length + '</span></div>' +
        '<div class="resume-actions"><button type="button" class="btn btn-primary btn-sm" data-pr-resume>' + U.icon('play') + '<span>Resume session</span></button><button type="button" class="btn btn-ghost btn-sm" data-pr-discard>Discard</button></div>' +
      '</div>';
    }

    let lastBanner = '';
    if (lastSession && lastSession.summary) {
      lastBanner = '<div class="last-session-card panel">' +
        '<div class="last-session-icon">' + U.icon('checkCircle') + '</div>' +
        '<div class="last-session-copy"><span class="kicker">Last completed session</span><strong>' + U.escapeHtml(scopeLabel(lastSession.partFilter)) + (lastSession.mode === 'retryIncorrect' ? ' · retry incorrect' : '') + ' — ' + lastSession.summary.correct + '/' + lastSession.summary.total + ' correct (' + U.fmtPct(lastSession.summary.accuracy) + ')</strong><span>Completed ' + U.escapeHtml(U.formatDate(lastSession.finishedAt)) + ' · ' + U.escapeHtml(U.formatDuration(lastSession.summary.timeSpentSec)) + '</span></div>' +
        '<div class="last-session-actions"><button type="button" class="btn btn-secondary btn-sm" data-pr-last-summary>' + U.icon('chart') + '<span>View summary</span></button><button type="button" class="btn btn-ghost btn-sm" data-pr-last-review>' + U.icon('eye') + '<span>Review solutions</span></button></div>' +
      '</div>';
    }

    container.innerHTML =
      '<header class="page-head">' +
        '<div class="page-head-copy">' +
          '<span class="eyebrow">' + U.icon('practice') + 'Practice</span>' +
          '<h1>Practice with two attempts. Learn from every wrong turn.</h1>' +
          '<p>Choose a part or mix all three. Your first wrong answer earns a hint and a second chance; only a second wrong answer is marked incorrect and added to Mistakes Review.</p>' +
        '</div>' +
        '<div class="page-head-actions learn-head-stats">' +
          '<div class="head-stat"><strong>' + st.practicedQuestions + '<span>/' + st.totalQuestions + '</span></strong><span>questions practiced</span></div>' +
          '<div class="head-stat"><strong>' + U.fmtPct(st.practiceProgress) + '</strong><span>practice coverage</span></div>' +
        '</div>' +
      '</header>' +
      activeBanner + lastBanner +
      '<section class="practice-grid" aria-label="Choose what to practice">' + cards.map(function (c) {
        const done = practised(c.ids);
        const pct = c.ids.length ? (done / c.ids.length) * 100 : 0;
        return '<article class="practice-card part-' + c.cls + '">' +
          '<div class="practice-card-top"><span class="practice-icon">' + U.icon(c.icon) + '</span><span class="part-chip part-' + c.id + ' part-chip-sm"><span class="part-dot"></span>' + c.chip + '</span></div>' +
          '<h2>' + c.title + '</h2>' +
          '<p>' + c.desc + '</p>' +
          '<div class="practice-card-meta"><span><strong>' + c.count + '</strong> questions</span><span>' + (String(c.id) === '4' || String(c.id) === '5' || String(c.id) === '6' ? '10 Try It included' : '79 + 52 + 51 bank · 30 Try It') + '</span></div>' +
          '<div class="practice-card-progress"><div class="row-between"><span>Practiced</span><strong>' + done + ' / ' + c.ids.length + '</strong></div>' + U.progressBar(pct, { className: 'part-' + c.cls, label: c.title + ' practice coverage' }) + '</div>' +
          '<button type="button" class="btn btn-primary btn-block" data-practice-start="' + c.id + '">' + U.icon('play') + '<span>Start ' + (String(c.id) === 'all' ? 'all parts' : 'Part ' + c.id) + ' practice</span></button>' +
        '</article>';
      }).join('') + '</section>' +
      '<section class="panel rules-panel">' +
        '<div class="rules-head"><span class="kicker">How two-attempt practice works</span><h2>Two chances. One honest result.</h2></div>' +
        '<div class="rules-grid">' +
          '<div class="rule-card rule-good"><span class="rule-badge">1</span><h3>First attempt correct</h3><p>Your answer is marked <strong>correct on the first attempt</strong> and you move on.</p></div>' +
          '<div class="rule-card rule-warn"><span class="rule-badge">2</span><h3>First attempt wrong</h3><p>Nothing is marked incorrect yet. You get a <strong>conceptual hint</strong> and one more try; the wrong option is set aside.</p></div>' +
          '<div class="rule-card rule-info"><span class="rule-badge">3</span><h3>Second attempt correct</h3><p>Your answer is marked <strong>correct on the second attempt</strong> — you recovered from the hint.</p></div>' +
          '<div class="rule-card rule-bad"><span class="rule-badge">4</span><h3>Second attempt wrong</h3><p>The question is marked <strong>incorrect</strong>, the correct answer and full solution are shown, and the question is added to <strong>Mistakes Review</strong>.</p></div>' +
        '</div>' +
      '</section>';

    bindSelection(container);
  }

  function bindSelection(container) {
    container.querySelectorAll('[data-practice-start]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-practice-start');
        beginSession(container, filter);
      });
    });
    const resume = container.querySelector('[data-pr-resume]');
    if (resume) resume.addEventListener('click', function () { ui.paused = false; ui.screen = 'session'; rerender(container); });
    const discard = container.querySelector('[data-pr-discard]');
    if (discard) discard.addEventListener('click', async function () {
      const ok = await U.confirm({ title: 'Discard paused session?', message: 'The current practice session and its unanswered questions will be removed. Completed answers already count toward your progress and mistakes stay saved.', confirmText: 'Discard session', danger: true, icon: 'trash' });
      if (!ok) return;
      Progress.state.practice.activeSession = null;
      Progress.commit();
      U.toast('Paused practice session discarded.', 'info');
      rerender(container);
    });
    const lastSummary = container.querySelector('[data-pr-last-summary]');
    if (lastSummary) lastSummary.addEventListener('click', function () { ui.screen = 'summary'; ui.paused = false; render(container); window.scrollTo(0, 0); });
    const lastReview = container.querySelector('[data-pr-last-review]');
    if (lastReview) lastReview.addEventListener('click', function () { ui.screen = 'review'; ui.paused = false; render(container); window.scrollTo(0, 0); });
  }

  async function beginSession(container, filter, opts) {
    const o = opts || {};
    const active = Progress.state.practice.activeSession;
    if (active && !o.force) {
      const ok = await U.confirm({ title: 'Start a new session?', message: 'You already have a paused practice session for ' + scopeLabel(active.partFilter) + ' (question ' + (active.currentIndex + 1) + ' of ' + active.questionIds.length + '). Starting a new session will replace it.', confirmText: 'Start new session', icon: 'play' });
      if (!ok) return;
    }
    const session = createSession(filter, o.ids ? { ids: o.ids, mode: o.mode || 'full' } : null);
    if (!session.questionIds.length) { U.toast('There are no questions in that selection.', 'error'); return; }
    Progress.state.practice.activeSession = session;
    Progress.commit();
    ui.paused = false;
    ui.screen = 'session';
    render(container);
    window.scrollTo(0, 0);
  }

  /* ---------------- Session screen ---------------- */
  function renderSession(container, session) {
    const qid = session.questionIds[session.currentIndex];
    const q = DATA.getQuestion(qid);
    if (!q) { // safety: remove corrupt session
      Progress.state.practice.activeSession = null; Progress.commit(); renderSelection(container); return;
    }
    const total = session.questionIds.length;
    const resolved = session.results[qid] || null;
    const triedFirst = (!resolved && session.currentWrong && session.currentWrong.length === 1) ? session.currentWrong[0] : null;
    const answerLocked = !!resolved;
    const doneCount = Object.keys(session.results).length;
    const correctSoFar = Object.values(session.results).filter(function (r) { return r.result !== 'incorrect'; }).length;
    const wrongSoFar = Object.keys(session.results).length - correctSoFar;
    const progressPct = (doneCount / total) * 100;
    const scope = scopeLabel(session.partFilter);
    const modeTag = session.mode === 'retryIncorrect' ? ' · Retry incorrect' : '';
    const [mm, ss] = [Math.floor(Math.max(0, (Date.now() - new Date(session.startedAt).getTime()) / 1000) / 60), Math.floor(Math.max(0, (Date.now() - new Date(session.startedAt).getTime()) / 1000) % 60)];

    let optionsHtml = '<div class="answer-options" role="radiogroup" aria-label="Answer choices">' + q.choices.map(function (c) {
      const isSelected = resolved
        ? resolved.selected === c.id
        : session.selected === c.id;
      let cls = '';
      let stateLabel = '';
      let disabled = false;
      if (resolved) {
        disabled = true;
        if (c.id === q.correctAnswer) { cls += ' is-correct'; stateLabel = '<span class="option-tag good">' + U.icon('check') + 'Correct</span>'; }
        if (resolved.selected === c.id && c.id !== q.correctAnswer) { cls += ' is-wrong'; stateLabel = '<span class="option-tag bad">' + U.icon('x') + 'Your answer</span>'; }
        if (resolved.wrongAnswers && resolved.wrongAnswers.indexOf(c.id) !== -1 && c.id !== q.correctAnswer && c.id !== resolved.selected) { cls += ' is-tried'; stateLabel = '<span class="option-tag neutral">First try</span>'; }
      } else {
        if (triedFirst === c.id) { disabled = true; cls += ' is-tried'; stateLabel = '<span class="option-tag neutral">Tried · not this one</span>'; }
        else if (isSelected) cls += ' is-selected';
      }
      return '<button type="button" class="answer-option' + cls + '" role="radio" aria-checked="' + isSelected + '" data-pr-choice="' + U.escapeHtml(c.id) + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span class="option-key">' + U.escapeHtml(c.id) + '</span><span class="option-text">' + c.text + '</span>' + (stateLabel || '<span class="option-state" aria-hidden="true"></span>') +
      '</button>';
    }).join('') + '</div>';

    let feedbackHtml = '';
    let solutionHtml = '';
    let primaryLabel = 'Check answer';
    let primaryIcon = 'checkCircle';
    let showCheck = !resolved;

    if (!resolved && triedFirst) {
      feedbackHtml = '<div class="feedback feedback-warn">' +
        '<span class="feedback-icon">' + U.icon('lightbulb') + '</span>' +
        '<div><strong>Not quite — that is not the best choice. Here is a hint.</strong>' +
        '<p>' + q.hint + '</p>' +
        '<p class="attempt-left">' + U.icon('info') + ' You have <strong>one attempt left</strong>. The option you tried is set aside; choose again and check.</p></div>' +
      '</div>';
      primaryLabel = 'Check second attempt';
    } else if (resolved) {
      showCheck = false;
      if (resolved.result === 'firstCorrect') {
        feedbackHtml = '<div class="feedback feedback-good"><span class="feedback-icon">' + U.icon('checkCircle') + '</span><div><strong>Correct — first attempt!</strong><p>Choice ' + U.escapeHtml(resolved.selected) + ' is right. This question is recorded as correct on the first attempt.</p></div></div>';
      } else if (resolved.result === 'secondCorrect') {
        feedbackHtml = '<div class="feedback feedback-good"><span class="feedback-icon">' + U.icon('checkCircle') + '</span><div><strong>Correct — second attempt!</strong><p>You recovered after the hint. Choice ' + U.escapeHtml(resolved.selected) + ' is right, recorded as correct on the second attempt.</p></div></div>';
      } else {
        feedbackHtml = '<div class="feedback feedback-bad"><span class="feedback-icon">' + U.icon('xCircle') + '</span><div><strong>Incorrect after two attempts.</strong><p>The correct answer is <strong>' + U.escapeHtml(q.correctAnswer) + ' — ' + DATA.choiceText(q, q.correctAnswer) + '</strong>. This question has been added to <button type="button" class="text-link" data-pr-goto-mistakes>Mistakes Review</button> so you can retry it later.</p></div></div>';
        solutionHtml = '<div class="inline-solution"><div class="inline-solution-head"><span class="kicker">Full worked solution</span><h3>Why ' + U.escapeHtml(q.correctAnswer) + ' is correct</h3></div>' + U.solutionInner(q) + '</div>';
      }
      if (resolved.result !== 'incorrect') {
        solutionHtml = '<details class="inline-solution-details"><summary>' + U.icon('eye') + '<span>Review the worked solution for this question</span>' + U.icon('chevronDown') + '</summary><div class="inline-solution">' + U.solutionInner(q) + '</div></details>';
      }
    }

    const isLast = session.currentIndex >= total - 1;
    const actionBlock = showCheck
      ? '<div class="session-actions"><button type="button" class="btn btn-primary btn-lg" id="prCheckBtn"' + (!session.selected ? ' disabled' : '') + '>' + U.icon(primaryIcon) + '<span>' + primaryLabel + '</span></button><span class="action-note">' + (session.selected ? 'Selected: ' + U.escapeHtml(session.selected) : 'Select an answer to continue.') + '</span></div>'
      : '<div class="session-actions"><button type="button" class="btn btn-primary btn-lg" id="prNextBtn">' + U.icon(isLast ? 'checkCircle' : 'arrowRight') + '<span>' + (isLast ? 'Finish session' : 'Next question') + '</span></button><span class="action-note">' + (isLast ? 'You will see your session summary next.' : 'Question ' + (session.currentIndex + 2) + ' of ' + total + ' is next.') + '</span></div>';

    container.innerHTML =
      '<div class="practice-session">' +
        '<div class="session-top">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-pr-exit>' + U.icon('arrowLeft') + '<span>Pause &amp; exit</span></button>' +
          '<div class="session-title"><span class="kicker">Practice session</span><strong>' + U.escapeHtml(scope) + modeTag + '</strong></div>' +
          '<div class="session-clocks"><span class="session-clock">' + U.icon('clock') + ' <span data-practice-clock>' + U.formatDuration(Math.max(0, Math.round((Date.now() - new Date(session.startedAt).getTime()) / 1000))) + '</span></span></div>' +
        '</div>' +
        '<div class="session-progress-panel panel">' +
          '<div class="row-between"><span class="session-step">Question <strong>' + (session.currentIndex + 1) + '</strong> of ' + total + '</span><span class="session-tally"><span class="tally-good">' + U.icon('check') + ' ' + correctSoFar + ' correct</span><span class="tally-bad">' + U.icon('x') + ' ' + wrongSoFar + ' incorrect</span></span></div>' +
          U.progressBar(progressPct, { className: 'session-progress', label: 'Session progress' }) +
        '</div>' +
        '<section class="panel practice-question-card">' +
          '<div class="practice-q-meta">' + U.partBadge(q.part, true) + '<span class="q-id">' + (q.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(q.number) + '</span><span class="q-topic">' + U.escapeHtml(q.topic) + '</span><span class="practice-attempt-state ' + (triedFirst ? 'is-second' : '') + '">' + (resolved ? resultLabel(resolved.result) : (triedFirst ? 'Second attempt' : 'First attempt')) + '</span></div>' +
          '<div class="q-text">' + q.question + '</div>' +
          U.figureHtml(q.figure) +
          optionsHtml +
          '<div class="session-feedback" aria-live="polite">' + feedbackHtml + '</div>' +
          actionBlock +
        '</section>' +
        solutionHtml +
      '</div>';

    bindSession(container, session, q);
    startClock(session);
  }

  function bindSession(container, session, q) {
    const qid = q.id;
    container.querySelectorAll('[data-pr-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (session.results[qid]) return;
        const id = btn.getAttribute('data-pr-choice');
        if (session.currentWrong && session.currentWrong.indexOf(id) !== -1) return;
        session.selected = id;
        Progress.commit();
        rerender(container, true);
      });
    });

    const checkBtn = container.querySelector('#prCheckBtn');
    if (checkBtn) checkBtn.addEventListener('click', function () {
      if (session.results[qid] || !session.selected) return;
      if (session.currentWrong && session.currentWrong.indexOf(session.selected) !== -1) return;
      const outcome = resolveAnswer(session, q, session.selected);
      if (outcome.kind === 'hint') {
        Progress.commit();
        rerender(container, true);
        return;
      }
      Progress.recordPractice(qid, outcome.result);
      if (outcome.kind === 'incorrect') {
        Mistakes.recordMistake(q, outcome.wrongAnswers);
      }
      rerender(container, false);
      const fb = container.querySelector('.session-feedback');
      if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });

    const nextBtn = container.querySelector('#prNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', function () {
      if (!session.results[qid]) return;
      if (session.currentIndex >= session.questionIds.length - 1) {
        finishSession(container, session);
      } else {
        session.currentIndex++;
        session.selected = null;
        session.currentWrong = [];
        Progress.commit();
        rerender(container, false);
        window.scrollTo(0, 0);
      }
    });

    const exitBtn = container.querySelector('[data-pr-exit]');
    if (exitBtn) exitBtn.addEventListener('click', async function () {
      const ok = await U.confirm({ title: 'Pause this practice session?', message: 'Your answers so far are saved. You can resume from the Practice tab whenever you are ready.', confirmText: 'Pause & exit', cancelText: 'Keep practicing', icon: 'clock' });
      if (!ok) return;
      ui.paused = true;
      ui.screen = 'select';
      rerender(container, false);
      window.scrollTo(0, 0);
    });

    const gotoMistakes = container.querySelector('[data-pr-goto-mistakes]');
    if (gotoMistakes) gotoMistakes.addEventListener('click', function () {
      // Keep the active session saved; navigate to Mistakes.
      ui.paused = true;
      window.CS.App.navigate('mistakes');
    });
  }

  function finishSession(container, session) {
    const finishedAt = new Date().toISOString();
    const summary = summaryOf(session, finishedAt);
    session.finishedAt = finishedAt;
    session.summary = summary;
    session.completedAt = finishedAt;
    Progress.state.practice.lastSession = session;
    Progress.state.practice.activeSession = null;
    Progress.state.stats.practiceSessionsCompleted = (Progress.state.stats.practiceSessionsCompleted || 0) + 1;
    Progress.commit();
    ui.paused = false;
    ui.screen = 'summary';
    stopClock();
    render(container);
    window.scrollTo(0, 0);
  }

  /* ---------------- Summary screen ---------------- */
  function renderSummary(container, session) {
    stopClock();
    const s = session.summary || summaryOf(session, session.finishedAt);
    const msg = s.accuracy >= 90 ? 'Outstanding command of this set.'
      : s.accuracy >= 75 ? 'Strong work — a few refinements left.'
      : s.accuracy >= 60 ? 'Solid foundation — keep tightening the gaps.'
      : 'Good start — reviewing the solutions will pay off.';
    const hasIncorrect = s.incorrect > 0;
    const cards = [
      { label: 'Total questions', value: s.total, cls: 'neutral', icon: 'list' },
      { label: 'Correct answers', value: s.correct, cls: 'good', icon: 'checkCircle' },
      { label: 'Incorrect answers', value: s.incorrect, cls: 'bad', icon: 'xCircle' },
      { label: 'First-attempt correct', value: s.firstCorrect, cls: 'good', icon: 'sparkles' },
      { label: 'Second-attempt correct', value: s.secondCorrect, cls: 'warn', icon: 'lightbulb' },
      { label: 'Accuracy', value: U.fmtPct(s.accuracy), cls: 'accent', icon: 'target' },
      { label: 'Time spent', value: U.formatDuration(s.timeSpentSec), cls: 'neutral', icon: 'clock' }
    ];
    container.innerHTML =
      '<header class="summary-hero panel">' +
        '<div class="summary-hero-copy">' +
          '<span class="eyebrow">' + U.icon('checkCircle') + 'Practice complete</span>' +
          '<h1>' + U.escapeHtml(scopeLabel(session.partFilter)) + (session.mode === 'retryIncorrect' ? ' · retry incorrect' : '') + ' summary</h1>' +
          '<p>' + msg + ' Every result below comes from this completed session and is saved on this device.</p>' +
          '<div class="summary-actions">' +
            '<button type="button" class="btn btn-primary" data-summary-action="retry"' + (hasIncorrect ? '' : ' disabled') + '>' + U.icon('refresh') + '<span>Retry incorrect (' + s.incorrect + ')</span></button>' +
            '<button type="button" class="btn btn-secondary" data-summary-action="restart">' + U.icon('refresh') + '<span>Restart session</span></button>' +
            '<button type="button" class="btn btn-secondary" data-summary-action="review">' + U.icon('eye') + '<span>Review solutions</span></button>' +
            '<button type="button" class="btn btn-ghost" data-summary-action="select">' + U.icon('arrowLeft') + '<span>Return to part selection</span></button>' +
          '</div>' +
        '</div>' +
        '<div class="score-ring" style="--score:' + s.accuracy + '" role="img" aria-label="Accuracy ' + s.accuracy + '%">' +
          '<div class="score-ring-inner"><strong>' + U.fmtPct(s.accuracy) + '</strong><span>Accuracy</span></div>' +
        '</div>' +
      '</header>' +
      '<section class="summary-metrics" aria-label="Session results">' + cards.map(function (c) {
        return '<div class="metric-card metric-' + c.cls + '"><span class="metric-icon">' + U.icon(c.icon) + '</span><div><strong>' + c.value + '</strong><span>' + c.label + '</span></div></div>';
      }).join('') + '</section>' +
      '<section class="panel summary-next">' +
        '<div class="summary-next-copy"><span class="kicker">What next?</span><h2>' + (hasIncorrect ? 'Review the questions you missed, then retry them.' : 'Every answer was correct — review or try a new part.') + '</h2>' +
        '<p>' + (hasIncorrect ? 'Incorrect questions were added to Mistakes Review. Retry them here or there; only a successful retry in Mistakes Review marks a mistake as understood.' : 'You can still review every solution from this session or return to the part selection screen.') + '</p></div>' +
        '<div class="summary-next-actions">' +
          (hasIncorrect ? '<button type="button" class="btn btn-secondary" data-summary-action="goto-mistakes">' + U.icon('mistakes') + '<span>Open Mistakes Review</span></button>' : '') +
          '<button type="button" class="btn btn-ghost" data-summary-action="select">Part selection</button>' +
        '</div>' +
      '</section>' +
      '<section class="panel summary-list-panel"><div class="panel-head"><div><span class="kicker">Quick glance</span><h3>Question-by-question results</h3></div><span class="muted">' + U.formatDate(session.finishedAt) + '</span></div>' +
        '<div class="summary-q-list">' + session.questionIds.map(function (id, i) {
          const q = DATA.getQuestion(id), r = session.results[id];
          if (!q || !r) return '';
          return '<button type="button" class="summary-q-item result-' + r.result + '" data-summary-review="' + id + '"><span class="sq-num">' + (i + 1) + '</span><span class="sq-main"><strong>' + (q.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(q.number) + '</strong><span>' + U.escapeHtml(q.topic) + '</span></span><span class="sq-result">' + resultLabel(r.result) + '</span>' + U.icon('chevronRight') + '</button>';
        }).join('') + '</div>' +
      '</section>';

    bindSummary(container, session);
  }

  function bindSummary(container, session) {
    const s = session.summary;
    container.querySelectorAll('[data-summary-action]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const action = btn.getAttribute('data-summary-action');
        if (action === 'select') { ui.screen = 'select'; ui.paused = false; render(container); window.scrollTo(0, 0); return; }
        if (action === 'review') { ui.screen = 'review'; render(container); window.scrollTo(0, 0); return; }
        if (action === 'goto-mistakes') { window.CS.App.navigate('mistakes'); return; }
        if (action === 'restart') {
          const ok = await U.confirm({ title: 'Restart this session?', message: 'All questions from this session will be reset and attempted again from the beginning. Your saved progress and mistakes are kept.', confirmText: 'Restart session', icon: 'refresh' });
          if (!ok) return;
          beginSession(container, session.partFilter, { force: true, ids: session.questionIds.slice(), mode: session.mode });
          return;
        }
        if (action === 'retry') {
          const incorrectIds = session.questionIds.filter(function (id) { return session.results[id] && session.results[id].result === 'incorrect'; });
          if (!incorrectIds.length) { U.toast('There are no incorrect questions to retry.', 'info'); return; }
          beginSession(container, session.partFilter, { force: true, ids: incorrectIds, mode: 'retryIncorrect' });
        }
      });
    });
    container.querySelectorAll('[data-summary-review]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.screen = 'review';
        render(container);
        window.scrollTo(0, 0);
        const id = btn.getAttribute('data-summary-review');
        const item = container.querySelector('[data-review-item="' + id + '"]');
        if (item) { item.open = true; item.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      });
    });
  }

  /* ---------------- Solutions review screen ---------------- */
  function renderReview(container, session) {
    stopClock();
    const s = session.summary || summaryOf(session, session.finishedAt);
    const items = session.questionIds.map(function (id, i) {
      const q = DATA.getQuestion(id), r = session.results[id];
      if (!q || !r) return '';
      const statusCls = r.result === 'incorrect' ? 'status-bad' : (r.result === 'secondCorrect' ? 'status-warn' : 'status-good');
      const wrongText = r.wrongAnswers && r.wrongAnswers.length ? ' · wrong: ' + r.wrongAnswers.map(function (w) { return U.escapeHtml(w); }).join(', ') : '';
      const selectedHtml = U.choicesStaticHtml(q, { highlightCorrect: true, markSelected: r.result === 'incorrect' ? r.selected : null });
      return '<details class="panel review-item" data-review-item="' + U.escapeHtml(id) + '">' +
        '<summary class="review-summary">' +
          '<span class="review-num">' + (i + 1) + '</span>' +
          '<span class="review-main"><span class="review-tags">' + U.partBadge(q.part, true) + '<strong>' + (q.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(q.number) + '</strong><span class="status-pill ' + statusCls + '">' + resultLabel(r.result) + '</span></span><span class="review-topic">' + U.escapeHtml(q.topic) + ' · your answer: ' + U.escapeHtml(r.selected) + wrongText + ' · correct: ' + U.escapeHtml(q.correctAnswer) + '</span></span>' +
          U.icon('chevronDown') +
        '</summary>' +
        '<div class="review-body">' +
          '<div class="review-question"><div class="q-text">' + q.question + '</div>' + U.figureHtml(q.figure) + selectedHtml + '</div>' +
          '<div class="review-solution"><div class="inline-solution-head"><span class="kicker">Worked solution</span><h3>Step by step</h3></div>' + U.solutionInner(q) + '</div>' +
        '</div>' +
      '</details>';
    }).join('');

    container.innerHTML =
      '<div class="detail-toolbar">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-review-back>' + U.icon('arrowLeft') + '<span>Back to summary</span></button>' +
        '<div class="detail-toolbar-right"><span class="muted">' + U.escapeHtml(scopeLabel(session.partFilter)) + ' · ' + s.correct + '/' + s.total + ' correct · ' + U.fmtPct(s.accuracy) + '</span></div>' +
      '</div>' +
      '<header class="review-head panel">' +
        '<div><span class="eyebrow">' + U.icon('eye') + 'Solutions review</span><h1>Every question from this session, with full working.</h1><p>Open any question to see the original wording, your answer, the correct answer and the complete step-by-step solution.</p></div>' +
        '<div class="review-head-actions"><button type="button" class="btn btn-secondary btn-sm" data-review-expand="all">' + U.icon('chevronDown') + '<span>Expand all</span></button><button type="button" class="btn btn-ghost btn-sm" data-review-expand="none">' + U.icon('chevronRight') + '<span>Collapse all</span></button></div>' +
      '</header>' +
      '<div class="review-list">' + items + '</div>';

    const back = container.querySelector('[data-review-back]');
    if (back) back.addEventListener('click', function () { ui.screen = 'summary'; render(container); window.scrollTo(0, 0); });
    container.querySelectorAll('[data-review-expand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const open = btn.getAttribute('data-review-expand') === 'all';
        container.querySelectorAll('[data-review-item]').forEach(function (d) { d.open = open; });
      });
    });
  }

  window.CS = window.CS || {};
  window.CS.PracticeCore = {
    idsForFilter: idsForFilter,
    createSession: createSession,
    resolveAnswer: resolveAnswer,
    summaryOf: summaryOf,
    resultLabel: resultLabel
  };
  window.CS.Practice = {
    render: function (container) { if (container) render(container); },
    onEnter: function () { onEnter(); },
    resetUi: function () { stopClock(); ui.screen = 'select'; ui.paused = false; }
  };
})();
