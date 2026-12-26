/* ==========================================================================
   Physics Final Study Platform — Compilation Questions (105)
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  function entryFor(q) {
    return PP.progress.getQuizEntry('compilation', q.id);
  }

  function moduleQuestions(moduleId) {
    return PP.compilation.questions.filter((q) => q.moduleId === moduleId);
  }

  function moduleStatus(moduleId) {
    const qs = moduleQuestions(moduleId);
    const done = qs.filter((q) => PP.progress.isFinalized(entryFor(q))).length;
    const touched = qs.filter((q) => {
      const e = entryFor(q);
      return e.attempts && e.attempts.length > 0;
    }).length;
    const target = qs.find((q) => !PP.progress.isFinalized(entryFor(q))) || qs[0];
    return { done, total: qs.length, touched, target, allDone: done === qs.length };
  }

  function continueTarget() {
    const comp = PP.compilation;
    const all = comp.questions;
    const inProgress = all.find((q) => entryFor(q).status === 'first_wrong');
    if (inProgress) return { q: inProgress, mode: 'resume' };
    const state = PP.progress.getState();
    const currentN = state.current.compilation;
    const currentQ = currentN ? comp.byId['c' + currentN] : null;
    if (currentQ && !PP.progress.isFinalized(entryFor(currentQ))) {
      const untouched = !entryFor(currentQ).attempts || entryFor(currentQ).attempts.length === 0;
      return { q: currentQ, mode: untouched ? 'current' : 'resume' };
    }
    const startIdx = currentQ ? all.indexOf(currentQ) + 1 : 0;
    for (let k = 0; k < all.length; k += 1) {
      const q = all[(startIdx + k) % all.length];
      if (!PP.progress.isFinalized(entryFor(q))) return { q, mode: currentQ ? 'continue' : 'start' };
    }
    return { q: currentQ || all[0], mode: 'review' };
  }

  function continueLink(mode) {
    const t = continueTarget();
    const label = mode === 'resume' ? `Resume Q${t.q.n}` : t.mode === 'start' ? 'Start with Q1' : t.mode === 'continue' ? `Continue at Q${t.q.n}` : t.mode === 'current' ? `Continue Q${t.q.n}` : `Review Q${t.q.n}`;
    return { href: `#/compilation/q/${t.q.n}`, label, target: t };
  }

  V.compilationOverview = function () {
    const comp = PP.compilation;
    const stats = PP.progress.computeStats();
    const cont = continueLink('overview');
    const finalAcc = stats.compCompleted ? U.pct1(stats.compCorrect, stats.compCompleted) : null;

    let unitsHtml = '';
    comp.units.forEach((unit) => {
      const unitQs = comp.questions.filter((q) => q.unitId === unit.id);
      const unitDone = unitQs.filter((q) => PP.progress.isFinalized(entryFor(q))).length;
      const modulesHtml = unit.moduleIds.map((mid) => {
        const mod = comp.moduleById[mid];
        const ms = moduleStatus(mid);
        const qs = moduleQuestions(mid);
        const navBtns = qs.map((q) => {
          const e = entryFor(q);
          let cls = '';
          if (e.status === 'correct_first') cls = 'is-done';
          else if (e.status === 'correct_second') cls = 'is-help';
          else if (e.status === 'incorrect' || e.status === 'skipped') cls = 'is-wrong';
          else if (e.status === 'first_wrong') cls = 'is-progress';
          const title = `Question ${q.n}${e.status === 'correct_first' ? ' · correct' : e.status === 'correct_second' ? ' · eventually correct' : e.status === 'incorrect' ? ' · incorrect' : e.status === 'skipped' ? ' · skipped' : e.status === 'first_wrong' ? ' · in progress' : ''}`;
          return `<a class="qnav-btn ${cls}" href="#/compilation/q/${q.n}" title="${title}" aria-label="Question ${q.n}">${q.n}</a>`;
        }).join('');
        const btnLabel = ms.allDone ? 'Review module' : ms.touched > 0 ? 'Continue module' : 'Start module';
        return `<div class="module-row">
            <div class="module-row-copy">
              <strong>${mod.title}</strong>
              <span>${mod.page} · ${ms.total} question${ms.total === 1 ? '' : 's'} · ${ms.done}/${ms.total} finalized</span>
            </div>
            <div class="module-row-actions">
              <a class="btn btn-outline btn-sm" href="#/compilation/q/${ms.target.n}">${btnLabel} ${U.icon('arrow-right')}</a>
            </div>
          </div>
          <div class="qnav-inline" aria-label="${mod.title} questions">${navBtns}</div>`;
      }).join('');

      unitsHtml += `<section class="unit-block">
        <div class="unit-head">
          <div class="unit-head-copy">
            <div class="unit-num">${unit.number}</div>
            <div>
              <h3>Unit ${unit.number} · ${unit.title}</h3>
              <p>${unit.subtitle}</p>
            </div>
          </div>
          <div class="unit-progress">
            <div class="progress-bar"><span class="progress-fill" style="width:${U.pct(unitDone, unitQs.length)}%"></span></div>
            <span>${unitDone}/${unitQs.length}</span>
          </div>
        </div>
        ${modulesHtml}
      </section>`;
    });

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('layers')} Question Bank · Compilation</div>
          <h1>Compilation Questions</h1>
          <p>All 105 questions from the compilation bank, in the original order, with the original wording and choices. Every question allows two attempts and gives one targeted hint after a first incorrect answer.</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-primary" href="${cont.href}">${U.icon('play')} ${cont.label}</a>
          <a class="btn btn-outline" href="#/quizzes">${U.icon('clipboard')} Old Quizzes</a>
        </div>
      </div>

      <div class="overview-banner">
        <div class="overview-banner-copy">
          <h2>${stats.compCompleted === stats.compTotal ? 'Compilation bank complete' : 'Work through the bank one question at a time'}</h2>
          <p>Choose an answer and submit. A correct first attempt moves you on. A first mistake shows a hint and unlocks one final attempt. If you still miss it — or explicitly skip — the answer is revealed and explained.</p>
        </div>
        <div class="overview-banner-actions">
          <a class="btn btn-primary" href="${cont.href}">${U.icon('play')} ${cont.label}</a>
        </div>
      </div>

      <div class="quiz-stats-row">
        <div class="mini-stat"><span>Questions finalized</span><strong>${stats.compCompleted}/${stats.compTotal}</strong><small>${stats.compPercent}% of the bank</small></div>
        <div class="mini-stat"><span>First-attempt accuracy</span><strong>${stats.compFirstAttempts ? U.pct1(stats.compFirstCorrect, stats.compFirstAttempts) + '%' : '—'}</strong><small>${stats.compFirstAttempts} attempted · ${stats.compFirstAttempts - stats.compFirstCorrect} first-try mistakes</small></div>
        <div class="mini-stat"><span>Final accuracy</span><strong>${finalAcc == null ? '—' : finalAcc + '%'}</strong><small>${stats.compCorrect} correct of ${stats.compCompleted} finalized</small></div>
        <div class="mini-stat"><span>Second chances</span><strong>${stats.compCorrectSecond} recovered</strong><small>${stats.compHints} hint${stats.compHints === 1 ? '' : 's'} shown · ${stats.compSkipped} skipped</small></div>
      </div>

      <div class="info-strip mb-16">${U.icon('shield')}<div><strong>Two-attempt rules:</strong> First attempt correct → final correct. First attempt wrong → one hint, no answer revealed, one second attempt. Second attempt correct → eventually correct (first attempt still counted as a mistake). Second attempt wrong or skipped → final incorrect with the correct answer revealed. A question is always counted once.</div></div>

      ${unitsHtml}
    `;
  };

  function buildCfg(n) {
    const comp = PP.compilation;
    const q = comp.questions[n - 1];
    if (!q) return null;
    PP.progress.setCurrent((c) => { c.compilation = n; });
    PP.progress.setLastStudy(`#/compilation/q/${n}`, `Compilation Q${n}`);
    return {
      bank: 'compilation',
      questions: comp.questions,
      index: n - 1,
      routeFor: (x) => `#/compilation/q/${x.n}`,
      backHref: '#/compilation',
      backLabel: 'Back to Compilation',
      finishLabel: 'Finish & view Compilation',
      navTitle: 'Compilation questions',
      badgePrefix: 'Compilation',
      topChips: (x) => [x.module, `Unit ${x.unitId}`],
      questionLabel: (x) => `Question ${x.n} of ${comp.questions.length}`,
      completeTitle: 'Compilation complete!',
      completeMessage: 'All 105 compilation questions are finalized. Review any question with the navigator, or move on to Old Quizzes.',
      footnote: 'Two attempts maximum · one hint after a first incorrect answer · results are saved automatically. Wrong answers are collected in Mistake Review.',
      activityPrefix: (x) => `Compilation Q${x.n}`,
      activityDetail: (x) => `${x.module} · Unit ${x.unitId}`,
      mistakeBank: 'compilation',
      mistakeKey: (x) => `compilation:${x.id}`,
      sourceForMistake: (x) => `Compilation · Q${x.n} · ${x.module}`
    };
  }

  V.compilationQuestion = function (n) {
    if (!PP.compilation.byId['c' + n]) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>Question not found</h3><p>Compilation questions are numbered 1 to 105.</p><a class="btn btn-primary" href="#/compilation">Back to Compilation</a></div>`;
    }
    return '<div id="quiz-boot"></div>';
  };

  V.bindCompilationQuestion = function (n) {
    if (!PP.compilation.byId['c' + n]) return;
    const cfg = buildCfg(n);
    if (!cfg) return;
    PP.quizEngine.mount(cfg);
  };
})();
