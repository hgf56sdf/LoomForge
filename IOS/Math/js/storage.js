/* Local persistence. All progress lives in one versioned localStorage record.
   Every mutation calls App.storage.save(); nothing depends on a server. */
(function () {
  var App = window.App;
  var KEY = 'g12-math-final-prep-v1';

  function defaultState() {
    return {
      version: 1,
      settings: { theme: 'light' },
      rules: { understood: {}, bookmarked: {} },
      learn: { quizzes: {}, saat: {} },
      tests: { quizzes: {}, saat: {} },
      mistakes: { byId: {}, active: null },
      exams: {
        m1: { attempts: [], active: null },
        m2: { attempts: [], active: null }
      },
      stats: { events: [], hintsUsed: 0 }
    };
  }

  function isPlainObject(v) {
    return v && typeof v === 'object' && !Array.isArray(v);
  }
  function deepMerge(base, extra) {
    if (!isPlainObject(base) || !isPlainObject(extra)) return extra === undefined ? base : extra;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    Object.keys(extra).forEach(function (k) {
      if (isPlainObject(base[k]) && isPlainObject(extra[k])) out[k] = deepMerge(base[k], extra[k]);
      else out[k] = extra[k];
    });
    return out;
  }

  var state = null;
  var storageAvailable = true;

  function load() {
    var defaults = defaultState();
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        state = deepMerge(defaults, parsed);
      } else {
        state = defaults;
      }
    } catch (err) {
      storageAvailable = false;
      state = defaults;
    }
    // repair a few essential buckets in case of older/tampered data
    if (!isPlainObject(state.settings)) state.settings = { theme: 'light' };
    if (!isPlainObject(state.rules)) state.rules = { understood: {}, bookmarked: {} };
    if (!isPlainObject(state.rules.understood)) state.rules.understood = {};
    if (!isPlainObject(state.rules.bookmarked)) state.rules.bookmarked = {};
    if (!isPlainObject(state.learn)) state.learn = { quizzes: {}, saat: {} };
    if (!isPlainObject(state.learn.quizzes)) state.learn.quizzes = {};
    if (!isPlainObject(state.learn.saat)) state.learn.saat = {};
    if (!isPlainObject(state.tests)) state.tests = { quizzes: {}, saat: {} };
    if (!isPlainObject(state.tests.quizzes)) state.tests.quizzes = {};
    if (!isPlainObject(state.tests.saat)) state.tests.saat = {};
    if (!isPlainObject(state.mistakes)) state.mistakes = { byId: {}, active: null };
    if (!isPlainObject(state.mistakes.byId)) state.mistakes.byId = {};
    if (!isPlainObject(state.exams)) state.exams = { m1: { attempts: [], active: null }, m2: { attempts: [], active: null } };
    ['m1', 'm2'].forEach(function (id) {
      if (!isPlainObject(state.exams[id])) state.exams[id] = { attempts: [], active: null };
      if (!Array.isArray(state.exams[id].attempts)) state.exams[id].attempts = [];
    });
    if (!isPlainObject(state.stats)) state.stats = { events: [], hintsUsed: 0 };
    if (!Array.isArray(state.stats.events)) state.stats.events = [];
    if (typeof state.stats.hintsUsed !== 'number') state.stats.hintsUsed = 0;
    if (!state.settings.theme) state.settings.theme = 'light';
    return state;
  }

  var saveQueued = false;
  function save() {
    if (!state) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      storageAvailable = true;
    } catch (err) {
      storageAvailable = false;
      if (!saveQueued) {
        saveQueued = true;
        App.ui.toast('Could not save progress: browser storage is unavailable or full.', 'error');
        setTimeout(function () { saveQueued = false; }, 4000);
      }
    }
  }

  function getState() {
    if (!state) load();
    return state;
  }

  function addEvent(evt) {
    var s = getState();
    s.stats.events.push({
      ts: Date.now(),
      key: evt.key,
      activityId: evt.activityId,
      activityType: evt.activityType,
      qid: evt.qid,
      correct: !!evt.correct
    });
    if (s.stats.events.length > 2400) s.stats.events = s.stats.events.slice(-2000);
    save();
  }

  function addHint() {
    var s = getState();
    s.stats.hintsUsed = (s.stats.hintsUsed || 0) + 1;
    save();
  }

  function resetProgress() {
    var s = getState();
    var theme = s.settings && s.settings.theme ? s.settings.theme : 'light';
    var fresh = defaultState();
    fresh.settings.theme = theme;
    state = fresh;
    save();
    return state;
  }

  App.storage = {
    KEY: KEY,
    load: load,
    save: save,
    getState: getState,
    addEvent: addEvent,
    addHint: addHint,
    resetProgress: resetProgress,
    isAvailable: function () { return storageAvailable; }
  };
})();
