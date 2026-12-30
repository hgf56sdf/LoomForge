/* LEARN view: concept-learning blocks and three-section question learning. */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const Progress = window.CS.Progress;
  const U = window.CS.UI;

  const ui = {
    mode: 'material',
    part: 4,
    blockIdx: { 4: 0, 5: 0, 6: 0 },
    qId: { 4: null, 5: null, 6: null },
    solutionOpen: true,
    solve: { selected: null, feedback: null, attempts: 0 }
  };

  function firstQuestion(part) {
    const qs = DATA.questionsByPart(part);
    return qs.length ? qs[0].id : null;
  }

  function currentQuestion(part) {
    if (!ui.qId[part] || !DATA.getQuestion(ui.qId[part]) || DATA.getQuestion(ui.qId[part]).part !== part) {
      ui.qId[part] = firstQuestion(part);
    }
    return DATA.getQuestion(ui.qId[part]);
  }

  function resetSolve() { ui.solve = { selected: null, feedback: null, attempts: 0 }; }

  function pageTop() {
    const main = document.getElementById('main');
    if (!main) return;
    const y = Math.max(0, main.getBoundingClientRect().top + window.scrollY - 86);
    window.scrollTo(0, y);
  }

  function render(container, opts) {
    const options = opts || {};
    const keepY = window.scrollY;
    const oldQSidebar = container.querySelector('.question-sidebar');
    const oldQSidebarScroll = oldQSidebar ? oldQSidebar.scrollTop : 0;
    const part = ui.part;

    container.innerHTML =
      '<header class="page-head">' +
        '<div class="page-head-copy">' +
          '<span class="eyebrow">' + U.icon('learn') + 'Learn</span>' +
          '<h1>Build the concept. Then master the real questions.</h1>' +
          '<p>Study the ideas behind Parts 4–6 in short, structured blocks — then work through every original SAAT question with a full worked solution and a chance to solve it yourself.</p>' +
        '</div>' +
        '<div class="page-head-actions learn-head-stats">' +
          '<div class="head-stat"><strong>' + Progress.computeStats().completedBlocks + '<span>/' + Progress.computeStats().totalBlocks + '</span></strong><span>blocks complete</span></div>' +
          '<div class="head-stat"><strong>' + Progress.computeStats().masteredQuestions + '<span>/' + Progress.computeStats().totalQuestions + '</span></strong><span>questions mastered</span></div>' +
        '</div>' +
      '</header>' +
      '<div class="mode-switch" role="tablist" aria-label="Learning modes">' +
        '<button type="button" class="mode-card' + (ui.mode === 'material' ? ' is-active' : '') + '" role="tab" aria-selected="' + (ui.mode === 'material') + '" data-learn-mode="material">' +
          '<span class="mode-icon">' + U.icon('book') + '</span>' +
          '<span class="mode-copy"><strong>Learn the Material</strong><span>30 concept blocks · definitions, formulas, examples &amp; mistakes</span></span>' +
          '<span class="mode-go">' + U.icon('arrowRight') + '</span>' +
        '</button>' +
        '<button type="button" class="mode-card' + (ui.mode === 'questions' ? ' is-active' : '') + '" role="tab" aria-selected="' + (ui.mode === 'questions') + '" data-learn-mode="questions">' +
          '<span class="mode-icon">' + U.icon('target') + '</span>' +
          '<span class="mode-copy"><strong>Learn SAAT Questions</strong><span>212 real questions · original → worked solution → solve it yourself</span></span>' +
          '<span class="mode-go">' + U.icon('arrowRight') + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="part-switch" role="group" aria-label="Choose a part">' + partSelectorHtml(part) + '</div>' +
      '<div id="learnBody" class="learn-body"></div>';

    const body = container.querySelector('#learnBody');
    if (ui.mode === 'material') {
      body.innerHTML = materialHtml(part);
      bindMaterial(container, part);
    } else {
      body.innerHTML = questionsHtml(part);
      bindQuestions(container, part);
      const newQSidebar = container.querySelector('.question-sidebar');
      if (newQSidebar) newQSidebar.scrollTop = oldQSidebarScroll;
    }
    bindCommon(container);

    if (options.preserveScroll) {
      window.scrollTo(0, keepY);
    }
  }

  function partSelectorHtml(current) {
    return DATA.parts.map(function (p) {
      const st = Progress.computeStats().parts.find(function (x) { return x.id === p.id; });
      return '<button type="button" class="part-select-btn part-' + p.id + (current === p.id ? ' is-active' : '') + '" data-learn-part="' + p.id + '" aria-pressed="' + (current === p.id) + '">' +
        '<span class="ps-top"><span class="part-chip part-' + p.id + ' part-chip-sm"><span class="part-dot"></span>Part ' + p.id + '</span><span class="ps-pct">' + U.fmtPct(st ? st.progress : 0) + '</span></span>' +
        '<strong>' + p.name + '</strong>' +
        '<span class="ps-meta">' + st.totalQuestions + ' questions · 10 blocks</span>' +
        U.progressBar(st ? st.progress : 0, { className: 'part-' + p.id, label: 'Part ' + p.id + ' progress' }) +
      '</button>';
    }).join('');
  }

  /* ---------------- Material mode ---------------- */
  function materialHtml(part) {
    const blocks = DATA.blocksForPart(part);
    const idx = U.clamp(ui.blockIdx[part] || 0, 0, blocks.length - 1);
    ui.blockIdx[part] = idx;
    const b = blocks[idx];
    const completedCount = blocks.filter(function (x) { return Progress.isBlockComplete(x.id); }).length;
    const isDone = Progress.isBlockComplete(b.id);
    const p = DATA.getPart(part);

    const sidebar = '<aside class="block-sidebar panel" aria-label="Learning blocks">' +
      '<div class="sidebar-head">' +
        '<span class="sidebar-kicker">Part ' + part + ' · Concept learning</span>' +
        '<h2>' + p.shortName + '</h2>' +
        '<div class="sidebar-progress-row"><span>' + completedCount + ' of ' + blocks.length + ' completed</span><strong>' + Math.round((completedCount / blocks.length) * 100) + '%</strong></div>' +
        U.progressBar((completedCount / blocks.length) * 100, { className: 'part-' + part, label: 'Part ' + part + ' block completion' }) +
        '<label class="mobile-select-label" for="blockSelect">Jump to block</label>' +
        '<select id="blockSelect" class="select mobile-block-select" data-block-select>' + blocks.map(function (x, i) {
          return '<option value="' + i + '"' + (i === idx ? ' selected' : '') + '>' + String(x.number).padStart(2, '0') + ' · ' + x.title.replace(/<[^>]+>/g, '') + (Progress.isBlockComplete(x.id) ? ' ✓' : '') + '</option>';
        }).join('') + '</select>' +
      '</div>' +
      '<ol class="block-nav-list">' + blocks.map(function (x, i) {
        const done = Progress.isBlockComplete(x.id);
        return '<li><button type="button" class="block-nav-item' + (i === idx ? ' is-active' : '') + (done ? ' is-done' : '') + '" data-block-index="' + i + '"' + (i === idx ? ' aria-current="true"' : '') + '>' +
          '<span class="bn-num">' + String(x.number).padStart(2, '0') + '</span>' +
          '<span class="bn-title">' + x.title + '</span>' +
          '<span class="bn-state">' + (done ? U.icon('check') : U.icon('chevronRight')) + '</span>' +
        '</button></li>';
      }).join('') + '</ol>' +
    '</aside>';

    const content = '<article class="block-card panel" id="blockCard">' +
      '<div class="block-topline">' +
        '<span class="block-count">Block ' + String(b.number).padStart(2, '0') + ' of ' + blocks.length + '</span>' +
        '<span class="dot-sep">·</span><span class="muted">' + U.icon('clock') + ' ' + b.minutes + ' min read</span>' +
        (isDone ? '<span class="status-pill status-good block-done-pill">' + U.icon('checkCircle') + 'Completed</span>' : '') +
      '</div>' +
      '<h2 class="block-title">' + b.title + '</h2>' +
      '<p class="block-subtitle">' + b.subtitle + '</p>' +
      (b.figure ? U.figureHtml(b.figure, 'block-figure') : '') +
      '<section class="block-section">' +
        '<div class="block-h">' + U.icon('book') + '<span>The idea in simple words</span></div>' +
        '<div class="prose">' + b.explanation.map(function (pgh) { return '<p>' + pgh + '</p>'; }).join('') + '</div>' +
      '</section>' +
      '<section class="block-section">' +
        '<div class="block-h">' + U.icon('layers') + '<span>Important definitions</span></div>' +
        '<dl class="def-grid">' + b.definitions.map(function (d) {
          return '<div class="def-item"><dt>' + d.term + '</dt><dd>' + d.meaning + '</dd></div>';
        }).join('') + '</dl>' +
      '</section>' +
      '<section class="block-section">' +
        '<div class="block-h">' + U.icon('chart') + '<span>Formulas &amp; relationships</span></div>' +
        '<div class="formula-list">' + b.formulas.map(function (f) {
          return '<div class="formula-card">' +
            '<div class="formula-expr">' + f.expr + '</div>' +
            '<div class="formula-meta"><p class="formula-meaning">' + f.meaning + '</p><p class="formula-symbols"><strong>Symbols:</strong> ' + f.symbols + '</p></div>' +
          '</div>';
        }).join('') + '</div>' +
      '</section>' +
      '<section class="block-section">' +
        '<div class="block-h">' + U.icon('edit') + '<span>Worked examples, step by step</span></div>' +
        '<div class="example-list">' + b.examples.map(function (ex, i) {
          return '<div class="example-card">' +
            '<div class="example-head"><span class="example-tag">Example ' + (i + 1) + '</span><p>' + ex.problem + '</p></div>' +
            '<ol class="example-steps">' + ex.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
            '<div class="example-answer">' + U.icon('checkCircle') + '<span><strong>Answer:</strong> ' + ex.answer + '</span></div>' +
          '</div>';
        }).join('') + '</div>' +
      '</section>' +
      '<div class="block-two-col">' +
        '<section class="block-section callout-section notes-section">' +
          '<div class="block-h">' + U.icon('info') + '<span>Important notes</span></div>' +
          '<ul class="tick-list">' + b.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' +
        '</section>' +
        '<section class="block-section callout-section mistakes-section">' +
          '<div class="block-h">' + U.icon('alert') + '<span>Common mistakes to avoid</span></div>' +
          '<ul class="warn-list">' + b.mistakes.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' +
        '</section>' +
      '</div>' +
      '<section class="memorize-panel">' +
        '<div class="block-h">' + U.icon('sparkles') + '<span>Key information to memorize</span></div>' +
        '<ul class="memorize-list">' + b.memorize.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' +
      '</section>' +
      '<section class="summary-panel">' +
        '<span class="summary-label">' + U.icon('checkCircle') + 'Short summary</span>' +
        '<p>' + b.summary + '</p>' +
      '</section>' +
      '<div class="block-actions">' +
        '<button type="button" class="btn btn-ghost" data-block-prev' + (idx === 0 ? ' disabled' : '') + '>' + U.icon('arrowLeft') + '<span>Previous block</span></button>' +
        '<button type="button" class="btn ' + (isDone ? 'btn-secondary' : 'btn-primary') + ' btn-complete" data-block-toggle>' + U.icon(isDone ? 'checkCircle' : 'check') + '<span>' + (isDone ? 'Completed — mark as not done' : 'Mark as completed') + '</span></button>' +
        '<button type="button" class="btn btn-ghost" data-block-next' + (idx === blocks.length - 1 ? ' disabled' : '') + '><span>Next block</span>' + U.icon('arrowRight') + '</button>' +
      '</div>' +
    '</article>';

    return '<div class="learn-layout">' + sidebar + '<div class="learn-main">' + content + '</div></div>';
  }

  function bindMaterial(container, part) {
    const blocks = DATA.blocksForPart(part);
    const idx = ui.blockIdx[part];
    const b = blocks[idx];

    container.querySelectorAll('[data-block-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.blockIdx[part] = Number(btn.getAttribute('data-block-index'));
        render(container); pageTop();
      });
    });
    const sel = container.querySelector('[data-block-select]');
    if (sel) sel.addEventListener('change', function () { ui.blockIdx[part] = Number(sel.value); render(container); pageTop(); });
    const prev = container.querySelector('[data-block-prev]');
    if (prev) prev.addEventListener('click', function () { ui.blockIdx[part] = Math.max(0, idx - 1); render(container); pageTop(); });
    const next = container.querySelector('[data-block-next]');
    if (next) next.addEventListener('click', function () { ui.blockIdx[part] = Math.min(blocks.length - 1, idx + 1); render(container); pageTop(); });
    const toggle = container.querySelector('[data-block-toggle]');
    if (toggle) toggle.addEventListener('click', function () {
      const nowDone = Progress.toggleBlock(b.id);
      if (nowDone) {
        const doneCount = blocks.filter(function (x) { return Progress.isBlockComplete(x.id); }).length;
        if (doneCount === blocks.length) U.toast('All 10 learning blocks in Part ' + part + ' are complete!', 'success');
        else U.toast('Block marked as completed.', 'success');
      } else {
        U.toast('Block marked as not completed.', 'info');
      }
      render(container, { preserveScroll: true });
    });
  }

  /* ---------------- Questions mode ---------------- */
  function questionShortLabel(q) { return q.set === 'try' ? 'Try It ' + q.number : q.number; }

  function questionsHtml(part) {
    const qs = DATA.questionsByPart(part);
    const q = currentQuestion(part);
    const bank = qs.filter(function (x) { return x.set === 'bank'; });
    const tri = qs.filter(function (x) { return x.set === 'try'; });
    const qIndex = qs.findIndex(function (x) { return x.id === q.id; });
    const masteredCount = qs.filter(function (x) { const st = Progress.getQuestionState(x.id); return st && st.learn.mastered; }).length;
    const st = Progress.getQuestionState(q.id);
    const mastered = !!(st && st.learn.mastered);
    const p = DATA.getPart(part);
    const solvedCorrect = ui.solve.feedback && ui.solve.feedback.type === 'correct';

    function navBtn(x) {
      const xst = Progress.getQuestionState(x.id);
      const done = !!(xst && xst.learn.mastered);
      return '<li><button type="button" class="q-nav-item' + (x.id === q.id ? ' is-active' : '') + (done ? ' is-done' : '') + '" data-question-id="' + x.id + '"' + (x.id === q.id ? ' aria-current="true"' : '') + '>' +
        '<span>' + U.escapeHtml(questionShortLabel(x)) + '</span>' + (done ? U.icon('check') : '') +
      '</button></li>';
    }

    const sidebar = '<aside class="question-sidebar panel" aria-label="Question navigator">' +
      '<div class="sidebar-head">' +
        '<span class="sidebar-kicker">Part ' + part + ' · SAAT questions</span>' +
        '<h2>' + p.shortName + '</h2>' +
        '<div class="sidebar-progress-row"><span>' + masteredCount + ' of ' + qs.length + ' mastered</span><strong>' + Math.round((masteredCount / qs.length) * 100) + '%</strong></div>' +
        U.progressBar((masteredCount / qs.length) * 100, { className: 'part-' + part, label: 'Part ' + part + ' mastery' }) +
        '<label class="mobile-select-label" for="questionSelect">Jump to question</label>' +
        '<select id="questionSelect" class="select mobile-question-select" data-question-select>' +
          '<optgroup label="Question Bank (' + bank.length + ')">' + bank.map(function (x) { const done = Progress.getQuestionState(x.id) && Progress.getQuestionState(x.id).learn.mastered; return '<option value="' + x.id + '"' + (x.id === q.id ? ' selected' : '') + '>Q ' + U.escapeHtml(x.number) + ' · ' + U.escapeHtml(x.topic.replace(/&/g, '&')) + (done ? ' ✓' : '') + '</option>'; }).join('') + '</optgroup>' +
          '<optgroup label="Try It (' + tri.length + ')">' + tri.map(function (x) { const done = Progress.getQuestionState(x.id) && Progress.getQuestionState(x.id).learn.mastered; return '<option value="' + x.id + '"' + (x.id === q.id ? ' selected' : '') + '>Try It ' + U.escapeHtml(x.number) + ' · ' + U.escapeHtml(x.topic) + (done ? ' ✓' : '') + '</option>'; }).join('') + '</optgroup>' +
        '</select>' +
      '</div>' +
      '<div class="q-nav-group"><span class="q-nav-label">Question Bank <em>' + bank.length + '</em></span><ol class="q-nav-list">' + bank.map(navBtn).join('') + '</ol></div>' +
      '<div class="q-nav-group"><span class="q-nav-label">Try It quiz <em>' + tri.length + '</em></span><ol class="q-nav-list q-nav-try">' + tri.map(navBtn).join('') + '</ol></div>' +
    '</aside>';

    const originalChoices = U.choicesStaticHtml(q);
    const solveChoices = '<div class="answer-options" role="radiogroup" aria-label="Solve it yourself choices">' + q.choices.map(function (c) {
      const selected = ui.solve.selected === c.id;
      let cls = selected ? ' is-selected' : '';
      if (solvedCorrect && c.id === q.correctAnswer) cls += ' is-correct';
      if (ui.solve.feedback && ui.solve.feedback.type === 'wrong' && selected) cls += ' is-wrong';
      return '<button type="button" class="answer-option' + cls + '" role="radio" aria-checked="' + selected + '" data-solve-choice="' + U.escapeHtml(c.id) + '"' + (solvedCorrect ? ' disabled' : '') + '>' +
        '<span class="option-key">' + U.escapeHtml(c.id) + '</span><span class="option-text">' + c.text + '</span><span class="option-state" aria-hidden="true"></span>' +
      '</button>';
    }).join('') + '</div>';

    let solveFeedback = '';
    if (ui.solve.feedback && ui.solve.feedback.type === 'correct') {
      solveFeedback = '<div class="feedback feedback-good"><span class="feedback-icon">' + U.icon('checkCircle') + '</span><div><strong>Correct — question mastered!</strong><p>' + U.escapeHtml(ui.solve.feedback.text) + '</p></div></div>';
    } else if (ui.solve.feedback && ui.solve.feedback.type === 'wrong') {
      solveFeedback = '<div class="feedback feedback-warn"><span class="feedback-icon">' + U.icon('lightbulb') + '</span><div><strong>Not quite — ' + U.escapeHtml(ui.solve.feedback.text) + '</strong><p><span class="hint-label">' + U.icon('lightbulb') + ' Hint:</span> ' + q.hint + '</p></div></div>';
    }

    const workspace = '<div class="question-workspace">' +
      '<div class="q-title-row">' +
        '<div class="q-title-left">' + U.partBadge(part, true) + '<span class="q-title-id">' + (q.set === 'try' ? 'Try It ' : 'Question ') + U.escapeHtml(q.number) + '</span><span class="q-topic">' + U.escapeHtml(q.topic) + '</span></div>' +
        '<div class="q-title-right">' + (mastered ? '<span class="status-pill status-good">' + U.icon('checkCircle') + 'Mastered</span>' : '<span class="status-pill status-neutral">' + U.icon('clock') + 'Not yet mastered</span>') + '</div>' +
      '</div>' +

      /* Section 1 */
      '<section class="panel q-section q-section-original" aria-labelledby="secOriginal">' +
        '<div class="section-head">' +
          '<div class="section-head-left"><span class="section-num">01</span><div><h2 id="secOriginal">Original question</h2><p>Exact source wording and original numbering from <em>' + DATA.meta.sourcePdf + '</em>.</p></div></div>' +
          '<span class="q-count-note">Question ' + (qIndex + 1) + ' of ' + qs.length + '</span>' +
        '</div>' +
        '<div class="q-text">' + q.question + '</div>' +
        U.figureHtml(q.figure) +
        originalChoices +
      '</section>' +

      /* Section 2 */
      '<section class="panel q-section q-section-solution" aria-labelledby="secSolution">' +
        '<div class="section-head">' +
          '<div class="section-head-left"><span class="section-num">02</span><div><h2 id="secSolution">Step-by-step solution</h2><p>What the question asks, the chemistry behind it, and every step to the answer.</p></div></div>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-toggle-solution aria-expanded="' + ui.solutionOpen + '">' + U.icon(ui.solutionOpen ? 'chevronDown' : 'chevronRight') + '<span>' + (ui.solutionOpen ? 'Hide solution' : 'Show solution') + '</span></button>' +
        '</div>' +
        (ui.solutionOpen ? U.solutionInner(q) : '<div class="solution-collapsed">' + U.icon('eye') + '<span>Worked solution hidden. Show it when you are ready to study the explanation.</span></div>') +
      '</section>' +

      /* Section 3 */
      '<section class="panel q-section q-section-solve" aria-labelledby="secSolve">' +
        '<div class="section-head">' +
          '<div class="section-head-left"><span class="section-num">03</span><div><h2 id="secSolve">Solve it yourself</h2><p>Now try the same original question. A correct answer marks it as mastered; a wrong answer gives feedback and a hint so you can try again.</p></div></div>' +
        '</div>' +
        '<div class="solve-question">' +
          '<div class="q-text">' + q.question + '</div>' +
          U.figureHtml(q.figure) +
        '</div>' +
        solveChoices +
        '<div class="solve-feedback" aria-live="polite">' + solveFeedback + '</div>' +
        '<div class="solve-actions">' +
          '<button type="button" class="btn btn-primary" data-solve-check' + ((!ui.solve.selected || solvedCorrect) ? ' disabled' : '') + '>' + U.icon(solvedCorrect ? 'checkCircle' : 'check') + '<span>' + (solvedCorrect ? 'Mastered' : (ui.solve.attempts > 0 ? 'Try again' : 'Check answer')) + '</span></button>' +
          (ui.solve.attempts > 0 && !solvedCorrect ? '<span class="attempt-note">Attempts so far: ' + ui.solve.attempts + ' · keep going, you can retry as often as you need in Learn mode.</span>' : '') +
          '<button type="button" class="btn btn-secondary solve-next" data-question-next' + (qIndex >= qs.length - 1 ? ' disabled' : '') + '>' + U.icon('arrowRight') + '<span>' + (qIndex >= qs.length - 1 ? 'Last question in Part ' + part : 'Next question') + '</span></button>' +
        '</div>' +
      '</section>' +

      '<div class="q-bottom-nav">' +
        '<button type="button" class="btn btn-ghost" data-question-prev' + (qIndex <= 0 ? ' disabled' : '') + '>' + U.icon('arrowLeft') + '<span>Previous question</span></button>' +
        '<span class="q-bottom-meta">' + U.partBadge(part, true) + '<span>' + (q.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(q.number) + '</span></span>' +
        '<button type="button" class="btn btn-ghost" data-question-next-bottom' + (qIndex >= qs.length - 1 ? ' disabled' : '') + '><span>Next question</span>' + U.icon('arrowRight') + '</button>' +
      '</div>' +
    '</div>';

    return '<div class="learn-q-layout">' + sidebar + workspace + '</div>';
  }

  function setQuestion(container, part, id) {
    ui.qId[part] = id;
    resetSolve();
    ui.solutionOpen = true;
    render(container, { preserveScroll: true });
    const ws = container.querySelector('.question-workspace');
    if (ws) {
      const y = Math.max(0, ws.getBoundingClientRect().top + window.scrollY - 96);
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  }

  function bindQuestions(container, part) {
    const qs = DATA.questionsByPart(part);
    const q = currentQuestion(part);
    const qIndex = qs.findIndex(function (x) { return x.id === q.id; });

    container.querySelectorAll('[data-question-id]').forEach(function (btn) {
      btn.addEventListener('click', function () { setQuestion(container, part, btn.getAttribute('data-question-id')); });
    });
    const sel = container.querySelector('[data-question-select]');
    if (sel) sel.addEventListener('change', function () { setQuestion(container, part, sel.value); });

    const toggle = container.querySelector('[data-toggle-solution]');
    if (toggle) toggle.addEventListener('click', function () { ui.solutionOpen = !ui.solutionOpen; render(container, { preserveScroll: true }); });

    container.querySelectorAll('[data-solve-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const solvedCorrect = ui.solve.feedback && ui.solve.feedback.type === 'correct';
        if (solvedCorrect) return;
        ui.solve.selected = btn.getAttribute('data-solve-choice');
        if (ui.solve.feedback && ui.solve.feedback.type === 'wrong') ui.solve.feedback = null;
        render(container, { preserveScroll: true });
      });
    });

    const check = container.querySelector('[data-solve-check]');
    if (check) check.addEventListener('click', function () {
      const solvedCorrect = ui.solve.feedback && ui.solve.feedback.type === 'correct';
      if (solvedCorrect || !ui.solve.selected) return;
      ui.solve.attempts++;
      if (ui.solve.selected === q.correctAnswer) {
        Progress.recordLearn(q.id, true);
        ui.solve.feedback = { type: 'correct', text: 'You solved ' + (q.set === 'try' ? 'Try It ' : 'question ') + q.number + ' correctly. It is saved as mastered on this device.' };
        U.toast('Question mastered — saved to your progress.', 'success');
        render(container, { preserveScroll: true });
        const fb = container.querySelector('.solve-feedback');
        if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        const chosen = q.choices.find(function (c) { return c.id === ui.solve.selected; });
        const chosenText = chosen ? chosen.text.replace(/<[^>]+>/g, '') : '';
        ui.solve.feedback = { type: 'wrong', text: 'that is not the best choice (you picked ' + ui.solve.selected + ': ' + chosenText + '). Re-read the worked solution in Section 02 and try again.' };
        render(container, { preserveScroll: true });
        const fb = container.querySelector('.solve-feedback');
        if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });

    function goPrev() { if (qIndex > 0) setQuestion(container, part, qs[qIndex - 1].id); }
    function goNext() { if (qIndex < qs.length - 1) setQuestion(container, part, qs[qIndex + 1].id); }
    const prev = container.querySelector('[data-question-prev]');
    if (prev) prev.addEventListener('click', goPrev);
    const next = container.querySelector('[data-question-next]');
    if (next) next.addEventListener('click', goNext);
    const nextB = container.querySelector('[data-question-next-bottom]');
    if (nextB) nextB.addEventListener('click', goNext);
  }

  function bindCommon(container) {
    container.querySelectorAll('[data-learn-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mode = btn.getAttribute('data-learn-mode');
        if (ui.mode === mode) return;
        ui.mode = mode;
        resetSolve();
        ui.solutionOpen = true;
        render(container); pageTop();
      });
    });
    container.querySelectorAll('[data-learn-part]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const part = Number(btn.getAttribute('data-learn-part'));
        if (ui.part === part) return;
        ui.part = part;
        resetSolve();
        ui.solutionOpen = true;
        render(container); pageTop();
      });
    });
  }

  window.CS = window.CS || {};
  window.CS.Learn = {
    render: function (container) {
      if (!container) return;
      render(container);
    },
    openPart: function (part, mode) {
      const p = Number(part);
      if ([4, 5, 6].indexOf(p) !== -1) ui.part = p;
      if (mode === 'material' || mode === 'questions') ui.mode = mode;
      resetSolve();
      ui.solutionOpen = true;
    },
    resetUi: function () {
      ui.mode = 'material'; ui.part = 4; ui.blockIdx = { 4: 0, 5: 0, 6: 0 }; ui.qId = { 4: null, 5: null, 6: null }; resetSolve(); ui.solutionOpen = true;
    }
  };
})();
