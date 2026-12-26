/* ==========================================================================
   Physics Final Study Platform — Mistake Review store, backfill and views
   - Collects every incorrect answer from Learn, SAAT, Compilation, Old Quizzes
     and the Final Exam Simulator.
   - Mistakes are never auto-deleted after a correct retry.
   - Priority order: highest wrong count first, then needs-retry, then recency.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  let mistakeFilter = 'all'; // all | priority | needs | recovered
  let retrySession = null;

  /* ======================================================================
     Snapshot builders (canonical keys keep the same question unified)
     ====================================================================== */

  function saatExplanation(q) {
    const step = (q.teach || []).find((t) => /why the correct choice/i.test(t.label)) || (q.teach || []).find((t) => t.html);
    return step ? step.html : '';
  }

  function fromLesson(lesson, idx) {
    const t = lesson.test[idx];
    return {
      key: `lesson:${lesson.id}:${idx}`,
      bank: 'lesson',
      questionId: `${lesson.id}:${idx}`,
      sourceLabel: `Learn · Chapter ${lesson.chapterNumber} · ${lesson.title}`,
      chapterId: lesson.chapterId,
      question: t.q,
      choices: t.choices.slice(),
      correctIndex: t.answer,
      explanation: t.explanation,
      hint: '',
      figure: null
    };
  }

  function fromSaat(q) {
    if (q.type === 'calc' && q.practice) {
      return {
        key: `saat:${q.id}`,
        bank: 'saat',
        questionId: q.id,
        sourceLabel: `SAAT ${q.id} · new-number practice`,
        chapterId: q.chapterId,
        question: q.practice.question,
        choices: q.practice.choices.slice(),
        correctIndex: q.practice.answer,
        explanation: q.practice.solution,
        hint: '',
        figure: null
      };
    }
    return {
      key: `saat:${q.id}`,
      bank: 'saat',
      questionId: q.id,
      sourceLabel: `SAAT ${q.id} · original concept question`,
      chapterId: q.chapterId,
      question: q.question,
      choices: q.choices.slice(),
      correctIndex: q.answer,
      explanation: saatExplanation(q),
      hint: '',
      figure: q.figure || null
    };
  }

  function fromCompilation(q) {
    return {
      key: `compilation:${q.id}`,
      bank: 'compilation',
      questionId: q.id,
      sourceLabel: `Compilation · Q${q.n} · ${q.module}`,
      chapterId: q.chapterId,
      question: q.question,
      choices: q.choices.slice(),
      correctIndex: q.answer,
      explanation: q.explanation,
      hint: q.hint || '',
      figure: q.figure || null
    };
  }

  function fromOldQuiz(q, cat) {
    return {
      key: `quiz:${q.id}`,
      bank: 'quiz',
      questionId: q.id,
      sourceLabel: `Old Quiz · ${cat ? cat.title : q.categoryId} · ${q.numberLabel}`,
      chapterId: q.chapterId,
      question: q.question,
      choices: q.choices.slice(),
      correctIndex: q.answer,
      explanation: q.explanation,
      hint: q.hint || '',
      figure: null
    };
  }

  function fromExamQuestion(eq) {
    return {
      key: eq.key,
      bank: eq.bank || 'exam',
      questionId: eq.questionId || eq.key,
      sourceLabel: eq.sourceLabel || 'Exam Simulator',
      chapterId: eq.chapterId,
      question: eq.question,
      choices: eq.choices.slice(),
      correctIndex: eq.answer,
      explanation: eq.explanation || '',
      hint: eq.hint || '',
      figure: eq.figure || null
    };
  }

  /* ======================================================================
     Store internals
     ====================================================================== */

  function ensureMistake(s, snapshot) {
    if (!s.mistakes || typeof s.mistakes !== 'object') s.mistakes = {};
    let m = s.mistakes[snapshot.key];
    if (!m) {
      m = s.mistakes[snapshot.key] = {
        key: snapshot.key,
        bank: snapshot.bank || 'exam',
        questionId: snapshot.questionId || snapshot.key,
        sourceLabel: snapshot.sourceLabel || 'Practice question',
        chapterId: Number(snapshot.chapterId) || 0,
        question: snapshot.question,
        choices: snapshot.choices.slice(),
        correctIndex: snapshot.correctIndex,
        explanation: snapshot.explanation || '',
        hint: snapshot.hint || '',
        figure: snapshot.figure || null,
        wrongCount: 0,
        correctRetries: 0,
        retryHistory: [],
        lastWrongAnswer: null,
        lastResult: null,
        firstWrongAt: null,
        lastWrongAt: null,
        lastRetryAt: null,
        updatedAt: null
      };
    } else {
      // Keep the saved snapshot current without losing mistake history.
      m.bank = snapshot.bank || m.bank;
      m.questionId = snapshot.questionId || m.questionId;
      m.sourceLabel = snapshot.sourceLabel || m.sourceLabel;
      m.chapterId = Number(snapshot.chapterId) || m.chapterId;
      m.question = snapshot.question;
      m.choices = snapshot.choices.slice();
      m.correctIndex = snapshot.correctIndex;
      m.explanation = snapshot.explanation || m.explanation || '';
      m.hint = snapshot.hint || m.hint || '';
      m.figure = snapshot.figure || null;
      if (!Array.isArray(m.retryHistory)) m.retryHistory = [];
    }
    return m;
  }

  function normalizeSelected(selected) {
    return Number.isInteger(selected) && selected >= 0 ? selected : null;
  }

  function addWrongToState(s, snapshot, selectedIndex, at) {
    const m = ensureMistake(s, snapshot);
    const ts = at || Date.now();
    const sel = normalizeSelected(selectedIndex);
    m.wrongCount = (m.wrongCount || 0) + 1;
    m.lastWrongAnswer = sel;
    m.lastResult = 'wrong';
    m.firstWrongAt = m.firstWrongAt || ts;
    m.lastWrongAt = ts;
    m.updatedAt = ts;
    m.retryHistory.push({ selected: sel, correct: false, at: ts, context: 'wrong' });
    return m;
  }

  function addCorrectToState(s, snapshot, selectedIndex, at) {
    if (!s.mistakes || !s.mistakes[snapshot.key]) return null;
    const m = s.mistakes[snapshot.key];
    const ts = at || Date.now();
    const sel = normalizeSelected(selectedIndex);
    m.correctRetries = (m.correctRetries || 0) + 1;
    m.lastResult = 'correct';
    m.lastRetryAt = ts;
    m.updatedAt = ts;
    if (!Array.isArray(m.retryHistory)) m.retryHistory = [];
    m.retryHistory.push({ selected: sel, correct: true, at: ts, context: 'retry' });
    return m;
  }

  function recordWrong(snapshot, selectedIndex) {
    return PP.progress.update((s) => addWrongToState(s, snapshot, selectedIndex, Date.now()));
  }

  function recordCorrect(snapshot, selectedIndex) {
    return PP.progress.update((s) => addCorrectToState(s, snapshot, selectedIndex, Date.now()));
  }

  function retryMistake(key, selectedIndex) {
    let result = null;
    PP.progress.update((s) => {
      const m = s.mistakes && s.mistakes[key];
      if (!m) { result = null; return; }
      const correct = selectedIndex === m.correctIndex;
      const now = Date.now();
      const snapshot = {
        key: m.key, bank: m.bank, questionId: m.questionId, sourceLabel: m.sourceLabel,
        chapterId: m.chapterId, question: m.question, choices: m.choices,
        correctIndex: m.correctIndex, explanation: m.explanation, hint: m.hint, figure: m.figure
      };
      if (correct) addCorrectToState(s, snapshot, selectedIndex, now);
      else addWrongToState(s, snapshot, selectedIndex, now);
      result = { correct, mistake: s.mistakes[key] };
    });
    if (result) {
      const m = result.mistake;
      PP.progress.logActivity(
        'mistake',
        result.correct ? 'Mistake retry: correct' : 'Mistake retry: still incorrect',
        `${m.sourceLabel} · missed ${m.wrongCount}× · recovered ${m.correctRetries}×`,
        result.correct ? 'circle-check' : 'rotate'
      );
    }
    return result;
  }

  /* ======================================================================
     One-time backfill from progress saved before Mistake Review existed
     ====================================================================== */

  function ensureMigrated() {
    const s = PP.progress.getState();
    if (s.mistakeBackfillDone) return;

    PP.progress.update((st) => {
      if (!st.mistakes || typeof st.mistakes !== 'object') st.mistakes = {};

      // Learn lesson checks
      (PP.lessons || []).forEach((lesson) => {
        const e = st.lessons && st.lessons[lesson.id];
        const answers = e && e.test && Array.isArray(e.test.answers) ? e.test.answers : [];
        answers.forEach((a, idx) => {
          if (!a) return;
          const snap = fromLesson(lesson, idx);
          const at = e.updatedAt || Date.now();
          if (a.correct) addCorrectToState(st, snap, a.selected, at);
          else addWrongToState(st, snap, a.selected, at);
        });
      });

      // SAAT practice
      (PP.saatQuestions || []).forEach((q) => {
        const e = st.saat && st.saat[q.id];
        if (!e || !e.practice) return;
        const snap = fromSaat(q);
        const at = e.practice.at || e.updatedAt || Date.now();
        if (e.practice.correct) addCorrectToState(st, snap, e.practice.selected, at);
        else addWrongToState(st, snap, e.practice.selected, at);
      });

      // Compilation
      ((PP.compilation && PP.compilation.questions) || []).forEach((q) => {
        const e = st.compilation && st.compilation[q.id];
        if (!e || !Array.isArray(e.attempts)) return;
        const snap = fromCompilation(q);
        e.attempts.forEach((sel, idx) => {
          if (sel == null) return;
          const at = (e.updatedAt || Date.now()) + idx;
          if (sel === q.answer) addCorrectToState(st, snap, sel, at);
          else addWrongToState(st, snap, sel, at);
        });
      });

      // Old Quizzes
      ((PP.oldQuizzes && PP.oldQuizzes.questions) || []).forEach((q) => {
        const e = st.quizzes && st.quizzes[q.id];
        if (!e || !Array.isArray(e.attempts)) return;
        const cat = PP.oldQuizzes.categoryById ? PP.oldQuizzes.categoryById[q.categoryId] : null;
        const snap = fromOldQuiz(q, cat);
        e.attempts.forEach((sel, idx) => {
          if (sel == null) return;
          const at = (e.updatedAt || Date.now()) + idx;
          if (sel === q.answer) addCorrectToState(st, snap, sel, at);
          else addWrongToState(st, snap, sel, at);
        });
      });

      st.mistakeBackfillDone = true;
    });
  }

  /* ======================================================================
     Read helpers
     ====================================================================== */

  function getMistakes() {
    const s = PP.progress.getState();
    return s.mistakes || {};
  }

  function get(key) {
    const all = getMistakes();
    return all[key] || null;
  }

  function priorityCompare(a, b) {
    return ((b.wrongCount || 0) - (a.wrongCount || 0))
      || ((a.lastResult === 'wrong' ? 0 : 1) - (b.lastResult === 'wrong' ? 0 : 1))
      || ((b.lastWrongAt || 0) - (a.lastWrongAt || 0))
      || String(a.sourceLabel || '').localeCompare(String(b.sourceLabel || ''));
  }

  function priorityList() {
    return Object.values(getMistakes()).sort(priorityCompare);
  }

  function filteredList() {
    const all = priorityList();
    if (mistakeFilter === 'priority') return all.filter((m) => (m.wrongCount || 0) >= 2);
    if (mistakeFilter === 'needs') return all.filter((m) => m.lastResult === 'wrong');
    if (mistakeFilter === 'recovered') return all.filter((m) => m.lastResult === 'correct');
    return all;
  }

  function figureMarkup(fig) {
    if (!fig) return '';
    const html = PP.figures.get(fig);
    if (!html) return '';
    const isLight = fig.indexOf('comp-') === 0 || html.indexOf('<img') >= 0;
    return `<div class="qfigure ${isLight ? 'is-light' : ''}">${html}</div>`;
  }

  function chapterText(id) {
    const c = PP.progress.CHAPTER_BY_ID[id];
    return c ? `Chapter ${c.number} · ${c.short}` : 'Chapter —';
  }

  function statusChip(m) {
    if (m.lastResult === 'wrong') {
      return `<span class="chip chip-error">${U.icon('alert')} Needs retry</span>`;
    }
    if (m.lastResult === 'correct') {
      return `<span class="chip chip-success">${U.icon('circle-check')} Last retry correct · kept</span>`;
    }
    return `<span class="chip">${U.icon('flag')} Saved</span>`;
  }

  function wrongAnswerText(m) {
    if (m.lastWrongAnswer == null) return 'Unanswered';
    return `${U.letter(m.lastWrongAnswer)} — ${m.choices[m.lastWrongAnswer]}`;
  }

  function mistakeCard(m, rank) {
    const choices = m.choices.map((c, i) => {
      let cls = 'static-choice mistake-static-choice';
      let tag = '';
      if (i === m.correctIndex) { cls += ' is-answer'; tag = '<span class="choice-tag tag-correct">Correct answer</span>'; }
      else if (i === m.lastWrongAnswer) { cls += ' is-mistake-pick'; tag = '<span class="choice-tag tag-wrong">Your last wrong answer</span>'; }
      return `<div class="${cls}"><b>${U.letter(i)}</b><span class="flex-1">${c}</span>${tag}</div>`;
    }).join('');

    const repeat = (m.wrongCount || 0) >= 2;
    const retryHref = `#/mistakes/retry/${encodeURIComponent(m.key)}`;
    return `<article class="mistake-card ${repeat ? 'is-repeated' : ''}" data-mistake-key="${U.escapeHtml(m.key)}">
      <div class="mistake-card-head">
        <div class="mistake-rank ${repeat ? 'is-hot' : ''}" title="Priority rank">${rank}</div>
        <div class="mistake-head-main">
          <div class="cluster">
            <span class="chip chip-primary">${chapterText(m.chapterId)}</span>
            <span class="chip">${U.escapeHtml(m.sourceLabel)}</span>
            ${statusChip(m)}
          </div>
          <div class="mistake-counts">
            <span class="chip ${repeat ? 'chip-error' : 'chip-warning'}">${U.icon('circle-x')} Missed ${m.wrongCount}×</span>
            <span class="chip chip-secondary">${U.icon('rotate')} Recovered ${m.correctRetries || 0}×</span>
            <span class="muted" style="font-size:.73rem">Last wrong: ${m.lastWrongAt ? U.timeAgo(m.lastWrongAt) : '—'}</span>
          </div>
        </div>
        <a class="btn btn-primary btn-sm" href="${retryHref}">${U.icon('rotate')} Retry this question</a>
      </div>
      <p class="original-text mistake-question">${m.question}</p>
      ${figureMarkup(m.figure)}
      <div class="static-choices mistake-choices">${choices}</div>
      <div class="feedback-box is-info mistake-answer-box">
        <div class="feedback-title">${U.icon('lightbulb')} Correct answer: ${U.letter(m.correctIndex)} — ${m.choices[m.correctIndex]}</div>
        <p><strong>Your last wrong answer:</strong> ${U.escapeHtml(wrongAnswerText(m))}</p>
        <p>${m.explanation || 'Review the related lesson block for this concept.'}</p>
      </div>
      <div class="mistake-card-foot">
        <span class="muted" style="font-size:.74rem">${repeat ? 'Repeated mistake — this question is prioritised in retry sessions.' : 'A correct retry keeps this item here for another review.'}</span>
        <a class="quiz-exit" href="${retryHref}">${U.icon('rotate')} Retry</a>
      </div>
    </article>`;
  }

  /* ======================================================================
     Mistake Review page
     ====================================================================== */

  V.mistakes = function () {
    retrySession = null;
    const stats = PP.progress.computeStats();
    const all = priorityList();
    const shown = filteredList();
    const filters = [
      ['all', 'All', all.length],
      ['priority', 'Repeated (2+ wrong)', stats.repeatedMistakes],
      ['needs', 'Needs retry', stats.mistakesNeedingRetry],
      ['recovered', 'Last retry correct', all.filter((m) => m.lastResult === 'correct').length]
    ];

    const listHtml = shown.length
      ? shown.map((m, i) => mistakeCard(m, all.indexOf(m) + 1)).join('')
      : all.length
        ? `<div class="empty-state"><div class="empty-state-icon">${U.icon('flag')}</div><h3>No mistakes match this filter</h3><p>Choose another filter to see your saved mistakes.</p><button class="btn btn-outline btn-sm" type="button" data-mistake-filter="all">Show all mistakes</button></div>`
        : `<div class="empty-state"><div class="empty-state-icon">${U.icon('circle-check')}</div><h3>No mistakes collected yet</h3><p>Any incorrect answer in Learn, SAAT Questions, Compilation, Old Quizzes or the Final Exam Simulator is added here automatically — with the question, your answer, the correct answer and the explanation.</p><div class="cluster" style="justify-content:center"><a class="btn btn-primary btn-sm" href="#/learn">${U.icon('book')} Start a lesson</a><a class="btn btn-outline btn-sm" href="#/exam">${U.icon('trophy')} Open Exam Simulator</a></div></div>`;

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('rotate')} Mistake Review</div>
          <h1>Mistake Review</h1>
          <p>Every incorrect answer from across the platform is collected here automatically. Mistakes are never deleted after one correct retry — repeated mistakes rise to the top so you know exactly what to fix next.</p>
        </div>
        <div class="page-head-actions">
          ${all.length ? `<a class="btn btn-primary" href="#/mistakes/retry">${U.icon('rotate')} Retry priority queue ${U.icon('arrow-right')}</a>` : ''}
          <a class="btn btn-outline" href="#/exam">${U.icon('trophy')} Exam Simulator</a>
        </div>
      </div>

      <div class="metric-grid">
        <div class="metric-card"><span>Total saved mistakes</span><strong>${stats.totalMistakes}</strong><small>Questions you have answered incorrectly at least once</small></div>
        <div class="metric-card"><span>Repeated mistakes</span><strong>${stats.repeatedMistakes}</strong><small>Missed 2 or more times — retried first</small></div>
        <div class="metric-card"><span>Needs retry now</span><strong>${stats.mistakesNeedingRetry}</strong><small>Last result was incorrect, or a new exam miss</small></div>
        <div class="metric-card"><span>Total wrong attempts</span><strong>${stats.totalWrongAttempts}</strong><small>${stats.mistakesReviewedOnce} question${stats.mistakesReviewedOnce === 1 ? '' : 's'} recovered at least once</small></div>
      </div>

      <div class="info-strip mb-16">${U.icon('info')}<div><strong>How priority works:</strong> retry sessions sort by wrong count (highest first), then questions whose last result was wrong, then most recent mistakes. A correct retry increases “Recovered” but does not remove the mistake; another wrong answer increases its priority. Saved in this browser with your progress.</div></div>

      <div class="mistake-toolbar">
        <div class="cluster" role="tablist" aria-label="Filter mistakes">
          ${filters.map(([id, label, count]) => `<button class="btn btn-sm ${mistakeFilter === id ? 'btn-primary' : 'btn-outline'}" type="button" data-mistake-filter="${id}" role="tab" aria-selected="${mistakeFilter === id}">${label} <span class="filter-count">${count}</span></button>`).join('')}
        </div>
        <span class="muted" style="font-size:.76rem">Showing ${shown.length} of ${all.length} mistake${all.length === 1 ? '' : 's'}</span>
      </div>

      <div class="mistake-list" id="mistake-list">${listHtml}</div>
    `;
  };

  V.bindMistakes = function () {
    document.querySelectorAll('[data-mistake-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mistakeFilter = btn.getAttribute('data-mistake-filter');
        PP.router.refresh({ scroll: false });
        const list = document.getElementById('mistake-list');
        if (list) {
          const top = list.getBoundingClientRect().top;
          if (top < 70 || top > window.innerHeight * 0.7) window.scrollTo({ top: Math.max(0, window.scrollY + top - 90), behavior: 'smooth' });
        }
      });
    });
  };

  /* ======================================================================
     Retry session (single question or priority queue)
     ====================================================================== */

  function getSession(mode, key) {
    const sig = mode === 'single' ? `single|${key}` : 'queue';
    if (!retrySession || retrySession.sig !== sig || retrySession.finished) {
      let keys;
      if (mode === 'single') {
        keys = get(key) ? [key] : [];
      } else {
        keys = priorityList().map((m) => m.key);
      }
      retrySession = {
        sig: sig,
        mode: mode,
        keys: keys,
        index: 0,
        selected: null,
        feedback: null,
        finished: false
      };
    }
    return retrySession;
  }

  V.mistakeRetry = function (mode, key) {
    const session = getSession(mode, key);
    if (!session.keys.length) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('circle-check')}</div><h3>Nothing to retry</h3><p>That mistake was not found, or there are no saved mistakes yet.</p><a class="btn btn-primary" href="#/mistakes">Back to Mistake Review</a></div>`;
    }
    const total = session.keys.length;
    const currentKey = session.keys[session.index];
    const m = get(currentKey);
    if (!m) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>Mistake not found</h3><p>Return to Mistake Review to refresh your retry list.</p><a class="btn btn-primary" href="#/mistakes">Back to Mistake Review</a></div>`;
    }

    const fb = session.feedback;
    const selected = fb ? fb.selected : session.selected;
    const answered = Boolean(fb);
    const choices = m.choices.map((c, i) => {
      let cls = 'choice';
      let tag = '';
      let mark = '';
      if (answered) {
        if (i === m.correctIndex) { cls += ' is-correct'; tag = '<span class="choice-tag tag-correct">Correct answer</span>'; mark = `<span class="choice-mark">${U.icon('check')}</span>`; }
        else if (i === fb.selected) { cls += ' is-wrong'; tag = '<span class="choice-tag tag-wrong">Your retry answer</span>'; mark = `<span class="choice-mark">${U.icon('x')}</span>`; }
      } else if (session.selected === i) {
        cls += ' is-selected';
      }
      return `<button class="${cls}" type="button" data-retry-choice="${i}" ${answered ? 'disabled' : ''} aria-pressed="${cls.indexOf('is-selected') >= 0}">
        <span class="choice-letter">${U.letter(i)}</span><span class="choice-text">${c}</span>${tag}${mark}
      </button>`;
    }).join('');

    const isLast = session.index >= total - 1;
    const progressPct = U.pct(session.index + (answered ? 1 : 0), total);

    let actionsHtml = '';
    if (!answered) {
      actionsHtml = `<div class="quiz-actions">
        <span class="quiz-actions-note">Retry without looking at the explanation first. Your answer updates the mistake record immediately.</span>
        <div class="quiz-actions-right">
          <button class="btn btn-primary" type="button" data-retry-submit ${session.selected == null ? 'disabled' : ''}>Submit Retry ${U.icon('arrow-right')}</button>
        </div>
      </div>`;
    } else {
      const nextLabel = isLast ? 'Finish retry session' : 'Next mistake';
      actionsHtml = `<div class="quiz-actions">
        <span class="quiz-actions-note">${fb.correct ? 'Correct this time — still saved for another review.' : `Still incorrect — mistake count is now ${m.wrongCount}.`}</span>
        <div class="quiz-actions-right">
          ${isLast
            ? `<a class="btn btn-primary" href="#/mistakes" data-retry-finish>${U.icon('flag')} ${nextLabel}</a>`
            : `<button class="btn btn-primary" type="button" data-retry-next>${nextLabel} ${U.icon('arrow-right')}</button>`}
        </div>
      </div>`;
    }

    return `
      <div class="lesson-topline">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/mistakes">Mistake Review</a> ${U.icon('chevron-right')}
          <span>${session.mode === 'queue' ? 'Priority retry queue' : 'Single retry'}</span>
        </nav>
        <a class="btn btn-ghost btn-sm" href="#/mistakes">${U.icon('arrow-left')} Exit to Mistake Review</a>
      </div>

      <div class="quiz-layout">
        <aside class="qnav-panel" aria-label="Retry session navigator">
          <div class="qnav-head"><h3>${session.mode === 'queue' ? 'Priority retry' : 'Single retry'}</h3><span>${session.index + 1}/${total}</span></div>
          <div class="progress-bar progress-bar-sm mb-12"><span class="progress-fill" style="width:${progressPct}%"></span></div>
          <div class="qnav-grid">
            ${session.keys.map((k, i) => {
              const mm = get(k);
              if (!mm) return '';
              const doneItem = i < session.index || (i === session.index && answered);
              const cls = doneItem ? 'is-done' : (i === session.index ? 'is-progress is-current' : '');
              return `<span class="qnav-btn ${cls}" title="${U.escapeHtml(mm.sourceLabel)} · missed ${mm.wrongCount}×">${i + 1}</span>`;
            }).join('')}
          </div>
          <div class="qnav-legend">
            <span><i class="legend-dot is-progress"></i>Current</span>
            <span><i class="legend-dot is-done"></i>Retried</span>
            <span><i class="legend-dot"></i>Later in queue</span>
          </div>
        </aside>

        <div class="quiz-main">
          <div class="quiz-topbar">
            <div class="quiz-topbar-left">
              <span class="chip chip-primary">Mistake retry · ${session.index + 1} of ${total}</span>
              <span class="chip">${chapterText(m.chapterId)}</span>
              <span class="chip ${m.wrongCount >= 2 ? 'chip-error' : 'chip-warning'}">Missed ${m.wrongCount}× before this retry</span>
            </div>
            <a class="quiz-exit" href="#/mistakes">${U.icon('arrow-left')} Back to Mistake Review</a>
          </div>

          <article class="question-card" aria-label="Mistake retry question">
            <div class="qcard-head">
              <div class="qcard-labels">
                <span class="qnum"><span class="qnum-icon">${U.icon('rotate')}</span> ${U.escapeHtml(m.sourceLabel)}</span>
              </div>
              <div class="cluster">
                <span class="chip chip-secondary">${U.icon('rotate')} Recovered ${m.correctRetries || 0}×</span>
                ${statusChip(m)}
              </div>
            </div>
            <p class="qtext">${m.question}</p>
            ${figureMarkup(m.figure)}
            <div class="choices" data-retry-choices>${choices}</div>
            ${answered ? `<div class="feedback-box ${fb.correct ? 'is-success' : 'is-error'}">
              <div class="feedback-title">${U.icon(fb.correct ? 'circle-check' : 'circle-x')} ${fb.correct ? 'Correct on this retry!' : 'Still incorrect — review it again.'}</div>
              <p>${fb.correct
                ? 'Your retry was recorded as correct. This mistake is <strong>not deleted</strong>: it stays in Mistake Review so you can check it again later.'
                : `Your retry answer was recorded. This question has now been missed <strong>${m.wrongCount}×</strong> and stays at the top of the retry priority queue.`}</p>
              <p><strong>Correct answer:</strong> ${U.letter(m.correctIndex)} — ${m.choices[m.correctIndex]}</p>
              <p>${m.explanation || ''}</p>
            </div>` : `<div class="info-strip">${U.icon('info')}<div>This is a fresh retry. Pick an answer and submit — the correct answer and explanation appear afterwards.</div></div>`}
            ${actionsHtml}
          </article>
          <p class="quiz-actions-note" style="margin-top:12px">${U.icon('info')} Wrong count ${m.wrongCount} · Correct retries ${m.correctRetries || 0} · ${session.mode === 'queue' ? 'Queue sorted by repeated mistakes first.' : 'Single-question retry.'}</p>
        </div>
      </div>
    `;
  };

  V.bindMistakeRetry = function (mode, key) {
    const session = getSession(mode, key);
    if (!session.keys.length || session.finished) return;
    const currentKey = session.keys[session.index];
    const m = get(currentKey);
    if (!m) return;
    const root = document.getElementById('view-root');

    const choiceBtns = Array.from(root.querySelectorAll('[data-retry-choice]'));
    const submitBtn = root.querySelector('[data-retry-submit]');
    choiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const i = Number(btn.getAttribute('data-retry-choice'));
        session.selected = i;
        choiceBtns.forEach((b) => {
          b.classList.toggle('is-selected', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (session.selected == null) return;
        const selected = session.selected;
        const res = retryMistake(currentKey, selected);
        if (!res) return;
        session.feedback = { selected: selected, correct: res.correct };
        session.selected = null;
        PP.router.refresh({ scroll: false });
        if (PP.router && PP.router.updateShell) PP.router.updateShell();
      });
    }

    const nextBtn = root.querySelector('[data-retry-next]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        session.feedback = null;
        session.selected = null;
        session.index += 1;
        if (session.index >= session.keys.length) session.index = session.keys.length - 1;
        PP.router.refresh({ scroll: false });
        const card = document.querySelector('.question-card');
        if (card) {
          const top = card.getBoundingClientRect().top;
          if (top < 70 || top > window.innerHeight * 0.55) {
            window.scrollTo({ top: Math.max(0, window.scrollY + top - 84), behavior: 'smooth' });
          }
        }
      });
    }

    const finish = root.querySelector('[data-retry-finish]');
    if (finish) {
      finish.addEventListener('click', () => {
        session.finished = true;
      });
    }
  };

  function leaveSection() {
    mistakeFilter = 'all';
    retrySession = null;
  }

  PP.mistakes = {
    fromLesson,
    fromSaat,
    fromCompilation,
    fromOldQuiz,
    fromExamQuestion,
    recordWrong,
    recordCorrect,
    retryMistake,
    ensureMigrated,
    get,
    getMistakes,
    priorityList,
    priorityCompare,
    figureMarkup,
    chapterText,
    leaveSection
  };
})();
