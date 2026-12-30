/* Progress engine: per-question outcomes, derived statistics, learning blocks, reset. */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const Storage = window.CS.Storage;
  const U = window.CS.UI;

  let state = Storage.load();
  const listeners = [];

  function commit() {
    Storage.save(state);
    listeners.forEach(function (fn) {
      try { fn(state); } catch (err) { console.error(err); }
    });
  }

  function subscribe(fn) {
    if (typeof fn === 'function') listeners.push(fn);
    return function () { const i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); };
  }

  function ensureQuestion(id) {
    if (!DATA.getQuestion(id)) throw new Error('Unknown question id: ' + id);
    let q = state.questions[id];
    if (!q) {
      q = {
        completedAt: null,
        lastOutcome: null,
        lastActivityAt: null,
        learn: { attempts: 0, mastered: false, masteredAt: null },
        practice: { attemptsTotal: 0, sessions: 0, lastResult: null, firstTryCorrect: 0, secondTryCorrect: 0, incorrect: 0, lastAt: null, reviewCorrect: 0 },
        exam: { seen: 0, correct: 0, incorrect: 0, lastAt: null }
      };
      state.questions[id] = q;
    }
    return q;
  }

  function getQuestionState(id) {
    return state.questions[id] || null;
  }

  function recordLearn(id, correct) {
    const q = ensureQuestion(id);
    const now = new Date().toISOString();
    q.learn.attempts = (q.learn.attempts || 0) + 1;
    if (correct) {
      q.learn.mastered = true;
      q.learn.masteredAt = q.learn.masteredAt || now;
      q.completedAt = q.completedAt || now;
      q.lastOutcome = 'correct';
      q.lastActivityAt = now;
      state.learning.mastered[id] = q.learn.masteredAt;
    }
    commit();
    return q;
  }

  function recordPractice(id, result) {
    if (['firstCorrect', 'secondCorrect', 'incorrect'].indexOf(result) === -1) throw new Error('Bad practice result: ' + result);
    const q = ensureQuestion(id);
    const now = new Date().toISOString();
    q.practice.attemptsTotal = (q.practice.attemptsTotal || 0) + 1;
    q.practice.sessions = (q.practice.sessions || 0) + 1;
    q.practice.lastResult = result;
    q.practice.lastAt = now;
    q.completedAt = q.completedAt || now;
    q.lastActivityAt = now;
    if (result === 'firstCorrect') {
      q.practice.firstTryCorrect = (q.practice.firstTryCorrect || 0) + 1;
      state.stats.firstAttemptCorrect = (state.stats.firstAttemptCorrect || 0) + 1;
      q.lastOutcome = 'correct';
    } else if (result === 'secondCorrect') {
      q.practice.secondTryCorrect = (q.practice.secondTryCorrect || 0) + 1;
      state.stats.secondAttemptCorrect = (state.stats.secondAttemptCorrect || 0) + 1;
      q.lastOutcome = 'correct';
    } else {
      q.practice.incorrect = (q.practice.incorrect || 0) + 1;
      state.stats.incorrectAfterTwo = (state.stats.incorrectAfterTwo || 0) + 1;
      q.lastOutcome = 'incorrect';
    }
    commit();
    return q;
  }

  function recordReviewRetry(id, correct) {
    const q = ensureQuestion(id);
    if (!correct) return q;
    const now = new Date().toISOString();
    q.completedAt = q.completedAt || now;
    q.lastOutcome = 'correct';
    q.lastActivityAt = now;
    q.practice.reviewCorrect = (q.practice.reviewCorrect || 0) + 1;
    commit();
    return q;
  }

  function recordExamFinished(result) {
    const now = new Date().toISOString();
    (result.details || []).forEach(function (d) {
      if (d.selected == null || d.isCorrect == null) return; // unanswered questions do not change progress
      const q = ensureQuestion(d.questionId);
      q.exam.seen = (q.exam.seen || 0) + 1;
      q.exam.lastAt = now;
      q.completedAt = q.completedAt || now;
      q.lastActivityAt = now;
      if (d.isCorrect) {
        q.exam.correct = (q.exam.correct || 0) + 1;
        q.lastOutcome = 'correct';
        state.stats.totalExamCorrect = (state.stats.totalExamCorrect || 0) + 1;
      } else {
        q.exam.incorrect = (q.exam.incorrect || 0) + 1;
        q.lastOutcome = 'incorrect';
        state.stats.totalExamIncorrect = (state.stats.totalExamIncorrect || 0) + 1;
      }
    });
    state.stats.examsCompleted = (state.stats.examsCompleted || 0) + 1;
    state.stats.bestExamScore = Math.max(Number(state.stats.bestExamScore) || 0, Number(result.percent) || 0);
    state.exam.history.unshift(result);
    if (state.exam.history.length > 60) state.exam.history.length = 60;
    state.exam.active = null;
    commit();
    return result;
  }

  function completeBlock(blockId) {
    if (!DATA.getBlock(blockId)) throw new Error('Unknown learning block: ' + blockId);
    if (!state.learning.completedBlocks[blockId]) {
      state.learning.completedBlocks[blockId] = new Date().toISOString();
      commit();
    }
    return true;
  }

  function uncompleteBlock(blockId) {
    if (state.learning.completedBlocks[blockId]) {
      delete state.learning.completedBlocks[blockId];
      commit();
    }
    return false;
  }

  function toggleBlock(blockId) {
    if (state.learning.completedBlocks[blockId]) { uncompleteBlock(blockId); return false; }
    completeBlock(blockId); return true;
  }

  function isBlockComplete(blockId) { return !!state.learning.completedBlocks[blockId]; }

  function learnAttempts(id) {
    const q = state.questions[id];
    return q && q.learn ? q.learn.attempts : 0;
  }

  function computeStats() {
    const totalQ = DATA.totalQuestions();
    const blocks = DATA.allBlocks();
    const totalBlocks = blocks.length;
    const validBlockIds = new Set(blocks.map(function (b) { return b.id; }));
    const blocksCompleted = Object.keys(state.learning.completedBlocks).filter(function (id) { return validBlockIds.has(id); }).length;

    let completedQ = 0, correct = 0, incorrect = 0, practicedQ = 0, masteredQ = 0;
    Object.keys(state.questions).forEach(function (id) {
      if (!DATA.getQuestion(id)) return;
      const qs = state.questions[id];
      if (qs.completedAt) {
        completedQ++;
        if (qs.lastOutcome === 'correct') correct++;
        else if (qs.lastOutcome === 'incorrect') incorrect++;
      }
      if (qs.practice && qs.practice.attemptsTotal > 0) practicedQ++;
      if (qs.learn && qs.learn.mastered) masteredQ++;
    });

    const parts = DATA.parts.map(function (p) {
      const qs = DATA.questionsByPart(p.id);
      let pCompleted = 0, pCorrect = 0, pIncorrect = 0, pPracticed = 0, pMastered = 0;
      qs.forEach(function (q) {
        const st = state.questions[q.id];
        if (!st) return;
        if (st.completedAt) {
          pCompleted++;
          if (st.lastOutcome === 'correct') pCorrect++;
          else if (st.lastOutcome === 'incorrect') pIncorrect++;
        }
        if (st.practice && st.practice.attemptsTotal > 0) pPracticed++;
        if (st.learn && st.learn.mastered) pMastered++;
      });
      const pBlocks = DATA.blocksForPart(p.id);
      const pBlocksDone = pBlocks.filter(function (b) { return !!state.learning.completedBlocks[b.id]; }).length;
      return {
        id: p.id,
        name: p.name,
        shortName: p.shortName,
        totalQuestions: qs.length,
        completedQuestions: pCompleted,
        remainingQuestions: qs.length - pCompleted,
        correct: pCorrect,
        incorrect: pIncorrect,
        practiced: pPracticed,
        mastered: pMastered,
        totalBlocks: pBlocks.length,
        completedBlocks: pBlocksDone,
        progress: U.percent(pCompleted + pBlocksDone, qs.length + pBlocks.length),
        questionProgress: U.percent(pCompleted, qs.length),
        blockProgress: U.percent(pBlocksDone, pBlocks.length),
        masteryProgress: U.percent(pMastered, qs.length)
      };
    });

    let mistakesPending = 0, mistakesReviewed = 0, mistakesTotal = 0;
    Object.keys(state.mistakes).forEach(function (id) {
      const m = state.mistakes[id];
      if (!m) return;
      mistakesTotal++;
      if (m.status === 'reviewed') mistakesReviewed++; else mistakesPending++;
    });

    return {
      totalQuestions: totalQ,
      completedQuestions: completedQ,
      remainingQuestions: totalQ - completedQ,
      correctAnswers: correct,
      incorrectAnswers: incorrect,
      totalBlocks: totalBlocks,
      completedBlocks: blocksCompleted,
      overallProgress: U.percent(completedQ + blocksCompleted, totalQ + totalBlocks),
      overallUnitsDone: completedQ + blocksCompleted,
      overallUnitsTotal: totalQ + totalBlocks,
      overallAccuracy: (correct + incorrect) ? U.round1((correct / (correct + incorrect)) * 100) : 0,
      learningProgress: U.percent(blocksCompleted, totalBlocks),
      practiceProgress: U.percent(practicedQ, totalQ),
      practicedQuestions: practicedQ,
      masteredQuestions: masteredQ,
      masteryProgress: U.percent(masteredQ, totalQ),
      bestExamScore: Number(state.stats.bestExamScore) || 0,
      examsCompleted: Number(state.stats.examsCompleted) || 0,
      firstAttemptCorrect: Number(state.stats.firstAttemptCorrect) || 0,
      secondAttemptCorrect: Number(state.stats.secondAttemptCorrect) || 0,
      incorrectAfterTwo: Number(state.stats.incorrectAfterTwo) || 0,
      mistakesTotal: mistakesTotal,
      mistakesPending: mistakesPending,
      mistakesReviewed: mistakesReviewed,
      parts: parts
    };
  }

  function resetAll() {
    state = Storage.resetState();
    commit();
    return state;
  }

  window.CS = window.CS || {};
  window.CS.Progress = {
    get state() { return state; },
    commit: commit,
    subscribe: subscribe,
    ensureQuestion: ensureQuestion,
    getQuestionState: getQuestionState,
    recordLearn: recordLearn,
    recordPractice: recordPractice,
    recordReviewRetry: recordReviewRetry,
    recordExamFinished: recordExamFinished,
    completeBlock: completeBlock,
    uncompleteBlock: uncompleteBlock,
    toggleBlock: toggleBlock,
    isBlockComplete: isBlockComplete,
    learnAttempts: learnAttempts,
    computeStats: computeStats,
    resetAll: resetAll
  };
})();
