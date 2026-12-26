/* ==========================================================================
   Physics Final Study Platform — Final Exam Simulator
   Full Exam: 40 questions (8 per chapter), 60 minutes.
   Short Practice: 20 questions (4 per chapter), 30 minutes.
   - Pool: verified questions from Learn checks, SAAT originals, verified SAAT
     practice variants, Compilation and Old Quizzes.
   - No answers are revealed during the exam.
   - Active exam + timer survive refresh via localStorage.
   - Results are saved to exam history; wrong answers feed Mistake Review.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  const CHAPTER_IDS = [21, 22, 23, 24, 25];
  const SOURCE_ORDER = ['lesson', 'saat', 'saatPractice', 'compilation', 'oldQuiz'];
  const MODES = {
    full: { id: 'full', label: 'Full Exam', total: 40, perChapter: 8, durationSec: 60 * 60, timerLabel: '60 minutes' },
    short: { id: 'short', label: 'Short Practice', total: 20, perChapter: 4, durationSec: 30 * 60, timerLabel: '30 minutes' }
  };
  const MAX_HISTORY = 25;

  let poolCache = null;
  let examTimerId = null;
  let gradingLock = false;

  /* ======================================================================
     Helpers
     ====================================================================== */

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function normalizeStem(html) {
    return String(html || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&[a-z]+;/gi, ' ')
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function chapterLabel(id) {
    const c = PP.progress.CHAPTER_BY_ID[id];
    return c ? `Chapter ${c.number} · ${c.label}` : 'Chapter';
  }

  function chapterShort(id) {
    const c = PP.progress.CHAPTER_BY_ID[id];
    return c ? `Ch ${c.number} · ${c.short}` : 'Chapter';
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function formatMinutes(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m <= 0) return `${r}s`;
    return r ? `${m}m ${r}s` : `${m} min`;
  }

  function percentText(n) {
    if (n == null || Number.isNaN(Number(n))) return '—';
    const v = Math.round(Number(n) * 10) / 10;
    return `${Number.isInteger(v) ? v : v.toFixed(1)}%`;
  }

  function remainingSeconds(active) {
    if (!active) return 0;
    return Math.max(0, Math.ceil((Number(active.expiresAt) - Date.now()) / 1000));
  }

  /* ======================================================================
     Unified verified question pool
     ====================================================================== */

  function saatOriginalExplanation(q) {
    if (q.type === 'calc') {
      const formulaStep = (q.teach || []).find((t) => t.kind === 'formula');
      const finalStep = (q.teach || []).find((t) => t.kind === 'final');
      const parts = [];
      if (formulaStep && formulaStep.formula) parts.push(`Use <strong>${formulaStep.formula}</strong>.`);
      if (finalStep && finalStep.html) parts.push(finalStep.html);
      return parts.join(' ');
    }
    const step = (q.teach || []).find((t) => /why the correct choice/i.test(t.label)) || (q.teach || []).find((t) => t.html);
    return step ? step.html : '';
  }

  function buildPool() {
    if (poolCache) return poolCache;
    const pool = [];

    function add(o) {
      if (!o || !o.question || !Array.isArray(o.choices) || o.choices.length !== 4) return;
      if (!Number.isInteger(o.answer) || o.answer < 0 || o.answer > 3) return;
      if (CHAPTER_IDS.indexOf(Number(o.chapterId)) < 0) return;
      o.chapterId = Number(o.chapterId);
      o.norm = normalizeStem(o.question);
      pool.push(o);
    }

    // 1. Learn lesson checks (30)
    (PP.lessons || []).forEach((lesson) => {
      lesson.test.forEach((t, idx) => {
        add({
          key: `lesson:${lesson.id}:${idx}`,
          bank: 'lesson',
          questionId: `${lesson.id}:${idx}`,
          sourceType: 'lesson',
          sourceLabel: `Learn · Lesson ${lesson.id} · Check Q${idx + 1}`,
          chapterId: lesson.chapterId,
          question: t.q,
          choices: t.choices.slice(),
          answer: t.answer,
          explanation: t.explanation,
          hint: '',
          figure: null
        });
      });
    });

    // 2. SAAT original + verified new-number practice variants
    (PP.saatQuestions || []).forEach((q) => {
      if (q.type === 'calc' && q.practice) {
        add({
          key: `saat-original:${q.id}`,
          bank: 'saat-original',
          questionId: q.id,
          sourceType: 'saat',
          sourceLabel: `SAAT ${q.id} · original question`,
          chapterId: q.chapterId,
          question: q.question,
          choices: q.choices.slice(),
          answer: q.answer,
          explanation: saatOriginalExplanation(q),
          hint: '',
          figure: q.figure || null
        });
        add({
          key: `saat:${q.id}`,
          bank: 'saat',
          questionId: q.id,
          sourceType: 'saatPractice',
          sourceLabel: `SAAT ${q.id} · verified new-number practice`,
          chapterId: q.chapterId,
          question: q.practice.question,
          choices: q.practice.choices.slice(),
          answer: q.practice.answer,
          explanation: q.practice.solution,
          hint: '',
          figure: null
        });
      } else {
        // Conceptual practice is the original question itself.
        add({
          key: `saat:${q.id}`,
          bank: 'saat',
          questionId: q.id,
          sourceType: 'saat',
          sourceLabel: `SAAT ${q.id} · original concept`,
          chapterId: q.chapterId,
          question: q.question,
          choices: q.choices.slice(),
          answer: q.answer,
          explanation: saatOriginalExplanation(q),
          hint: '',
          figure: q.figure || null
        });
      }
    });

    // 3. Compilation (105)
    ((PP.compilation && PP.compilation.questions) || []).forEach((q) => {
      add({
        key: `compilation:${q.id}`,
        bank: 'compilation',
        questionId: q.id,
        sourceType: 'compilation',
        sourceLabel: `Compilation · Q${q.n} · ${q.module}`,
        chapterId: q.chapterId,
        question: q.question,
        choices: q.choices.slice(),
        answer: q.answer,
        explanation: q.explanation,
        hint: q.hint || '',
        figure: q.figure || null
      });
    });

    // 4. Old Quizzes (82 unique)
    const old = PP.oldQuizzes || { questions: [], categoryById: {} };
    (old.questions || []).forEach((q) => {
      const cat = old.categoryById ? old.categoryById[q.categoryId] : null;
      add({
        key: `quiz:${q.id}`,
        bank: 'quiz',
        questionId: q.id,
        sourceType: 'oldQuiz',
        sourceLabel: `Old Quiz · ${cat ? cat.title : q.categoryId} · ${q.numberLabel}`,
        chapterId: q.chapterId,
        question: q.question,
        choices: q.choices.slice(),
        answer: q.answer,
        explanation: q.explanation,
        hint: q.hint || '',
        figure: null
      });
    });

    poolCache = pool;
    return pool;
  }

  function getPoolStats() {
    const pool = buildPool();
    const byChapter = {};
    const bySource = {};
    CHAPTER_IDS.forEach((id) => { byChapter[id] = { total: 0, uniqueNorms: 0, bySource: {} }; });
    SOURCE_ORDER.forEach((s) => { bySource[s] = 0; });
    const normSets = {};
    CHAPTER_IDS.forEach((id) => { normSets[id] = new Set(); });
    pool.forEach((q) => {
      byChapter[q.chapterId].total += 1;
      byChapter[q.chapterId].bySource[q.sourceType] = (byChapter[q.chapterId].bySource[q.sourceType] || 0) + 1;
      normSets[q.chapterId].add(q.norm);
      if (Object.prototype.hasOwnProperty.call(bySource, q.sourceType)) bySource[q.sourceType] += 1;
    });
    CHAPTER_IDS.forEach((id) => { byChapter[id].uniqueNorms = normSets[id].size; });
    return { total: pool.length, byChapter, bySource };
  }

  /* ======================================================================
     Exam generation
     ====================================================================== */

  function sampleExam(chosenMode) {
    const mode = MODES[chosenMode] || MODES.full;
    const pool = buildPool();
    const state = PP.progress.getState();
    const recentSet = new Set((state.exam && state.exam.recentKeys) || []);
    const seen = (state.exam && state.exam.seen) || {};
    const usedKeys = new Set();
    const usedNorms = new Set();
    const chosen = [];

    CHAPTER_IDS.forEach((chapterId) => {
      const raw = pool.filter((q) => q.chapterId === chapterId);
      const groups = {};
      SOURCE_ORDER.forEach((st) => {
        const arr = shuffle(raw.filter((q) => q.sourceType === st));
        arr.forEach((q, i) => { q._rand = i + Math.random(); });
        arr.sort((a, b) => {
          const ra = recentSet.has(a.key) ? 1 : 0;
          const rb = recentSet.has(b.key) ? 1 : 0;
          if (ra !== rb) return ra - rb; // not-recent first
          const sa = Number(seen[a.key] || 0);
          const sb = Number(seen[b.key] || 0);
          if (sa !== sb) return sa - sb; // least-seen first
          return a._rand - b._rand;
        });
        groups[st] = arr;
      });

      const picked = [];
      const cursor = Math.floor(Math.random() * SOURCE_ORDER.length);
      const orderedSources = SOURCE_ORDER.map((_, i) => SOURCE_ORDER[(i + cursor) % SOURCE_ORDER.length]);
      let guard = 0;

      while (picked.length < mode.perChapter && guard < 200) {
        guard += 1;
        let progressed = false;
        for (let i = 0; i < orderedSources.length && picked.length < mode.perChapter; i += 1) {
          const st = orderedSources[i];
          const arr = groups[st];
          while (arr.length) {
            const cand = arr.shift();
            if (usedKeys.has(cand.key) || usedNorms.has(cand.norm)) continue;
            picked.push(cand);
            usedKeys.add(cand.key);
            usedNorms.add(cand.norm);
            progressed = true;
            break;
          }
        }
        if (!progressed) break;
      }

      if (picked.length < mode.perChapter) {
        throw new Error(`Not enough unique verified questions for Chapter ${chapterId} (${picked.length}/${mode.perChapter}).`);
      }
      picked.forEach((q) => chosen.push(q));
    });

    // Mixed chapter order, no duplicate keys, no duplicate stems.
    const mixed = shuffle(chosen);
    const finalKeys = new Set();
    const finalNorms = new Set();
    mixed.forEach((q) => {
      if (finalKeys.has(q.key) || finalNorms.has(q.norm)) throw new Error('Duplicate detected in generated exam.');
      finalKeys.add(q.key); finalNorms.add(q.norm);
    });
    return mixed;
  }

  function buildActiveExam(chosenMode) {
    const mode = MODES[chosenMode] || MODES.full;
    const questions = sampleExam(chosenMode).map((q) => ({
      key: q.key, bank: q.bank, questionId: q.questionId, sourceType: q.sourceType,
      sourceLabel: q.sourceLabel, chapterId: q.chapterId, question: q.question,
      choices: q.choices.slice(), answer: q.answer, explanation: q.explanation || '',
      hint: q.hint || '', figure: q.figure || null
    }));
    const now = Date.now();
    return {
      id: 'exam-' + now + '-' + Math.random().toString(36).slice(2, 7),
      mode: mode.id,
      modeLabel: mode.label,
      total: mode.total,
      perChapter: mode.perChapter,
      durationSec: mode.durationSec,
      startedAt: now,
      expiresAt: now + mode.durationSec * 1000,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      questions: questions
    };
  }

  function createAndStoreExam(chosenMode) {
    const active = buildActiveExam(chosenMode);
    PP.progress.update((s) => {
      if (!s.exam) s.exam = { active: null, history: [], seen: {}, recentKeys: [] };
      s.exam.active = active;
      if (!s.exam.seen) s.exam.seen = {};
      active.questions.forEach((q) => { s.exam.seen[q.key] = (Number(s.exam.seen[q.key]) || 0) + 1; });
      s.exam.recentKeys = active.questions.map((q) => q.key);
    });
    return active;
  }

  async function promptStartExam(chosenMode) {
    const mode = MODES[chosenMode] || MODES.full;
    const active = PP.progress.getState().exam ? PP.progress.getState().exam.active : null;
    if (active) {
      const ok = await U.confirmDialog({
        title: 'Start a new exam?',
        body: `<p>An exam attempt is already in progress (<strong>${active.modeLabel}</strong>, ${remainingSeconds(active) ? formatDuration(remainingSeconds(active)) + ' remaining' : 'time expired'}).</p><p class="mb-0">Starting a new ${mode.label} will discard the current attempt. Discarded attempts are not saved to history and do not add mistakes. This cannot be undone.</p>`,
        confirmLabel: `Discard & start ${mode.label}`,
        cancelLabel: 'Keep current attempt',
        danger: true,
        icon: 'alert',
        focusCancel: true
      });
      if (!ok) return;
      PP.progress.update((s) => { s.exam.active = null; });
    }
    try {
      createAndStoreExam(mode.id);
    } catch (err) {
      console.error(err);
      U.toast('The exam could not be generated. Please reload and try again.', 'error');
      return;
    }
    if (PP.router && PP.router.updateShell) PP.router.updateShell();
    PP.router.navigate('/exam/take');
  }

  async function discardActive() {
    const s = PP.progress.getState();
    const active = s.exam && s.exam.active;
    if (!active) return;
    const ok = await U.confirmDialog({
      title: 'Discard this exam attempt?',
      body: '<p>This will discard the timed attempt in progress. It will not be saved to exam history, and none of its questions will be added to Mistake Review.</p><p class="mb-0"><strong>This cannot be undone.</strong></p>',
      confirmLabel: 'Discard attempt',
      cancelLabel: 'Keep taking exam',
      danger: true,
      icon: 'trash',
      focusCancel: true
    });
    if (!ok) return;
    PP.progress.update((st) => { st.exam.active = null; });
    if (PP.router && PP.router.updateShell) PP.router.updateShell();
    if (PP.router) PP.router.refresh({ scroll: false });
    U.toast('Exam attempt discarded.', 'success');
  }

  /* ======================================================================
     Grading
     ====================================================================== */

  function finalizeExam(activeId, autoSubmitted) {
    const st = PP.progress.getState();
    const active = st.exam && st.exam.active;
    if (!active || active.id !== activeId) return null;

    const now = Date.now();
    const answers = Array.isArray(active.answers) ? active.answers : [];
    const details = active.questions.map((q, idx) => {
      const selected = Number.isInteger(answers[idx]) && answers[idx] >= 0 ? answers[idx] : null;
      return {
        key: q.key, bank: q.bank, questionId: q.questionId, sourceType: q.sourceType,
        sourceLabel: q.sourceLabel, chapterId: q.chapterId, question: q.question,
        choices: q.choices.slice(), answer: q.answer, explanation: q.explanation || '',
        hint: q.hint || '', figure: q.figure || null, selected: selected,
        correct: selected === q.answer
      };
    });

    const correct = details.filter((d) => d.correct).length;
    const unanswered = details.filter((d) => d.selected == null).length;
    const answered = details.length - unanswered;
    const wrongKeys = details.filter((d) => !d.correct).map((d) => d.key);
    const chapters = CHAPTER_IDS.map((cid) => {
      const qs = details.filter((d) => d.chapterId === cid);
      const c = qs.filter((d) => d.correct).length;
      return {
        chapterId: cid, label: chapterLabel(cid), short: chapterShort(cid),
        total: qs.length, correct: c, incorrect: qs.length - c,
        accuracy: qs.length ? U.pct1(c, qs.length) : 0
      };
    });
    const usedRaw = Math.round((now - active.startedAt) / 1000);
    const timeUsedSec = autoSubmitted ? active.durationSec : Math.max(0, Math.min(active.durationSec, usedRaw));

    const attempt = {
      id: active.id,
      mode: active.mode,
      modeLabel: active.modeLabel,
      startedAt: active.startedAt,
      submittedAt: now,
      durationSec: active.durationSec,
      timeUsedSec: timeUsedSec,
      autoSubmitted: Boolean(autoSubmitted),
      total: details.length,
      answeredCount: answered,
      unansweredCount: unanswered,
      correct: correct,
      incorrect: details.length - correct,
      scorePct: U.pct1(correct, details.length),
      answeredAccuracyPct: answered ? U.pct1(correct, answered) : 0,
      chapters: chapters,
      details: details,
      wrongKeys: wrongKeys
    };

    // Feed Mistake Review (wrong + unanswered become mistakes; correct answers
    // only increase the "recovered" count of mistakes that already exist).
    details.forEach((d) => {
      const snap = PP.mistakes.fromExamQuestion(d);
      if (d.correct) PP.mistakes.recordCorrect(snap, d.selected);
      else PP.mistakes.recordWrong(snap, d.selected);
    });

    PP.progress.update((state) => {
      if (!state.exam) state.exam = { active: null, history: [], seen: {}, recentKeys: [] };
      if (!Array.isArray(state.exam.history)) state.exam.history = [];
      state.exam.history.unshift(attempt);
      if (state.exam.history.length > MAX_HISTORY) state.exam.history.length = MAX_HISTORY;
      state.exam.active = null;
    });

    PP.progress.logActivity(
      'exam',
      `${attempt.modeLabel} completed — ${correct}/${details.length} (${percentText(attempt.scorePct)})`,
      `${autoSubmitted ? 'Time expired · ' : ''}${formatMinutes(timeUsedSec)} used · ${wrongKeys.length} incorrect/unanswered added to Mistake Review`,
      correct === details.length ? 'trophy' : 'clipboard'
    );

    return attempt.id;
  }

  function finalizeExpired() {
    const s = PP.progress.getState();
    const active = s.exam && s.exam.active;
    if (!active) return null;
    if (remainingSeconds(active) > 0) return null;
    if (gradingLock) return null;
    gradingLock = true;
    try {
      const id = finalizeExam(active.id, true);
      if (id) U.toast('Time expired — your exam was submitted automatically.', 'info');
      return id;
    } finally {
      gradingLock = false;
    }
  }

  function submitActiveExam() {
    const s = PP.progress.getState();
    const active = s.exam && s.exam.active;
    if (!active || gradingLock) return null;
    gradingLock = true;
    try {
      const id = finalizeExam(active.id, false);
      return id;
    } finally {
      gradingLock = false;
    }
  }

  /* ======================================================================
     Timer
     ====================================================================== */

  function clearExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function paintTimer(active) {
    const rem = remainingSeconds(active);
    const els = document.querySelectorAll('[data-exam-timer]');
    els.forEach((el) => {
      el.textContent = formatDuration(rem);
      el.classList.toggle('is-urgent', rem <= 300);
    });
    const wraps = document.querySelectorAll('[data-exam-timer-wrap]');
    wraps.forEach((el) => el.classList.toggle('is-urgent', rem <= 300));
  }

  function startExamTimer(active) {
    clearExamTimer();
    if (!active) return;
    paintTimer(active);
    examTimerId = setInterval(() => {
      const live = PP.progress.getState().exam && PP.progress.getState().exam.active;
      if (!live || live.id !== active.id) {
        clearExamTimer();
        return;
      }
      const rem = remainingSeconds(live);
      paintTimer(live);
      if (rem <= 0) {
        clearExamTimer();
        const id = finalizeExpired();
        if (id) PP.router.navigate('/exam/results/' + id);
      }
    }, 500);
  }

  /* ======================================================================
     View: Exam overview / history
     ====================================================================== */

  function modeCard(mode, active) {
    const chapters = CHAPTER_IDS.map((id) => `${chapterShort(id)}: ${mode.perChapter}`).join(' · ');
    const isActive = active && active.mode === mode.id;
    return `<article class="exam-mode-card ${mode.id === 'full' ? 'is-full' : ''} ${isActive ? 'is-active-mode' : ''}">
      <div class="exam-mode-head">
        <div class="exam-mode-icon">${U.icon(mode.id === 'full' ? 'trophy' : 'zap')}</div>
        <div>
          <span class="chip ${mode.id === 'full' ? 'chip-primary' : 'chip-secondary'}">${mode.id === 'full' ? 'Exam simulation' : 'Focused practice'}</span>
          <h2>${mode.label}</h2>
        </div>
      </div>
      <p>${mode.id === 'full'
        ? 'A complete mock final: every chapter is represented equally, with answers hidden until submission and a 60-minute time limit.'
        : 'A shorter timed run for a quick check. Same rules and chapter balance, half the questions and half the time.'}</p>
      <div class="exam-mode-facts">
        <div><span>Questions</span><strong>${mode.total}</strong></div>
        <div><span>Per chapter</span><strong>${mode.perChapter}</strong></div>
        <div><span>Time limit</span><strong>${mode.timerLabel}</strong></div>
      </div>
      <div class="exam-mode-chapters">${chapters}</div>
      <div class="exam-mode-foot">
        <span class="muted" style="font-size:.74rem">Answers hidden until submission · wrong answers added to Mistake Review</span>
        <button class="btn ${mode.id === 'full' ? 'btn-primary' : 'btn-secondary'}" type="button" data-start-exam="${mode.id}">${isActive ? 'Restart' : 'Start'} ${mode.label} ${U.icon('arrow-right')}</button>
      </div>
    </article>`;
  }

  function historyRow(a) {
    return `<div class="exam-history-item">
      <div class="exam-history-main">
        <div class="cluster">
          <span class="chip ${a.mode === 'full' ? 'chip-primary' : 'chip-secondary'}">${a.modeLabel || (a.mode === 'full' ? 'Full Exam' : 'Short Practice')}</span>
          <strong>${a.correct}/${a.total}</strong>
          <span class="chip ${a.scorePct >= 80 ? 'chip-success' : a.scorePct >= 60 ? 'chip-warning' : 'chip-error'}">${percentText(a.scorePct)}</span>
        </div>
        <span class="muted" style="font-size:.75rem">${U.formatDateTime(a.submittedAt)} · ${formatMinutes(a.timeUsedSec)} used · ${a.unansweredCount} unanswered${a.autoSubmitted ? ' · auto-submitted' : ''}</span>
      </div>
      <a class="btn btn-outline btn-sm" href="#/exam/results/${a.id}">Review ${U.icon('arrow-right')}</a>
    </div>`;
  }

  V.exam = function () {
    const state = PP.progress.getState();
    const stats = PP.progress.computeStats();
    const active = state.exam ? state.exam.active : null;
    const history = (state.exam && Array.isArray(state.exam.history)) ? state.exam.history : [];
    const poolStats = getPoolStats();
    const pool = buildPool();
    const uniqueNorms = new Set(pool.map((q) => q.norm)).size;
    const rem = active ? remainingSeconds(active) : 0;
    const activeAnswered = active ? active.answers.filter((a) => Number.isInteger(a)).length : 0;

    const activeBanner = active ? `<div class="overview-banner exam-active-banner">
      <div class="overview-banner-copy">
        <div class="cluster mb-8"><span class="chip chip-warning">${U.icon(rem > 0 ? 'clock' : 'alert')} ${rem > 0 ? 'Exam in progress' : 'Time expired'}</span><span class="chip">${active.modeLabel}</span></div>
        <h2>${rem > 0 ? `Resume your ${active.modeLabel}` : 'Your timed attempt has expired'}</h2>
        <p>${rem > 0 ? `${activeAnswered} of ${active.total} questions answered · ${formatDuration(rem)} remaining. The timer keeps running while you are away.` : 'Open the attempt to submit it and record the result.'}</p>
      </div>
      <div class="overview-banner-actions">
        <a class="btn btn-primary" href="#/exam/take">${U.icon('play')} ${rem > 0 ? 'Resume Exam' : 'Submit expired attempt'}</a>
        <button class="btn btn-outline" type="button" data-discard-exam>${U.icon('trash')} Discard</button>
      </div>
    </div>` : '';

    const historyHtml = history.length
      ? `<div class="exam-history-list">${history.map(historyRow).join('')}</div>`
      : `<div class="empty-state"><div class="empty-state-icon">${U.icon('trophy')}</div><h3>No exam attempts yet</h3><p>Take the Full Exam or Short Practice. Your score, chapter breakdown, timing and a full review of every missed question will appear here.</p></div>`;

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('trophy')} Exam Simulator</div>
          <h1>Final Exam Simulator</h1>
          <p>Test yourself under exam conditions with verified questions from all five chapters. No answers are revealed until you submit. Every result is saved, and every incorrect or unanswered question is added to Mistake Review automatically.</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-outline" href="#/mistakes">${U.icon('rotate')} Mistake Review${stats.totalMistakes ? ` (${stats.totalMistakes})` : ''}</a>
        </div>
      </div>

      ${activeBanner}

      <div class="exam-mode-grid">
        ${modeCard(MODES.full, active)}
        ${modeCard(MODES.short, active)}
      </div>

      <div class="quiz-stats-row">
        <div class="mini-stat"><span>Exam attempts</span><strong>${stats.examAttempts}</strong><small>Saved on this device</small></div>
        <div class="mini-stat"><span>Latest score</span><strong>${stats.latestExam ? `${stats.latestExamScore}/${stats.latestExamTotal}` : '—'}</strong><small>${stats.latestExam ? `${stats.latestExam.modeLabel} · ${percentText(stats.latestExam.scorePct)}` : 'No attempt yet'}</small></div>
        <div class="mini-stat"><span>Best score</span><strong>${stats.bestExamPct == null ? '—' : percentText(stats.bestExamPct)}</strong><small>Across all saved attempts</small></div>
        <div class="mini-stat"><span>Average score</span><strong>${stats.avgExamPct == null ? '—' : percentText(stats.avgExamPct)}</strong><small>All saved attempts</small></div>
      </div>

      <div class="info-strip mb-16">${U.icon('shield')}<div><strong>Question pool:</strong> ${pool.length} verified entries (${uniqueNorms} unique question stems) across 5 chapters — Learn checks, SAAT originals, verified new-number SAAT practice variants, Compilation and Old Quizzes. Each generated exam uses unique questions only (no duplicate stem or ID) and mixes sources. Chapter balance: 8 per chapter for Full Exam, 4 per chapter for Short Practice.</div></div>

      <div class="progress-grid">
        <section class="panel">
          <div class="card-head">
            <div>
              <h2 class="card-title">Question pool by chapter</h2>
              <p class="card-sub">Every chapter has far more verified questions than the 8 needed for a full exam.</p>
            </div>
          </div>
          <div class="chapter-perf-list">
            ${CHAPTER_IDS.map((id) => {
              const c = poolStats.byChapter[id];
              const parts = SOURCE_ORDER.map((st) => `<span>${st === 'saatPractice' ? 'SAAT practice' : st === 'oldQuiz' ? 'Old quiz' : st[0].toUpperCase() + st.slice(1)} ${c.bySource[st] || 0}</span>`).join('');
              return `<div class="chapter-perf">
                <div class="chapter-perf-top"><span class="chapter-perf-name">${chapterLabel(id)}</span><span class="chapter-perf-num">${c.uniqueNorms} <small>unique stems · ${c.total} entries</small></span></div>
                <div class="progress-bar"><span class="progress-fill" style="width:100%"></span></div>
                <div class="breakdown-sub">${parts}</div>
              </div>`;
            }).join('')}
          </div>
        </section>

        <section class="panel">
          <div class="card-head">
            <div>
              <h2 class="card-title">Exam history</h2>
              <p class="card-sub">Latest first · up to ${MAX_HISTORY} saved attempts.</p>
            </div>
          </div>
          ${historyHtml}
        </section>
      </div>
    `;
  };

  V.bindExam = function () {
    // If an active attempt has already expired, submit it and show the result.
    const active = PP.progress.getState().exam && PP.progress.getState().exam.active;
    if (active && remainingSeconds(active) <= 0) {
      const id = finalizeExpired();
      if (id) { PP.router.navigate('/exam/results/' + id); return; }
    }
    document.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => promptStartExam(btn.getAttribute('data-start-exam')));
    });
    const discard = document.querySelector('[data-discard-exam]');
    if (discard) discard.addEventListener('click', discardActive);
  };

  /* ======================================================================
     View: Active exam
     ====================================================================== */

  function examFigure(fig) {
    if (!fig) return '';
    const html = PP.figures.get(fig);
    if (!html) return '';
    const isLight = fig.indexOf('comp-') === 0 || html.indexOf('<img') >= 0;
    return `<div class="qfigure ${isLight ? 'is-light' : ''}">${html}</div>`;
  }

  V.examTake = function () {
    const state = PP.progress.getState();
    const active = state.exam ? state.exam.active : null;
    if (!active) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('trophy')}</div><h3>No active exam</h3><p>Start a Full Exam or Short Practice from the Exam Simulator page.</p><a class="btn btn-primary" href="#/exam">${U.icon('trophy')} Go to Exam Simulator</a></div>`;
    }
    const idx = Math.max(0, Math.min(active.questions.length - 1, Number(active.currentIndex) || 0));
    const q = active.questions[idx];
    const selected = Number.isInteger(active.answers[idx]) ? active.answers[idx] : null;
    const answeredCount = active.answers.filter((a) => Number.isInteger(a)).length;
    const total = active.questions.length;
    const remaining = remainingSeconds(active);

    const navBtns = active.questions.map((qq, i) => {
      const ans = Number.isInteger(active.answers[i]);
      const cls = `${ans ? 'is-answered' : ''} ${i === idx ? 'is-current' : ''}`;
      return `<button class="qnav-btn exam-nav-btn ${cls}" type="button" data-exam-goto="${i}" aria-label="Question ${i + 1}${ans ? ', answered' : ', unanswered'}">${i + 1}</button>`;
    }).join('');

    const choices = q.choices.map((c, i) => `<button class="choice ${selected === i ? 'is-selected' : ''}" type="button" data-exam-choice="${i}" aria-pressed="${selected === i}">
      <span class="choice-letter">${U.letter(i)}</span><span class="choice-text">${c}</span>
    </button>`).join('');

    return `<div class="exam-shell" data-exam-id="${U.escapeHtml(active.id)}">
      <div class="exam-status-bar">
        <div class="exam-status-left">
          <span class="chip chip-primary">${U.icon('trophy')} ${active.modeLabel}</span>
          <span class="chip">${answeredCount}/${total} answered</span>
          <span class="chip chip-secondary">${active.perChapter} per chapter</span>
        </div>
        <div class="exam-status-right">
          <div class="exam-timer ${remaining <= 300 ? 'is-urgent' : ''}" data-exam-timer-wrap aria-label="Time remaining">
            ${U.icon('clock')} <span class="exam-timer-label">Time left</span> <strong data-exam-timer>${formatDuration(remaining)}</strong>
          </div>
          <button class="btn btn-primary btn-sm" type="button" data-exam-submit>${U.icon('flag')} Submit Exam</button>
        </div>
      </div>

      <div class="quiz-layout">
        <aside class="qnav-panel exam-panel" aria-label="Exam question navigator">
          <div class="qnav-head"><h3>Exam navigator</h3><span id="exam-answered-label">${answeredCount}/${total} answered</span></div>
          <div class="progress-bar progress-bar-sm mb-12"><span class="progress-fill" id="exam-answered-bar" style="width:${U.pct(answeredCount, total)}%"></span></div>
          <div class="qnav-grid">${navBtns}</div>
          <div class="qnav-legend">
            <span><i class="legend-dot is-answered"></i>Answered</span>
            <span><i class="legend-dot is-progress"></i>Current</span>
            <span><i class="legend-dot"></i>Not answered</span>
          </div>
          <div class="info-strip" style="margin-top:12px">${U.icon('lock')}<div>No answers or explanations are shown during the exam. You can change an answer any time before submitting.</div></div>
          <button class="btn btn-outline btn-block" type="button" data-exam-submit style="margin-top:12px">${U.icon('flag')} Submit Exam</button>
        </aside>

        <div class="quiz-main">
          <div class="quiz-progress-row">
            <div class="progress-bar"><span class="progress-fill" id="exam-progress-bar" style="width:${U.pct(answeredCount, total)}%"></span></div>
            <span id="exam-progress-text">${answeredCount} of ${total} answered</span>
          </div>
          <article class="question-card exam-question-card" aria-label="Exam question ${idx + 1} of ${total}">
            <div class="qcard-head">
              <div class="qcard-labels">
                <span class="qnum"><span class="qnum-icon">${idx + 1}</span> Question ${idx + 1} of ${total}</span>
              </div>
              <div class="cluster">
                <span class="chip chip-primary">${chapterLabel(q.chapterId)}</span>
                <span class="chip">${U.escapeHtml(q.sourceLabel)}</span>
              </div>
            </div>
            <p class="qtext">${q.question}</p>
            ${examFigure(q.figure)}
            <div class="choices" data-exam-choices>${choices}</div>
            <div class="quiz-actions">
              ${idx > 0
                ? `<button class="btn btn-outline btn-sm" type="button" data-exam-nav="prev">${U.icon('arrow-left')} Previous</button>`
                : `<span class="quiz-actions-note">Question 1 of ${total}</span>`}
              <div class="quiz-actions-right">
                ${idx < total - 1
                  ? `<button class="btn btn-primary" type="button" data-exam-nav="next">Next Question ${U.icon('arrow-right')}</button>`
                  : `<button class="btn btn-primary" type="button" data-exam-nav="review">Review answered questions ${U.icon('arrow-right')}</button>`}
              </div>
            </div>
          </article>
          <p class="quiz-actions-note" style="margin-top:12px">${U.icon('info')} Selecting an option saves it immediately. The timer continues if you refresh or leave and come back. Submit when finished — unanswered questions are counted incorrect.</p>
        </div>
      </div>
    </div>`;
  };

  function updateExamSelectionDom(q, selected, active) {
    const root = document.getElementById('view-root');
    if (!root) return;
    root.querySelectorAll('[data-exam-choice]').forEach((btn) => {
      const i = Number(btn.getAttribute('data-exam-choice'));
      btn.classList.toggle('is-selected', i === selected);
      btn.setAttribute('aria-pressed', i === selected ? 'true' : 'false');
    });
    const idx = active.currentIndex;
    const nav = root.querySelector(`[data-exam-goto="${idx}"]`);
    if (nav) nav.classList.add('is-answered');
    const answered = active.answers.filter((a) => Number.isInteger(a)).length;
    const total = active.questions.length;
    const lbl = document.getElementById('exam-answered-label'); if (lbl) lbl.textContent = `${answered}/${total} answered`;
    const bar = document.getElementById('exam-answered-bar'); if (bar) bar.style.width = `${U.pct(answered, total)}%`;
    const pbar = document.getElementById('exam-progress-bar'); if (pbar) pbar.style.width = `${U.pct(answered, total)}%`;
    const ptxt = document.getElementById('exam-progress-text'); if (ptxt) ptxt.textContent = `${answered} of ${total} answered`;
  }

  V.bindExamTake = function () {
    const state = PP.progress.getState();
    const active = state.exam ? state.exam.active : null;
    if (!active) return;

    // Handle an already-expired attempt before starting the timer.
    if (remainingSeconds(active) <= 0) {
      const expiredId = finalizeExpired();
      if (expiredId) { PP.router.navigate('/exam/results/' + expiredId); return; }
    }
    startExamTimer(active);

    const root = document.getElementById('view-root');
    const idx = active.currentIndex;
    const q = active.questions[idx];

    root.querySelectorAll('[data-exam-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (gradingLock) return;
        const sel = Number(btn.getAttribute('data-exam-choice'));
        PP.progress.update((st) => {
          if (!st.exam || !st.exam.active || st.exam.active.id !== active.id) return;
          st.exam.active.answers[idx] = sel;
        });
        // Update the live object reference too (state was mutated by update).
        active.answers[idx] = sel;
        updateExamSelectionDom(q, sel, active);
      });
    });

    root.querySelectorAll('[data-exam-goto]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const go = Number(btn.getAttribute('data-exam-goto'));
        PP.progress.update((st) => {
          if (st.exam && st.exam.active && st.exam.active.id === active.id) st.exam.active.currentIndex = go;
        });
        PP.router.refresh();
      });
    });

    root.querySelectorAll('[data-exam-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = btn.getAttribute('data-exam-nav');
        if (dir === 'prev') {
          PP.progress.update((st) => {
            if (st.exam && st.exam.active && st.exam.active.id === active.id) st.exam.active.currentIndex = Math.max(0, active.currentIndex - 1);
          });
          PP.router.refresh();
        } else if (dir === 'next') {
          PP.progress.update((st) => {
            if (st.exam && st.exam.active && st.exam.active.id === active.id) st.exam.active.currentIndex = Math.min(active.total - 1, active.currentIndex + 1);
          });
          PP.router.refresh();
        } else if (dir === 'review') {
          // Go to the first unanswered question, or stay on the last if all are answered.
          const firstUnanswered = active.answers.findIndex((a) => !Number.isInteger(a));
          const target = firstUnanswered >= 0 ? firstUnanswered : active.currentIndex;
          PP.progress.update((st) => {
            if (st.exam && st.exam.active && st.exam.active.id === active.id) st.exam.active.currentIndex = target;
          });
          PP.router.refresh();
          if (firstUnanswered < 0) U.toast('All questions are answered. Review your choices, then submit the exam.', 'success');
        }
      });
    });

    root.querySelectorAll('[data-exam-submit]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const live = PP.progress.getState().exam && PP.progress.getState().exam.active;
        if (!live || gradingLock) return;
        const liveRem = remainingSeconds(live);
        if (liveRem <= 0) {
          const id = finalizeExpired();
          if (id) PP.router.navigate('/exam/results/' + id);
          return;
        }
        const unanswered = live.answers.filter((a) => !Number.isInteger(a)).length;
        const ok = await U.confirmDialog({
          title: 'Submit exam?',
          body: `<p>You have answered <strong>${live.total - unanswered}</strong> of <strong>${live.total}</strong> questions${unanswered ? `, leaving <strong>${unanswered} unanswered</strong>` : ''}.</p>
            <p>${unanswered ? 'Unanswered questions will be marked incorrect and added to Mistake Review. ' : ''}Answers and explanations will be revealed after submission, and you cannot change your answers afterwards.</p>
            <p class="mb-0">Time remaining: <strong>${formatDuration(liveRem)}</strong>.</p>`,
          confirmLabel: 'Submit & see results',
          cancelLabel: 'Keep working',
          danger: false,
          icon: 'flag',
          focusCancel: unanswered > 0
        });
        if (!ok) return;
        clearExamTimer();
        const attemptId = submitActiveExam();
        if (attemptId) {
          PP.router.updateShell();
          PP.router.navigate('/exam/results/' + attemptId);
        }
      });
    });
  };

  /* ======================================================================
     View: Exam results + full review
     ====================================================================== */

  function wrongCard(d, idx) {
    const choices = d.choices.map((c, i) => {
      let cls = 'static-choice mistake-static-choice';
      let tag = '';
      if (i === d.answer) { cls += ' is-answer'; tag = '<span class="choice-tag tag-correct">Correct answer</span>'; }
      else if (i === d.selected) { cls += ' is-mistake-pick'; tag = '<span class="choice-tag tag-wrong">Your answer</span>'; }
      return `<div class="${cls}"><b>${U.letter(i)}</b><span class="flex-1">${c}</span>${tag}</div>`;
    }).join('');
    const selectedText = d.selected == null ? '<span class="text-error">Unanswered</span>' : `${U.letter(d.selected)} — ${d.choices[d.selected]}`;
    return `<article class="exam-review-card">
      <div class="exam-review-head">
        <span class="mistake-rank is-hot">${idx}</span>
        <div class="mistake-head-main">
          <div class="cluster">
            <span class="chip chip-primary">${chapterLabel(d.chapterId)}</span>
            <span class="chip">${U.escapeHtml(d.sourceLabel)}</span>
            <span class="chip chip-error">${d.selected == null ? 'Unanswered' : 'Incorrect'}</span>
          </div>
        </div>
      </div>
      <p class="original-text mistake-question">${d.question}</p>
      ${examFigure(d.figure)}
      <div class="static-choices mistake-choices">${choices}</div>
      <div class="feedback-box is-error mistake-answer-box">
        <div class="feedback-title">${U.icon('circle-x')} Your answer: ${selectedText}</div>
        <p><strong>Correct answer:</strong> ${U.letter(d.answer)} — ${d.choices[d.answer]}</p>
        <p>${d.explanation || 'Review the related lesson block for this concept.'}</p>
      </div>
    </article>`;
  }

  V.examResults = function (id) {
    const st = PP.progress.getState();
    const history = (st.exam && Array.isArray(st.exam.history)) ? st.exam.history : [];
    const a = history.find((x) => x.id === id);
    if (!a) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>Exam result not found</h3><p>That attempt is not in your saved exam history.</p><a class="btn btn-primary" href="#/exam">Back to Exam Simulator</a></div>`;
    }
    const wrong = a.details.filter((d) => !d.correct);
    const wrongCount = wrong.length;
    const scorePctRounded = Math.round(a.scorePct);
    const answersPct = Math.round(a.answeredAccuracyPct);
    return `
      <div class="lesson-topline">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/exam">Exam Simulator</a> ${U.icon('chevron-right')}
          <span>${a.modeLabel} result</span>
        </nav>
        <div class="cluster">
          <button class="btn btn-outline btn-sm" type="button" data-start-exam="${a.mode}">${U.icon('rotate')} Retake ${a.modeLabel}</button>
          <a class="btn btn-ghost btn-sm" href="#/exam">${U.icon('arrow-left')} All results</a>
        </div>
      </div>

      <section class="progress-hero exam-result-hero">
        <div class="ring" style="--pct:${scorePctRounded}">
          <div class="ring-inner"><strong>${percentText(a.scorePct)}</strong><span>Score</span></div>
        </div>
        <div class="progress-hero-copy">
          <div class="cluster mb-8">
            <span class="chip ${a.mode === 'full' ? 'chip-primary' : 'chip-secondary'}">${a.modeLabel}</span>
            <span class="chip ${scorePctRounded >= 80 ? 'chip-success' : scorePctRounded >= 60 ? 'chip-warning' : 'chip-error'}">${a.correct} / ${a.total} correct</span>
            ${a.autoSubmitted ? `<span class="chip chip-warning">${U.icon('clock')} Auto-submitted · time expired</span>` : ''}
          </div>
          <h2>${scorePctRounded >= 85 ? 'Excellent work — exam ready.' : scorePctRounded >= 70 ? 'Solid result — review the misses.' : scorePctRounded >= 50 ? 'Getting there — target the gaps.' : 'Keep building — review every miss.'}</h2>
          <p>You answered <strong>${a.correct} of ${a.total}</strong> correctly (${percentText(a.scorePct)}). ${a.unansweredCount ? `${a.unansweredCount} question${a.unansweredCount === 1 ? '' : 's'} were left unanswered. ` : ''}Time used: <strong>${formatMinutes(a.timeUsedSec)}</strong> of ${Math.round(a.durationSec / 60)} minutes · ${U.formatDateTime(a.submittedAt)}.</p>
          <div class="cluster mt-12">
            <a class="btn btn-primary" href="#/mistakes">${U.icon('rotate')} Open Mistake Review${wrongCount ? ` (+${wrongCount})` : ''}</a>
            <a class="btn btn-outline" href="#/progress">${U.icon('chart')} My Progress</a>
            <a class="btn btn-outline" href="#/study-plan">${U.icon('list')} 2-Day Study Plan</a>
          </div>
        </div>
      </section>

      <div class="metric-grid">
        <div class="metric-card"><span>Correct</span><strong>${a.correct}</strong><small>out of ${a.total} questions</small></div>
        <div class="metric-card"><span>Incorrect / unanswered</span><strong>${a.incorrect}</strong><small>${a.unansweredCount} unanswered · all added to Mistake Review</small></div>
        <div class="metric-card"><span>Accuracy on answered</span><strong>${a.answeredCount ? percentText(a.answeredAccuracyPct) : '—'}</strong><small>${a.correct} of ${a.answeredCount} answered correctly</small></div>
        <div class="metric-card"><span>Final score</span><strong>${percentText(a.scorePct)}</strong><small>${a.correct} ÷ ${a.total} · ${formatMinutes(a.timeUsedSec)} used</small></div>
      </div>

      <div class="progress-grid">
        <section class="panel">
          <div class="card-head">
            <div>
              <h2 class="card-title">Chapter performance</h2>
              <p class="card-sub">Correct answers per chapter on this attempt.</p>
            </div>
          </div>
          <div class="chapter-perf-list">
            ${a.chapters.map((c) => `<div class="chapter-perf">
              <div class="chapter-perf-top"><span class="chapter-perf-name">${c.label}</span><span class="chapter-perf-num">${c.correct}/${c.total} <small>${percentText(c.accuracy)}</small></span></div>
              <div class="progress-bar"><span class="progress-fill ${c.accuracy >= 85 ? 'is-success' : c.accuracy < 60 ? 'is-warning' : ''}" style="width:${Math.round(c.accuracy)}%"></span></div>
              <div class="chapter-perf-foot"><span>${c.correct} correct · ${c.incorrect} incorrect</span><span>${percentText(c.accuracy)}</span></div>
            </div>`).join('')}
          </div>
        </section>
        <section class="panel">
          <div class="card-head">
            <div>
              <h2 class="card-title">What happens next</h2>
              <p class="card-sub">Your result is saved and fed into the rest of the platform.</p>
            </div>
          </div>
          <div class="stack">
            <div class="info-strip">${U.icon('rotate')}<div><strong>Mistake Review updated.</strong> ${wrongCount ? `${wrongCount} incorrect or unanswered question${wrongCount === 1 ? '' : 's'} from this attempt were recorded with the correct answer and explanation.` : 'No new mistakes from this attempt — you answered everything correctly.'}</div></div>
            <div class="info-strip">${U.icon('list')}<div><strong>2-Day Study Plan updated.</strong> “Take Final Exam Simulator” is complete${wrongCount ? '; “Review incorrect answers” completes once every question missed in this attempt is retried correctly after it.' : ' and “Review incorrect answers” is already satisfied.'}</div></div>
            <div class="info-strip">${U.icon('chart')}<div><strong>Progress updated.</strong> Exam attempts, best score and average score now appear on the Exam Simulator page${wrongCount ? '; retry the missed ideas to raise chapter accuracy.' : '.'}</div></div>
          </div>
        </section>
      </div>

      <div class="section-head">
        <div>
          <h2>Incorrect answers &amp; explanations <span class="chip chip-error">${wrongCount}</span></h2>
          <p class="section-head-sub">Every missed or unanswered question from this attempt, with your answer, the correct choice and a short explanation.</p>
        </div>
      </div>
      ${wrongCount
        ? `<div class="mistake-list">${wrong.map((d, i) => wrongCard(d, i + 1)).join('')}</div>`
        : `<div class="empty-state"><div class="empty-state-icon">${U.icon('trophy')}</div><h3>Perfect score — no incorrect answers</h3><p>You answered all ${a.total} questions correctly. Try the other mode or a new Full Exam for fresh questions.</p></div>`}
    `;
  };

  V.bindExamResults = function () {
    document.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => promptStartExam(btn.getAttribute('data-start-exam')));
    });
  };

  V.cleanupExam = function () {
    clearExamTimer();
  };

  /* ======================================================================
     Public API
     ====================================================================== */
  PP.exam = {
    MODES,
    buildPool,
    getPoolStats,
    normalizeStem,
    sampleExam,
    buildActiveExam,
    createAndStoreExam,
    promptStartExam,
    remainingSeconds,
    formatDuration,
    formatMinutes,
    percentText,
    finalizeExam,
    finalizeExpired,
    submitActiveExam,
    cleanup: V.cleanupExam
  };
})();
