/* ==========================================================================
   Physics Final Study Platform — Progress store and analytics
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const U = PP.utils;
  const STORAGE_KEY = 'physicsFinalPrep.v1';
  const VERSION = 1;
  const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;

  const CHAPTERS = [
    { id: 21, label: 'Electric Fields', short: 'Electric Fields', number: '21' },
    { id: 22, label: 'Current Electricity', short: 'Current Electricity', number: '22' },
    { id: 23, label: 'Series and Parallel Circuits', short: 'Circuits', number: '23' },
    { id: 24, label: 'Magnetic Fields', short: 'Magnetic Fields', number: '24' },
    { id: 25, label: 'Electromagnetic Induction', short: 'Induction', number: '25' }
  ];
  const CHAPTER_BY_ID = {};
  CHAPTERS.forEach((c) => { CHAPTER_BY_ID[c.id] = c; });

  const FINALIZED = ['correct_first', 'correct_second', 'incorrect', 'skipped'];
  const FINAL_CORRECT = ['correct_first', 'correct_second'];

  let state = null;
  let storageOk = true;
  let warnedStorage = false;

  function defaultState() {
    return {
      version: VERSION,
      examTarget: Date.now() + TWO_DAYS,
      lastVisited: null,
      lastStudy: null,
      current: { saat: null, compilation: null, quiz: {} },
      lessons: {},
      saat: {},
      compilation: {},
      quizzes: {},
      activity: [],
      /* New in v1.1 — added without changing existing progress keys */
      mistakes: {},
      mistakeBackfillDone: false,
      exam: {
        active: null,
        history: [],
        seen: {},
        recentKeys: []
      },
      studyPlan: {
        day1Date: null,
        manual: {},
        carriedIds: [],
        autoCarryForDate: null
      }
    };
  }

  function mergeDefaults(loaded) {
    const base = defaultState();
    if (!loaded || typeof loaded !== 'object') return base;
    const out = Object.assign(base, loaded);
    if (!out.examTarget || Number.isNaN(Number(out.examTarget))) out.examTarget = Date.now() + TWO_DAYS;
    out.version = VERSION;
    out.lessons = out.lessons && typeof out.lessons === 'object' ? out.lessons : {};
    out.saat = out.saat && typeof out.saat === 'object' ? out.saat : {};
    out.compilation = out.compilation && typeof out.compilation === 'object' ? out.compilation : {};
    out.quizzes = out.quizzes && typeof out.quizzes === 'object' ? out.quizzes : {};
    out.activity = Array.isArray(out.activity) ? out.activity : [];
    out.mistakes = out.mistakes && typeof out.mistakes === 'object' && !Array.isArray(out.mistakes) ? out.mistakes : {};
    out.mistakeBackfillDone = Boolean(out.mistakeBackfillDone);
    const ex = out.exam && typeof out.exam === 'object' ? out.exam : {};
    out.exam = {
      active: ex.active && typeof ex.active === 'object' ? ex.active : null,
      history: Array.isArray(ex.history) ? ex.history : [],
      seen: ex.seen && typeof ex.seen === 'object' ? ex.seen : {},
      recentKeys: Array.isArray(ex.recentKeys) ? ex.recentKeys : []
    };
    const sp = out.studyPlan && typeof out.studyPlan === 'object' ? out.studyPlan : {};
    out.studyPlan = {
      day1Date: typeof sp.day1Date === 'string' ? sp.day1Date : null,
      manual: sp.manual && typeof sp.manual === 'object' ? sp.manual : {},
      carriedIds: Array.isArray(sp.carriedIds) ? sp.carriedIds : [],
      autoCarryForDate: typeof sp.autoCarryForDate === 'string' ? sp.autoCarryForDate : null
    };
    out.current = out.current && typeof out.current === 'object' ? out.current : { saat: null, compilation: null, quiz: {} };
    if (!out.current.quiz || typeof out.current.quiz !== 'object') out.current.quiz = {};
    if (!out.current.saat) out.current.saat = null;
    if (!out.current.compilation) out.current.compilation = null;
    return out;
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      storageOk = false;
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      storageOk = true;
      return true;
    } catch (e) {
      storageOk = false;
      if (!warnedStorage) {
        warnedStorage = true;
        setTimeout(() => U.toast('Browser storage is unavailable. Progress will last for this tab only.', 'error'), 300);
      }
      return false;
    }
  }

  function loadState() {
    const raw = storageGet(STORAGE_KEY);
    if (raw) {
      try {
        state = mergeDefaults(JSON.parse(raw));
      } catch (e) {
        state = defaultState();
      }
    } else {
      state = defaultState();
    }
    if (raw == null) saveState();
    return state;
  }

  function saveState() {
    if (!state) state = defaultState();
    storageSet(STORAGE_KEY, JSON.stringify(state));
  }

  function getState() {
    if (!state) loadState();
    return state;
  }

  function update(mutator) {
    const s = getState();
    const result = mutator(s);
    saveState();
    return result;
  }

  function resetAll() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) { /* ignore */ }
    state = defaultState();
    saveState();
    return state;
  }

  function isStorageOk() {
    return storageOk;
  }

  /* ---- Entry normalization ---- */

  function newQuizEntry() {
    return { status: 'unanswered', attempts: [], hintShown: false, updatedAt: null };
  }

  function newSaatEntry() {
    return { studied: false, studiedAt: null, stage: 1, practice: null, updatedAt: null };
  }

  function newLessonEntry() {
    return { reachedEnd: false, test: { answers: [null, null, null], completed: false }, lastScore: null, bestScore: null, updatedAt: null };
  }

  function normalizeLesson(entry) {
    if (!entry || typeof entry !== 'object') return null;
    const base = newLessonEntry();
    const out = Object.assign(base, entry);
    out.test = out.test && typeof out.test === 'object' ? out.test : base.test;
    if (!Array.isArray(out.test.answers)) out.test.answers = [null, null, null];
    while (out.test.answers.length < 3) out.test.answers.push(null);
    out.test.completed = Boolean(out.test.completed);
    return out;
  }

  function getLessonEntry(lessonId) {
    const s = getState();
    return normalizeLesson(s.lessons[lessonId]);
  }

  function ensureLessonEntry(lessonId) {
    const s = getState();
    if (!s.lessons[lessonId]) s.lessons[lessonId] = newLessonEntry();
    else s.lessons[lessonId] = normalizeLesson(s.lessons[lessonId]);
    return s.lessons[lessonId];
  }

  function isLessonCompleted(lessonId) {
    const e = getLessonEntry(lessonId);
    return Boolean(e && e.reachedEnd && e.test && e.test.completed);
  }

  function lessonEntryView(lessonId) {
    const e = getLessonEntry(lessonId);
    if (!e) {
      return { entry: newLessonEntry(), completed: false, answered: 0, score: 0, reachedEnd: false, testCompleted: false };
    }
    const answers = e.test.answers || [null, null, null];
    const answered = answers.filter(Boolean).length;
    const score = answers.reduce((n, a) => n + (a && a.correct ? 1 : 0), 0);
    return {
      entry: e,
      completed: Boolean(e.reachedEnd && e.test.completed),
      answered,
      score,
      reachedEnd: Boolean(e.reachedEnd),
      testCompleted: Boolean(e.test.completed)
    };
  }

  function getSaatEntry(qid) {
    const s = getState();
    return s.saat[qid] || newSaatEntry();
  }

  function ensureSaatEntry(qid) {
    const s = getState();
    if (!s.saat[qid]) s.saat[qid] = newSaatEntry();
    return s.saat[qid];
  }

  function getQuizEntry(bank, id) {
    const s = getState();
    const store = bank === 'compilation' ? s.compilation : s.quizzes;
    return store[id] || newQuizEntry();
  }

  function ensureQuizEntry(bank, id) {
    const s = getState();
    const store = bank === 'compilation' ? s.compilation : s.quizzes;
    if (!store[id]) store[id] = newQuizEntry();
    return store[id];
  }

  function isFinalized(entry) {
    return Boolean(entry && FINALIZED.indexOf(entry.status) >= 0);
  }

  function isFinalCorrect(entry) {
    return Boolean(entry && FINAL_CORRECT.indexOf(entry.status) >= 0);
  }

  /* ---- Activity log ---- */

  function logActivity(type, title, detail, iconName) {
    return update((s) => {
      s.activity = Array.isArray(s.activity) ? s.activity : [];
      s.activity.unshift({
        type: type || 'study',
        title: title || '',
        detail: detail || '',
        icon: iconName || 'book',
        at: Date.now()
      });
      if (s.activity.length > 14) s.activity.length = 14;
      return s.activity[0];
    });
  }

  /* ---- Navigation memory ---- */

  function setLastVisited(route, label, trackStudy) {
    return update((s) => {
      s.lastVisited = { route, label, at: Date.now() };
      if (trackStudy !== false && route && !route.startsWith('#/dashboard')) {
        s.lastStudy = { route, label, at: Date.now() };
      }
    });
  }

  function setLastStudy(route, label) {
    return update((s) => {
      s.lastStudy = { route, label, at: Date.now() };
    });
  }

  function setCurrent(fn) {
    return update((s) => {
      if (!s.current) s.current = { saat: null, compilation: null, quiz: {} };
      if (!s.current.quiz) s.current.quiz = {};
      fn(s.current);
    });
  }

  /* ---- Statistics ---- */

  function computeStats() {
    const s = getState();
    const lessons = PP.lessons || [];
    const saatQs = PP.saatQuestions || [];
    const compQs = (PP.compilation && PP.compilation.questions) || [];
    const old = PP.oldQuizzes || { questions: [], categories: [] };
    const quizQs = old.questions || [];

    const chapters = {};
    CHAPTERS.forEach((c) => {
      chapters[c.id] = { id: c.id, label: c.label, short: c.short, number: c.number, outcomes: 0, correct: 0, firstAttempts: 0, firstCorrect: 0, accuracy: null };
    });

    /* Topic-level analytics: lessons, SAAT units, compilation modules, quiz sets */
    const topics = {};
    const saatGroupByKey = {};
    if (PP.saatMeta && PP.saatMeta.groups) {
      PP.saatMeta.groups.forEach((g) => { saatGroupByKey[`${g.chapterId}|${g.unit}`] = g; });
    }
    function ensureTopic(key, meta) {
      if (!topics[key]) {
        topics[key] = {
          key: key, title: meta.title, chapterId: meta.chapterId, source: meta.source,
          href: meta.href || '', rawId: meta.rawId || '', outcomes: 0, correct: 0, firstAttempts: 0, firstCorrect: 0, accuracy: null
        };
      }
      return topics[key];
    }
    function addOutcome(chapterId, correct, firstCorrect, topicKey, topicMeta) {
      const ch = chapters[chapterId];
      if (ch) {
        ch.outcomes += 1;
        if (correct) ch.correct += 1;
        ch.firstAttempts += 1;
        if (firstCorrect) ch.firstCorrect += 1;
      }
      if (topicKey && topicMeta) {
        const t = ensureTopic(topicKey, topicMeta);
        t.outcomes += 1;
        if (correct) t.correct += 1;
        t.firstAttempts += 1;
        if (firstCorrect) t.firstCorrect += 1;
      }
    }

    /* Lessons */
    let lessonsCompleted = 0;
    let lessonAnswered = 0;
    let lessonCorrect = 0;
    lessons.forEach((lesson) => {
      const view = lessonEntryView(lesson.id);
      if (view.completed) lessonsCompleted += 1;
      const topicMeta = { title: `Lesson ${lesson.section}: ${lesson.title}`, chapterId: lesson.chapterId, source: 'Learn', href: `#/learn/${lesson.id}`, rawId: lesson.id };
      view.entry.test.answers.forEach((a) => {
        if (!a) return;
        lessonAnswered += 1;
        if (a.correct) lessonCorrect += 1;
        addOutcome(lesson.chapterId, Boolean(a.correct), Boolean(a.correct), `lesson:${lesson.id}`, topicMeta);
      });
    });

    /* SAAT */
    let saatStudied = 0;
    let saatCompleted = 0;
    let saatCorrect = 0;
    let saatWrong = 0;
    let saatFirstCorrect = 0;
    let saatOutcomes = 0;
    let saatFirstAttempts = 0;
    saatQs.forEach((q) => {
      const e = s.saat[q.id];
      if (!e) return;
      if (e.studied) saatStudied += 1;
      if (e.practice) {
        const ok = Boolean(e.practice.correct);
        saatFirstAttempts += 1;
        if (ok) saatFirstCorrect += 1;
        saatCompleted += 1;
        saatOutcomes += 1;
        if (ok) saatCorrect += 1; else saatWrong += 1;
        const group = saatGroupByKey[`${q.chapterId}|${q.unit}`];
        addOutcome(q.chapterId, ok, ok, `saat:${q.chapterId}|${q.unit}`, {
          title: `SAAT ${q.unit}`,
          chapterId: q.chapterId,
          source: 'SAAT',
          href: group ? `#/saat/${group.ids[0]}` : '#/saat',
          rawId: q.unit
        });
      }
    });

    /* Compilation module metadata for topic links */
    const compModuleMeta = {};
    if (PP.compilation && PP.compilation.modules) {
      PP.compilation.modules.forEach((m) => {
        const firstQ = compQs.find((q) => q.moduleId === m.id);
        const firstUnfinished = compQs.find((q) => q.moduleId === m.id && !isFinalized(s.compilation[q.id]));
        compModuleMeta[m.id] = { targetN: (firstUnfinished || firstQ || { n: 1 }).n };
      });
    }

    /* Generic quiz banks */
    function tallyQuiz(qs, store, kind) {
      const out = {
        total: qs.length,
        finalized: 0,
        correct: 0,
        incorrect: 0,
        firstCorrect: 0,
        finalCorrectFirst: 0,
        correctSecond: 0,
        skipped: 0,
        hints: 0,
        inProgress: 0,
        touched: 0,
        finalizedCorrectFirst: 0,
        finalizedCorrectSecond: 0
      };
      qs.forEach((q) => {
        const e = store[q.id];
        if (!e) return;
        const attempts = Array.isArray(e.attempts) ? e.attempts : [];
        if (attempts.length > 0) {
          out.touched += 1;
          if (attempts[0] === q.answer) out.firstCorrect += 1;
        }
        if (e.hintShown) out.hints += 1;
        if (!isFinalized(e)) {
          if (e.status === 'first_wrong') out.inProgress += 1;
          return;
        }
        out.finalized += 1;
        const ok = isFinalCorrect(e);
        if (ok) {
          out.correct += 1;
          if (e.status === 'correct_first') out.finalizedCorrectFirst += 1;
          else out.finalizedCorrectSecond += 1;
        } else {
          out.incorrect += 1;
        }
        if (e.status === 'skipped') out.skipped += 1;
        const firstOk = attempts.length > 0 && attempts[0] === q.answer;
        if (kind === 'compilation') {
          const mod = compModuleMeta[q.moduleId] || { targetN: q.n };
          addOutcome(q.chapterId, ok, firstOk, `comp:${q.moduleId}`, {
            title: `Compilation · ${q.module}`,
            chapterId: q.chapterId,
            source: 'Compilation',
            href: `#/compilation/q/${mod.targetN}`,
            rawId: q.moduleId
          });
        } else {
          const cat = old.categoryById ? old.categoryById[q.categoryId] : null;
          addOutcome(q.chapterId, ok, firstOk, `quiz:${q.categoryId}`, {
            title: `Old Quiz · ${cat ? cat.title : q.categoryId}`,
            chapterId: q.chapterId,
            source: 'Old Quizzes',
            href: `#/quizzes/${q.categoryId}/q/${q.n}`,
            rawId: q.categoryId
          });
        }
      });
      return out;
    }

    const comp = tallyQuiz(compQs, s.compilation, 'compilation');
    const quiz = tallyQuiz(quizQs, s.quizzes, 'quiz');

    /* Old quiz categories */
    const quizByCategory = {};
    (old.categories || []).forEach((cat) => {
      quizByCategory[cat.id] = {
        id: cat.id,
        title: cat.title,
        total: cat.questionIds.length,
        finalized: 0,
        correct: 0,
        incorrect: 0,
        firstCorrect: 0,
        hints: 0,
        touched: 0,
        skipped: 0
      };
    });
    quizQs.forEach((q) => {
      const e = s.quizzes[q.id];
      const c = quizByCategory[q.categoryId];
      if (!e || !c) return;
      const attempts = Array.isArray(e.attempts) ? e.attempts : [];
      if (attempts.length > 0) {
        c.touched += 1;
        if (attempts[0] === q.answer) c.firstCorrect += 1;
      }
      if (e.hintShown) c.hints += 1;
      if (!isFinalized(e)) return;
      c.finalized += 1;
      if (isFinalCorrect(e)) c.correct += 1; else c.incorrect += 1;
      if (e.status === 'skipped') c.skipped += 1;
    });

    const compFinalized = comp.finalized;
    const compCorrect = comp.correct;
    const compIncorrect = comp.incorrect;
    const quizFinalized = quiz.finalized;
    const quizCorrect = quiz.correct;
    const quizIncorrect = quiz.incorrect;

    const lessonOutcomes = lessonAnswered;
    const finalOutcomes = lessonOutcomes + saatOutcomes + compFinalized + quizFinalized;
    const correctOutcomes = lessonCorrect + saatCorrect + compCorrect + quizCorrect;
    const incorrectOutcomes = finalOutcomes - correctOutcomes;

    const firstAttempts = lessonOutcomes + saatFirstAttempts + comp.touched + quiz.touched;
    const firstAttemptCorrect = lessonCorrect + saatFirstCorrect + comp.firstCorrect + quiz.firstCorrect;

    const overallTotal = lessons.length + saatQs.length + compQs.length + quizQs.length;
    const overallDone = lessonsCompleted + saatCompleted + compFinalized + quizFinalized;
    const questionsTotal = saatQs.length + compQs.length + quizQs.length;
    const questionsDone = saatCompleted + compFinalized + quizFinalized;

    Object.values(chapters).forEach((c) => {
      c.accuracy = c.outcomes > 0 ? U.pct1(c.correct, c.outcomes) : null;
    });
    const chapterList = CHAPTERS.map((c) => chapters[c.id]);
    const weakChapters = chapterList
      .filter((c) => c.outcomes > 0 && c.accuracy < 100)
      .slice()
      .sort((a, b) => (a.accuracy - b.accuracy) || (b.outcomes - a.outcomes))
      .slice(0, 3);
    const strongChapters = chapterList
      .filter((c) => c.outcomes > 0)
      .slice()
      .sort((b, a) => (a.accuracy - b.accuracy) || (b.outcomes - a.outcomes))
      .slice(0, 3);

    Object.values(topics).forEach((t) => {
      t.accuracy = t.outcomes > 0 ? U.pct1(t.correct, t.outcomes) : null;
      t.firstAccuracy = t.firstAttempts > 0 ? U.pct1(t.firstCorrect, t.firstAttempts) : null;
    });
    const topicList = Object.values(topics);
    const weakTopics = topicList
      .filter((t) => t.outcomes > 0 && t.accuracy < 100)
      .slice()
      .sort((a, b) => (a.accuracy - b.accuracy) || (b.outcomes - a.outcomes) || a.title.localeCompare(b.title))
      .slice(0, 6);
    const strongTopics = topicList
      .filter((t) => t.outcomes > 0)
      .slice()
      .sort((b, a) => (a.accuracy - b.accuracy) || (b.outcomes - a.outcomes) || a.title.localeCompare(b.title))
      .slice(0, 3);

    /* Mistakes, exam history and study-plan summary */
    const mistakeList = Object.values(s.mistakes || {});
    const totalMistakes = mistakeList.length;
    const repeatedMistakes = mistakeList.filter((m) => (m.wrongCount || 0) >= 2).length;
    const mistakesNeedingRetry = mistakeList.filter((m) => m.lastResult === 'wrong').length;
    const mistakesReviewedOnce = mistakeList.filter((m) => (m.correctRetries || 0) >= 1).length;
    const totalWrongAttempts = mistakeList.reduce((n, m) => n + (m.wrongCount || 0), 0);
    const totalMistakeRetries = mistakeList.reduce((n, m) => n + (Array.isArray(m.retryHistory) ? m.retryHistory.length : 0), 0);
    const examHistory = Array.isArray(s.exam && s.exam.history) ? s.exam.history : [];
    const examAttempts = examHistory.length;
    const latestExam = examAttempts ? examHistory[0] : null;
    const latestExamScore = latestExam ? latestExam.correct : null;
    const latestExamTotal = latestExam ? latestExam.total : null;
    const bestExamPct = examAttempts ? Math.max.apply(null, examHistory.map((a) => Number(a.scorePct) || 0)) : null;
    const avgExamPct = examAttempts ? U.pct1(examHistory.reduce((n, a) => n + (Number(a.scorePct) || 0), 0), examAttempts) : null;
    const hasActiveExam = Boolean(s.exam && s.exam.active);
    const repeatedMistakeItems = mistakeList.filter((m) => (m.wrongCount || 0) >= 2);

    return {
      lessonsTotal: lessons.length,
      lessonsCompleted,
      lessonQuestionsAnswered: lessonAnswered,
      lessonQuestionsCorrect: lessonCorrect,
      lessonQuestionsTotal: lessons.length * 3,

      saatTotal: saatQs.length,
      saatStudied,
      saatCompleted,
      saatCorrect,
      saatWrong,
      saatFirstAttempts,
      saatFirstCorrect,
      saatPercent: U.pct(saatCompleted, saatQs.length),
      saatFirstAccuracy: saatFirstAttempts ? U.pct1(saatFirstCorrect, saatFirstAttempts) : null,

      compTotal: compQs.length,
      compCompleted: compFinalized,
      compCorrect,
      compIncorrect,
      compInProgress: comp.inProgress,
      compCorrectFirst: comp.finalizedCorrectFirst,
      compCorrectSecond: comp.finalizedCorrectSecond,
      compSkipped: comp.skipped,
      compHints: comp.hints,
      compFirstAttempts: comp.touched,
      compFirstCorrect: comp.firstCorrect,
      compPercent: U.pct(compFinalized, compQs.length),

      quizTotal: quizQs.length,
      quizCompleted: quizFinalized,
      quizCorrect,
      quizIncorrect,
      quizInProgress: quiz.inProgress,
      quizCorrectFirst: quiz.finalizedCorrectFirst,
      quizCorrectSecond: quiz.finalizedCorrectSecond,
      quizSkipped: quiz.skipped,
      quizHints: quiz.hints,
      quizFirstAttempts: quiz.touched,
      quizFirstCorrect: quiz.firstCorrect,
      quizPercent: U.pct(quizFinalized, quizQs.length),
      quizByCategory,

      overallTotal,
      overallDone,
      overallPercent: U.pct(overallDone, overallTotal),
      questionsTotal,
      questionsDone,

      finalizedOutcomes: finalOutcomes,
      correctOutcomes,
      incorrectOutcomes,
      finalAccuracy: finalOutcomes ? U.pct1(correctOutcomes, finalOutcomes) : null,

      firstAttempts,
      firstAttemptCorrect,
      firstAttemptIncorrect: firstAttempts - firstAttemptCorrect,
      firstAttemptAccuracy: firstAttempts ? U.pct1(firstAttemptCorrect, firstAttempts) : null,

      firstAttemptMistakes: firstAttempts - firstAttemptCorrect,
      hintsNeeded: comp.hints + quiz.hints,
      skippedTotal: comp.skipped + quiz.skipped,
      secondAttemptRecoveries: comp.finalizedCorrectSecond + quiz.finalizedCorrectSecond,

      chapterList,
      weakChapters,
      strongChapters,
      topicList,
      weakTopics,
      strongTopics,

      totalMistakes,
      repeatedMistakes,
      mistakesNeedingRetry,
      mistakesReviewedOnce,
      totalWrongAttempts,
      totalMistakeRetries,
      repeatedMistakeItems,
      examAttempts,
      latestExam,
      latestExamScore,
      latestExamTotal,
      bestExamPct,
      avgExamPct,
      hasActiveExam
    };
  }

  /* ---- Continue studying target ---- */

  function findNextIncompleteLesson() {
    const lessons = PP.lessons || [];
    for (let i = 0; i < lessons.length; i += 1) {
      if (!isLessonCompleted(lessons[i].id)) return lessons[i];
    }
    return null;
  }

  function nextIncompleteSaat() {
    const qs = PP.saatQuestions || [];
    return qs.find((q) => {
      const e = getSaatEntry(q.id);
      return !(e.studied && e.practice);
    }) || null;
  }

  function nextIncompleteCompilation() {
    const qs = (PP.compilation && PP.compilation.questions) || [];
    return qs.find((q) => !isFinalized(getQuizEntry('compilation', q.id))) || null;
  }

  function nextIncompleteQuiz() {
    const old = PP.oldQuizzes || { categories: [], questions: [] };
    for (const cat of old.categories) {
      for (const qid of cat.questionIds) {
        if (!isFinalized(getQuizEntry('quizzes', qid))) {
          return { category: cat, question: old.questions.find((q) => q.id === qid) };
        }
      }
    }
    return null;
  }

  function setExamTarget(ts) {
    return update((s) => {
      s.examTarget = Number(ts) || (Date.now() + TWO_DAYS);
      return s.examTarget;
    });
  }

  function getExamCountdown() {
    const s = getState();
    const target = Number(s.examTarget) || Date.now();
    const diff = target - Date.now();
    const passed = diff <= 0;
    const abs = Math.max(0, diff);
    const days = Math.floor(abs / 86400000);
    const hours = Math.floor((abs % 86400000) / 3600000);
    const minutes = Math.floor((abs % 3600000) / 60000);
    let short;
    let sidebarLabel;
    let heroLabel;
    if (passed) {
      short = 'Exam day';
      sidebarLabel = 'Exam day — stay sharp';
      heroLabel = 'Exam day is here';
    } else if (days >= 1) {
      short = `${days}d ${hours}h left`;
      sidebarLabel = `Exam in ${days} ${days === 1 ? 'day' : 'days'}`;
      heroLabel = `${days} ${days === 1 ? 'day' : 'days'} ${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    } else if (hours >= 1) {
      short = `${hours}h ${minutes}m left`;
      sidebarLabel = `Exam in ${hours}h ${minutes}m`;
      heroLabel = `${hours} ${hours === 1 ? 'hour' : 'hours'} ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
    } else {
      short = `${Math.max(1, minutes)}m left`;
      sidebarLabel = `Exam in ${Math.max(1, minutes)} min`;
      heroLabel = `${Math.max(1, minutes)} ${minutes === 1 ? 'minute' : 'minutes'}`;
    }
    return { target, diff, passed, days, hours, minutes, short, sidebarLabel, heroLabel, urgent: !passed && diff < 24 * 3600000 };
  }

  function getContinueTarget() {
    const s = getState();
    if (s.lastStudy && s.lastStudy.route) {
      const label = s.lastStudy.label || 'Continue studying';
      return { route: s.lastStudy.route, label: label, reason: 'Pick up where you left off' };
    }
    const lesson = findNextIncompleteLesson();
    if (lesson) return { route: `#/learn/${lesson.id}`, label: lesson.title, reason: 'Start the next lesson' };
    const saat = nextIncompleteSaat();
    if (saat) return { route: `#/saat/${saat.id}`, label: `SAAT ${saat.id}`, reason: 'Continue SAAT practice' };
    const comp = nextIncompleteCompilation();
    if (comp) return { route: `#/compilation/q/${comp.n}`, label: `Compilation Q${comp.n}`, reason: 'Continue compilation questions' };
    const quiz = nextIncompleteQuiz();
    if (quiz) return { route: `#/quizzes/${quiz.category.id}/q/${quiz.question.n}`, label: quiz.question.numberLabel + ' · ' + quiz.category.title, reason: 'Continue old quizzes' };
    return { route: '#/progress', label: 'Review your progress', reason: 'Everything is complete — review your analytics' };
  }

  PP.progress = {
    STORAGE_KEY,
    CHAPTERS,
    CHAPTER_BY_ID,
    FINALIZED,
    FINAL_CORRECT,
    loadState,
    saveState,
    getState,
    update,
    resetAll,
    isStorageOk,
    newQuizEntry,
    newSaatEntry,
    newLessonEntry,
    normalizeLesson,
    getLessonEntry,
    ensureLessonEntry,
    isLessonCompleted,
    lessonEntryView,
    getSaatEntry,
    ensureSaatEntry,
    getQuizEntry,
    ensureQuizEntry,
    isFinalized,
    isFinalCorrect,
    logActivity,
    setLastVisited,
    setLastStudy,
    setCurrent,
    computeStats,
    setExamTarget,
    getExamCountdown,
    getContinueTarget,
    findNextIncompleteLesson,
    nextIncompleteSaat,
    nextIncompleteCompilation,
    nextIncompleteQuiz
  };
})();
