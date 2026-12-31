/* ==========================================================================
   data.js — normalized question database & lookup helpers.
   All questions come from the two source PDFs; nothing here rewrites content.
   ========================================================================== */
(function () {
  "use strict";

  const SOURCES = {
    zama: {
      id: "zama", name: "Zama", title: "Zama SAAT – Biology", initial: "Z",
      description: "Chapter 3–5 study handouts with solved past-paper questions and Try It? drills.",
      longDescription: "Solved past-paper MCQs, original explanations, diagrams and Try It? questions from the Zama SAAT Biology booklet (pp. 151–183).",
      pdf: "resources/zama/zama-saat-biology.pdf",
      accentClass: "zama", accentVar: "var(--zama)"
    },
    abdulkareem: {
      id: "abdulkareem", name: "Abdulkareem", title: "Abdulkareem Question Bank", initial: "A",
      description: "Question bank with answer keys, notes and diagrams for Sections 3–5.",
      longDescription: "Question bank from the Abdulkareem booklet (pp. 235–249): 131 questions with a separate answer key for every section and several diagram-based items.",
      pdf: "resources/abdulkareem/abdulkareem.pdf",
      accentClass: "abd", accentVar: "var(--abd)"
    }
  };

  const SECTION_TITLES = {
    zama: { 3: "Protoctista & Fungi", 4: "Invertebrates", 5: "Vertebrates" },
    abdulkareem: { 3: "Protoctista & Fungi", 4: "Invertebrates", 5: "Vertebrates" }
  };

  const SECTION_DESCRIPTIONS = {
    zama: {
      3: "Protoctista, algae, fungi-like protists, fungi, lichens & mycorrhizae.",
      4: "Animal reproduction, symmetry, sponges, cnidarians, worms, molluscs, arthropods & echinoderms.",
      5: "Vertebrate chordates: fish, amphibians, reptiles, birds and mammals."
    },
    abdulkareem: {
      3: "Protozoa, algae, fungus-like protists, fungi, lichens & mycorrhizae.",
      4: "Reproduction, symmetry, sponges, cnidarians, flatworms, roundworms, molluscs, annelids, arthropods & echinoderms.",
      5: "Fish, amphibians, reptiles, birds, mammals and their classification."
    }
  };

  const SECTIONS = [3, 4, 5];

  function normalize(q, index) {
    const copy = Object.assign({}, q);
    copy.type = copy.type || "mcq";
    copy.kind = copy.kind || "main";
    copy.order = index;
    copy.flags = Array.isArray(copy.flags) ? copy.flags.slice() : [];
    if (!Array.isArray(copy.options)) copy.options = [];
    return copy;
  }

  const raw = Array.isArray(window.BIO_QUESTIONS) ? window.BIO_QUESTIONS : [];
  const all = raw.map(normalize);
  const byId = new Map();
  const seenIds = new Set();
  all.forEach((q, i) => {
    if (seenIds.has(q.id)) console.warn("[BioFinal] Duplicate question ID:", q.id);
    seenIds.add(q.id);
    byId.set(q.id, q);
  });

  function get(id) { return byId.get(id) || null; }

  function labels(q) {
    if (Array.isArray(q.labels) && q.labels.length === q.options.length) return q.labels.slice();
    return q.options.map((_, i) => "ABCDEFGHIJ"[i] || String(i + 1));
  }

  function options(q) {
    const ls = labels(q);
    return q.options.map((text, i) => ({ label: ls[i], text, index: i }));
  }

  function answerIndex(q) {
    const ls = labels(q);
    const idx = ls.indexOf(q.answer);
    return idx >= 0 ? idx : 0;
  }
  function answerLabel(q) { return labels(q)[answerIndex(q)]; }
  function answerText(q) {
    const i = answerIndex(q);
    return q.options[i] != null ? q.options[i] : "";
  }
  function optionText(q, label) {
    const i = labels(q).indexOf(label);
    return i >= 0 ? q.options[i] : "";
  }

  function bySource(source) { return all.filter(q => q.source === source); }
  function bySection(source, section) {
    return all.filter(q => q.source === source && Number(q.section) === Number(section));
  }
  function sourceSections(source) { return SECTIONS.filter(s => bySection(source, s).length > 0); }
  function isTry(q) { return q.kind === "try"; }
  function isScored(q) { return !q.disputed; }

  function scoredPool(filter = {}) {
    let pool = all.filter(isScored);
    if (filter.sources && filter.sources.length) pool = pool.filter(q => filter.sources.includes(q.source));
    if (filter.sections && filter.sections.length) pool = pool.filter(q => filter.sections.map(Number).includes(Number(q.section)));
    if (filter.includeTry === false) pool = pool.filter(q => q.kind !== "try");
    if (filter.mainOnly) pool = pool.filter(q => q.kind === "main");
    return pool;
  }

  function imageSrc(q) {
    if (!q || !q.image) return null;
    const file = q.image.split("/").pop();
    if (window.BIO_IMAGE_DATA && window.BIO_IMAGE_DATA[file]) return window.BIO_IMAGE_DATA[file];
    return q.image;
  }

  function printedPage(q) {
    if (q.source === "zama") return q.page + 150;
    return null;
  }

  function displayNumber(q) {
    return q.source === "zama" ? q.number : String(q.number);
  }

  function kindLabel(q) {
    if (q.kind === "try") return "Try It?";
    if (q.source === "abdulkareem") return "Question bank";
    return q.year ? "Past exam " + q.year : "Solved MCQ";
  }

  function typeTag(q) {
    if (q.kind === "try") return "Try It?";
    if (q.source === "zama") return q.year ? q.year : "Solved";
    return "Question bank";
  }

  function sourceRef(q) {
    const src = SOURCES[q.source];
    if (!src) return "";
    if (q.source === "zama") {
      const tryText = q.kind === "try" ? " (Try It?)" : "";
      return `${src.title} · Section ${q.section} · Q ${q.number}${tryText} · PDF p. ${q.page} (booklet p. ${printedPage(q)})`;
    }
    return `${src.title} · Section ${q.section} · Q ${q.number} · PDF p. ${q.page}`;
  }

  function shortRef(q) {
    if (q.source === "zama") return `Zama · S${q.section} · Q${q.number} · p.${printedPage(q)}`;
    return `Abdulkareem · S${q.section} · Q${q.number} · p.${q.page}`;
  }

  function numberTag(q) {
    return q.source === "zama" ? q.number : "Q" + q.number;
  }

  function refKey(q) {
    return `${SOURCES[q.source].name} · Section ${q.section} · Q ${q.number}`;
  }

  function search(query, filters = {}) {
    const qtext = String(query || "").trim().toLowerCase();
    let list = all.slice();
    if (filters.source && filters.source !== "all") list = list.filter(q => q.source === filters.source);
    if (filters.section && String(filters.section) !== "all") list = list.filter(q => Number(q.section) === Number(filters.section));
    if (!qtext) return filters.allowEmpty === false ? [] : list.slice(0, 60);
    return list.filter(q => {
      const hay = [q.question, q.options.join(" "), q.explanation, q.teaching, q.hint, q.number, SOURCES[q.source].name, "section " + q.section].join(" ").toLowerCase();
      return qtext.split(/\s+/).every(part => hay.includes(part));
    }).slice(0, 60);
  }

  function sectionCount(source, section) {
    const list = bySection(source, section);
    const main = list.filter(q => q.kind === "main" || !q.kind).length;
    const attempt = list.filter(q => q.kind === "try").length;
    return { total: list.length, main, try: attempt, scored: list.filter(isScored).length };
  }

  function sectionTitle(source, section) {
    return (SECTION_TITLES[source] && SECTION_TITLES[source][section]) || ("Section " + section);
  }
  function sectionDescription(source, section) {
    return (SECTION_DESCRIPTIONS[source] && SECTION_DESCRIPTIONS[source][section]) || "";
  }

  function counts() {
    const out = { total: all.length, zama: bySource("zama").length, abdulkareem: bySource("abdulkareem").length, bySource: {}, bySection: {}, disputed: all.filter(q => q.disputed).length };
    Object.keys(SOURCES).forEach(s => {
      out.bySource[s] = { total: bySource(s).length, main: bySource(s).filter(q => q.kind !== "try").length, try: bySource(s).filter(q => q.kind === "try").length, scored: bySource(s).filter(isScored).length };
    });
    SECTIONS.forEach(sec => {
      out.bySection[sec] = { zama: sectionCount("zama", sec), abdulkareem: sectionCount("abdulkareem", sec) };
    });
    return out;
  }

  window.BIO_DATA = {
    SOURCES, SECTIONS, SECTION_TITLES, SECTION_DESCRIPTIONS,
    all, get, labels, options, answerIndex, answerLabel, answerText, optionText,
    bySource, bySection, sourceSections, sectionCount, sectionTitle, sectionDescription,
    isTry, isScored, scoredPool, imageSrc, printedPage, displayNumber, kindLabel, typeTag,
    sourceRef, shortRef, numberTag, refKey, search, counts
  };
})();
