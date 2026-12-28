/* Lookup index across the verified data files. */
(function () {
  var App = window.App;
  var D = window.APP_DATA;
  var map = {};
  var ruleMap = {};
  var allQuestions = [];

  D.rules.forEach(function (r) { ruleMap[r.id] = r; });

  function register(coll, catalogType) {
    map[coll.id] = { collection: coll, catalogType: catalogType };
    coll.questions.forEach(function (q) {
      q._activityId = coll.id;
      q._catalogType = catalogType;
      allQuestions.push(q);
    });
  }
  D.assessments.forEach(function (a) { register(a, 'quiz'); });
  D.saat.forEach(function (s) { register(s, 'saat'); });
  register(D.finalModel1, 'exam');
  register(D.finalModel2, 'exam');

  function questionKey(activityId, qid) { return activityId + '::' + qid; }

  App.catalog = {
    rule: function (id) { return ruleMap[id] || null; },
    rulesByChapter: function (chapter) { return D.rules.filter(function (r) { return r.chapter === Number(chapter); }); },
    getCollection: function (activityId) { return map[activityId] || null; },
    findQuestion: function (activityId, qid) {
      var entry = map[activityId];
      if (!entry) return null;
      return entry.collection.questions.find(function (q) { return q.id === qid; }) || null;
    },
    questionKey: questionKey,
    parseKey: function (key) {
      var idx = String(key).indexOf('::');
      if (idx === -1) return null;
      return { activityId: key.slice(0, idx), qid: key.slice(idx + 2) };
    },
    allCollections: function () {
      return Object.keys(map).map(function (id) { return map[id]; });
    },
    allQuestions: function () { return allQuestions; },
    answersKeySource: {
      quiz: 'No key printed in All AssessG12.pdf; keys independently verified for this platform.',
      saat: function (coll) { return coll.answerKeySource; },
      exam: function (coll) { return coll.answerKeySource; }
    }
  };
})();
