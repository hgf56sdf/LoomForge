/* ==========================================================================
   progress.js — localStorage-backed progress, metrics & recommendations
   ========================================================================== */

const Progress = (function () {
  const STORAGE_KEY = "g12_cs_final_prep_v1";
  const VERSION = 1;
  const WORKSHEET_IDS = questionBank.worksheet.map((q) => q.id);
  const CODE_IDS = questionBank.practicalCodes.map((c) => c.id);
  const MODEL_IDS = questionBank.examModels.map((m) => m.id);
  const THEORY_TOPICS = [
    { key: "tf", label: "True / False" },
    { key: "complete", label: "Complete the sentence" },
    { key: "match", label: "Matching" },
    { key: "code", label: "Worksheet code lines" }
  ];

  let storageAvailable = true;
  try {
    const testKey = "__g12_prep_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
  } catch (err) {
    storageAvailable = false;
  }

  function defaultState() {
    const now = new Date().toISOString();
    return {
      version: VERSION,
      createdAt: now,
      updatedAt: now,
      study: { learned: {}, difficult: {} },
      solve: { items: {}, sessions: [] },
      practical: { learned: {}, challenges: {} },
      exams: {
        model1: { attempts: 0, bestScore: null, bestPct: null, bestAt: null, lastResult: null },
        model2: { attempts: 0, bestScore: null, bestPct: null, bestAt: null, lastResult: null },
        model3: { attempts: 0, bestScore: null, bestPct: null, bestAt: null, lastResult: null }
      }
    };
  }

  function hydrate(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    try {
      if (raw.createdAt) base.createdAt = raw.createdAt;
      if (raw.study && typeof raw.study === "object") {
        base.study.learned = raw.study.learned && typeof raw.study.learned === "object" ? raw.study.learned : {};
        base.study.difficult = raw.study.difficult && typeof raw.study.difficult === "object" ? raw.study.difficult : {};
      }
      if (raw.solve && typeof raw.solve === "object") {
        base.solve.items = raw.solve.items && typeof raw.solve.items === "object" ? raw.solve.items : {};
        base.solve.sessions = Array.isArray(raw.solve.sessions) ? raw.solve.sessions.slice(-15) : [];
      }
      if (raw.practical && typeof raw.practical === "object") {
        base.practical.learned = raw.practical.learned && typeof raw.practical.learned === "object" ? raw.practical.learned : {};
        base.practical.challenges = raw.practical.challenges && typeof raw.practical.challenges === "object" ? raw.practical.challenges : {};
      }
      if (raw.exams && typeof raw.exams === "object") {
        MODEL_IDS.forEach((id) => {
          if (raw.exams[id] && typeof raw.exams[id] === "object") {
            base.exams[id] = Object.assign(base.exams[id], raw.exams[id]);
          }
        });
      }
    } catch (err) {
      return defaultState();
    }
    return base;
  }

  let state = defaultState();
  if (storageAvailable) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) state = hydrate(JSON.parse(raw));
    } catch (err) {
      state = defaultState();
    }
  }

  const listeners = [];

  function nowIso() {
    return new Date().toISOString();
  }

  function emit() {
    const metrics = getMetrics();
    listeners.forEach((fn) => {
      try { fn(state, metrics); } catch (err) { console.error("Progress listener error:", err); }
    });
  }

  function save() {
    state.updatedAt = nowIso();
    if (storageAvailable) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.warn("Could not save progress to localStorage:", err);
      }
    }
    emit();
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return function () {};
    listeners.push(fn);
    return function unsubscribe() {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  /* ----------------------------- Study methods ---------------------------- */
  function setLearned(id, value) {
    if (value) state.study.learned[id] = true;
    else delete state.study.learned[id];
    save();
  }
  function toggleLearned(id) {
    const next = !state.study.learned[id];
    setLearned(id, next);
    return next;
  }
  function isLearned(id) { return !!state.study.learned[id]; }

  function setDifficult(id, value) {
    if (value) state.study.difficult[id] = true;
    else delete state.study.difficult[id];
    save();
  }
  function toggleDifficult(id) {
    const next = !state.study.difficult[id];
    setDifficult(id, next);
    return next;
  }
  function isDifficult(id) { return !!state.study.difficult[id]; }

  /* ----------------------------- Solve methods ---------------------------- */
  function recordSolveItem(id, correct) {
    const prev = state.solve.items[id] || {
      attempts: 0, correctCount: 0, wrongCount: 0, lastCorrect: null, mastered: false, lastAttemptAt: null
    };
    prev.attempts += 1;
    if (correct) prev.correctCount += 1;
    else prev.wrongCount += 1;
    prev.lastCorrect = !!correct;
    prev.mastered = !!(prev.mastered || correct);
    prev.lastAttemptAt = nowIso();
    state.solve.items[id] = prev;
    save();
  }

  function recordSolveSession(session) {
    const entry = Object.assign({
      date: nowIso(), score: 0, total: 0, pct: 0, wrongIds: []
    }, session);
    state.solve.sessions.push(entry);
    if (state.solve.sessions.length > 15) state.solve.sessions = state.solve.sessions.slice(-15);
    save();
  }

  /* --------------------------- Practical methods -------------------------- */
  function setCodeLearned(codeId, value) {
    if (value) state.practical.learned[codeId] = true;
    else delete state.practical.learned[codeId];
    save();
  }
  function isCodeLearned(codeId) { return !!state.practical.learned[codeId]; }

  function recordChallenge(codeId, passed) {
    const prev = state.practical.challenges[codeId] || {
      attempts: 0, passed: false, passedAt: null, lastPassed: false, lastAt: null
    };
    prev.attempts += 1;
    prev.lastPassed = !!passed;
    if (passed && !prev.passed) {
      prev.passed = true;
      prev.passedAt = nowIso();
    }
    prev.lastAt = nowIso();
    state.practical.challenges[codeId] = prev;
    save();
    return prev;
  }
  function isChallengePassed(codeId) {
    return !!(state.practical.challenges[codeId] && state.practical.challenges[codeId].passed);
  }

  function stageStatus(stage) {
    const ids = questionBank.practicalCodes.filter((c) => c.stage === stage).map((c) => c.id);
    const learned = ids.filter(isCodeLearned).length;
    const passed = ids.filter(isChallengePassed).length;
    return {
      stage, ids, learned, passed, total: ids.length,
      allLearned: learned === ids.length,
      allPassed: passed === ids.length,
      complete: learned === ids.length && passed === ids.length
    };
  }
  function isStage2Unlocked() {
    return stageStatus(1).complete;
  }
  function firstUnlockedCodeId() {
    return questionBank.practicalCodes.find((c) => c.stage === 1 || isStage2Unlocked()) ? questionBank.practicalCodes[0].id : questionBank.practicalCodes[0].id;
  }

  /* ----------------------------- Exam methods ----------------------------- */
  function compactResult(result) {
    /* Store the result as produced by the exam grader; it already contains simple JSON data. */
    return result;
  }

  function recordExam(modelId, result) {
    const bucket = state.exams[modelId] || { attempts: 0, bestScore: null, bestPct: null, bestAt: null, lastResult: null };
    bucket.attempts = (bucket.attempts || 0) + 1;
    if (bucket.bestScore === null || bucket.bestScore === undefined || result.score > bucket.bestScore) {
      bucket.bestScore = result.score;
      bucket.bestPct = result.pct;
      bucket.bestAt = result.submittedAt || nowIso();
    }
    bucket.lastResult = compactResult(result);
    state.exams[modelId] = bucket;
    save();
  }

  function reset() {
    state = defaultState();
    if (storageAvailable) {
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* ignore */ }
    }
    emit();
  }

  /* ------------------------------- Metrics -------------------------------- */
  function pct(part, whole) {
    if (!whole) return 0;
    return Math.max(0, Math.min(100, (part / whole) * 100));
  }

  function getMetrics() {
    const totalWorksheet = WORKSHEET_IDS.length;
    const learnedCount = WORKSHEET_IDS.filter((id) => state.study.learned[id]).length;
    const difficultCount = WORKSHEET_IDS.filter((id) => state.study.difficult[id]).length;

    const solveItems = state.solve.items;
    const answeredCount = WORKSHEET_IDS.filter((id) => solveItems[id] && solveItems[id].attempts > 0).length;
    const masteredCount = WORKSHEET_IDS.filter((id) => solveItems[id] && solveItems[id].mastered).length;
    const incorrectNow = WORKSHEET_IDS.filter((id) => solveItems[id] && solveItems[id].lastCorrect === false).length;

    const codesLearned = CODE_IDS.filter(isCodeLearned).length;
    const codesPassed = CODE_IDS.filter(isChallengePassed).length;
    const s1 = stageStatus(1);
    const s2 = stageStatus(2);
    const stage2Unlocked = s1.complete;

    const examsAttempted = MODEL_IDS.filter((id) => (state.exams[id] && state.exams[id].attempts || 0) > 0).length;
    const bestPcts = MODEL_IDS.map((id) => {
      const b = state.exams[id];
      return b && typeof b.bestPct === "number" ? b.bestPct : 0;
    });
    const examAvgPct = bestPcts.reduce((a, b) => a + b, 0) / MODEL_IDS.length;

    const studyPct = pct(learnedCount, totalWorksheet);
    const solvePct = pct(masteredCount, totalWorksheet);
    const practicalLearnPct = pct(codesLearned, CODE_IDS.length);
    const practicalPassPct = pct(codesPassed, CODE_IDS.length);

    const overall = Math.round(
      studyPct * 0.15 +
      solvePct * 0.20 +
      practicalLearnPct * 0.15 +
      practicalPassPct * 0.25 +
      examAvgPct * 0.25
    );

    let readiness = "Just Starting";
    if (overall >= 90) readiness = "Exam Ready";
    else if (overall >= 75) readiness = "Strong Preparation";
    else if (overall >= 50) readiness = "Getting Exam-Ready";
    else if (overall >= 25) readiness = "Building Foundations";

    /* Topic accuracy: worksheet solve (latest attempt) + latest official exam per model */
    const topicStats = {};
    THEORY_TOPICS.forEach((t) => { topicStats[t.key] = { key: t.key, label: t.label, correct: 0, total: 0 }; });
    questionBank.worksheet.forEach((q) => {
      const item = solveItems[q.id];
      if (item && item.lastCorrect !== null && item.lastCorrect !== undefined) {
        const key = q.category;
        if (topicStats[key]) {
          topicStats[key].total += 1;
          if (item.lastCorrect) topicStats[key].correct += 1;
        }
      }
    });
    MODEL_IDS.forEach((id) => {
      const lr = state.exams[id] && state.exams[id].lastResult;
      if (!lr || !lr.parts) return;
      if (lr.parts.tf) { topicStats.tf.correct += lr.parts.tf.correct || 0; topicStats.tf.total += lr.parts.tf.count || 0; }
      if (lr.parts.complete) { topicStats.complete.correct += lr.parts.complete.correct || 0; topicStats.complete.total += lr.parts.complete.count || 0; }
      if (lr.parts.matching) {
        topicStats.match.correct += lr.parts.matching.correctPairs || 0;
        topicStats.match.total += lr.parts.matching.pairCount || 0;
      }
    });
    const topics = THEORY_TOPICS.map((t) => {
      const s = topicStats[t.key];
      return Object.assign({}, s, { pct: s.total ? Math.round((s.correct / s.total) * 100) : null });
    });
    const attemptedTopics = topics.filter((t) => t.total > 0);
    const weakestTheory = attemptedTopics.length
      ? attemptedTopics.slice().sort((a, b) => a.pct - b.pct)[0]
      : null;

    /* Practical code stats */
    const codeStats = questionBank.practicalCodes.map((code) => {
      const ch = state.practical.challenges[code.id] || null;
      let examWrong = 0;
      MODEL_IDS.forEach((mid) => {
        const lr = state.exams[mid] && state.exams[mid].lastResult;
        if (!lr || !lr.outcomes) return;
        questionBank.examModels.find((m) => m.id === mid).questions.forEach((q) => {
          const sourceIds = Array.isArray(q.sourceIds) ? q.sourceIds : [];
          const related = q.part === "coding" && (q.sourceId === code.id || sourceIds.indexOf(code.id) >= 0);
          if (related && lr.outcomes[q.id] && lr.outcomes[q.id].correct === false) {
            examWrong += 1;
          }
        });
      });
      const learned = isCodeLearned(code.id);
      const passed = !!(ch && ch.passed);
      let status = "not-started";
      if (passed) status = "mastered";
      else if ((ch && ch.attempts > 0) || examWrong > 0) status = "weak";
      return {
        id: code.id, index: code.index, stage: code.stage, title: code.title,
        learned, passed, attempts: ch ? ch.attempts : 0, examWrong, status
      };
    });
    const weakCodes = codeStats
      .filter((c) => c.status !== "mastered")
      .sort((a, b) => {
        const rank = { weak: 0, "not-started": 1, mastered: 2 };
        if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
        return (b.attempts + b.examWrong) - (a.attempts + a.examWrong) || a.index - b.index;
      });

    const metrics = {
      totalWorksheet, learnedCount, difficultCount,
      answeredCount, masteredCount, incorrectNow,
      codesLearned, codesPassed, totalCodes: CODE_IDS.length,
      stage1: s1, stage2: s2, stage2Unlocked,
      examsAttempted, totalModels: MODEL_IDS.length, examAvgPct, bestPcts,
      studyPct, solvePct, practicalLearnPct, practicalPassPct, overall, examAvgPctRaw: examAvgPct,
      readiness, topics, weakestTheory, codeStats, weakCodes,
      storageAvailable
    };
    metrics.recommendation = getRecommendation(metrics);
    return metrics;
  }

  function getRecommendation(m) {
    if (m.overall === 0 && m.learnedCount === 0 && m.answeredCount === 0) {
      return { route: "worksheet-study", params: {}, title: "Start with Worksheet Study", reason: "Learn every question and answer from Worksheet 2 first — the final exam theory comes straight from it.", cta: "Start Studying" };
    }
    if (m.learnedCount < m.totalWorksheet) {
      return { route: "worksheet-study", params: {}, title: "Finish Worksheet Study", reason: `You have marked ${m.learnedCount} of ${m.totalWorksheet} worksheet questions as learned. Continue where you left off.`, cta: "Continue Studying" };
    }
    if (m.masteredCount < m.totalWorksheet) {
      return { route: "worksheet-solve", params: {}, title: "Master the Worksheet in Solve Mode", reason: `You have mastered ${m.masteredCount} of ${m.totalWorksheet} answer parts in solve mode. Answer independently and retry anything you miss.`, cta: "Continue Solving" };
    }
    if (!m.stage1.allLearned) {
      const next = m.stage1.ids.find((id) => !isCodeLearned(id));
      return { route: "practical-learning", params: { codeId: next }, title: "Study Practical Codes 1–4", reason: `${m.stage1.learned} of 4 Stage One codes are studied. Stage Two stays locked until all four are learned and reproduced.`, cta: "Study Next Code" };
    }
    if (!m.stage1.allPassed) {
      const next = m.stage1.ids.find((id) => !isChallengePassed(id));
      return { route: "practical-practice", params: { codeId: next }, title: "Pass the Stage One Code Writing Challenges", reason: `${m.stage1.passed} of 4 Stage One codes reproduced correctly. Passing all four unlocks Codes 5–9.`, cta: "Open Writing Challenge" };
    }
    if (!m.stage2.allLearned) {
      const next = m.stage2.ids.find((id) => !isCodeLearned(id));
      return { route: "practical-learning", params: { codeId: next }, title: "Study Practical Codes 5–9", reason: `Stage Two is unlocked. ${m.stage2.learned} of 5 remaining codes are studied.`, cta: "Study Next Code" };
    }
    if (!m.stage2.allPassed) {
      const next = m.stage2.ids.find((id) => !isChallengePassed(id));
      return { route: "practical-practice", params: { codeId: next }, title: "Reproduce Practical Codes 5–9", reason: `${m.stage2.passed} of 5 Stage Two codes reproduced correctly. Write each code from memory.`, cta: "Open Writing Challenge" };
    }
    if (m.examsAttempted < m.totalModels) {
      return { route: "final-exam", params: {}, title: "Take All Three Final Exam Models", reason: `You have attempted ${m.examsAttempted} of 3 exam models. Each one tests the material in a different way.`, cta: "Open Exam Simulator" };
    }
    const weakestModel = questionBank.examModels
      .map((model) => ({ model, pct: typeof state.exams[model.id].bestPct === "number" ? state.exams[model.id].bestPct : 0 }))
      .sort((a, b) => a.pct - b.pct)[0];
    if (weakestModel && weakestModel.pct < 90) {
      return { route: "final-exam", params: {}, title: `Retake ${weakestModel.model.name}`, reason: `Your best score on ${weakestModel.model.name} is ${Math.round(weakestModel.pct)}%. Retake it and aim for 90%+.`, cta: "Open Exam Simulator" };
    }
    if (m.weakestTheory && m.weakestTheory.pct < 90) {
      return { route: "worksheet-solve", params: {}, title: `Revise ${m.weakestTheory.label}`, reason: `Your lowest theory accuracy is ${m.weakestTheory.label} (${m.weakestTheory.pct}%). Retry the worksheet solve mode to strengthen it.`, cta: "Practice Weak Area" };
    }
    return { route: "progress", params: {}, title: "You're exam ready — keep it sharp", reason: "All materials are mastered and all three exam models are at 90%+. Review your progress page and retake any model if you want a higher score.", cta: "View My Progress" };
  }

  return {
    STORAGE_KEY,
    getState: function () { return state; },
    subscribe,
    save,
    reset,
    setLearned, toggleLearned, isLearned,
    setDifficult, toggleDifficult, isDifficult,
    recordSolveItem, recordSolveSession,
    setCodeLearned, isCodeLearned, recordChallenge, isChallengePassed,
    stageStatus, isStage2Unlocked, firstUnlockedCodeId,
    recordExam,
    getMetrics,
    storageAvailable
  };
})();

window.Progress = Progress;
