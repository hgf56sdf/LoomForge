/* ==========================================================================
   Physics Final Study Platform — Shared two-attempt quiz engine
   Used by Compilation Questions and Old Quizzes.

   Rules enforced by this engine:
   - One question at a time, original wording and choices.
   - Attempt 1: correct → finalize; incorrect → one hint, no answer revealed.
   - Attempt 2: correct → "eventually correct"; incorrect → finalize incorrect
     and reveal the correct answer. Skipping requires explicit confirmation
     and marks the question incorrect immediately.
   - A question is never counted twice in totals.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const U = PP.utils;
  const selectedMap = {}; // transient selection, never persisted

  function key(cfg, q) {
    return `${cfg.bank}:${q.id}`;
  }

  function statusClass(entry) {
    if (!entry) return '';
    switch (entry.status) {
      case 'correct_first': return 'is-done';
      case 'correct_second': return 'is-help';
      case 'incorrect':
      case 'skipped': return 'is-wrong';
      case 'first_wrong': return 'is-progress';
      default: return '';
    }
  }

  function figureHtml(q) {
    if (!q.figure) return '';
    const html = PP.figures.get(q.figure);
    if (!html) return '';
    const isImg = html.indexOf('<img') >= 0;
    const cls = q.figure.indexOf('comp-') === 0 || isImg ? 'is-light' : '';
    return `<div class="qfigure ${cls}">${html}</div>`;
  }

  function choiceInfo(q, entry, i, sel) {
    const finalized = PP.progress.isFinalized(entry);
    const attempts = entry.attempts || [];
    const firstWrong = entry.status === 'first_wrong';
    const isAnswer = i === q.answer;
    let cls = 'choice';
    let tag = '';
    let disabled = false;

    if (finalized) {
      disabled = true;
      const first = attempts.length > 0 ? attempts[0] : null;
      const last = attempts.length > 1 ? attempts[1] : null;
      if (isAnswer) {
        cls += ' is-correct';
        tag = '<span class="choice-tag tag-correct">Correct answer</span>';
      }
      if (entry.status === 'correct_first') {
        // only the correct choice is marked
      } else if (entry.status === 'correct_second') {
        if (i === first && first !== q.answer) {
          cls += ' is-previous-wrong';
          tag = '<span class="choice-tag tag-first">1st attempt</span>';
        }
      } else if (entry.status === 'incorrect') {
        if (i === first) {
          cls += ' is-previous-wrong';
          tag = '<span class="choice-tag tag-first">1st attempt</span>';
        }
        if (i === last && last !== q.answer) {
          cls = cls.replace(' is-previous-wrong', '') + ' is-wrong';
          tag = '<span class="choice-tag tag-wrong">2nd attempt · wrong</span>';
        }
      } else if (entry.status === 'skipped') {
        if (i === first) {
          cls += ' is-wrong';
          tag = '<span class="choice-tag tag-wrong">1st attempt · wrong</span>';
        }
      }
    } else if (firstWrong) {
      const first = attempts[0];
      if (i === first) {
        cls += ' is-previous-wrong is-locked';
        tag = '<span class="choice-tag tag-first">1st attempt · wrong</span>';
        disabled = true;
      } else if (sel === i) {
        cls += ' is-selected';
      }
    } else if (sel === i) {
      cls += ' is-selected';
    }

    return { cls, tag, disabled, isAnswer };
  }

  function renderChoices(q, entry, sel) {
    return q.choices.map((c, i) => {
      const info = choiceInfo(q, entry, i, sel);
      const check = info.cls.indexOf('is-correct') >= 0 && info.cls.indexOf('is-previous-wrong') < 0;
      const wrong = info.cls.indexOf('is-wrong') >= 0;
      const mark = check ? `<span class="choice-mark">${U.icon('check')}</span>` : wrong ? `<span class="choice-mark">${U.icon('x')}</span>` : '';
      return `<button class="${info.cls}" type="button" data-choice="${i}" ${info.disabled ? 'disabled' : ''} aria-pressed="${info.cls.indexOf('is-selected') >= 0}">
        <span class="choice-letter">${U.letter(i)}</span>
        <span class="choice-text">${c}</span>
        ${info.tag}
        ${mark}
      </button>`;
    }).join('');
  }

  function renderQNav(cfg, currentQ, entry) {
    const locked = entry.status === 'first_wrong';
    const items = cfg.questions.map((q, i) => {
      const e = PP.progress.getQuizEntry(cfg.bank, q.id);
      let cls = statusClass(e);
      if (i === cfg.index) cls += ' is-current';
      const label = q.n;
      if (locked && i !== cfg.index) {
        return `<span class="qnav-btn ${cls}" style="opacity:.4;cursor:not-allowed" aria-disabled="true" title="Finish or skip the current question first">${label}</span>`;
      }
      const title = `Question ${q.n}${e.status === 'correct_first' ? ' · correct (1st attempt)' : e.status === 'correct_second' ? ' · eventually correct (2nd attempt)' : e.status === 'incorrect' ? ' · incorrect' : e.status === 'skipped' ? ' · skipped' : e.status === 'first_wrong' ? ' · in progress' : ' · not answered'}`;
      return `<a class="qnav-btn ${cls}" href="${cfg.routeFor(q)}" title="${title}" aria-label="Go to question ${q.n}">${label}</a>`;
    }).join('');
    const done = cfg.questions.filter((q) => PP.progress.isFinalized(PP.progress.getQuizEntry(cfg.bank, q.id))).length;
    return `<aside class="qnav-panel" aria-label="Question navigator">
      <div class="qnav-head"><h3>${cfg.navTitle}</h3><span>${done}/${cfg.questions.length} finalized</span></div>
      <div class="qnav-grid">${items}</div>
      <div class="qnav-legend">
        <span><i class="legend-dot is-done"></i>Correct, 1st try</span>
        <span><i class="legend-dot is-help"></i>Correct on 2nd try</span>
        <span><i class="legend-dot is-wrong"></i>Incorrect / skipped</span>
        <span><i class="legend-dot is-progress"></i>In progress</span>
      </div>
      ${locked ? `<div class="info-strip" style="margin-top:12px">${U.icon('lock')}<div>Finish the second attempt — or explicitly skip — before navigating to another question.</div></div>` : ''}
    </aside>`;
  }

  function renderHint(entry) {
    if (!entry.hintShown) return '';
    const second = entry.status === 'first_wrong';
    const title = second ? 'Hint · you have one more attempt' : 'Hint used on this question';
    return `<div class="hint-box"><div class="hint-icon">${U.icon('lightbulb')}</div><div><strong>${title}</strong>${entry.hintCache || ''}</div></div>`;
  }

  function renderFeedback(q, entry) {
    const finalized = PP.progress.isFinalized(entry);
    if (!finalized) return '';
    if (entry.status === 'correct_first') {
      return `<div class="feedback-box is-success"><div class="feedback-title">${U.icon('circle-check')} Correct!</div><p>${q.explanation}</p></div>`;
    }
    if (entry.status === 'correct_second') {
      return `<div class="feedback-box is-success"><div class="feedback-title">${U.icon('circle-check')} Correct on your second attempt!</div><p><strong>Eventually correct.</strong> Your first attempt was recorded as incorrect. ${q.explanation}</p></div>`;
    }
    if (entry.status === 'incorrect') {
      return `<div class="feedback-box is-error"><div class="feedback-title">${U.icon('circle-x')} Not quite — both attempts used.</div><p>The correct answer is highlighted above. ${q.explanation}</p></div>`;
    }
    if (entry.status === 'skipped') {
      return `<div class="feedback-box is-error"><div class="feedback-title">${U.icon('alert')} Marked as skipped — counted as incorrect.</div><p>The correct answer is highlighted above. ${q.explanation}</p></div>`;
    }
    return '';
  }

  function cardStatusChip(entry) {
    switch (entry.status) {
      case 'correct_first': return `<span class="chip chip-success">${U.icon('circle-check')} Correct · 1st attempt</span>`;
      case 'correct_second': return `<span class="chip chip-warning">${U.icon('rotate')} Correct · 2nd attempt</span>`;
      case 'incorrect': return `<span class="chip chip-error">Incorrect</span>`;
      case 'skipped': return `<span class="chip chip-error">Skipped · incorrect</span>`;
      case 'first_wrong': return `<span class="chip chip-warning">${U.icon('lightbulb')} 2nd attempt available</span>`;
      default: return '';
    }
  }

  function render(cfg) {
    const q = cfg.questions[cfg.index];
    const entry = PP.progress.getQuizEntry(cfg.bank, q.id);
    const finalized = PP.progress.isFinalized(entry);
    const firstWrong = entry.status === 'first_wrong';
    const attempts = entry.attempts || [];
    const cacheKey = key(cfg, q);
    const sel = Object.prototype.hasOwnProperty.call(selectedMap, cacheKey) ? selectedMap[cacheKey] : null;
    const done = cfg.questions.filter((x) => PP.progress.isFinalized(PP.progress.getQuizEntry(cfg.bank, x.id))).length;
    const allComplete = done === cfg.questions.length;
    const nextQ = cfg.index < cfg.questions.length - 1 ? cfg.questions[cfg.index + 1] : null;
    const prevQ = cfg.index > 0 ? cfg.questions[cfg.index - 1] : null;

    // Inject hint text into a temporary wrapper object for the hint box
    const hintEntry = Object.assign({}, entry, { hintCache: q.hint || '' });

    const canPrev = finalized && prevQ;
    const canNext = finalized;
    let actionsLeft = '';
    if (firstWrong) {
      actionsLeft = `<button class="btn btn-ghost btn-sm" type="button" data-quiz-skip>Skip &amp; count as incorrect</button>`;
    } else if (canPrev) {
      actionsLeft = `<a class="btn btn-outline btn-sm" href="${cfg.routeFor(prevQ)}">${U.icon('arrow-left')} Previous</a>`;
    } else {
      actionsLeft = `<span class="quiz-actions-note">${firstWrong ? 'One attempt remains.' : finalized ? 'Use the navigator to review other questions.' : 'Select an answer, then submit.'}</span>`;
    }

    let actionsRight = '';
    if (!finalized) {
      actionsRight += `<button class="btn btn-primary" type="button" data-quiz-submit ${sel == null ? 'disabled' : ''}>${firstWrong ? 'Submit Second Attempt' : 'Submit Answer'} ${U.icon('arrow-right')}</button>`;
    }
    if (canNext && nextQ) {
      actionsRight += `<a class="btn btn-primary" href="${cfg.routeFor(nextQ)}">Next Question ${U.icon('arrow-right')}</a>`;
    } else if (canNext && !nextQ) {
      actionsRight += `<a class="btn btn-success" href="${cfg.backHref}">${U.icon('flag')} ${cfg.finishLabel}</a>`;
    } else if (!finalized) {
      actionsRight += `<button class="btn btn-primary" type="button" disabled>${nextQ ? 'Next Question' : cfg.finishLabel} ${U.icon('arrow-right')}</button>`;
    }

    const completionBanner = allComplete ? `<div class="quiz-complete-banner">
      <div class="complete-icon">${U.icon('trophy')}</div>
      <h2>${cfg.completeTitle}</h2>
      <p>${cfg.completeMessage}</p>
    </div>` : '';

    const attemptsPill = firstWrong
      ? `<span class="attempt-pill is-second">${U.icon('rotate')} Attempt 2 of 2</span>`
      : finalized ? '' : `<span class="attempt-pill">Attempt 1 of 2</span>`;

    return `<div class="quiz-layout">
      ${renderQNav(cfg, q, entry)}
      <div class="quiz-main" id="quiz-main">
        ${completionBanner}
        <div class="quiz-topbar">
          <div class="quiz-topbar-left">
            <span class="chip chip-primary">${cfg.badgePrefix} · ${cfg.index + 1} of ${cfg.questions.length}</span>
            ${cfg.topChips(q).map((c) => `<span class="chip">${c}</span>`).join('')}
          </div>
          <a class="quiz-exit" href="${cfg.backHref}">${U.icon('arrow-left')} ${cfg.backLabel}</a>
        </div>
        <div class="quiz-progress-row">
          <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${cfg.questions.length}" aria-valuenow="${done}" aria-label="${cfg.navTitle} progress"><span class="progress-fill" style="width:${U.pct(done, cfg.questions.length)}%"></span></div>
          <span>${done} of ${cfg.questions.length} finalized</span>
        </div>

        <article class="question-card" aria-label="Question ${q.n}">
          <div class="qcard-head">
            <div class="qcard-labels">
              <span class="qnum"><span class="qnum-icon">${cfg.index + 1}</span> ${cfg.questionLabel(q)}</span>
            </div>
            <div class="cluster">
              ${attemptsPill}
              ${cardStatusChip(entry)}
            </div>
          </div>
          <p class="qtext">${q.question}</p>
          ${figureHtml(q)}
          <div class="choices" data-quiz-choices>${renderChoices(q, entry, sel)}</div>
          ${(firstWrong || finalized) && entry.hintShown ? renderHint(hintEntry) : ''}
          ${renderFeedback(q, entry)}
          <div class="quiz-actions">
            ${actionsLeft}
            <div class="quiz-actions-right">${actionsRight}</div>
          </div>
        </article>
        <p class="quiz-actions-note" style="margin-top:12px">${U.icon('info')} ${cfg.footnote}</p>
      </div>
    </div>`;
  }

  function logFinal(cfg, q, entry) {
    const attempts = entry.attempts || [];
    const firstOk = attempts.length > 0 && attempts[0] === q.answer;
    const resultWord = entry.status === 'correct_first' ? 'correct on first attempt'
      : entry.status === 'correct_second' ? 'eventually correct (2nd attempt)'
      : entry.status === 'skipped' ? 'skipped (incorrect)' : 'incorrect';
    const icon = entry.status === 'correct_first' ? 'circle-check'
      : entry.status === 'correct_second' ? 'rotate'
      : 'circle-x';
    PP.progress.logActivity('quiz', `${cfg.activityPrefix(q)} — ${resultWord}`, cfg.activityDetail(q, entry, firstOk), icon);
  }

  function scrollToCardSoft() {
    const card = document.querySelector('.question-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    if (rect.top < 68 || rect.top > window.innerHeight * 0.55) {
      window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 84), behavior: 'smooth' });
    }
  }

  function mount(cfg) {
    const root = document.getElementById('view-root');
    if (!root) return;
    root.innerHTML = render(cfg);
    U.setIcons(root);
    bind(cfg, root);
    if (PP.router && PP.router.updateShell) PP.router.updateShell();
  }

  function mistakeSnapshot(cfg, q) {
    return {
      key: cfg.mistakeKey ? cfg.mistakeKey(q) : `${cfg.bank}:${q.id}`,
      bank: cfg.mistakeBank || cfg.bank,
      questionId: q.id,
      sourceLabel: cfg.sourceForMistake ? cfg.sourceForMistake(q) : `${cfg.badgePrefix || 'Quiz'} · ${q.id}`,
      chapterId: q.chapterId,
      question: q.question,
      choices: q.choices,
      correctIndex: q.answer,
      explanation: q.explanation || '',
      hint: q.hint || '',
      figure: q.figure || null
    };
  }

  function bind(cfg, root) {
    const q = cfg.questions[cfg.index];
    const cacheKey = key(cfg, q);
    const choiceBtns = Array.from(root.querySelectorAll('[data-quiz-choices] [data-choice]'));
    const submitBtn = root.querySelector('[data-quiz-submit]');

    choiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const i = Number(btn.getAttribute('data-choice'));
        selectedMap[cacheKey] = i;
        choiceBtns.forEach((b) => {
          if (!b.disabled) {
            b.classList.toggle('is-selected', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          }
        });
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (!Object.prototype.hasOwnProperty.call(selectedMap, cacheKey)) return;
        const selected = selectedMap[cacheKey];
        const entry = PP.progress.ensureQuizEntry(cfg.bank, q.id);
        const now = Date.now();
        let becameFinal = false;

        if (entry.status === 'first_wrong') {
          // Second and final attempt
          if (selected === entry.attempts[0]) return; // first wrong answer is locked
          entry.attempts[1] = selected;
          entry.status = selected === q.answer ? 'correct_second' : 'incorrect';
          becameFinal = true;
        } else if (!PP.progress.isFinalized(entry)) {
          // First attempt
          entry.attempts = [selected];
          if (selected === q.answer) {
            entry.status = 'correct_first';
            entry.hintShown = false;
            becameFinal = true;
          } else {
            entry.status = 'first_wrong';
            entry.hintShown = true;
          }
        } else {
          return;
        }
        entry.updatedAt = now;
        delete selectedMap[cacheKey];
        PP.progress.saveState();
        // Every wrong attempt feeds Mistake Review; every correct answer marks
        // an existing mistake as recovered without deleting it.
        if (PP.mistakes) {
          const snap = mistakeSnapshot(cfg, q);
          if (selected === q.answer) PP.mistakes.recordCorrect(snap, selected);
          else PP.mistakes.recordWrong(snap, selected);
        }
        if (becameFinal) logFinal(cfg, q, entry);
        mount(cfg);
        scrollToCardSoft();
      });
    }

    const skipBtn = root.querySelector('[data-quiz-skip]');
    if (skipBtn) {
      skipBtn.addEventListener('click', async () => {
        const entry = PP.progress.getQuizEntry(cfg.bank, q.id);
        if (entry.status !== 'first_wrong') return;
        const ok = await U.confirmDialog({
          title: 'Skip this question?',
          body: `<p>This will mark <strong>${cfg.activityPrefix(q)}</strong> as <strong>skipped and incorrect</strong>, reveal the correct answer, and count it as completed with a wrong final result.</p><p class="mb-0">You will not get another attempt at this question.</p>`,
          confirmLabel: 'Skip and mark incorrect',
          cancelLabel: 'Keep trying',
          danger: true,
          icon: 'alert'
        });
        if (!ok) return;
        const e = PP.progress.ensureQuizEntry(cfg.bank, q.id);
        e.attempts[1] = null;
        e.status = 'skipped';
        e.updatedAt = Date.now();
        delete selectedMap[cacheKey];
        PP.progress.saveState();
        logFinal(cfg, q, e);
        mount(cfg);
        scrollToCardSoft();
      });
    }
  }

  function clearTransient() {
    Object.keys(selectedMap).forEach((k) => { delete selectedMap[k]; });
  }

  PP.quizEngine = { render, mount, mountHtml: render, clearTransient };
})();
