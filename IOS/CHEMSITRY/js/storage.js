/* Safe localStorage wrapper and state schema defaults. */
(function () {
  'use strict';

  const STATE_KEY = 'chemSaat.v1.state';
  const THEME_KEY = 'chemSaat.v1.theme';
  let memoryState = null;
  let memoryTheme = null;

  function nowIso() { return new Date().toISOString(); }

  function defaultState() {
    return {
      version: 1,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      learning: { completedBlocks: {}, mastered: {} },
      questions: {},
      stats: {
        practiceSessionsCompleted: 0,
        firstAttemptCorrect: 0,
        secondAttemptCorrect: 0,
        incorrectAfterTwo: 0,
        examsCompleted: 0,
        bestExamScore: 0,
        totalExamCorrect: 0,
        totalExamIncorrect: 0
      },
      practice: { activeSession: null, lastSession: null },
      mistakes: {},
      exam: { active: null, history: [] }
    };
  }

  function normalize(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== 'object') return base;
    const s = Object.assign(base, raw);
    s.version = 1;
    s.learning = Object.assign(base.learning, raw.learning || {});
    if (!s.learning.completedBlocks || typeof s.learning.completedBlocks !== 'object') s.learning.completedBlocks = {};
    if (!s.learning.mastered || typeof s.learning.mastered !== 'object') s.learning.mastered = {};
    s.questions = raw.questions && typeof raw.questions === 'object' ? raw.questions : {};
    s.stats = Object.assign(defaultState().stats, raw.stats || {});
    s.practice = Object.assign(defaultState().practice, raw.practice || {});
    s.mistakes = raw.mistakes && typeof raw.mistakes === 'object' ? raw.mistakes : {};
    const defExam = defaultState().exam;
    s.exam = { active: raw.exam && raw.exam.active ? raw.exam.active : null, history: raw.exam && Array.isArray(raw.exam.history) ? raw.exam.history : [] };
    // Repair old question state objects
    Object.keys(s.questions).forEach(function (id) {
      const q = s.questions[id] || {};
      q.completedAt = q.completedAt || null;
      q.lastOutcome = q.lastOutcome || null;
      q.lastActivityAt = q.lastActivityAt || null;
      q.learn = Object.assign({ attempts: 0, mastered: false, masteredAt: null }, q.learn || {});
      q.practice = Object.assign({ attemptsTotal: 0, sessions: 0, lastResult: null, firstTryCorrect: 0, secondTryCorrect: 0, incorrect: 0, lastAt: null, reviewCorrect: 0 }, q.practice || {});
      q.exam = Object.assign({ seen: 0, correct: 0, incorrect: 0, lastAt: null }, q.exam || {});
      s.questions[id] = q;
    });
    return s;
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        memoryState = normalize(parsed);
        return memoryState;
      }
    } catch (err) {
      console.warn('Could not read saved progress; using in-memory state.', err);
    }
    memoryState = normalize(memoryState);
    return memoryState;
  }

  function save(state) {
    state.updatedAt = nowIso();
    memoryState = state;
    try {
      window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn('Could not save progress to localStorage (continuing in memory).', err);
      return false;
    }
  }

  function resetState() {
    memoryState = defaultState();
    try { window.localStorage.removeItem(STATE_KEY); } catch (err) { /* memory only */ }
    return memoryState;
  }

  function getTheme() {
    try {
      const t = window.localStorage.getItem(THEME_KEY);
      if (t === 'light' || t === 'dark') return t;
    } catch (err) { /* ignore */ }
    return memoryTheme;
  }

  function setTheme(theme) {
    memoryTheme = theme === 'dark' ? 'dark' : 'light';
    try { window.localStorage.setItem(THEME_KEY, memoryTheme); } catch (err) { /* ignore */ }
  }

  function getSystemTheme() {
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (err) { return 'light'; }
  }

  window.CS = window.CS || {};
  window.CS.Storage = {
    STATE_KEY: STATE_KEY,
    THEME_KEY: THEME_KEY,
    defaultState: defaultState,
    load: load,
    save: save,
    resetState: resetState,
    getTheme: getTheme,
    setTheme: setTheme,
    getSystemTheme: getSystemTheme
  };
})();
