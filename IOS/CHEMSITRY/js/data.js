/* Chemistry SAAT Preparation — shared registry and metadata.
   Classic script (no modules) so the site works when index.html is opened via file://. */
(function () {
  'use strict';

  const CHECKED = '2026-12-30';

  const DATA = {
    meta: {
      title: 'CHEMISTRY SAAT PREPARATION',
      subtitle: 'Parts 4–6 · Chemical Calculations · Reaction Rate & Chemical Equilibrium · Mixtures and Solutions',
      sourcePdf: 'zama SAAT chemistry.pdf',
      sourcePages: 'Book pages 381–401 (PDF pages 24–44)',
      checkedOn: CHECKED,
      examSize: 42,
      defaultExamMinutes: 60
    },
    parts: [
      {
        id: 4,
        key: 'part-4',
        name: 'Chemical Calculations',
        shortName: 'Calculations',
        pages: '381–389',
        description: 'Moles, formulas, gas laws, stoichiometry, kinetic molecular theory, pressure and enthalpy.'
      },
      {
        id: 5,
        key: 'part-5',
        name: 'Reaction Rate and Chemical Equilibrium',
        shortName: 'Rates & Equilibrium',
        pages: '390–395',
        description: 'Collision theory, rate laws, reversible reactions, Keq, Le Chatelier and Ksp.'
      },
      {
        id: 6,
        key: 'part-6',
        name: 'Mixtures and Solutions',
        shortName: 'Mixtures & Solutions',
        pages: '396–401',
        description: 'Mixtures, separation methods, concentrations, solubility, Henry’s law and colligative properties.'
      }
    ],
    questions: [],
    byId: Object.create(null),
    learning: Object.create(null)
  };

  DATA.setLearning = function (part, blocks) {
    DATA.learning[part] = blocks;
  };

  DATA.addQuestions = function (list) {
    list.forEach(function (q) {
      if (!q || !q.id) throw new Error('Question without id');
      if (DATA.byId[q.id]) throw new Error('Duplicate question id: ' + q.id);
      q.set = q.set || 'bank';
      q.displayLabel = q.set === 'try' ? 'Try It ' + q.number : q.number;
      q.longLabel = 'Part ' + q.part + ' · ' + (q.set === 'try' ? 'Try It ' : 'Q ') + q.number;
      q.figure = q.figure || null;
      q.sourceNote = q.sourceNote || null;
      q.topic = q.topic || 'General';
      DATA.questions.push(q);
      DATA.byId[q.id] = q;
    });
  };

  DATA.totalQuestions = function () { return DATA.questions.length; };

  DATA.questionsByPart = function (part) {
    return DATA.questions.filter(function (q) { return q.part === Number(part); });
  };

  DATA.getQuestion = function (id) { return DATA.byId[id] || null; };

  DATA.getPart = function (part) {
    return DATA.parts.find(function (p) { return p.id === Number(part); }) || null;
  };

  DATA.allBlocks = function () {
    const out = [];
    [4, 5, 6].forEach(function (p) {
      (DATA.learning[p] || []).forEach(function (b) { out.push(b); });
    });
    return out;
  };

  DATA.blocksForPart = function (part) { return DATA.learning[Number(part)] || []; };

  DATA.getBlock = function (blockId) {
    return DATA.allBlocks().find(function (b) { return b.id === blockId; }) || null;
  };

  DATA.choiceText = function (question, choiceId) {
    if (!question) return '';
    const c = question.choices.find(function (x) { return x.id === choiceId; });
    return c ? c.text : '';
  };

  window.CS = window.CS || {};
  window.CS.DATA = DATA;
})();
