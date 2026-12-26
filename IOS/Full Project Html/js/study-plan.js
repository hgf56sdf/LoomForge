/* ==========================================================================
   Physics Final Study Platform — My 2-Day Study Plan + Formula Sheet
   Day 1 (today): learning — 10 lessons + 3-question checks, start SAAT.
   Day 2 (tomorrow): practice — finish SAAT, Compilation, Old Quizzes, mistakes,
   weak chapters, Final Exam Simulator, review exam misses, revise formulas.
   Auto tasks read real progress; only formula revision is manually checkable.
   Unfinished Day 1 tasks can be redistributed to Day 2 without being marked done.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  function pad(n) { return String(n).padStart(2, '0'); }
  function dateKey(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function addDays(key, n) {
    const [y, m, d] = key.split('-').map(Number);
    return dateKey(new Date(y, m - 1, d + n));
  }
  function prettyDate(key) {
    if (!key) return '';
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function fmtDuration(minutes) {
    const m = Math.max(0, Math.round(minutes));
    const h = Math.floor(m / 60);
    const r = m % 60;
    if (h <= 0) return `${r} min`;
    return r ? `${h}h ${r}m` : `${h}h`;
  }

  function firstLessonIdForChapter(chapterId) {
    const l = (PP.lessons || []).find((x) => x.chapterId === chapterId);
    return l ? l.id : '21-1';
  }

  const DAY1_TITLE = 'Day 1 — Today: Learning';
  const DAY2_TITLE = 'Day 2 — Tomorrow: Practice';

  function buildBaseTasks(planOverride) {
    const s = PP.progress.getState();
    const stats = PP.progress.computeStats();
    const plan = planOverride || s.studyPlan || { manual: {} };
    const day1 = [];
    const day2 = [];

    // ---------- DAY 1: 10 lessons ----------
    (PP.lessons || []).forEach((lesson) => {
      const view = PP.progress.lessonEntryView(lesson.id);
      const done = view.completed;
      let detail;
      if (done) detail = `Completed · lesson check ${view.score}/3 (${U.pct(view.score, 3)}%)`;
      else if (view.answered > 0) detail = `In progress · ${view.answered}/3 check questions answered${view.reachedEnd ? '' : ' · finish reading the blocks'}`;
      else detail = 'Read the short summary blocks, then answer the 3 check questions';
      day1.push({
        id: `lesson:${lesson.id}`,
        day: 1,
        kind: 'lesson',
        title: `Lesson ${lesson.chapterNumber}.${lesson.section} — ${lesson.title}`,
        detail: detail,
        link: `#/learn/${lesson.id}`,
        linkLabel: done ? 'Review lesson' : 'Open lesson',
        estimateMin: 10,
        completed: done,
        progressPct: done ? 100 : view.answered > 0 ? 34 : 0,
        manual: false
      });
    });

    // ---------- DAY 1: Start SAAT ----------
    const saatNext = PP.progress.nextIncompleteSaat();
    day1.push({
      id: 'd1-saat-start',
      day: 1,
      kind: 'saat',
      title: 'Start the SAAT questions',
      detail: stats.saatStudied > 0
        ? `Started · ${stats.saatStudied}/111 originals studied · ${stats.saatCompleted}/111 practice completed`
        : 'Study at least one original question + solution and complete its practice step',
      link: saatNext ? `#/saat/${saatNext.id}` : '#/saat',
      linkLabel: stats.saatStudied > 0 ? (saatNext ? `Continue SAAT ${saatNext.id}` : 'Review SAAT') : 'Start SAAT 7.21',
      estimateMin: 20,
      completed: stats.saatStudied >= 1,
      progressPct: stats.saatStudied >= 1 ? 100 : 0,
      manual: false
    });

    // ---------- DAY 2: Finish SAAT ----------
    day2.push({
      id: 'd2-saat-finish',
      day: 2,
      kind: 'saat',
      title: 'Finish SAAT questions',
      detail: `${stats.saatCompleted}/${stats.saatTotal} practice questions completed · ${stats.saatStudied}/${stats.saatTotal} originals studied`,
      link: saatNext ? `#/saat/${saatNext.id}` : '#/saat',
      linkLabel: stats.saatCompleted >= stats.saatTotal ? 'Review SAAT' : saatNext ? `Resume SAAT ${saatNext.id}` : 'Open SAAT',
      estimateMin: 75,
      completed: stats.saatTotal > 0 && stats.saatCompleted >= stats.saatTotal,
      progressPct: U.pct(stats.saatCompleted, stats.saatTotal),
      manual: false
    });

    // ---------- DAY 2: Compilation ----------
    const compNext = PP.progress.nextIncompleteCompilation();
    day2.push({
      id: 'd2-compilation',
      day: 2,
      kind: 'compilation',
      title: 'Complete Compilation questions',
      detail: `${stats.compCompleted}/${stats.compTotal} questions finalized · ${stats.compCorrect} final correct`,
      link: compNext ? `#/compilation/q/${compNext.n}` : '#/compilation',
      linkLabel: stats.compCompleted >= stats.compTotal ? 'Review Compilation' : compNext ? `Resume Q${compNext.n}` : 'Open Compilation',
      estimateMin: 65,
      completed: stats.compTotal > 0 && stats.compCompleted >= stats.compTotal,
      progressPct: U.pct(stats.compCompleted, stats.compTotal),
      manual: false
    });

    // ---------- DAY 2: Old Quizzes ----------
    const quizNext = PP.progress.nextIncompleteQuiz();
    day2.push({
      id: 'd2-quizzes',
      day: 2,
      kind: 'quizzes',
      title: 'Complete Old Quizzes',
      detail: `${stats.quizCompleted}/${stats.quizTotal} unique old-quiz questions finalized · ${stats.quizCorrect} final correct`,
      link: quizNext ? `#/quizzes/${quizNext.category.id}/q/${quizNext.question.n}` : '#/quizzes',
      linkLabel: stats.quizCompleted >= stats.quizTotal ? 'Review Old Quizzes' : quizNext ? `Resume ${quizNext.category.shortTitle} Q${quizNext.question.n}` : 'Open Old Quizzes',
      estimateMin: 45,
      completed: stats.quizTotal > 0 && stats.quizCompleted >= stats.quizTotal,
      progressPct: U.pct(stats.quizCompleted, stats.quizTotal),
      manual: false
    });

    // ---------- DAY 2: Review mistakes ----------
    const mistakesDone = stats.totalMistakes > 0
      ? (stats.mistakesReviewedOnce >= stats.totalMistakes && stats.mistakesNeedingRetry === 0)
      : stats.examAttempts >= 1;
    day2.push({
      id: 'd2-mistakes',
      day: 2,
      kind: 'mistakes',
      title: 'Review mistakes',
      detail: stats.totalMistakes > 0
        ? `${stats.mistakesReviewedOnce}/${stats.totalMistakes} mistakes retried correctly at least once · ${stats.mistakesNeedingRetry} need a retry now · ${stats.repeatedMistakes} repeated`
        : stats.examAttempts >= 1
          ? 'No mistakes collected — every answer so far was correct, including your exam attempt'
          : 'No mistakes collected yet — this task activates once you miss a question (or completes with an exam if you stay perfect)',
      link: stats.totalMistakes > 0 ? '#/mistakes/retry' : '#/mistakes',
      linkLabel: stats.totalMistakes > 0 ? (stats.mistakesNeedingRetry > 0 ? 'Retry priority mistakes' : 'Open Mistake Review') : 'Open Mistake Review',
      estimateMin: 25,
      completed: mistakesDone,
      progressPct: stats.totalMistakes > 0 ? U.pct(stats.mistakesReviewedOnce, stats.totalMistakes) : (mistakesDone ? 100 : 0),
      manual: false
    });

    // ---------- DAY 2: Revisit weak chapters ----------
    const chaptersAtTarget = stats.chapterList.filter((c) => c.outcomes > 0 && c.accuracy >= 80).length;
    const weak80 = stats.chapterList.filter((c) => c.outcomes > 0 && c.accuracy < 80).sort((a, b) => a.accuracy - b.accuracy);
    const weakest = weak80[0] || null;
    const weakDone = stats.chapterList.length > 0 && stats.chapterList.every((c) => c.outcomes > 0 && c.accuracy >= 80);
    day2.push({
      id: 'd2-weak-chapters',
      day: 2,
      kind: 'weak',
      title: 'Revisit weak chapters',
      detail: weakDone
        ? 'Every chapter is at 80%+ final accuracy with completed questions'
        : weakest
          ? `${chaptersAtTarget}/5 chapters at 80%+ · weakest now: Chapter ${weakest.number} ${weakest.label} (${weakest.accuracy}%)`
          : `${chaptersAtTarget}/5 chapters at 80%+ · answer questions in every chapter to build the picture`,
      link: weakest ? `#/learn/${firstLessonIdForChapter(weakest.id)}` : '#/progress',
      linkLabel: weakest ? `Review Chapter ${weakest.number} lesson` : 'Open My Progress',
      estimateMin: 20,
      completed: weakDone,
      progressPct: U.pct(chaptersAtTarget, stats.chapterList.length || 5),
      manual: false
    });

    // ---------- DAY 2: Take Final Exam Simulator ----------
    const activeExam = s.exam && s.exam.active;
    day2.push({
      id: 'd2-exam',
      day: 2,
      kind: 'exam',
      title: 'Take the Final Exam Simulator',
      detail: stats.examAttempts > 0
        ? `Completed ${stats.examAttempts} attempt${stats.examAttempts === 1 ? '' : 's'} · latest ${stats.latestExamScore}/${stats.latestExamTotal} (${PP.exam.percentText(stats.latestExam.scorePct)}) · best ${PP.exam.percentText(stats.bestExamPct)}`
        : activeExam
          ? `${activeExam.modeLabel} in progress · ${activeExam.answers.filter((a) => Number.isInteger(a)).length}/${activeExam.total} answered`
          : 'Full Exam (40 Q · 60 min) or Short Practice (20 Q · 30 min) — answers hidden until submission',
      link: activeExam ? '#/exam/take' : '#/exam',
      linkLabel: activeExam ? 'Resume active exam' : stats.examAttempts > 0 ? 'Take another exam' : 'Open Exam Simulator',
      estimateMin: 60,
      completed: stats.examAttempts >= 1,
      progressPct: stats.examAttempts > 0 ? 100 : 0,
      manual: false
    });

    // ---------- DAY 2: Review incorrect answers ----------
    let reviewDone = false;
    let reviewDetail = 'Take a Final Exam Simulator attempt first';
    let reviewLink = '#/exam';
    let reviewLinkLabel = 'Open Exam Simulator';
    let reviewPct = 0;
    if (stats.latestExam) {
      const latest = stats.latestExam;
      const wk = Array.isArray(latest.wrongKeys) ? latest.wrongKeys : [];
      reviewLink = `#/exam/results/${latest.id}`;
      reviewLinkLabel = 'Open latest exam review';
      if (wk.length === 0) {
        reviewDone = true;
        reviewPct = 100;
        reviewDetail = 'Latest exam had no incorrect answers — perfect score';
      } else {
        const mistakes = PP.mistakes.getMistakes();
        let reviewed = 0;
        wk.forEach((key) => {
          const m = mistakes[key];
          if (!m || !Array.isArray(m.retryHistory)) return;
          const hasCorrectAfter = m.retryHistory.some((h) => h.correct && Number(h.at) > Number(latest.submittedAt));
          if (hasCorrectAfter) reviewed += 1;
        });
        reviewDone = reviewed >= wk.length;
        reviewPct = U.pct(reviewed, wk.length);
        reviewDetail = `${reviewed}/${wk.length} incorrect answers from your latest exam retried correctly after it`;
        reviewLinkLabel = reviewDone ? 'Review latest exam' : 'Retry exam mistakes';
        if (!reviewDone) reviewLink = '#/mistakes/retry';
      }
    }
    day2.push({
      id: 'd2-review-exam',
      day: 2,
      kind: 'review',
      title: 'Review incorrect answers',
      detail: reviewDetail,
      link: reviewLink,
      linkLabel: reviewLinkLabel,
      estimateMin: 15,
      completed: reviewDone,
      progressPct: reviewPct,
      manual: false
    });

    // ---------- DAY 2: Revise important formulas (manual) ----------
    const formulasDone = Boolean(plan.manual && plan.manual.formulas);
    day2.push({
      id: 'd2-formulas',
      day: 2,
      kind: 'formulas',
      title: 'Revise important formulas',
      detail: formulasDone ? 'Marked as revised — tick again if you want to revise them another day' : 'Open the compact formula sheet and tick this box when you have revised every formula card',
      link: '#/formulas',
      linkLabel: 'Open formula sheet',
      estimateMin: 20,
      completed: formulasDone,
      progressPct: formulasDone ? 100 : 0,
      manual: true,
      manualKey: 'formulas'
    });

    return { day1: day1, day2: day2 };
  }

  function computeSummary(planArg) {
    const s = PP.progress.getState();
    const today = dateKey(new Date());
    const plan = planArg || s.studyPlan;
    const base = buildBaseTasks(plan);
    const day1Date = plan.day1Date || today;
    const day2Date = addDays(day1Date, 1);
    const validIds = new Set(base.day1.map((t) => t.id));
    const carriedIds = Array.from(new Set((plan.carriedIds || []).filter((id) => validIds.has(id))));
    const byId = {};
    base.day1.forEach((t) => { byId[t.id] = t; });
    base.day2.forEach((t) => { byId[t.id] = t; });
    const carriedTasks = carriedIds.map((id) => Object.assign({}, byId[id], { day: 1, carried: true }));
    const day2All = carriedTasks.concat(base.day2).map((t) => Object.assign({}, t, { shownOnDay2: true }));

    const completedDay1 = base.day1.filter((t) => t.completed).length;
    const completedDay2Base = base.day2.filter((t) => t.completed).length;
    const completedCarried = carriedTasks.filter((t) => t.completed).length;
    const completedAll = completedDay1 + completedDay2Base; // carried are Day 1 tasks, counted once
    const totalAll = base.day1.length + base.day2.length;
    const day2Workload = base.day2.length + carriedTasks.length;
    const day2Done = completedDay2Base + completedCarried;

    const estDay1 = base.day1.reduce((n, t) => n + t.estimateMin, 0);
    const estDay2Base = base.day2.reduce((n, t) => n + t.estimateMin, 0);
    const estCarried = carriedTasks.reduce((n, t) => n + t.estimateMin, 0);
    const remDay1 = base.day1.filter((t) => !t.completed).reduce((n, t) => n + t.estimateMin, 0);
    const remDay2Base = base.day2.filter((t) => !t.completed).reduce((n, t) => n + t.estimateMin, 0);
    const remDay2 = day2All.filter((t) => !t.completed).reduce((n, t) => n + t.estimateMin, 0);
    const remUnique = remDay1 + remDay2Base; // carried tasks stay Day 1 tasks, so count once

    const day1Sub = today === day1Date
      ? 'Today'
      : today > day1Date
        ? (carriedIds.length
          ? `Yesterday (${prettyDate(day1Date)}) — ${carriedIds.length} unfinished task${carriedIds.length === 1 ? '' : 's'} moved to Day 2`
          : `Yesterday (${prettyDate(day1Date)}) — unfinished tasks can move to Day 2`)
        : prettyDate(day1Date);

    return {
      today: today,
      day1Date: day1Date,
      day2Date: day2Date,
      plan: plan,
      day1: base.day1,
      day2Base: base.day2,
      day2All: day2All,
      carriedIds: carriedIds,
      carriedTasks: carriedTasks,
      day1Sub: day1Sub,
      day2Sub: today === day1Date ? `Tomorrow · ${prettyDate(day2Date)}` : today === day2Date ? `Today · ${prettyDate(day2Date)}` : prettyDate(day2Date),
      isDay2OrLater: today > day1Date,
      completedAll: completedAll,
      totalAll: totalAll,
      overallPct: U.pct(completedAll, totalAll),
      day1Done: completedDay1,
      day1Total: base.day1.length,
      day1Pct: U.pct(completedDay1, base.day1.length),
      day2Done: day2Done,
      day2Total: day2Workload,
      day2Pct: U.pct(day2Done, day2Workload),
      estDay1: estDay1,
      estDay2Base: estDay2Base,
      estCarried: estCarried,
      estDay2Total: estDay2Base + estCarried,
      remDay1: remDay1,
      remDay2Base: remDay2Base,
      remDay2: remDay2,
      remUnique: remUnique,
      unfinishedDay1Ids: base.day1.filter((t) => !t.completed).map((t) => t.id)
    };
  }

  function prepare() {
    const today = dateKey(new Date());
    let s = PP.progress.getState();
    if (!s.studyPlan || !s.studyPlan.day1Date) {
      PP.progress.update((st) => {
        if (!st.studyPlan) st.studyPlan = { day1Date: null, manual: {}, carriedIds: [], autoCarryForDate: null };
        if (!st.studyPlan.day1Date) st.studyPlan.day1Date = today;
        if (!st.studyPlan.manual || typeof st.studyPlan.manual !== 'object') st.studyPlan.manual = {};
        if (!Array.isArray(st.studyPlan.carriedIds)) st.studyPlan.carriedIds = [];
      });
      s = PP.progress.getState();
    }
    const plan = s.studyPlan;
    // Automatic redistribution the day after Day 1: unfinished Day 1 tasks move to Day 2,
    // remaining unchecked (never marked complete automatically).
    if (today > plan.day1Date && plan.autoCarryForDate !== today) {
      const summary = computeSummary(plan);
      const unfinished = summary.day1.filter((t) => !t.completed).map((t) => t.id);
      PP.progress.update((st) => {
        const sp = st.studyPlan;
        sp.carriedIds = Array.from(new Set([...(sp.carriedIds || []), ...unfinished]));
        sp.autoCarryForDate = today;
      });
    }
    return PP.progress.getState().studyPlan;
  }

  function getSummary() {
    const plan = prepare();
    return computeSummary(plan);
  }

  function setManual(taskId, value) {
    PP.progress.update((st) => {
      if (!st.studyPlan) st.studyPlan = { day1Date: dateKey(new Date()), manual: {}, carriedIds: [], autoCarryForDate: null };
      if (!st.studyPlan.manual) st.studyPlan.manual = {};
      st.studyPlan.manual[taskId] = Boolean(value);
    });
  }

  function carryUnfinishedToDay2() {
    const summary = computeSummary();
    const unfinished = summary.day1.filter((t) => !t.completed).map((t) => t.id);
    if (!unfinished.length) return 0;
    PP.progress.update((st) => {
      if (!st.studyPlan) st.studyPlan = { day1Date: dateKey(new Date()), manual: {}, carriedIds: [], autoCarryForDate: null };
      st.studyPlan.carriedIds = Array.from(new Set([...(st.studyPlan.carriedIds || []), ...unfinished]));
    });
    return unfinished.length;
  }

  function uncarryAll() {
    PP.progress.update((st) => {
      if (st.studyPlan) st.studyPlan.carriedIds = [];
    });
  }

  /* ======================================================================
     Task row + page
     ====================================================================== */

  function taskRow(t, opts) {
    const o = opts || {};
    const checkInner = t.completed ? U.icon('check') : '';
    const toggleId = t.manualKey || t.id;
    const checkbox = t.manual
      ? `<button class="plan-check ${t.completed ? 'is-done' : ''}" type="button" role="checkbox" aria-checked="${t.completed}" data-plan-toggle="${toggleId}" aria-label="Mark ${U.escapeHtml(t.title)} ${t.completed ? 'not revised' : 'revised'}">${checkInner}</button>`
      : `<span class="plan-check ${t.completed ? 'is-done' : ''}" role="checkbox" aria-checked="${t.completed}" aria-label="${U.escapeHtml(t.title)} — ${t.completed ? 'complete' : 'not complete'}; updates automatically" title="Updates automatically from your activity">${checkInner}</span>`;
    const statusChip = t.completed
      ? `<span class="chip chip-success">${U.icon('circle-check')} Complete</span>`
      : t.progressPct > 0
        ? `<span class="chip chip-warning">${U.icon('rotate')} In progress · ${t.progressPct}%</span>`
        : `<span class="chip">${t.manual ? 'Manual check' : 'Not started'}</span>`;
    const badges = [];
    if (o.carried) badges.push(`<span class="chip chip-warning">${U.icon('arrow-right')} Carried from Day 1</span>`);
    if (o.movedOnDay1) badges.push(`<span class="chip chip-warning">${U.icon('arrow-right')} Moved to Day 2</span>`);
    return `<li class="plan-task ${t.completed ? 'is-complete' : ''}" data-task-id="${U.escapeHtml(t.id)}">
      ${checkbox}
      <div class="plan-task-main">
        <div class="plan-task-title-row">
          <strong class="plan-task-title">${U.escapeHtml(t.title)}</strong>
          <span class="plan-task-time">${U.icon('clock')} ~${t.estimateMin} min</span>
        </div>
        <p class="plan-task-detail">${t.detail}</p>
        ${t.progressPct > 0 && !t.completed ? `<div class="progress-bar progress-bar-sm plan-task-bar"><span class="progress-fill" style="width:${t.progressPct}%"></span></div>` : ''}
        <div class="cluster plan-task-tags">${statusChip}${badges.join('')}${t.manual ? `<span class="chip chip-secondary">${U.icon('pencil')} ${t.completed ? 'Tick again to unmark' : 'Interactive check'}</span>` : `<span class="chip">${U.icon('sparkles')} Auto from activity</span>`}</div>
      </div>
      <div class="plan-task-action">
        <a class="btn btn-outline btn-sm" href="${t.link}">${U.escapeHtml(t.linkLabel)} ${U.icon('arrow-right')}</a>
      </div>
    </li>`;
  }

  function dayHeader(opts) {
    return `<div class="plan-day-head">
      <div class="plan-day-badge">${opts.day}</div>
      <div class="plan-day-copy">
        <div class="cluster"><h2 id="${opts.id}">${opts.title}</h2><span class="chip ${opts.day === 1 ? 'chip-primary' : 'chip-secondary'}">${opts.sub}</span></div>
        <p>${opts.description}</p>
      </div>
      <div class="plan-day-pct">
        <div class="ring" style="--pct:${opts.pct};--ring-size:72px;--ring-thick:7px"><div class="ring-inner"><strong>${opts.pct}%</strong></div></div>
        <span>${opts.done}/${opts.total} tasks</span>
      </div>
    </div>
    <div class="plan-day-meta">
      <span>${U.icon('clock')} Planned ${fmtDuration(opts.estTotal)} · ${fmtDuration(opts.remTotal)} remaining</span>
      <div class="progress-bar progress-bar-sm flex-1"><span class="progress-fill" style="width:${opts.pct}%"></span></div>
    </div>`;
  }

  V.studyPlan = function () {
    const summary = getSummary();
    const stats = PP.progress.computeStats();
    const carriedSet = new Set(summary.carriedIds);
    const day1Tasks = summary.day1.map((t) => taskRow(t, { movedOnDay1: carriedSet.has(t.id) && !t.completed })).join('');
    const carriedRows = summary.carriedTasks.map((t) => taskRow(t, { carried: true })).join('');
    const day2Rows = summary.day2Base.map((t) => taskRow(t)).join('');
    const unfinished = summary.unfinishedDay1Ids.length;
    const uncarriedUnfinished = summary.day1.filter((t) => !t.completed && !carriedSet.has(t.id)).length;
    const canCarry = uncarriedUnfinished > 0;
    const hasCarried = summary.carriedIds.length > 0;

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('list')} Study Plan</div>
          <h1>My 2-Day Study Plan</h1>
          <p>Day 1 builds the ideas from all 10 presentations and starts SAAT. Day 2 turns them into exam performance with practice banks, mistake review, weak-chapter repair and a timed Final Exam Simulator. Every auto task reads your real progress.</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-primary" href="#/exam">${U.icon('trophy')} Exam Simulator</a>
          <a class="btn btn-outline" href="#/formulas">${U.icon('calculator')} Formula Sheet</a>
        </div>
      </div>

      <section class="plan-hero">
        <div class="ring" style="--ring-size:120px;--ring-thick:11px;--pct:${summary.overallPct}">
          <div class="ring-inner"><strong>${summary.overallPct}%</strong><span>Plan</span></div>
        </div>
        <div class="plan-hero-copy">
          <div class="cluster mb-8">
            <span class="chip chip-primary">${U.icon('list')} 2-day plan</span>
            <span class="chip">${summary.completedAll} of ${summary.totalAll} tasks complete</span>
            <span class="chip ${summary.isDay2OrLater ? 'chip-warning' : 'chip-secondary'}">${summary.isDay2OrLater ? 'Exam window: Day 2' : 'Day 1 of 2'}</span>
          </div>
          <h2>${summary.completedAll === summary.totalAll ? 'Every plan task is complete — you are exam ready.' : summary.isDay2OrLater ? 'Day 2: practice, repair mistakes, simulate the exam.' : 'Day 1: build the full concept map first.'}</h2>
          <p>Plan started ${prettyDate(summary.day1Date)}. Day 1: ${summary.day1Done}/${summary.day1Total} tasks (${summary.day1Pct}%). Day 2 workload: ${summary.day2Done}/${summary.day2Total} tasks (${summary.day2Pct}%) including ${summary.carriedTasks.length} carried-over task${summary.carriedTasks.length === 1 ? '' : 's'}. Remaining study time: ${fmtDuration(summary.remUnique)} (each task counted once).</p>
          <div class="plan-hero-bars">
            <div><div class="progress-meta"><span>Day 1 · Learning</span><strong>${summary.day1Pct}% · ${fmtDuration(summary.remDay1)} left</strong></div><div class="progress-bar"><span class="progress-fill" style="width:${summary.day1Pct}%"></span></div></div>
            <div><div class="progress-meta"><span>Day 2 · Practice ${hasCarried ? `(+${summary.carriedIds.length} carried)` : ''}</span><strong>${summary.day2Pct}% · ${fmtDuration(summary.remDay2)} left</strong></div><div class="progress-bar"><span class="progress-fill is-success" style="width:${summary.day2Pct}%"></span></div></div>
          </div>
        </div>
        <div class="plan-hero-side">
          <div class="mini-metric-row"><span>Day 1 estimate</span><strong>${fmtDuration(summary.estDay1)}</strong></div>
          <div class="mini-metric-row"><span>Day 2 estimate</span><strong>${fmtDuration(summary.estDay2Total)}${summary.estCarried ? ` (incl. ${fmtDuration(summary.estCarried)} carried)` : ''}</strong></div>
          <div class="mini-metric-row"><span>Repeated mistakes</span><strong>${stats.repeatedMistakes}</strong></div>
          <div class="mini-metric-row"><span>Latest exam</span><strong>${stats.latestExam ? `${stats.latestExam.correct}/${stats.latestExam.total} (${PP.exam.percentText(stats.latestExam.scorePct)})` : 'Not taken yet'}</strong></div>
        </div>
      </section>

      <div class="plan-carry-bar ${canCarry ? '' : 'is-clear'}">
        <div class="info-strip flex-1">${U.icon('info')}<div><strong>Falling behind today?</strong> Auto tasks tick themselves from real activity — never manually. If Day 1 is unfinished, move those tasks to Day 2: they stay <strong>incomplete</strong>, appear in Day 2's carried-over list, and keep their original links.${summary.isDay2OrLater && hasCarried ? ' Unfinished Day 1 tasks were automatically carried over because Day 2 has arrived.' : ''}</div></div>
        <div class="cluster">
          ${canCarry
            ? `<button class="btn btn-primary btn-sm" type="button" data-plan-carry>${U.icon('arrow-right')} Move ${uncarriedUnfinished} unfinished Day 1 task${uncarriedUnfinished === 1 ? '' : 's'} to Day 2</button>`
            : unfinished > 0
              ? `<span class="chip chip-warning">${U.icon('arrow-right')} All ${unfinished} unfinished Day 1 task${unfinished === 1 ? '' : 's'} already on Day 2</span>`
              : `<span class="chip chip-success">${U.icon('circle-check')} No unfinished Day 1 tasks to move</span>`}
          ${hasCarried ? `<button class="btn btn-ghost btn-sm" type="button" data-plan-uncarry>${U.icon('rotate')} Return carried tasks to Day 1</button>` : ''}
        </div>
      </div>

      <div class="plan-days">
        <section class="plan-day plan-day-1" aria-labelledby="plan-day1-title">
          ${dayHeader({
            day: 1, id: 'plan-day1-title', title: 'Day 1 — Today: Learning', sub: summary.day1Sub,
            description: 'Work through all 10 short lessons and their 3-question checks, then start SAAT by studying an original, its solution and one practice step.',
            pct: summary.day1Pct, done: summary.day1Done, total: summary.day1Total,
            estTotal: summary.estDay1, remTotal: summary.remDay1
          })}
          <ol class="plan-task-list">${day1Tasks}</ol>
          <div class="info-strip">${U.icon('lightbulb')}<div><strong>Day 1 priority:</strong> understanding. Keep each lesson short — read the blocks, then prove it with the 3 check questions. You can revisit any lesson at any time.</div></div>
        </section>

        <section class="plan-day plan-day-2" aria-labelledby="plan-day2-title">
          ${dayHeader({
            day: 2, id: 'plan-day2-title', title: 'Day 2 — Tomorrow: Practice', sub: summary.day2Sub,
            description: 'Finish the question banks, repair your mistakes, lift weak chapters to 80%+, then simulate the final exam and review every miss.',
            pct: summary.day2Pct, done: summary.day2Done, total: summary.day2Total,
            estTotal: summary.estDay2Total, remTotal: summary.remDay2
          })}
          ${summary.carriedTasks.length ? `<div class="plan-carried-block">
            <div class="plan-subhead"><span class="chip chip-warning">${U.icon('arrow-right')} Carried over from Day 1</span><span>${summary.carriedTasks.filter((t) => t.completed).length}/${summary.carriedTasks.length} done · ${fmtDuration(summary.estCarried)} planned</span></div>
            <p class="muted plan-subnote">These unfinished Day 1 tasks were redistributed to Day 2 without being marked complete. Finish them first, then continue with the Day 2 practice list.</p>
            <ol class="plan-task-list">${carriedRows}</ol>
          </div>` : ''}
          <div class="plan-subhead"><span class="chip chip-secondary">${U.icon('target')} Day 2 practice &amp; exam sequence</span><span>${summary.day2Base.filter((t) => t.completed).length}/${summary.day2Base.length} complete</span></div>
          <ol class="plan-task-list">${day2Rows}</ol>
          <div class="info-strip">${U.icon('shield')}<div><strong>Day 2 priority:</strong> active practice. Final Exam Simulator results feed Mistake Review automatically; “Review incorrect answers” completes once you retry those missed questions correctly after the exam.</div></div>
        </section>
      </div>
    `;
  };

  V.bindStudyPlan = function () {
    const carry = document.querySelector('[data-plan-carry]');
    if (carry) {
      carry.addEventListener('click', () => {
        const n = carryUnfinishedToDay2();
        if (PP.router && PP.router.updateShell) PP.router.updateShell();
        PP.router.refresh({ scroll: false });
        U.toast(`${n} unfinished Day 1 task${n === 1 ? '' : 's'} moved to Day 2 — still incomplete.`, 'success');
      });
    }
    const uncarry = document.querySelector('[data-plan-uncarry]');
    if (uncarry) {
      uncarry.addEventListener('click', () => {
        uncarryAll();
        if (PP.router && PP.router.updateShell) PP.router.updateShell();
        PP.router.refresh({ scroll: false });
        U.toast('Carried tasks returned to Day 1. Nothing was marked complete.', 'success');
      });
    }
    document.querySelectorAll('[data-plan-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-plan-toggle');
        const st = PP.progress.getState();
        const cur = Boolean(st.studyPlan && st.studyPlan.manual && st.studyPlan.manual[id]);
        setManual(id, !cur);
        if (PP.router && PP.router.updateShell) PP.router.updateShell();
        PP.router.refresh({ scroll: false });
        U.toast(!cur ? 'Marked as revised for today.' : 'Unmarked — revise again whenever you like.', 'success');
      });
    });
  };

  /* ======================================================================
     Formula sheet page
     ====================================================================== */

  function collectFormulaBlocks() {
    const out = [];
    (PP.lessons || []).forEach((lesson) => {
      const blocks = (lesson.blocks || []).filter((b) => b.type === 'formula');
      if (!blocks.length) return;
      out.push({ lesson: lesson, blocks: blocks });
    });
    return out;
  }

  V.formulaSheet = function () {
    prepare();
    const st = PP.progress.getState();
    const done = Boolean(st.studyPlan && st.studyPlan.manual && st.studyPlan.manual.formulas);
    const groups = collectFormulaBlocks();
    const count = groups.reduce((n, g) => n + g.blocks.reduce((m, b) => m + (b.formulas || []).length, 0), 0);
    const groupHtml = groups.map((g) => {
      const l = g.lesson;
      const cards = [];
      g.blocks.forEach((b) => {
        (b.formulas || []).forEach((f) => {
          cards.push(`<div class="formula-card formula-sheet-card">
            <div class="formula-card-head"><span class="formula-name">${f.name}</span><span class="chip chip-secondary">Ch ${l.chapterNumber}.${l.section} · ${l.title}</span></div>
            <div class="formula-display">${f.expr}</div>
            <p class="formula-purpose"><strong>What it calculates:</strong> ${f.purpose}</p>
            <div class="formula-vars">${(f.vars || []).map((v) => `<div class="formula-var"><code>${v.sym}</code><span>${v.desc}</span></div>`).join('')}</div>
            <p class="formula-when"><strong>When to use:</strong><span>${f.when}</span></p>
          </div>`);
        });
      });
      return `<section class="formula-group">
        <div class="formula-group-head">
          <div><span class="chip chip-primary">Chapter ${l.chapterNumber} · Section ${l.section}</span><h2>${l.title}</h2></div>
          <a class="btn btn-ghost btn-sm" href="#/learn/${l.id}">Open short lesson ${U.icon('arrow-right')}</a>
        </div>
        <div class="formula-sheet-grid">${cards.join('')}</div>
      </section>`;
    }).join('');

    return `
      <div class="lesson-topline">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/study-plan">My 2-Day Study Plan</a> ${U.icon('chevron-right')}<span>Formula Sheet</span></nav>
        <a class="btn btn-ghost btn-sm" href="#/study-plan">${U.icon('arrow-left')} Back to Study Plan</a>
      </div>
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('calculator')} Revision</div>
          <h1>Formula Sheet</h1>
          <p>Every formula card from the 10 lessons in one compact place — ${count} formulas with what each calculates, the meaning and unit of every symbol, and when to use it. Use this for the “Revise important formulas” task on Day 2.</p>
        </div>
        <div class="page-head-actions">
          <button class="btn ${done ? 'btn-success' : 'btn-primary'}" type="button" role="checkbox" aria-checked="${done}" data-plan-toggle="formulas">${U.icon(done ? 'circle-check' : 'check')} ${done ? 'Formulas revised ✓' : 'Mark formulas as revised'}</button>
        </div>
      </div>
      <div class="info-strip mb-16">${U.icon('info')}<div>${done ? '<strong>Marked as revised.</strong> This completes the “Revise important formulas” study-plan task. Click again to unmark if you want to revise them again.' : 'Read each formula card, cover the expression, and try to write it from memory. Tick the button when you have revised all formula cards.'}</div></div>
      ${groupHtml}
    `;
  };

  V.bindFormulaSheet = V.bindStudyPlan;

  PP.studyPlan = {
    DAY1_TITLE,
    DAY2_TITLE,
    prepare,
    getSummary,
    setManual,
    carryUnfinishedToDay2,
    uncarryAll,
    buildBaseTasks,
    fmtDuration
  };
})();
