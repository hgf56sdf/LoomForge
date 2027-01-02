/* ==========================================================================
   data.js — normalized question database & lookup helpers.
   Sources: Zama SAAT booklet, Abdulkareem question bank, and the ScienceGate
   SAAT Biology compilation (Sections 5, 6, 8 & 9).
   ========================================================================== */
(function () {
  "use strict";

  const SOURCE_ORDER = ["zama", "abdulkareem", "compilation"];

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
    },
    compilation: {
      id: "compilation", name: "Compilation", title: "Compilation Questions", initial: "C",
      description: "220 questions from the ScienceGate SAAT Biology tests — Sections 5, 6, 8 and 9.",
      longDescription: "Compiled from four English SAAT Biology interactive tests on ScienceGate: Kingdom of Protista (Section 5), Kingdom of Fungi (Section 6), Kingdom of Animals (Section 8) and Vertebrate Animals (Section 9). Every module question and section test was solved to 100%.",
      pdf: "resources/compilation/saat-biology-compilation-questions.pdf",
      unsolvedPdf: "resources/compilation/saat-biology-compilation-questions-unsolved.pdf",
      accentClass: "comp", accentVar: "var(--comp)"
    }
  };

  const SECTIONS = [3, 4, 5]; // legacy Zama/Abdulkareem section set (also used by the exam simulator)
  const EXAM_SOURCES = ["zama", "abdulkareem"];
  const EXAM_SECTIONS = [3, 4, 5];
  const SOURCE_SECTIONS = {
    zama: [3, 4, 5],
    abdulkareem: [3, 4, 5],
    compilation: [5, 6, 8, 9]
  };
  const ALL_SECTIONS = [3, 4, 5, 6, 8, 9];

  const SECTION_TITLES = {
    zama: { 3: "Protoctista & Fungi", 4: "Invertebrates", 5: "Vertebrates" },
    abdulkareem: { 3: "Protoctista & Fungi", 4: "Invertebrates", 5: "Vertebrates" },
    compilation: { 5: "Kingdom of Protista", 6: "Kingdom of Fungi", 8: "Kingdom of Animals", 9: "Vertebrate Animals" }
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
    },
    compilation: {
      5: "ScienceGate SAAT Biology test: Protists, protozoa, algae and fungus-like protists. 36 questions in 4 modules.",
      6: "ScienceGate SAAT Biology test: fungi, fungal phyla and their benefits, lichens and mycorrhizae. 16 questions in 3 modules.",
      8: "ScienceGate SAAT Biology test: reproduction, symmetry, body cavities, invertebrates and invertebrate chordates. 85 questions in 8 modules.",
      9: "ScienceGate SAAT Biology test: fishes, amphibians, reptiles, birds and mammals. 83 questions in 8 modules."
    }
  };

  const ACCENTS = { zama: "zama", abdulkareem: "abd", compilation: "comp" };
  const ACCENT_COLORS = {
    zama: ["#6366F1", "#8B5CF6"],
    abd: ["#14B8A6", "#0F766E"],
    comp: ["#F59E0B", "#B45309"]
  };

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
  all.forEach(q => {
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
    return q.options.map((text, i) => ({ label: ls[i], text, index: i, image: optionImageSrc(q, i) }));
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
  function sectionsFor(source) {
    if (SOURCE_SECTIONS[source]) return SOURCE_SECTIONS[source].slice();
    return [...new Set(bySource(source).map(q => Number(q.section)))].sort((a, b) => a - b);
  }
  function sourceSections(source) { return sectionsFor(source).filter(s => bySection(source, s).length > 0); }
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

  function lookupImage(path) {
    if (!path) return null;
    const file = String(path).split("/").pop();
    if (window.BIO_IMAGE_DATA && window.BIO_IMAGE_DATA[file]) return window.BIO_IMAGE_DATA[file];
    if (window.BIO_COMPILATION_IMAGE_DATA && window.BIO_COMPILATION_IMAGE_DATA[file]) return window.BIO_COMPILATION_IMAGE_DATA[file];
    return path;
  }

  function imageSrc(q) {
    if (!q || !q.image) return null;
    return lookupImage(q.image);
  }

  function optionImageSrc(q, index) {
    if (!q || !Array.isArray(q.optionImages)) return null;
    return lookupImage(q.optionImages[index]);
  }

  function tableHtml(q) {
    if (!q || !Array.isArray(q.table) || !q.table.length) return "";
    const rows = q.table.map((row, r) => {
      const tag = r === 0 ? "th" : "td";
      return `<tr>${row.map(c => `<${tag}>${Utils.esc(String(c == null ? "" : c))}</${tag}>`).join("")}</tr>`;
    }).join("");
    return `<div class="q-table-wrap"><table class="q-table">${rows}</table></div>`;
  }

  function sourceAccent(source) { return ACCENTS[source] || "zama"; }
  function accentColors(source) { return ACCENT_COLORS[ACCENTS[source]] || ACCENT_COLORS.zama; }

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
    if (q.source === "compilation") return "ScienceGate test";
    return q.year ? "Past exam " + q.year : "Solved MCQ";
  }

  /* Where the stored explanation/answer key came from (PDF vs ScienceGate). */
  function explanationSource(q) {
    return q.source === "compilation" ? "From the ScienceGate test" : "From the original PDF";
  }
  function explanationLabel(q) {
    return q.source === "compilation" ? "ScienceGate test explanation" : "Original PDF explanation";
  }
  function keySourceLabel(q) {
    if (q.source === "compilation") return "ScienceGate test key";
    if (q.source === "abdulkareem") return "Abdulkareem answer key";
    return "Zama answer key";
  }
  function orderLabel(q) {
    return q.source === "compilation" ? "ScienceGate test order" : "original PDF order";
  }
  function sourceFileLabel(source) {
    if (source === "zama") return "zama SAAT- Biology.pdf";
    if (source === "abdulkareem") return "Abdulkareem.pdf";
    return "ScienceGate SAAT Biology tests (Sections 5, 6, 8 & 9)";
  }

  function typeTag(q) {
    if (q.kind === "try") return "Try It?";
    if (q.source === "zama") return q.year ? q.year : "Solved";
    if (q.source === "compilation") return "Compilation";
    return "Question bank";
  }

  function sourceRef(q) {
    const src = SOURCES[q.source];
    if (!src) return "";
    if (q.source === "zama") {
      const tryText = q.kind === "try" ? " (Try It?)" : "";
      return `${src.title} · Section ${q.section} · Q ${q.number}${tryText} · PDF p. ${q.page} (booklet p. ${printedPage(q)})`;
    }
    if (q.source === "abdulkareem") {
      return `${src.title} · Section ${q.section} · Q ${q.number} · PDF p. ${q.page}`;
    }
    const part = q.partTitle ? ` · Part ${q.partNumber}: ${q.partTitle}` : "";
    return `ScienceGate SAAT Biology · ${sectionTitle(q.source, q.section)} (Section ${q.section}) · Q ${q.number}${part}`;
  }

  function shortRef(q) {
    if (q.source === "zama") return `Zama · S${q.section} · Q${q.number} · p.${printedPage(q)}`;
    if (q.source === "abdulkareem") return `Abdulkareem · S${q.section} · Q${q.number} · p.${q.page}`;
    return `Compilation · S${q.section} · Q${q.number}`;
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
      const hay = [q.question, q.options.join(" "), q.explanation, q.teaching, q.hint, q.number, SOURCES[q.source].name, sectionTitle(q.source, q.section), "section " + q.section, q.partTitle || ""].join(" ").toLowerCase();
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
    const out = {
      total: all.length, zama: 0, abdulkareem: 0, compilation: 0,
      bySource: {}, bySection: {}, disputed: all.filter(q => q.disputed).length, sourceOrder: SOURCE_ORDER.slice()
    };
    SOURCE_ORDER.forEach(s => {
      const list = bySource(s);
      out[s] = list.length;
      out.bySource[s] = {
        total: list.length,
        main: list.filter(q => q.kind !== "try").length,
        try: list.filter(q => q.kind === "try").length,
        scored: list.filter(isScored).length,
        disputed: list.filter(q => q.disputed).length
      };
    });
    ALL_SECTIONS.forEach(sec => {
      out.bySection[sec] = {};
      SOURCE_ORDER.forEach(s => {
        if (sectionsFor(s).includes(sec)) out.bySection[sec][s] = sectionCount(s, sec);
      });
    });
    return out;
  }

  window.BIO_DATA = {
    SOURCES, SOURCE_ORDER, SECTIONS, ALL_SECTIONS, SOURCE_SECTIONS, EXAM_SOURCES, EXAM_SECTIONS,
    SECTION_TITLES, SECTION_DESCRIPTIONS, ACCENT_COLORS,
    all, get, labels, options, answerIndex, answerLabel, answerText, optionText,
    bySource, bySection, sectionsFor, sourceSections, sectionCount, sectionTitle, sectionDescription,
    isTry, isScored, scoredPool, imageSrc, optionImageSrc, tableHtml, lookupImage,
    printedPage, displayNumber, kindLabel, typeTag, sourceRef, shortRef, numberTag, refKey,
    explanationSource, explanationLabel, keySourceLabel, orderLabel, sourceFileLabel,
    sourceAccent, accentColors, search, counts
  };
})();
