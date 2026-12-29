/* Grade 12 English Language Arts — content index and lookup helpers
 * Combines the split content files into one read-only StudyData API.
 */
(function () {
  'use strict';

  var content = window.StudyContent || {};

  var topics = (content.topics || []).slice().sort(function (a, b) { return a.order - b.order; });
  var vocabulary = (content.vocabulary || []).slice();
  var vocabGroups = (content.vocabGroups || []).slice();
  var practiceQuestions = (content.practiceQuestions || []).slice();
  var mockExam = content.mockExam || { sections: [], questions: [] };

  var topicMap = {};
  topics.forEach(function (t) { topicMap[t.id] = t; });

  var vocabMap = {};
  vocabulary.forEach(function (v) { vocabMap[v.id] = v; });

  var vocabGroupMap = {};
  vocabGroups.forEach(function (g) { vocabGroupMap[g.id] = g; });

  var practiceMap = {};
  practiceQuestions.forEach(function (q) { practiceMap[q.id] = q; });

  // Enrich mock exam without mutating the raw content.
  var rawExamQuestions = (mockExam.questions || []).slice().sort(function (a, b) { return a.globalNumber - b.globalNumber; });
  var examQuestionMap = {};
  rawExamQuestions.forEach(function (q) { examQuestionMap[q.id] = q; });
  var examMarks = rawExamQuestions.reduce(function (sum, q) { return sum + (q.marks || 0); }, 0);

  var examSections = (mockExam.sections || []).map(function (section) {
    var parts = (section.parts || []).map(function (part) {
      return {
        id: part.id,
        label: part.label,
        sourcePage: part.sourcePage,
        context: part.context || null,
        sectionId: section.id,
        questionIds: rawExamQuestions
          .filter(function (q) { return q.sectionId === section.id && q.partId === part.id; })
          .map(function (q) { return q.id; })
      };
    });
    var count = rawExamQuestions.filter(function (q) { return q.sectionId === section.id; }).length;
    return {
      id: section.id,
      ordinal: section.ordinal,
      label: section.label,
      shortLabel: section.shortLabel,
      marks: section.marks,
      sourcePage: section.sourcePage,
      instructions: section.instructions || '',
      note: section.note || '',
      parts: parts,
      questionCount: count
    };
  });

  var examSectionMap = {};
  var examPartMap = {};
  examSections.forEach(function (section) {
    examSectionMap[section.id] = section;
    section.parts.forEach(function (part) { examPartMap[section.id + '::' + part.id] = part; });
  });

  var vocabularyPseudoTopic = {
    id: 'vocabulary',
    order: 9,
    strand: 'vocabulary',
    strandLabel: 'Vocabulary',
    numberLabel: 'Vocabulary',
    title: 'Vocabulary',
    summary: '21 words from four selections, with definitions and examples.'
  };

  function getTopic(id) {
    return topicMap[id] || null;
  }

  function getTopicLabel(id) {
    if (id === 'vocabulary') return 'Vocabulary';
    return topicMap[id] ? topicMap[id].title : id;
  }

  function getTopicStrandLabel(id) {
    if (id === 'vocabulary') return 'Vocabulary';
    return topicMap[id] ? topicMap[id].strandLabel : '';
  }

  function getNextTopic(id) {
    var i = topics.findIndex(function (t) { return t.id === id; });
    return i >= 0 && i < topics.length - 1 ? topics[i + 1] : null;
  }

  function getPrevTopic(id) {
    var i = topics.findIndex(function (t) { return t.id === id; });
    return i > 0 ? topics[i - 1] : null;
  }

  function getVocab(id) {
    return vocabMap[id] || null;
  }

  function getVocabGroup(id) {
    return vocabGroupMap[id] || null;
  }

  function getVocabForGroup(groupId) {
    return vocabulary.filter(function (v) { return v.selectionId === groupId; });
  }

  function getPracticeQuestion(id) {
    return practiceMap[id] || null;
  }

  function getPracticeForTopic(topicId) {
    return practiceQuestions.filter(function (q) { return q.topicId === topicId; });
  }

  function getPracticeForVocab(vocabId) {
    return practiceQuestions.filter(function (q) { return q.vocabId === vocabId; });
  }

  function getExamQuestion(id) {
    return examQuestionMap[id] || null;
  }

  function getExamSection(id) {
    return examSectionMap[id] || null;
  }

  function getExamContext(question) {
    if (!question) return { section: null, part: null };
    var section = examSectionMap[question.sectionId] || null;
    var part = examPartMap[question.sectionId + '::' + question.partId] || null;
    return { section: section, part: part };
  }

  function getExamAnswersFormatted(q) {
    if (!q || !q.answerKey) return '';
    return q.answerKey.text || '';
  }

  function questionTopicOptions() {
    return topics.concat([vocabularyPseudoTopic]);
  }

  function validate() {
    var issues = [];

    if (topics.length !== 8) issues.push('Expected 8 non-vocabulary topics; found ' + topics.length + '.');
    if (vocabulary.length !== 21) issues.push('Expected 21 vocabulary words; found ' + vocabulary.length + '.');

    var expectedVocabIds = {};
    vocabulary.forEach(function (v) { expectedVocabIds[v.id] = false; });

    topics.forEach(function (t) {
      var qs = getPracticeForTopic(t.id);
      if (qs.length !== 3) issues.push('Topic "' + t.id + '" has ' + qs.length + ' practice questions instead of 3.');
      qs.forEach(function (q) {
        if (!Array.isArray(q.options) || q.options.length !== 4) issues.push('Question "' + q.id + '" does not have exactly 4 options.');
        if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) issues.push('Question "' + q.id + '" has an invalid correct index.');
        if (new Set(q.options).size !== 4) issues.push('Question "' + q.id + '" has duplicate options.');
      });
    });

    var vocabQs = getPracticeForTopic('vocabulary');
    if (vocabQs.length !== 21) issues.push('Expected 21 vocabulary practice questions; found ' + vocabQs.length + '.');
    vocabQs.forEach(function (q) {
      if (!q.vocabId || !vocabMap[q.vocabId]) issues.push('Vocabulary question "' + q.id + '" is missing a valid vocabId.');
      else expectedVocabIds[q.vocabId] = true;
      if (!Array.isArray(q.options) || q.options.length !== 4) issues.push('Question "' + q.id + '" does not have exactly 4 options.');
      if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) issues.push('Question "' + q.id + '" has an invalid correct index.');
      if (new Set(q.options).size !== 4) issues.push('Question "' + q.id + '" has duplicate options.');
    });
    Object.keys(expectedVocabIds).forEach(function (id) {
      if (!expectedVocabIds[id]) issues.push('Vocabulary word "' + id + '" is not tested in Vocabulary Practice.');
    });

    if (rawExamQuestions.length !== 26) issues.push('Expected 26 official exam questions; found ' + rawExamQuestions.length + '.');
    var marks = 0;
    rawExamQuestions.forEach(function (q, i) {
      marks += q.marks || 0;
      if (q.globalNumber !== i + 1) issues.push('Exam question order mismatch at "' + q.id + '".');
      if (!getExamSection(q.sectionId)) issues.push('Exam question "' + q.id + '" has an unknown sectionId.');
      var ctx = getExamContext(q);
      if (!ctx.part) issues.push('Exam question "' + q.id + '" has an unknown partId.');
      if (q.type === 'mcq') {
        if (!Array.isArray(q.options) || q.options.length !== 4) issues.push('Exam question "' + q.id + '" does not have exactly 4 options.');
        if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) issues.push('Exam question "' + q.id + '" has an invalid correct index.');
      } else if (q.type !== 'open') {
        issues.push('Exam question "' + q.id + '" has an unknown type.');
      }
      if (!q.answerKey) issues.push('Exam question "' + q.id + '" is missing its answer key.');
    });
    if (Math.abs(marks - 17) > 0.001) issues.push('Exam marks sum to ' + marks + ' instead of 17.');

    examSections.forEach(function (section) {
      var secMarks = rawExamQuestions.filter(function (q) { return q.sectionId === section.id; })
        .reduce(function (sum, q) { return sum + q.marks; }, 0);
      if (Math.abs(secMarks - section.marks) > 0.001) issues.push('Section "' + section.id + '" marks mismatch.');
    });

    return issues;
  }

  var checks = validate();
  if (checks.length && window.console && console.warn) {
    console.warn('StudyData validation:\n- ' + checks.join('\n- '));
  }

  window.StudyData = {
    meta: {
      siteName: 'Folio',
      subject: 'Grade 12 · First Term · English Language Arts',
      sourcePdf: 'Grade 12 Study Guide - Mock Exam.pdf',
      sourcePages: 16,
      storageKey: 'folio.ela12.v1',
      storageVersion: 1
    },
    topics: topics,
    topicMap: topicMap,
    vocabularyPseudoTopic: vocabularyPseudoTopic,
    vocabulary: vocabulary,
    vocabMap: vocabMap,
    vocabGroups: vocabGroups,
    vocabGroupMap: vocabGroupMap,
    vocabTips: content.vocabTips || { title: 'Vocabulary question tips', items: [] },
    vocabMeta: content.vocabMeta || { title: 'Vocabulary', subtitle: '', count: vocabulary.length, sourcePages: [3, 4] },
    practiceQuestions: practiceQuestions,
    practiceMap: practiceMap,
    mockExam: mockExam,
    examSections: examSections,
    examQuestions: rawExamQuestions,
    examQuestionMap: examQuestionMap,
    getTopic: getTopic,
    getTopicLabel: getTopicLabel,
    getTopicStrandLabel: getTopicStrandLabel,
    getNextTopic: getNextTopic,
    getPrevTopic: getPrevTopic,
    getVocab: getVocab,
    getVocabGroup: getVocabGroup,
    getVocabForGroup: getVocabForGroup,
    getPracticeQuestion: getPracticeQuestion,
    getPracticeForTopic: getPracticeForTopic,
    getPracticeForVocab: getPracticeForVocab,
    getExamQuestion: getExamQuestion,
    getExamSection: getExamSection,
    getExamContext: getExamContext,
    questionTopicOptions: questionTopicOptions,
    validate: validate,
    validationIssues: checks,
    counts: {
      topics: topics.length,
      vocabulary: vocabulary.length,
      topicPracticeQuestions: topics.reduce(function (n, t) { return n + getPracticeForTopic(t.id).length; }, 0),
      vocabularyPracticeQuestions: getPracticeForTopic('vocabulary').length,
      totalPracticeQuestions: practiceQuestions.length,
      examQuestions: rawExamQuestions.length,
      examMarks: examMarks
    }
  };
})();
