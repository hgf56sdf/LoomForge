/* ==========================================================================
   Physics Final Study Platform — SAAT question bank aggregator
   Requested range: 7.21 – 7.102 (82 questions) and 8.1 – 8.29 (29 questions)
   Total: 111 questions. Every numbered question in the range is present.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const questions = [].concat(PP.saatCh7 || [], PP.saatCh8 || []);

  const groups = [];
  let current = null;
  questions.forEach((q) => {
    const key = `${q.chapterId}|${q.unit}`;
    if (!current || current.key !== key) {
      current = { key, chapterId: q.chapterId, unit: q.unit, ids: [] };
      groups.push(current);
    }
    current.ids.push(q.id);
  });

  const byId = {};
  questions.forEach((q) => { byId[q.id] = q; });

  PP.saatMeta = {
    source: "SAAT/saat.pdf",
    rangeLabel: "7.21 – 8.29",
    total: questions.length,
    calcCount: questions.filter((q) => q.type === "calc").length,
    conceptCount: questions.filter((q) => q.type === "concept").length,
    groups: groups,
    byId: byId,
    sequence: questions.map((q) => q.id)
  };

  PP.saatQuestions = questions;
})();
