/* ==========================================================================
   Physics Final Study Platform — Old Quizzes (deduplicated Model A/B sets)
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  function entryFor(q) {
    return PP.progress.getQuizEntry('quizzes', q.id);
  }

  function categoryQuestions(catId) {
    const cat = PP.oldQuizzes.categoryById[catId];
    if (!cat) return [];
    return cat.questionIds.map((id) => PP.oldQuizzes.byId[id]);
  }

  function categoryStatus(cat) {
    const qs = categoryQuestions(cat.id);
    const done = qs.filter((q) => PP.progress.isFinalized(entryFor(q))).length;
    const touched = qs.filter((q) => {
      const e = entryFor(q);
      return e.attempts && e.attempts.length > 0;
    }).length;
    return { done, total: qs.length, touched, allDone: done === qs.length };
  }

  function continueTarget(cat) {
    const qs = categoryQuestions(cat.id);
    const inProgress = qs.find((q) => entryFor(q).status === 'first_wrong');
    if (inProgress) return { q: inProgress, mode: 'resume' };
    const state = PP.progress.getState();
    const currentN = state.current.quiz ? state.current.quiz[cat.id] : null;
    const currentQ = currentN ? qs[currentN - 1] : null;
    if (currentQ && !PP.progress.isFinalized(entryFor(currentQ))) {
      return { q: currentQ, mode: 'resume' };
    }
    const startIdx = currentQ ? qs.indexOf(currentQ) + 1 : 0;
    for (let k = 0; k < qs.length; k += 1) {
      const q = qs[(startIdx + k) % qs.length];
      if (!PP.progress.isFinalized(entryFor(q))) return { q, mode: currentQ ? 'continue' : 'start' };
    }
    return { q: currentQ || qs[0], mode: 'review' };
  }

  function ctaFor(cat) {
    const st = categoryStatus(cat);
    const target = continueTarget(cat);
    const label = target.mode === 'resume' ? `Resume ${target.q.numberLabel}` : target.mode === 'start' ? 'Start quiz' : target.mode === 'continue' ? `Continue at ${target.q.numberLabel}` : 'Review quiz';
    return { href: `#/quizzes/${cat.id}/q/${target.q.n}`, label, st };
  }

  V.quizzesOverview = function () {
    const old = PP.oldQuizzes;
    const stats = PP.progress.computeStats();
    const totalUnique = old.questions.length;

    const cards = old.categories.map((cat) => {
      const cta = ctaFor(cat);
      const percent = U.pct(cta.st.done, cta.st.total);
      const metaChips = [];
      metaChips.push(`<span class="chip chip-success">${U.icon('check')} ${cat.total} unique</span>`);
      if (cat.duplicatesRemoved > 0) metaChips.push(`<span class="chip chip-warning">${U.icon('layers')} ${cat.duplicatesRemoved} duplicates removed</span>`);
      metaChips.push(`<span class="chip">${cat.rawCount} raw entries</span>`);
      return `<article class="quiz-category-card ${cta.st.allDone ? 'is-complete' : ''}">
        <div class="quiz-category-top">
          <div class="quiz-category-icon">${U.icon(cat.icon || 'clipboard')}</div>
          ${cta.st.allDone ? `<span class="chip chip-success">${U.icon('circle-check')} Completed</span>` : cta.st.done > 0 ? `<span class="chip chip-secondary">In progress</span>` : `<span class="chip">Not started</span>`}
        </div>
        <h3>${cat.title}</h3>
        <p>${cat.description}</p>
        <div class="source-files" aria-label="Original source files">
          ${cat.sourceFiles.map((f) => `<span>${U.icon('file')} ${f}</span>`).join('')}
        </div>
        <div class="quiz-category-meta">${metaChips.join('')}</div>
        <div>
          <div class="progress-meta"><span>${cta.st.done} of ${cta.st.total} questions finalized</span><strong>${percent}%</strong></div>
          <div class="progress-bar"><span class="progress-fill ${cta.st.allDone ? 'is-success' : ''}" style="width:${percent}%"></span></div>
        </div>
        <div class="quiz-category-foot">
          <span>${cat.sourceFiles.length > 1 ? 'Model A + Model B merged' : 'Single source file'}</span>
          <a class="btn btn-primary btn-sm" href="${cta.href}">${U.icon('play')} ${cta.label}</a>
        </div>
      </article>`;
    }).join('');

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('clipboard')} Question Bank · Old Quizzes</div>
          <h1>Old Quizzes</h1>
          <p>Five original DOCX quiz files, organised into three clear sets. Model A and Model B duplicates were found and merged, leaving 82 unique questions with full traceability to every source filename.</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-outline" href="#/compilation">${U.icon('layers')} Compilation</a>
        </div>
      </div>

      <div class="quiz-stats-row">
        <div class="mini-stat"><span>Original files processed</span><strong>${old.meta.rawFiles} / 5</strong><small>${old.meta.rawQuestions} raw question entries</small></div>
        <div class="mini-stat"><span>Duplicate entries removed</span><strong>${old.meta.duplicatesRemoved}</strong><small>Model A/B copies merged</small></div>
        <div class="mini-stat"><span>Unique old quiz questions</span><strong>${totalUnique}</strong><small>42 + 20 + 20 across three sets</small></div>
        <div class="mini-stat"><span>Finalized by you</span><strong>${stats.quizCompleted}/${stats.quizTotal}</strong><small>${stats.quizCorrect} final correct · ${stats.quizCorrectSecond} recovered on 2nd try</small></div>
      </div>

      <div class="info-strip mb-16">${U.icon('info')}<div><strong>How duplicates were handled:</strong> Model A and Model B were compared question-by-question (ignoring numbering and choice order). Chapter 23: 42/42 matched → 42 removed. Chapter 24: 20/20 matched → 20 removed. One copy of every unique question is kept. The original quiz files contained no answer key, so each answer was solved and verified; wording, numbers and choices are unchanged.</div></div>

      <div class="quiz-category-grid">${cards}</div>

      <div class="method-strip" aria-label="Old quiz rules">
        <div class="method-step"><span class="method-step-num">1</span><div><strong>Original question</strong><span>Source wording and choices, one question at a time.</span></div></div>
        <div class="method-step"><span class="method-step-num">2</span><div><strong>First attempt</strong><span>Correct → done. Incorrect → a relevant hint, no answer revealed.</span></div></div>
        <div class="method-step"><span class="method-step-num">3</span><div><strong>Final attempt</strong><span>Correct → eventually correct. Incorrect → reveal and explain.</span></div></div>
        <div class="method-step"><span class="method-step-num">4</span><div><strong>Skip explicitly</strong><span>After a first mistake you may skip, but it counts as incorrect.</span></div></div>
      </div>
    `;
  };

  function buildCfg(catId, n) {
    const old = PP.oldQuizzes;
    const cat = old.categoryById[catId];
    if (!cat) return null;
    const qs = categoryQuestions(catId);
    const q = qs[n - 1];
    if (!q) return null;
    PP.progress.setCurrent((c) => {
      if (!c.quiz) c.quiz = {};
      c.quiz[catId] = n;
    });
    PP.progress.setLastStudy(`#/quizzes/${catId}/q/${n}`, `${cat.shortTitle} · ${q.numberLabel}`);
    return {
      bank: 'quizzes',
      questions: qs,
      index: n - 1,
      routeFor: (x) => `#/quizzes/${catId}/q/${x.n}`,
      backHref: '#/quizzes',
      backLabel: 'Back to Old Quizzes',
      finishLabel: 'Finish & view Old Quizzes',
      navTitle: `${cat.shortTitle} questions`,
      badgePrefix: cat.shortTitle,
      topChips: (x) => [
        `Source: ${cat.sourceFiles[0]}`,
        cat.sourceFiles.length > 1 ? 'Model A + Model B merged' : 'Single source file'
      ],
      questionLabel: (x) => x.numberLabel,
      completeTitle: `${cat.title} complete!`,
      completeMessage: `All ${cat.total} unique questions in this old quiz are finalized. Review any question with the navigator, or choose another quiz.`,
      footnote: 'Original wording preserved · source had no answer key, so answers were solved and verified · two attempts maximum. Wrong answers are collected in Mistake Review.',
      activityPrefix: (x) => `${cat.title} · ${x.numberLabel}`,
      activityDetail: (x) => `Old quiz · ${cat.sourceFiles.join(' + ')}`,
      mistakeBank: 'quiz',
      mistakeKey: (x) => `quiz:${x.id}`,
      sourceForMistake: (x) => `Old Quiz · ${cat.title} · ${x.numberLabel}`
    };
  }

  V.quizQuestion = function (catId, n) {
    const old = PP.oldQuizzes;
    const cat = old.categoryById[catId];
    const qs = cat ? categoryQuestions(catId) : [];
    if (!cat || !qs[n - 1]) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>Quiz question not found</h3><p>That old quiz or question number does not exist.</p><a class="btn btn-primary" href="#/quizzes">Back to Old Quizzes</a></div>`;
    }
    return '<div id="quiz-boot"></div>';
  };

  V.bindQuizQuestion = function (catId, n) {
    const cfg = buildCfg(catId, n);
    if (!cfg) return;
    PP.quizEngine.mount(cfg);
  };
})();
