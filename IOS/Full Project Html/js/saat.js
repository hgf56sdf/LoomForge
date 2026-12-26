/* ==========================================================================
   Physics Final Study Platform — SAAT teaching + practice system
   Step 1: original question  →  Step 2: learn solution  →
   Step 3: practice (new numbers for calculations; same question for concepts)
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  let saatSelected = null; // { qid, selected }

  function chapterLabel(id) {
    const c = PP.progress.CHAPTER_BY_ID[id];
    return c ? `Chapter ${c.number} · ${c.label}` : '';
  }

  function questionStage(entry, q) {
    if (entry.practice) return 4;
    if (entry.stage === 3) return 3;
    if (entry.stage === 2) return 2;
    return 1;
  }

  function practicePayload(q) {
    if (q.type === 'calc' && q.practice) {
      return {
        question: q.practice.question,
        choices: q.practice.choices,
        answer: q.practice.answer,
        solution: q.practice.solution,
        hideFigure: Boolean(q.practice.hideFigure),
        isOriginal: false
      };
    }
    const correctStep = (q.teach || []).find((t) => /why the correct choice/i.test(t.label)) || (q.teach || []).find((t) => t.html);
    return {
      question: q.question,
      choices: q.choices,
      answer: q.answer,
      solution: `${correctStep ? correctStep.html : ''}`,
      hideFigure: false,
      isOriginal: true
    };
  }

  function figureHtml(key) {
    if (!key) return '';
    const html = PP.figures.get(key);
    if (!html) return '';
    const isImg = html.indexOf('<img') === 0 || html.indexOf('<img') >= 0;
    return `<div class="qfigure ${isImg ? 'is-light' : ''}">${html}</div>`;
  }

  function staticChoices(q, opts) {
    const o = opts || {};
    return `<div class="static-choices" aria-label="Answer choices">${q.choices.map((c, i) => `<div class="static-choice ${o.markAnswer && i === q.answer ? 'is-answer' : ''}"><b>${U.letter(i)}</b><span>${c}</span></div>`).join('')}</div>`;
  }

  function originalQuestionBox(q, compact) {
    return `<div class="original-question ${compact ? 'is-compact' : ''}">
      <div class="original-question-label">
        <span>${compact ? 'Original SAAT question (recap)' : 'Original question · SAAT ' + q.id}</span>
        <span class="chip chip-warning">Wording preserved</span>
      </div>
      <p class="original-text">${q.question}</p>
      ${!compact && q.figure ? figureHtml(q.figure) : ''}
      ${staticChoices(q)}
    </div>`;
  }

  function renderTeachStep(step, idx) {
    let body = '';
    if (step.kind === 'given') {
      body = `<div class="given-grid">${(step.items || []).map(([sym, val]) => `<div class="given-item"><code>${sym}</code><span>${val}</span></div>`).join('')}</div>`;
    } else if (step.kind === 'formula') {
      body = `<div class="teach-formula">${step.formula || ''}</div>${step.html || ''}`;
    } else if (step.kind === 'calc') {
      body = `<ol class="calc-steps">${(step.steps || []).map((s) => `<li>${s}</li>`).join('')}</ol>${step.html || ''}`;
    } else if (step.kind === 'final') {
      body = `<div class="final-answer-box"><span class="final-label">Answer</span><span>${step.html || ''}</span></div>`;
    } else {
      body = step.html || '';
    }
    const extraClass = step.kind === 'formula' ? ' is-formula' : step.kind === 'final' ? ' is-final' : step.kind === 'note' ? ' is-note' : '';
    return `<div class="teach-step${extraClass}">
      <div class="teach-step-num">${idx + 1}</div>
      <div class="teach-step-body">
        <span class="teach-step-label">${step.label || 'Step'}</span>
        ${body}
      </div>
    </div>`;
  }

  function stepper(stage) {
    const labels = ['Original question', 'Learn solution', 'Practice', 'Complete'];
    let html = '<div class="stepper" aria-label="SAAT learning sequence">';
    labels.forEach((label, i) => {
      const n = i + 1;
      const cls = n < stage ? 'is-done' : n === stage ? 'is-active' : '';
      if (i > 0) html += `<span class="step-line ${n <= stage ? 'is-done' : ''}"></span>`;
      html += `<div class="step ${cls}"><span class="step-num">${n < stage ? U.icon('check') : n}</span><span class="step-text">${label}</span></div>`;
    });
    html += '</div>';
    return html;
  }

  function sidebarHtml(currentQ) {
    const stats = PP.progress.computeStats();
    const groupsHtml = PP.saatMeta.groups.map((g) => {
      const buttons = g.ids.map((id) => {
        const q = PP.saatMeta.byId[id];
        const e = PP.progress.getSaatEntry(id);
        let cls = '';
        if (e.practice) cls = e.practice.correct ? 'is-done' : 'is-wrong';
        else if (e.studied || e.stage >= 2) cls = 'is-studied';
        if (q.id === currentQ.id) cls += ' is-current';
        const title = `${q.id} · ${q.type === 'calc' ? 'Calculation' : 'Concept'}${e.practice ? (e.practice.correct ? ' · correct' : ' · review') : e.studied ? ' · studied' : ''}`;
        return `<a class="saat-qbtn ${cls}" href="#/saat/${q.id}" title="${title}" aria-label="SAAT question ${q.id}">${q.id}</a>`;
      }).join('');
      return `<div><div class="saat-group-title"><span>${g.unit}</span><span>${g.ids.length}</span></div><div class="saat-qgrid">${buttons}</div></div>`;
    }).join('');

    return `<aside class="saat-sidebar" aria-label="SAAT question navigator">
      <div class="saat-side-card">
        <div class="saat-side-head"><h3>Question navigator</h3><span>${stats.saatCompleted}/${stats.saatTotal} done</span></div>
        <div class="saat-groups">${groupsHtml}</div>
        <div class="qnav-legend">
          <span><i class="legend-dot"></i>Not started</span>
          <span><i class="legend-dot is-progress"></i>Studied</span>
          <span><i class="legend-dot is-done"></i>Correct</span>
          <span><i class="legend-dot is-wrong"></i>Review</span>
        </div>
      </div>
      <div class="saat-side-card">
        <div class="saat-side-head"><h3>SAAT progress</h3><span>${stats.saatPercent}%</span></div>
        <div class="saat-side-stats">
          <div class="saat-side-stat"><span>Original studied</span><strong>${stats.saatStudied}/${stats.saatTotal}</strong></div>
          <div class="saat-side-stat"><span>Practice done</span><strong>${stats.saatCompleted}/${stats.saatTotal}</strong></div>
          <div class="saat-side-stat"><span>Correct</span><strong>${stats.saatCorrect}</strong></div>
          <div class="saat-side-stat"><span>Accuracy</span><strong>${stats.saatFirstAccuracy == null ? '—' : stats.saatFirstAccuracy + '%'}</strong></div>
        </div>
      </div>
    </aside>`;
  }

  V.saat = function (qid) {
    const q = PP.saatMeta.byId[qid];
    if (!q) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>SAAT question not found</h3><p>That question number is not in the SAAT range.</p><a class="btn btn-primary" href="#/saat/7.21">Open SAAT 7.21</a></div>`;
    }
    const stats = PP.progress.computeStats();
    const entry = PP.progress.getSaatEntry(q.id);
    const stage = questionStage(entry, q);
    const seq = PP.saatMeta.sequence;
    const seqIndex = seq.indexOf(q.id);
    const prevId = seqIndex > 0 ? seq[seqIndex - 1] : null;
    const nextId = seqIndex < seq.length - 1 ? seq[seqIndex + 1] : null;
    const practice = stage >= 3 ? practicePayload(q) : null;

    /* Step 1 */
    let step1 = `<section class="saat-card" aria-label="Step 1 original question">
      <div class="saat-card-kicker">
        <span class="kicker-label">${U.icon('eye')} Step 1 · See the original question</span>
        <span class="chip ${q.type === 'calc' ? 'chip-secondary' : 'chip-primary'}">${q.type === 'calc' ? 'Calculation' : 'Concept'}</span>
      </div>
      <h2>SAAT ${q.id}</h2>
      <p class="saat-card-intro">Read the exact original question first. Don't answer yet — in Step 2 you'll learn how to solve it, and in Step 3 you'll practise.</p>
      ${originalQuestionBox(q, false)}
      <div class="saat-actions">
        <span class="quiz-actions-note">${U.icon('info')} Original wording, symbols and choices are kept exactly as in SAAT.</span>
        <div class="saat-actions-right">
          <button class="btn btn-primary btn-lg" type="button" data-saat-teach>Teach me the solution ${U.icon('arrow-right')}</button>
        </div>
      </div>
    </section>`;

    /* Step 2 */
    let step2 = `<section class="saat-card is-teach" aria-label="Step 2 learn the solution">
      <div class="saat-card-kicker">
        <span class="kicker-label">${U.icon('lightbulb')} Step 2 · Learn the solution</span>
        <span class="chip chip-secondary">${q.type === 'calc' ? 'Calculation walkthrough' : 'Concept explanation'}</span>
      </div>
      <h2>How to solve SAAT ${q.id}</h2>
      <p class="saat-card-intro">${q.type === 'calc' ? 'Follow the same six steps every time: given, required, formula, reason, substitution, answer.' : 'Start from the main concept, connect it to the physics principle, then check why each option fits or fails.'}</p>
      ${originalQuestionBox(q, true)}
      <div class="teach-list">${(q.teach || []).map(renderTeachStep).join('')}</div>
      <div class="saat-actions">
        <button class="btn btn-outline" type="button" data-saat-back-original>${U.icon('arrow-left')} Back to original</button>
        <div class="saat-actions-right">
          <button class="btn btn-primary btn-lg" type="button" data-saat-to-practice>${q.type === 'calc' ? 'Try a new-number practice question' : 'Try the original question'} ${U.icon('arrow-right')}</button>
        </div>
      </div>
    </section>`;

    /* Step 3 */
    let step3 = '';
    if (stage === 3 && practice) {
      const sel = saatSelected && saatSelected.qid === q.id ? saatSelected.selected : null;
      const choices = practice.choices.map((c, i) => `<button class="choice${sel === i ? ' is-selected' : ''}" type="button" data-saat-choice="${i}"><span class="choice-letter">${U.letter(i)}</span><span class="choice-text">${c}</span></button>`).join('');
      const fig = practice.hideFigure ? '' : (practice.isOriginal ? figureHtml(q.figure) : '');
      step3 = `<section class="saat-card is-practice" aria-label="Step 3 practice question">
        <div class="saat-card-kicker">
          <span class="kicker-label">${U.icon('pencil')} Step 3 · Your turn</span>
          <span class="chip ${practice.isOriginal ? 'chip-warning' : 'chip-primary'}">${practice.isOriginal ? 'Exact original question' : 'New numbers · same method'}</span>
        </div>
        <h2>${practice.isOriginal ? `Practice SAAT ${q.id}` : 'Practice with new numbers'}</h2>
        <p class="saat-card-intro">${practice.isOriginal ? 'This is a conceptual question, so the practice uses the exact original wording and answer choices — nothing is changed.' : 'Same physics concept, same solving method, fresh values. Work it out before choosing an answer.'}</p>
        <span class="practice-rule">${U.icon(practice.isOriginal ? 'eye' : 'calculator')} ${practice.isOriginal ? 'Original question repeated unchanged' : 'Values changed · answer recalculated'}</span>
        <div class="original-question">
          <div class="original-question-label"><span>${practice.isOriginal ? 'Original question (unchanged)' : 'New practice question'}</span><span>Choose one answer</span></div>
          <p class="original-text">${practice.question}</p>
          ${fig}
        </div>
        <div class="choices" data-saat-choices>${choices}</div>
        <div class="saat-actions">
          <button class="btn btn-ghost" type="button" data-saat-back-solution>${U.icon('arrow-left')} Review solution</button>
          <div class="saat-actions-right">
            <span class="quiz-actions-note hide-sm">No answer is shown until you submit.</span>
            <button class="btn btn-primary btn-lg" type="button" data-saat-submit ${sel == null ? 'disabled' : ''}>Submit Answer ${U.icon('arrow-right')}</button>
          </div>
        </div>
      </section>`;
    }

    /* Step 4 */
    let step4 = '';
    if (stage === 4 && entry.practice && practice) {
      const p = entry.practice;
      const ok = Boolean(p.correct);
      const nextButton = nextId
        ? `<a class="btn btn-primary btn-lg" href="#/saat/${nextId}">Next SAAT Question: ${nextId} ${U.icon('arrow-right')}</a>`
        : `<a class="btn btn-primary btn-lg" href="#/compilation">All SAAT questions done — go to Compilation ${U.icon('arrow-right')}</a>`;
      step4 = `<section class="saat-card is-complete" aria-label="Step 4 complete">
        <div class="saat-card-kicker">
          <span class="kicker-label">${U.icon('circle-check')} Step 4 · Complete</span>
          <span class="chip ${ok ? 'chip-success' : 'chip-error'}">${ok ? 'Correct' : 'Review the idea'}</span>
        </div>
        <div class="saat-done-banner ${ok ? '' : 'is-wrong'}">
          <div class="saat-done-icon">${U.icon(ok ? 'check' : 'x')}</div>
          <div>
            <h3>${ok ? 'Correct — well done!' : 'Not quite — here is the key idea.'}</h3>
            <p>${practice.isOriginal ? 'You answered the original conceptual question.' : 'You solved a new practice version with different numbers.'} ${ok ? 'Your first-attempt answer was correct.' : 'Read the solution below, then continue. You can practise this question again any time.'}</p>
          </div>
        </div>
        <div class="recap-grid">
          <div class="recap-tile"><span>Original studied</span><strong>Yes · Step 1–2 done</strong></div>
          <div class="recap-tile"><span>Your answer</span><strong>${U.letter(p.selected)} — ${ok ? 'Correct' : 'Incorrect'}</strong></div>
          <div class="recap-tile"><span>Correct answer</span><strong>${U.letter(practice.answer)} — ${practice.choices[practice.answer]}</strong></div>
        </div>
        <div class="feedback-box ${ok ? 'is-success' : 'is-error'}">
          <div class="feedback-title">${U.icon(ok ? 'circle-check' : 'lightbulb')} ${practice.isOriginal ? 'Why this is the answer' : 'Short solution'}</div>
          <p>${practice.solution}</p>
        </div>
        ${q.sourceNote ? `<div class="feedback-box is-warning"><div class="feedback-title">${U.icon('alert')} Source note</div><p>${q.sourceNote}</p></div>` : ''}
        <div class="saat-actions">
          <div class="cluster">
            <button class="btn btn-outline btn-sm" type="button" data-saat-review>${U.icon('eye')} Review solution</button>
            <button class="btn btn-ghost btn-sm" type="button" data-saat-redo>${U.icon('rotate')} Practise again</button>
          </div>
          <div class="saat-actions-right">${nextButton}</div>
        </div>
      </section>`;
    }

    const content = stage === 1 ? step1 : stage === 2 ? step2 : stage === 3 ? step3 : step4;

    return `<div class="saat-layout">
      ${sidebarHtml(q)}
      <div class="saat-workspace" id="saat-workspace">
        <div class="saat-head">
          <div class="saat-head-left">
            <span class="chip chip-primary">SAAT ${q.id}</span>
            <span class="chip">${chapterLabel(q.chapterId)}</span>
            <span class="chip chip-secondary">${q.unit}</span>
          </div>
          <div class="saat-head-right">
            ${prevId ? `<a class="btn btn-outline btn-sm" href="#/saat/${prevId}">${U.icon('arrow-left')} <span class="hide-sm">Prev</span></a>` : ''}
            ${nextId ? `<a class="btn btn-outline btn-sm" href="#/saat/${nextId}"><span class="hide-sm">Next</span> ${U.icon('arrow-right')}</a>` : ''}
          </div>
        </div>
        <div class="saat-progress-mini">
          <span>SAAT completion</span>
          <div class="progress-bar"><span class="progress-fill" style="width:${stats.saatPercent}%"></span></div>
          <span>${stats.saatCompleted}/${stats.saatTotal} practice questions</span>
        </div>
        ${stepper(stage)}
        ${content}
      </div>
    </div>`;
  };

  function refreshSaat(qid, opts) {
    const o = opts || {};
    const root = document.getElementById('view-root');
    if (!root) return;
    root.innerHTML = V.saat(qid);
    U.setIcons(root);
    bindSaatInner(qid);
    if (PP.router && PP.router.updateShell) PP.router.updateShell();
    if (o.scroll !== false) {
      const ws = document.getElementById('saat-workspace');
      if (ws) {
        const top = ws.getBoundingClientRect().top;
        if (top < 72 || top > window.innerHeight * 0.6) {
          window.scrollTo({ top: Math.max(0, window.scrollY + top - 84), behavior: 'smooth' });
        }
      }
    }
  }

  function bindSaatInner(qid) {
    const q = PP.saatMeta.byId[qid];
    if (!q) return;
    const root = document.getElementById('view-root');

    PP.progress.setCurrent((c) => { c.saat = qid; });
    PP.progress.setLastStudy(`#/saat/${qid}`, `SAAT ${qid}`);

    const teachBtn = root.querySelector('[data-saat-teach]');
    if (teachBtn) teachBtn.addEventListener('click', () => {
      const e = PP.progress.ensureSaatEntry(qid);
      const firstTime = !e.studied;
      e.studied = true;
      if (!e.studiedAt) e.studiedAt = Date.now();
      e.stage = 2;
      e.updatedAt = Date.now();
      PP.progress.saveState();
      saatSelected = null;
      if (firstTime) {
        PP.progress.logActivity('saat', `Studied SAAT ${qid}`, `Walked through the original question and solution · ${q.unit}`, 'target');
      }
      refreshSaat(qid);
    });

    const backOriginal = root.querySelector('[data-saat-back-original]');
    if (backOriginal) backOriginal.addEventListener('click', () => {
      const e = PP.progress.ensureSaatEntry(qid);
      e.stage = 1;
      e.updatedAt = Date.now();
      PP.progress.saveState();
      refreshSaat(qid);
    });

    const toPractice = root.querySelector('[data-saat-to-practice]');
    if (toPractice) toPractice.addEventListener('click', () => {
      const e = PP.progress.ensureSaatEntry(qid);
      e.studied = true;
      e.stage = 3;
      e.updatedAt = Date.now();
      PP.progress.saveState();
      saatSelected = null;
      refreshSaat(qid);
    });

    const backSolution = root.querySelector('[data-saat-back-solution]');
    if (backSolution) backSolution.addEventListener('click', () => {
      const e = PP.progress.ensureSaatEntry(qid);
      e.stage = 2;
      e.updatedAt = Date.now();
      PP.progress.saveState();
      saatSelected = null;
      refreshSaat(qid);
    });

    const choiceBtns = root.querySelectorAll('[data-saat-choice]');
    const submitBtn = root.querySelector('[data-saat-submit]');
    choiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-saat-choice'));
        saatSelected = { qid: qid, selected: idx };
        choiceBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    if (submitBtn) submitBtn.addEventListener('click', () => {
      if (!saatSelected || saatSelected.qid !== qid) return;
      const payload = practicePayload(q);
      const selected = saatSelected.selected;
      const correct = selected === payload.answer;
      const e = PP.progress.ensureSaatEntry(qid);
      e.studied = true;
      if (!e.studiedAt) e.studiedAt = Date.now();
      e.practice = { selected: selected, correct: correct, at: Date.now() };
      e.stage = 4;
      e.updatedAt = Date.now();
      PP.progress.saveState();
      if (PP.mistakes) {
        const snap = PP.mistakes.fromSaat(q);
        if (correct) PP.mistakes.recordCorrect(snap, selected);
        else PP.mistakes.recordWrong(snap, selected);
      }
      saatSelected = null;
      PP.progress.logActivity('saat', `SAAT ${qid} practice: ${correct ? 'correct' : 'review needed'}`, `${q.type === 'calc' ? 'New-number practice question' : 'Original concept question'} · answered ${U.letter(selected)}${correct ? '' : `, correct is ${U.letter(payload.answer)}`}`, correct ? 'circle-check' : 'circle-x');
      refreshSaat(qid);
    });

    const reviewBtn = root.querySelector('[data-saat-review]');
    if (reviewBtn) reviewBtn.addEventListener('click', () => {
      // Show the full solution without deleting the saved practice result.
      showSolutionReview(q);
    });

    const redoBtn = root.querySelector('[data-saat-redo]');
    if (redoBtn) redoBtn.addEventListener('click', async () => {
      const ok = await U.confirmDialog({
        title: 'Practise this question again?',
        body: 'Your current practice result for this SAAT question will be replaced by the new attempt. You can still review the solution in Step 2.',
        confirmLabel: 'Practise again',
        cancelLabel: 'Keep my result',
        icon: 'rotate'
      });
      if (!ok) return;
      const e = PP.progress.ensureSaatEntry(qid);
      e.practice = null;
      e.studied = true;
      e.stage = 3;
      e.updatedAt = Date.now();
      PP.progress.saveState();
      saatSelected = null;
      refreshSaat(qid);
    });
  }

  function showSolutionReview(q) {
    // Insert a review panel right after the completion banner inside the current card.
    const card = document.querySelector('.saat-card.is-complete');
    if (!card) return;
    const existing = card.querySelector('.saat-review-panel');
    if (existing) { existing.remove(); return; }
    const payload = practicePayload(q);
    const panel = document.createElement('div');
    panel.className = 'saat-review-panel';
    panel.style.marginTop = '14px';
    panel.innerHTML = `<div class="original-question is-compact">
      <div class="original-question-label"><span>Full solution review · SAAT ${q.id}</span><button class="btn btn-ghost btn-sm" type="button" data-close-review>Close</button></div>
      <div class="teach-list" style="margin-bottom:0">${(q.teach || []).map(renderTeachStep).join('')}</div>
      ${q.type === 'calc' && q.practice ? `<div class="feedback-box is-info" style="margin-top:10px"><div class="feedback-title">${U.icon('calculator')} Practice solution</div><p>${payload.solution}</p></div>` : ''}
    </div>`;
    card.insertBefore(panel, card.querySelector('.saat-actions'));
    U.setIcons(panel);
    const closeBtn = panel.querySelector('[data-close-review]');
    if (closeBtn) closeBtn.addEventListener('click', () => panel.remove());
    panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  V.bindSaat = function (qid) {
    bindSaatInner(qid);
  };

  V.clearSaatTransient = function () {
    saatSelected = null;
  };
})();
