/* Real progress calculations shared by the dashboard, chapter cards and badges. */
(function () {
  var App = window.App;
  var D = window.APP_DATA;
  var Cat = App.catalog;

  var WEIGHTS = {
    rules: 0.20,
    learnQuizzes: 0.15,
    learnSaat: 0.10,
    testQuizzes: 0.20,
    testSaat: 0.10,
    finals: 0.25
  };

  function ratio(n, d) { return d > 0 ? n / d : 0; }
  function completed(store, id) {
    return !!(store[id] && Array.isArray(store[id].attempts) && store[id].attempts.length > 0);
  }
  function countCompleted(ids, store) {
    return ids.filter(function (id) { return completed(store, id); }).length;
  }

  var QUIZ_IDS = D.assessments.map(function (a) { return a.id; });
  var SAAT_IDS = D.saat.map(function (s) { return s.id; });
  var EXAM_IDS = ['m1', 'm2'];

  function rulesStats() {
    var s = App.storage.getState();
    var total = D.rules.length;
    var understood = D.rules.filter(function (r) { return !!s.rules.understood[r.id]; }).length;
    var bookmarked = D.rules.filter(function (r) { return !!s.rules.bookmarked[r.id]; }).length;
    return { total: total, understood: understood, bookmarked: bookmarked, ratio: ratio(understood, total) };
  }

  function overall() {
    var s = App.storage.getState();
    var rs = rulesStats();
    var lq = countCompleted(QUIZ_IDS, s.learn.quizzes);
    var ls = countCompleted(SAAT_IDS, s.learn.saat);
    var tq = countCompleted(QUIZ_IDS, s.tests.quizzes);
    var ts = countCompleted(SAAT_IDS, s.tests.saat);
    var finals = EXAM_IDS.filter(function (id) { return s.exams[id].attempts.length > 0; }).length;
    var raw = WEIGHTS.rules * rs.ratio +
      WEIGHTS.learnQuizzes * ratio(lq, QUIZ_IDS.length) +
      WEIGHTS.learnSaat * ratio(ls, SAAT_IDS.length) +
      WEIGHTS.testQuizzes * ratio(tq, QUIZ_IDS.length) +
      WEIGHTS.testSaat * ratio(ts, SAAT_IDS.length) +
      WEIGHTS.finals * ratio(finals, EXAM_IDS.length);
    return {
      raw: raw,
      percent: Math.round(raw * 100),
      weights: WEIGHTS,
      rules: { understood: rs.understood, total: rs.total, ratio: rs.ratio },
      learnQuizzes: { done: lq, total: QUIZ_IDS.length, ratio: ratio(lq, QUIZ_IDS.length) },
      learnSaat: { done: ls, total: SAAT_IDS.length, ratio: ratio(ls, SAAT_IDS.length) },
      testQuizzes: { done: tq, total: QUIZ_IDS.length, ratio: ratio(tq, QUIZ_IDS.length) },
      testSaat: { done: ts, total: SAAT_IDS.length, ratio: ratio(ts, SAAT_IDS.length) },
      finals: { done: finals, total: EXAM_IDS.length, ratio: ratio(finals, EXAM_IDS.length) }
    };
  }

  function stats() {
    var s = App.storage.getState();
    var events = s.stats.events || [];
    var correct = events.filter(function (e) { return e.correct; }).length;
    var solvedKeys = {};
    events.forEach(function (e) { solvedKeys[e.key] = true; });
    var mistakes = Object.keys(s.mistakes.byId).map(function (k) { return s.mistakes.byId[k]; });
    var unresolved = mistakes.filter(function (m) { return !m.resolved; }).length;
    var resolved = mistakes.filter(function (m) { return m.resolved; }).length;
    var examAttempts = EXAM_IDS.reduce(function (n, id) { return n + s.exams[id].attempts.length; }, 0);
    return {
      events: events.length,
      correctEvents: correct,
      accuracy: events.length ? correct / events.length : null,
      questionsSolved: Object.keys(solvedKeys).length,
      totalQuestions: Cat.allQuestions().length,
      outstandingMistakes: unresolved,
      totalMistakes: mistakes.length,
      resolvedMistakes: resolved,
      examAttempts: examAttempts,
      hintsUsed: s.stats.hintsUsed || 0
    };
  }

  function chapter(ch) {
    var s = App.storage.getState();
    var rules = D.rules.filter(function (r) { return r.chapter === ch; });
    var understood = rules.filter(function (r) { return !!s.rules.understood[r.id]; }).length;
    var learnQuizIds = D.assessments.filter(function (a) { return a.chapter === ch && a.id.endsWith('-quiz'); }).map(function (a) { return a.id; });
    var testQuizIds = D.assessments.filter(function (a) { return a.chapter === ch && a.id.endsWith('-test'); }).map(function (a) { return a.id; });
    var saatIds = D.saat.filter(function (x) { return x.chapters.indexOf(ch) !== -1; }).map(function (x) { return x.id; });
    var lq = countCompleted(learnQuizIds, s.learn.quizzes);
    var tq = countCompleted(testQuizIds, s.tests.quizzes);
    var ls = countCompleted(saatIds, s.learn.saat);
    var ts = countCompleted(saatIds, s.tests.saat);
    var learning = ratio(understood, rules.length);
    var quiz = ratio(lq, learnQuizIds.length);
    var saat = ratio(ls + ts, saatIds.length * 2);
    var test = ratio(tq, testQuizIds.length);
    // Chapters with no standalone source quiz (Chapter 7) are not penalised for it.
    var components = [learning, saat, test];
    if (learnQuizIds.length) components.push(quiz);
    var overall = components.reduce(function (sum, value) { return sum + value; }, 0) / components.length;
    return {
      chapter: ch,
      learning: learning, quiz: quiz, saat: saat, test: test,
      overall: overall,
      rules: { understood: understood, total: rules.length },
      learnQuiz: { done: lq, total: learnQuizIds.length },
      testQuiz: { done: tq, total: testQuizIds.length },
      saatCounts: { learnDone: ls, testDone: ts, total: saatIds.length }
    };
  }

  function activeLearn(store, label) {
    return Object.keys(store).map(function (id) {
      var a = store[id] && store[id].active;
      if (!a || a.completed) return null;
      var entry = Cat.getCollection(id);
      if (!entry) return null;
      return {
        kind: label, activityId: id, route: (label === 'learn-quiz' ? '#/learn-quiz/' : '#/learn-saat/') + id,
        title: entry.collection.title, subtitle: 'Question ' + (a.index + 1) + ' of ' + entry.collection.questions.length,
        updatedAt: a.updatedAt || a.startedAt || 0
      };
    }).filter(Boolean);
  }
  function activeTest(store, label) {
    return Object.keys(store).map(function (id) {
      var a = store[id] && store[id].active;
      if (!a || a.completed) return null;
      var entry = Cat.getCollection(id);
      if (!entry) return null;
      return {
        kind: label, activityId: id, route: (label === 'test-quiz' ? '#/test-quiz/' : '#/test-saat/') + id,
        title: entry.collection.title + ' · Test', subtitle: 'Question ' + (a.index + 1) + ' of ' + entry.collection.questions.length,
        updatedAt: a.updatedAt || a.startedAt || 0
      };
    }).filter(Boolean);
  }

  function continueTarget() {
    var s = App.storage.getState();
    var active = [];
    active = active.concat(activeLearn(s.learn.quizzes, 'learn-quiz'));
    active = active.concat(activeLearn(s.learn.saat, 'learn-saat'));
    active = active.concat(activeTest(s.tests.quizzes, 'test-quiz'));
    active = active.concat(activeTest(s.tests.saat, 'test-saat'));
    EXAM_IDS.forEach(function (id) {
      var a = s.exams[id].active;
      if (a && !a.completed) {
        var coll = D[id === 'm1' ? 'finalModel1' : 'finalModel2'];
        active.push({
          kind: 'exam', activityId: id, route: '#/exam/' + id,
          title: coll.title, subtitle: 'Question ' + (a.index + 1) + ' of ' + coll.questions.length + ' · exam in progress',
          updatedAt: a.updatedAt || a.startedAt || 0
        });
      }
    });
    if (s.mistakes.active && !s.mistakes.active.completed) {
      var ma = s.mistakes.active;
      active.push({
        kind: 'mistakes', activityId: 'mistakes', route: '#/mistakes/session',
        title: 'Mistakes Review · Retry session',
        subtitle: 'Question ' + (ma.index + 1) + ' of ' + ma.keys.length,
        updatedAt: ma.updatedAt || ma.startedAt || 0
      });
    }
    if (active.length) {
      active.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
      return active[0];
    }
    // No unfinished activity: recommend the first not-yet-completed step.
    var rs = rulesStats();
    if (rs.understood < rs.total) {
      return {
        kind: 'recommended', route: '#/learn',
        title: 'Review the rule cards',
        subtitle: rs.understood + ' of ' + rs.total + ' rules marked as understood',
        updatedAt: 0
      };
    }
    var firstLearn = QUIZ_IDS.find(function (id) { return !completed(s.learn.quizzes, id); });
    if (firstLearn) {
      var c1 = Cat.getCollection(firstLearn).collection;
      return { kind: 'recommended', route: '#/learn-quiz/' + firstLearn, title: c1.title, subtitle: 'Start the learning walkthrough', updatedAt: 0 };
    }
    var firstTest = QUIZ_IDS.find(function (id) { return !completed(s.tests.quizzes, id); });
    if (firstTest) {
      var c2 = Cat.getCollection(firstTest).collection;
      return { kind: 'recommended', route: '#/test-quiz/' + firstTest, title: c2.title + ' · Test', subtitle: 'Start an independent test', updatedAt: 0 };
    }
    var unattemptedFinal = EXAM_IDS.find(function (id) { return s.exams[id].attempts.length === 0; });
    if (unattemptedFinal) {
      var fc = D[unattemptedFinal === 'm1' ? 'finalModel1' : 'finalModel2'];
      return {
        kind: 'recommended', route: '#/exam/' + unattemptedFinal, title: fc.title,
        subtitle: unattemptedFinal === 'm1' ? 'Sit the teacher’s original exam under timed conditions' : 'Try the predicted teacher-style practice exam',
        updatedAt: 0
      };
    }
    var unresolved = Object.keys(s.mistakes.byId).filter(function (k) { return !s.mistakes.byId[k].resolved; }).length;
    if (unresolved > 0) {
      return {
        kind: 'recommended', route: '#/mistakes', title: 'Review your unresolved mistakes',
        subtitle: unresolved + ' unresolved question' + (unresolved === 1 ? '' : 's') + ' ready to retry',
        updatedAt: 0
      };
    }
    return {
      kind: 'recommended', route: '#/exam', title: 'Final Exam Simulator',
      subtitle: 'Both papers attempted — review your results, mistakes or start a fresh timed attempt',
      updatedAt: 0
    };
  }

  App.progress = {
    weights: WEIGHTS,
    overall: overall,
    rulesStats: rulesStats,
    stats: stats,
    chapter: chapter,
    continueTarget: continueTarget,
    completed: completed,
    isLearnCompleted: function (id, kind) {
      var s = App.storage.getState();
      return completed((kind === 'saat' ? s.learn.saat : s.learn.quizzes), id);
    },
    isTestCompleted: function (id, kind) {
      var s = App.storage.getState();
      return completed((kind === 'saat' ? s.tests.saat : s.tests.quizzes), id);
    }
  };
})();
