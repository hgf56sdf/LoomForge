/* ==========================================================================
   Physics Final Study Platform — Dashboard
   Every number on this page is computed from real localStorage progress.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  function statCard(opts) {
    return `<div class="stat-card">
      <div class="stat-top">
        <div class="stat-icon ${opts.tone || ''}">${U.icon(opts.icon)}</div>
        ${opts.chip || ''}
      </div>
      <div>
        <div class="stat-label">${opts.label}</div>
        <div class="stat-value">${opts.value}${opts.suffix ? `<small>${opts.suffix}</small>` : ''}</div>
      </div>
      <p class="stat-note">${opts.note || ''}</p>
      ${opts.bar == null ? '' : `<div class="progress-bar"><span class="progress-fill ${opts.barTone || ''}" style="width:${opts.bar}%"></span></div>`}
    </div>`;
  }

  function weakChapterHtml(ch, idx) {
    const acc = ch.accuracy || 0;
    const cls = acc >= 85 ? 'is-good' : acc >= 65 ? 'is-mid' : '';
    return `<div class="weak-item ${cls}">
      <div class="weak-rank">${idx + 1}</div>
      <div class="weak-info">
        <strong>Chapter ${ch.number} · ${ch.label}</strong>
        <div class="progress-bar"><span class="progress-fill ${acc >= 85 ? 'is-success' : acc < 60 ? 'is-warning' : ''}" style="width:${acc}%"></span></div>
      </div>
      <div class="weak-acc">${acc}%<small>${ch.correct}/${ch.outcomes} correct</small></div>
    </div>`;
  }

  function buildPriorityTask(stats, state) {
    const active = state.exam && state.exam.active;
    if (active && PP.exam) {
      const rem = PP.exam.remainingSeconds(active);
      const answered = Array.isArray(active.answers) ? active.answers.filter((a) => Number.isInteger(a)).length : 0;
      return {
        tag: rem > 0 ? 'Timed exam in progress' : 'Timed exam expired',
        title: `${rem > 0 ? 'Resume' : 'Submit'} your ${active.modeLabel}`,
        detail: rem > 0
          ? `${answered}/${active.total} questions answered · ${PP.exam.formatDuration(rem)} remaining. The timer keeps running while you are away.`
          : `Time expired · ${answered}/${active.total} answered. Open the attempt to submit it and record the result.`,
        link: '#/exam/take',
        cta: rem > 0 ? 'Resume Exam' : 'Submit Expired Exam',
        icon: 'trophy',
        tone: 'amber',
        meta: ['Answers hidden until submission', 'Wrong answers feed Mistake Review']
      };
    }
    if (stats.lessonsCompleted < stats.lessonsTotal) {
      const l = PP.progress.findNextIncompleteLesson();
      const view = l ? PP.progress.lessonEntryView(l.id) : null;
      return {
        tag: 'Next priority · Learning',
        title: l ? `Lesson ${l.chapterNumber}.${l.section} — ${l.title}` : 'Continue your lessons',
        detail: l
          ? `${stats.lessonsTotal - stats.lessonsCompleted} lesson${stats.lessonsTotal - stats.lessonsCompleted === 1 ? '' : 's'} remaining. ${view && view.answered > 0 ? `Check in progress (${view.answered}/3 answered) — finish the blocks and the 3 MCQs.` : 'Read the short summary blocks, then answer the 3-question check.'}`
          : 'Continue your lessons.',
        link: l ? `#/learn/${l.id}` : '#/learn',
        cta: l ? `Continue Lesson ${l.chapterNumber}.${l.section}` : 'Continue Learning',
        icon: 'book',
        tone: 'indigo',
        meta: [`${stats.lessonsCompleted}/${stats.lessonsTotal} lessons complete`, `${stats.lessonQuestionsCorrect}/${stats.lessonQuestionsTotal} lesson-check answers correct`]
      };
    }
    const nextSaat = PP.progress.nextIncompleteSaat();
    if (nextSaat) {
      const e = PP.progress.getSaatEntry(nextSaat.id);
      const detail = e.studied
        ? `${stats.saatCompleted}/${stats.saatTotal} practice questions completed. ${nextSaat.id} is taught — finish its practice step.`
        : `${stats.saatCompleted}/${stats.saatTotal} practice questions completed. Study the original, learn the solution, then try the practice step.`;
      return {
        tag: 'Next priority · SAAT',
        title: `SAAT ${nextSaat.id} — ${nextSaat.unit}`,
        detail: detail,
        link: `#/saat/${nextSaat.id}`,
        cta: e.studied ? `Finish SAAT ${nextSaat.id}` : `Continue SAAT ${nextSaat.id}`,
        icon: 'target',
        tone: 'cyan',
        meta: [`${stats.saatStudied}/${stats.saatTotal} originals studied`, `${stats.saatTotal - stats.saatCompleted} remaining`]
      };
    }
    const compNext = PP.progress.nextIncompleteCompilation();
    if (compNext) {
      return {
        tag: 'Next priority · Compilation',
        title: `Compilation Q${compNext.n} — ${compNext.module}`,
        detail: `${stats.compCompleted}/${stats.compTotal} questions finalized. ${stats.compTotal - stats.compCompleted} remaining · ${stats.compHints} hint${stats.compHints === 1 ? '' : 's'} shown so far.`,
        link: `#/compilation/q/${compNext.n}`,
        cta: `Continue Compilation Q${compNext.n}`,
        icon: 'layers',
        tone: 'indigo',
        meta: [`${stats.compCorrect} final correct`, `${stats.compTotal - stats.compCompleted} remaining`]
      };
    }
    const quizNext = PP.progress.nextIncompleteQuiz();
    if (quizNext) {
      return {
        tag: 'Next priority · Old Quizzes',
        title: `${quizNext.category.title} — ${quizNext.question.numberLabel}`,
        detail: `${stats.quizCompleted}/${stats.quizTotal} unique old-quiz questions finalized. ${stats.quizTotal - stats.quizCompleted} remaining in the three quiz sets.`,
        link: `#/quizzes/${quizNext.category.id}/q/${quizNext.question.n}`,
        cta: `Continue ${quizNext.category.shortTitle} Q${quizNext.question.n}`,
        icon: 'clipboard',
        tone: 'cyan',
        meta: [`${stats.quizCorrect} final correct`, `${stats.quizTotal - stats.quizCompleted} remaining`]
      };
    }
    if (stats.repeatedMistakes > 0) {
      const worst = stats.repeatedMistakeItems.slice().sort(PP.mistakes.priorityCompare)[0];
      return {
        tag: 'Next priority · Repeated mistakes',
        title: `Retry ${stats.repeatedMistakes} repeated mistake${stats.repeatedMistakes === 1 ? '' : 's'}`,
        detail: `Most repeated: ${worst.sourceLabel} (missed ${worst.wrongCount}×). ${stats.mistakesNeedingRetry} mistake${stats.mistakesNeedingRetry === 1 ? '' : 's'} need a retry now; correct retries never delete a mistake.`,
        link: '#/mistakes/retry',
        cta: 'Retry Repeated Mistakes',
        icon: 'rotate',
        tone: 'amber',
        meta: [`${stats.totalMistakes} total saved mistakes`, `${stats.totalWrongAttempts} wrong attempts`]
      };
    }
    if (stats.totalMistakes > 0) {
      return {
        tag: 'Next priority · Mistake Review',
        title: `Review ${stats.totalMistakes} saved mistake${stats.totalMistakes === 1 ? '' : 's'}`,
        detail: `${stats.mistakesReviewedOnce}/${stats.totalMistakes} mistakes have been retried correctly at least once · ${stats.mistakesNeedingRetry} need retry now.`,
        link: stats.mistakesNeedingRetry > 0 ? '#/mistakes/retry' : '#/mistakes',
        cta: stats.mistakesNeedingRetry > 0 ? 'Retry Priority Mistakes' : 'Open Mistake Review',
        icon: 'rotate',
        tone: 'amber',
        meta: [`${stats.mistakesReviewedOnce} recovered at least once`, `${stats.mistakesNeedingRetry} need retry`]
      };
    }
    if (stats.examAttempts === 0) {
      return {
        tag: 'Next priority · Final Exam Simulator',
        title: 'Take your first timed exam',
        detail: 'All question banks are complete. Start with the Full Exam (40 questions, 8 per chapter, 60 minutes) or a Short Practice (20 questions, 30 minutes). Answers stay hidden until you submit.',
        link: '#/exam',
        cta: 'Open Exam Simulator',
        icon: 'trophy',
        tone: 'amber',
        meta: ['40Q full exam · 60 min', '20Q short practice · 30 min']
      };
    }
    const weak = stats.weakChapters[0];
    if (weak) {
      return {
        tag: 'Next priority · Weak chapter',
        title: `Strengthen Chapter ${weak.number} — ${weak.label}`,
        detail: `Your lowest chapter accuracy is ${weak.accuracy}% (${weak.correct}/${weak.outcomes}). Re-read the short lesson, retry related mistakes, then take another exam.`,
        link: '#/progress',
        cta: 'Open My Progress',
        icon: 'chart',
        tone: 'indigo',
        meta: [`${weak.accuracy}% chapter accuracy`, `Latest exam ${stats.latestExamScore}/${stats.latestExamTotal}`]
      };
    }
    return {
      tag: 'Review cycle',
      title: 'All main tasks are complete — keep your edge',
      detail: 'Revisit formula cards, retry saved mistakes for another review, or take another Full Exam with fresh questions. Use the study plan to see what is left.',
      link: '#/study-plan',
      cta: 'Open 2-Day Study Plan',
      icon: 'trophy',
      tone: 'green',
      meta: [`Best exam ${stats.bestExamPct == null ? '—' : PP.exam.percentText(stats.bestExamPct)}`, `${stats.totalMistakes} saved mistakes kept for review`]
    };
  }

  function prepStatusCard(opts) {
    return `<a class="prep-status-card ${opts.tone || ''}" href="${opts.link}">
      <div class="prep-status-top">
        <span class="prep-status-icon">${U.icon(opts.icon)}</span>
        <span class="prep-status-value">${opts.value}</span>
      </div>
      <strong>${opts.title}</strong>
      <p>${opts.detail}</p>
      <span class="prep-status-link">${opts.linkLabel || 'Continue'} ${U.icon('arrow-right')}</span>
    </a>`;
  }

  V.dashboard = function () {
    const stats = PP.progress.computeStats();
    const countdown = PP.progress.getExamCountdown();
    const cont = PP.progress.getContinueTarget();
    const state = PP.progress.getState();
    const activity = state.activity || [];
    const finalAcc = stats.finalizedOutcomes ? stats.finalAccuracy : null;
    const firstAcc = stats.firstAttempts ? stats.firstAttemptAccuracy : null;
    const weakest = stats.weakChapters;
    const prep = buildPriorityTask(stats, state);
    const prepSummary = PP.studyPlan ? PP.studyPlan.getSummary() : null;
    const nextLesson = PP.progress.findNextIncompleteLesson();
    const nextSaatQ = PP.progress.nextIncompleteSaat();
    const nextCompQ = PP.progress.nextIncompleteCompilation();
    const nextQuizQ = PP.progress.nextIncompleteQuiz();

    const allDone = stats.overallDone >= stats.overallTotal && stats.overallTotal > 0;
    const heroIntro = stats.overallDone === 0
      ? 'Your complete exam kit is ready: 10 short lessons, 111 SAAT walkthroughs, 105 compilation questions and 82 unique old-quiz questions. Start with the first lesson and build momentum.'
      : allDone
        ? 'Every lesson, SAAT question, compilation question and old quiz is complete. Revisit any tricky idea, retake a lesson check, or review your full breakdown to stay sharp.'
        : `You're <strong>${stats.overallPercent}%</strong> through your study plan. Keep going from where you stopped, or use your weakest chapters below to target review.`;

    const nextLabel = stats.overallDone === 0 ? 'Start Studying' : 'Continue Studying';

    const continueCard = `<a class="btn btn-primary btn-lg" href="${cont.route}">${U.icon('play')} Continue Studying ${U.icon('arrow-right')}</a>`;

    const anyChapterOutcomes = stats.chapterList.some((c) => c.outcomes > 0);
    const weakestHtml = weakest.length
      ? `<div class="weak-list">${weakest.map(weakChapterHtml).join('')}</div>
         <div class="info-strip" style="margin-top:14px">${U.icon('info')}<div>Ranked by final accuracy across completed lesson checks, SAAT practice, compilation questions and old quizzes. Only chapters below 100% accuracy appear here. Answer more questions to make this picture sharper.</div></div>`
      : `<div class="empty-state">
          <div class="empty-state-icon">${U.icon('chart')}</div>
          <h3>${anyChapterOutcomes ? 'No weak chapter right now' : 'No chapter data yet'}</h3>
          <p>${anyChapterOutcomes ? 'Every chapter with completed questions is currently at 100% accuracy. Keep practising to keep this list empty — or answer more questions to reveal a chapter that needs review.' : 'Complete a lesson check, a SAAT practice question or an old quiz question and your weakest chapters will appear here automatically.'}</p>
        </div>`;

    const activityHtml = activity.length
      ? `<div class="activity-list">${activity.slice(0, 6).map((a) => `<div class="activity-item">
          <div class="activity-icon ${a.type === 'lesson' ? 'is-green' : a.type === 'saat' ? 'is-cyan' : a.icon === 'rotate' ? 'is-amber' : ''}">${U.icon(a.icon || 'book')}</div>
          <div class="activity-copy"><strong>${a.title}</strong><span>${a.detail || ''}</span></div>
          <span class="activity-time">${U.timeAgo(a.at)}</span>
        </div>`).join('')}</div>`
      : `<div class="empty-state">
          <div class="empty-state-icon">${U.icon('clock')}</div>
          <h3>No study activity yet</h3>
          <p>Your recent lessons, SAAT walkthroughs and quiz milestones will be listed here as you study.</p>
          <a class="btn btn-primary btn-sm" href="${cont.route}">${U.icon('play')} ${nextLabel}</a>
        </div>`;

    let tipTitle = 'A simple two-day plan';
    let tipText = 'Day 1: finish the 10 short lessons and their 3-question checks, then start SAAT. Day 2: finish SAAT, Compilation and Old Quizzes, retry mistakes, lift weak chapters to 80%+, take the Final Exam Simulator and revise the formula sheet.';
    if (allDone) {
      tipTitle = 'All 308 units complete';
      tipText = 'Keep your edge with short review sessions: revisit the formula cards in each lesson, retake a lesson check, or redo any question you found tricky. Spaced review is how strong exam performance sticks.';
    } else if (weakest.length) {
      const w = weakest[0];
      tipTitle = `Target Chapter ${w.number} next`;
      tipText = `Your current lowest accuracy is <strong>${w.accuracy}%</strong> in <strong>${w.label}</strong> (${w.correct}/${w.outcomes}). Re-read the matching lesson blocks, then practise questions from this chapter until the trend improves.`;
    } else if (stats.lessonsCompleted === stats.lessonsTotal) {
      tipTitle = 'Lessons done — now practise actively';
      tipText = 'Cycle through SAAT, Compilation and Old Quizzes in focused blocks. After each block, retry your mistakes in Mistake Review, then finish Day 2 with a timed exam in the Exam Simulator.';
    }

    return `
      <section class="dash-hero" aria-labelledby="dash-welcome">
        <div class="dash-hero-copy">
          <span class="hero-kicker">${U.icon('atom')} 5 chapters · 10 sections · 1 goal</span>
          <h1 id="dash-welcome">Welcome back. Ready for your Physics Final?</h1>
          <p>${heroIntro}</p>
          <div class="dash-hero-actions">
            ${continueCard}
            <a class="btn btn-outline btn-lg" href="#/progress">${U.icon('chart')} View Progress</a>
          </div>
        </div>
        <div class="dash-hero-side">
          <div class="ring" style="--pct:${stats.overallPercent}">
            <div class="ring-inner"><strong>${stats.overallPercent}%</strong><span>Complete</span></div>
          </div>
          <div class="dash-hero-side-text">
            <strong>Overall completion</strong>
            <p>${stats.overallDone} of ${stats.overallTotal} study units done</p>
            <div class="countdown-big">${U.icon('clock')} <strong>${countdown.passed ? 'Exam day' : countdown.heroLabel + ' left'}</strong></div>
            <p style="margin-top:5px;margin-bottom:0">Target: ${U.formatDateTime(countdown.target)}</p>
          </div>
        </div>
      </section>

      <section class="prep-panel" aria-labelledby="prep-title">
        <div class="prep-head">
          <div>
            <div class="page-kicker">${U.icon('target')} Continue Your Preparation</div>
            <h2 id="prep-title">Most important unfinished task</h2>
            <p class="card-sub">Chosen automatically from your real progress — ${prepSummary ? `2-Day Study Plan ${prepSummary.completedAll}/${prepSummary.totalAll} tasks complete` : 'keep moving in priority order'}.</p>
          </div>
          <div class="cluster">
            <a class="btn btn-outline btn-sm" href="#/study-plan">${U.icon('list')} Open 2-Day Study Plan</a>
            <a class="btn btn-ghost btn-sm" href="#/mistakes">${U.icon('rotate')} Mistake Review${stats.totalMistakes ? ` (${stats.totalMistakes})` : ''}</a>
          </div>
        </div>
        <div class="prep-task-card prep-tone-${prep.tone}">
          <div class="prep-task-icon">${U.icon(prep.icon)}</div>
          <div class="prep-task-copy">
            <span class="prep-task-tag">${prep.tag}</span>
            <h3>${prep.title}</h3>
            <p>${prep.detail}</p>
            <div class="cluster prep-task-meta">${(prep.meta || []).map((m) => `<span class="chip">${m}</span>`).join('')}</div>
          </div>
          <div class="prep-task-action">
            <a class="btn btn-primary btn-lg prep-task-cta" href="${prep.link}" aria-label="Continue: ${U.escapeHtml(prep.cta)}">Continue ${U.icon('arrow-right')}</a>
            <span class="prep-cta-note">${U.escapeHtml(prep.cta)}</span>
          </div>
        </div>
        <div class="prep-status-grid">
          ${prepStatusCard({
            icon: 'book', tone: 'is-cyan', value: stats.lessonsTotal - stats.lessonsCompleted,
            title: 'Incomplete lessons',
            detail: nextLesson ? `Next: Lesson ${nextLesson.chapterNumber}.${nextLesson.section} — ${nextLesson.title} · ${stats.lessonsCompleted}/${stats.lessonsTotal} done` : `All ${stats.lessonsTotal} lessons complete · ${stats.lessonQuestionsCorrect}/${stats.lessonQuestionsTotal} check answers correct`,
            link: nextLesson ? `#/learn/${nextLesson.id}` : '#/learn',
            linkLabel: nextLesson ? 'Open next lesson' : 'Review lessons'
          })}
          ${prepStatusCard({
            icon: 'target', tone: 'is-cyan', value: stats.saatTotal - stats.saatCompleted,
            title: 'Remaining SAAT questions',
            detail: nextSaatQ ? `${stats.saatStudied}/${stats.saatTotal} originals studied · next: SAAT ${nextSaatQ.id} · ${stats.saatCompleted}/${stats.saatTotal} completed` : `All ${stats.saatTotal} SAAT questions completed · ${stats.saatCorrect} correct`,
            link: nextSaatQ ? `#/saat/${nextSaatQ.id}` : '#/saat',
            linkLabel: nextSaatQ ? `Continue SAAT ${nextSaatQ.id}` : 'Review SAAT'
          })}
          ${prepStatusCard({
            icon: 'layers', tone: '', value: stats.compTotal - stats.compCompleted,
            title: 'Remaining Compilation questions',
            detail: nextCompQ ? `Next: Q${nextCompQ.n} — ${nextCompQ.module} · ${stats.compCompleted}/${stats.compTotal} finalized` : `All ${stats.compTotal} compilation questions finalized · ${stats.compCorrect} correct`,
            link: nextCompQ ? `#/compilation/q/${nextCompQ.n}` : '#/compilation',
            linkLabel: nextCompQ ? `Continue Q${nextCompQ.n}` : 'Review Compilation'
          })}
          ${prepStatusCard({
            icon: 'clipboard', tone: 'is-cyan', value: stats.quizTotal - stats.quizCompleted,
            title: 'Remaining Old Quiz questions',
            detail: nextQuizQ ? `Next: ${nextQuizQ.category.shortTitle} · ${nextQuizQ.question.numberLabel} · ${stats.quizCompleted}/${stats.quizTotal} finalized` : `All ${stats.quizTotal} unique old-quiz questions finalized · ${stats.quizCorrect} correct`,
            link: nextQuizQ ? `#/quizzes/${nextQuizQ.category.id}/q/${nextQuizQ.question.n}` : '#/quizzes',
            linkLabel: nextQuizQ ? `Continue ${nextQuizQ.category.shortTitle}` : 'Review Old Quizzes'
          })}
          ${prepStatusCard({
            icon: 'rotate', tone: stats.repeatedMistakes > 0 ? 'is-amber' : '', value: stats.repeatedMistakes,
            title: 'Repeated mistakes',
            detail: `${stats.totalMistakes} total saved mistake${stats.totalMistakes === 1 ? '' : 's'} · ${stats.mistakesNeedingRetry} need retry now · ${stats.mistakesReviewedOnce} recovered at least once`,
            link: stats.totalMistakes > 0 ? '#/mistakes/retry' : '#/mistakes',
            linkLabel: stats.totalMistakes > 0 ? 'Retry mistakes' : 'Open Mistake Review'
          })}
          ${prepStatusCard({
            icon: 'chart', tone: weakest.length ? 'is-amber' : '', value: weakest.length ? `${weakest[0].accuracy}%` : '—',
            title: 'Weakest chapters',
            detail: weakest.length ? weakest.slice(0, 2).map((c) => `Ch ${c.number} ${c.short} ${c.accuracy}%`).join(' · ') + ` · ${stats.weakTopics.length} weak topic${stats.weakTopics.length === 1 ? '' : 's'}` : (stats.chapterList.some((c) => c.outcomes > 0) ? 'No chapter below 100% right now' : 'Complete questions to reveal weak chapters'),
            link: '#/progress',
            linkLabel: 'View chapter breakdown'
          })}
        </div>
      </section>

      <section class="stat-grid" aria-label="Study statistics">
        ${statCard({ icon: 'chart', tone: '', label: 'Overall completion', value: stats.overallPercent + '%', note: `${stats.overallDone} of ${stats.overallTotal} units · ${stats.questionsDone}/${stats.questionsTotal} questions + ${stats.lessonsCompleted}/10 lessons`, bar: stats.overallPercent })}
        ${statCard({ icon: 'book', tone: 'is-cyan', label: 'Lessons completed', value: `${stats.lessonsCompleted}/${stats.lessonsTotal}`, note: `${stats.lessonQuestionsCorrect}/${stats.lessonQuestionsTotal} lesson-check answers correct`, bar: U.pct(stats.lessonsCompleted, stats.lessonsTotal) })}
        ${statCard({ icon: 'target', tone: 'is-cyan', label: 'SAAT questions completed', value: `${stats.saatCompleted}/${stats.saatTotal}`, note: `${stats.saatStudied}/${stats.saatTotal} original questions studied · ${stats.saatCorrect} correct`, bar: stats.saatPercent })}
        ${statCard({ icon: 'layers', tone: '', label: 'Compilation completed', value: `${stats.compCompleted}/${stats.compTotal}`, note: `${stats.compCorrect} final correct · ${stats.compHints} hint${stats.compHints === 1 ? '' : 's'} shown`, bar: stats.compPercent })}
        ${statCard({ icon: 'clipboard', tone: 'is-cyan', label: 'Old quiz questions completed', value: `${stats.quizCompleted}/${stats.quizTotal}`, note: `${stats.quizCorrect} final correct · ${stats.quizCorrectSecond} recovered on 2nd try`, bar: stats.quizPercent })}
        ${statCard({ icon: 'circle-check', tone: 'is-green', label: 'Total correct answers', value: `${stats.correctOutcomes}`, note: `Final outcomes across lessons, SAAT practice, compilation and old quizzes`, chip: finalAcc == null ? '' : `<span class="chip chip-success">${finalAcc}% final</span>` })}
        ${statCard({ icon: 'circle-x', tone: 'is-red', label: 'Total incorrect answers', value: `${stats.incorrectOutcomes}`, note: `Includes ${stats.skippedTotal} skipped question${stats.skippedTotal === 1 ? '' : 's'} · ${stats.secondAttemptRecoveries} recovered later`, chip: '' })}
        ${statCard({ icon: 'zap', tone: 'is-amber', label: 'First-attempt accuracy', value: firstAcc == null ? '—' : firstAcc + '%', note: `${stats.firstAttemptCorrect} of ${stats.firstAttempts} first attempts correct · ${stats.firstAttemptMistakes} first-try mistake${stats.firstAttemptMistakes === 1 ? '' : 's'}`, chip: '' })}
      </section>

      <div class="dash-grid">
        <div class="dash-main">
          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Your study path</h2>
                <p class="card-sub">Four connected stages — each one builds on the last.</p>
              </div>
              <a class="btn btn-ghost btn-sm" href="#/learn">Open Learn ${U.icon('arrow-right')}</a>
            </div>
            <div class="path-grid">
              <a class="path-card" href="#/learn">
                <div class="path-card-head">
                  <span class="path-card-title"><span class="path-icon">${U.icon('book')}</span> Learn</span>
                  <span class="chip chip-primary">${U.pct(stats.lessonsCompleted, stats.lessonsTotal)}%</span>
                </div>
                <p>10 short exam-focused lessons: one main idea per block, formula cards, short examples, exam tips and a 3-question check.</p>
                <div class="progress-meta"><span>${stats.lessonsCompleted}/${stats.lessonsTotal} lessons complete</span></div>
                <div class="progress-bar progress-bar-sm"><span class="progress-fill" style="width:${U.pct(stats.lessonsCompleted, stats.lessonsTotal)}%"></span></div>
              </a>
              <a class="path-card" href="#/saat">
                <div class="path-card-head">
                  <span class="path-card-title"><span class="path-icon">${U.icon('target')}</span> SAAT Questions</span>
                  <span class="chip chip-secondary">${stats.saatPercent}%</span>
                </div>
                <p>Original question → guided solution → fresh practice with new numbers (or the exact original for concepts).</p>
                <div class="progress-meta"><span>${stats.saatCompleted}/${stats.saatTotal} completed · ${stats.saatStudied} studied</span></div>
                <div class="progress-bar progress-bar-sm"><span class="progress-fill" style="width:${stats.saatPercent}%"></span></div>
              </a>
              <a class="path-card" href="#/compilation">
                <div class="path-card-head">
                  <span class="path-card-title"><span class="path-icon">${U.icon('layers')}</span> Compilation</span>
                  <span class="chip chip-primary">${stats.compPercent}%</span>
                </div>
                <p>105 original questions with two attempts, a relevant hint after the first mistake and a short explanation.</p>
                <div class="progress-meta"><span>${stats.compCompleted}/${stats.compTotal} finalized</span></div>
                <div class="progress-bar progress-bar-sm"><span class="progress-fill" style="width:${stats.compPercent}%"></span></div>
              </a>
              <a class="path-card" href="#/quizzes">
                <div class="path-card-head">
                  <span class="path-card-title"><span class="path-icon">${U.icon('clipboard')}</span> Old Quizzes</span>
                  <span class="chip chip-secondary">${stats.quizPercent}%</span>
                </div>
                <p>82 unique questions from five old quiz files, with Model A/B duplicates merged and source filenames shown.</p>
                <div class="progress-meta"><span>${stats.quizCompleted}/${stats.quizTotal} finalized</span></div>
                <div class="progress-bar progress-bar-sm"><span class="progress-fill" style="width:${stats.quizPercent}%"></span></div>
              </a>
            </div>
          </section>

          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Your weakest chapters</h2>
                <p class="card-sub">Real accuracy from your completed questions, lowest first.</p>
              </div>
              <a class="btn btn-ghost btn-sm" href="#/progress">Full breakdown ${U.icon('arrow-right')}</a>
            </div>
            ${weakestHtml}
          </section>
        </div>

        <div class="dash-side">
          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Recent study activity</h2>
                <p class="card-sub">Your latest milestones, saved in this browser.</p>
              </div>
            </div>
            ${activityHtml}
          </section>

          <section class="tip-card">
            <h3>${U.icon('sparkles')} ${tipTitle}</h3>
            <p>${tipText}</p>
          </section>
        </div>
      </div>
    `;
  };
})();
