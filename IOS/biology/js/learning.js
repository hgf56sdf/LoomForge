/* ==========================================================================
   learning.js — Learn Zama / Learn Abdulkareem landing, section lists and the
   strict three-stage study experience (Question → Answer/Explanation → Q+A).
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon } = Utils;
  const listFilters = {};

  function sourceMeta(src) { return BIO_DATA.SOURCES[src]; }
  function clsFor(src) { return sourceMeta(src).accentClass; }
  function btnCls(src) { return "btn-" + clsFor(src); }

  function learningRecord(qid) { return Store.state.learning[qid] || null; }

  function ensureRecord(qid) {
    const now = Date.now();
    if (!Store.state.learning[qid]) {
      Store.state.learning[qid] = {
        studied: false, understood: false, review: false, lastStage: 1, visits: 0,
        firstStudiedAt: null, lastStudiedAt: null, updatedAt: now
      };
    }
    return Store.state.learning[qid];
  }

  function initialStageFor(q) {
    const L = learningRecord(q.id);
    if (L && !L.studied && L.lastStage === 2) return 2;
    return 1;
  }

  function questionHash(q, stage = 1) {
    return `#/learn/${q.source}/${q.section}/${encodeURIComponent(q.id)}/${stage}`;
  }

  function sourceStats(src) {
    return Progress.computeStats()[src];
  }

  /* ------------------------------------------------------------------------
     Source landing
     ------------------------------------------------------------------------ */
  function renderLanding(source) {
    const meta = sourceMeta(source);
    if (!meta) return Router.notFound();
    const cls = meta.accentClass;
    const st = sourceStats(source);
    const sections = BIO_DATA.sourceSections(source);
    const reviewQs = BIO_DATA.bySource(source).filter(q => learningRecord(q.id) && learningRecord(q.id).review);

    const cards = sections.map(sec => {
      const list = BIO_DATA.bySection(source, sec);
      const c = BIO_DATA.sectionCount(source, sec);
      const g = Progress.groupStats(list);
      const last = Store.state.sessions.lastLearn;
      const canResume = last && last.source === source && Number(last.section) === sec && BIO_DATA.get(last.qid);
      const mainCount = list.filter(q => q.kind !== "try").length;
      return `<article class="section-card ${cls}">
        <div class="section-card-top">
          <span class="section-card-num"><span class="num">${sec}</span> Section ${sec}</span>
          <span class="badge badge-${cls}">${g.completed}/${g.total} done</span>
        </div>
        <div>
          <h3>${esc(BIO_DATA.sectionTitle(source, sec))}</h3>
          <p class="section-desc">${esc(BIO_DATA.sectionDescription(source, sec))}</p>
        </div>
        <div class="section-card-stats">
          <span><strong>${c.total}</strong> questions</span>
          <span><strong>${mainCount}</strong> ${source === "zama" ? "solved" : source === "compilation" ? "compiled" : "bank"}</span>
          ${source === "zama" ? `<span><strong>${c.try}</strong> Try It?</span>` : ""}
          <span><strong>${g.studied}</strong> studied</span>
        </div>
        <div class="section-card-progress">
          <div class="card-progress-label"><span>Study progress</span><strong>${Math.round(g.completionPct)}%</strong></div>
          <div class="progress"><div class="progress-bar ${cls}" style="width:${g.completionPct.toFixed(1)}%"></div></div>
        </div>
        <div class="section-card-actions">
          <a class="btn ${btnCls(source)}" href="#/learn/${source}/${sec}">${icon("bookOpen", 15)} Open Section ${sec}</a>
          ${canResume ? `<a class="btn btn-secondary" href="${questionHash(BIO_DATA.get(last.qid), last.stage || 1)}" title="Resume your last question">${icon("play", 14)} Resume</a>` : ""}
        </div>
      </article>`;
    }).join("");

    const reviewHtml = reviewQs.length ? `<section class="card card-pad mt-16">
      <div class="card-head">
        <div><h3>${icon("bookmark", 17)} Marked for review <span class="badge badge-warning" style="margin-left:5px">${reviewQs.length}</span></h3><p>Questions you bookmarked in Stage 3 — reopen them from Stage 1 for a fresh pass.</p></div>
        <a class="btn btn-ghost btn-sm" href="#/learn/${source}/${reviewQs[0].section}">Open in section ${reviewQs[0].section} ${icon("arrowRight", 14)}</a>
      </div>
      <div class="question-rows card-soft" style="padding:0;overflow:hidden">
        ${reviewQs.slice(0, 5).map(q => rowHtml(q, { compact: true })).join("")}
      </div>
      ${reviewQs.length > 5 ? `<p class="xs muted mt-8 mb-0">Showing 5 of ${reviewQs.length} bookmarked questions. Use the “Marked for review” filter inside each section to see them all.</p>` : ""}
    </section>` : "";

    const html = `<div class="page-enter">
      <section class="source-hero ${cls}">
        <div class="source-hero-copy">
          <span class="hero-pill">${icon("bookOpen", 13)} Learn ${esc(meta.name)}</span>
          <h2>${esc(meta.title)}</h2>
          <p>${esc(meta.longDescription)} Every question is presented in three stages: question only, answer with explanation, then the full question–answer pair for memory.</p>
        </div>
        <div class="source-hero-stats">
          <div class="hero-stat-chip"><strong>${st.total}</strong><span>${source === "compilation" ? "Compiled questions" : "Original questions"}</span></div>
          <div class="hero-stat-chip"><strong>${st.studied}</strong><span>Studied</span></div>
          <div class="hero-stat-chip"><strong>${st.mastered}</strong><span>Mastered</span></div>
          <div class="hero-stat-chip"><strong>${Math.round(st.completionPct)}%</strong><span>Completed</span></div>
        </div>
      </section>

      <div class="section-head">
        <div><h3>Choose a section</h3><p>Each section is independent and keeps its own progress.</p></div>
        <div class="btn-group">
          <a class="btn btn-secondary btn-sm" href="#/practice/${source}">${icon("target", 14)} Practise ${esc(meta.name)}</a>
          ${source === "compilation" ? `<a class="btn btn-secondary btn-sm" href="${meta.pdf}" download>${icon("download", 14)} Compilation PDF</a>` : ""}
          <a class="btn btn-ghost btn-sm" href="#/home">${icon("home", 14)} Dashboard</a>
        </div>
      </div>
      <div class="section-card-grid${sections.length === 4 ? " four" : ""}">${cards}</div>
      ${reviewHtml}
    </div>`;
    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;
  }

  /* ------------------------------------------------------------------------
     Section question list
     ------------------------------------------------------------------------ */
  function filterKey(source, section) { return source + "-" + section; }

  function getFilters(source, section) {
    const key = filterKey(source, section);
    if (!listFilters[key]) listFilters[key] = { query: "", kind: "all", status: "all" };
    return listFilters[key];
  }

  function matchesFilters(q, f) {
    const L = learningRecord(q.id);
    const P = Store.state.practice[q.id];
    if (f.kind === "main" && q.kind === "try") return false;
    if (f.kind === "try" && q.kind !== "try") return false;
    if (f.status === "not_started") { if ((L && L.studied) || (P && P.sessions > 0) || (L && L.visits > 0 && !L.studied)) return false; }
    if (f.status === "studied" && !(L && L.studied)) return false;
    if (f.status === "understood" && !(L && L.understood)) return false;
    if (f.status === "review" && !(L && L.review)) return false;
    if (f.status === "in_progress" && !(L && !L.studied && L.lastStage === 2)) return false;
    if (f.status === "flagged" && !(q.flags && q.flags.length)) return false;
    const query = f.query.trim().toLowerCase();
    if (query) {
      const hay = [q.question, q.options.join(" "), q.number, q.year || "", q.kind === "try" ? "try it" : "", q.explanation || "", q.teaching || ""].join(" ").toLowerCase();
      if (!query.split(/\s+/).every(part => hay.includes(part))) return false;
    }
    return true;
  }

  function rowHtml(q, opts = {}) {
    const L = learningRecord(q.id);
    const P = Store.state.practice[q.id];
    const studied = !!(L && L.studied);
    const inProgress = !!(L && !L.studied && L.lastStage === 2);
    const stage = initialStageFor(q);
    const sourceCls = clsFor(q.source);
    const statusBadges = [];
    if (studied) statusBadges.push(`<span class="badge badge-success keep-mobile">${icon("check", 11)} Studied</span>`);
    else if (inProgress) statusBadges.push(`<span class="badge badge-warning keep-mobile">${icon("clock", 11)} Stage 2</span>`);
    else statusBadges.push(`<span class="badge badge-neutral keep-mobile">New</span>`);
    if (L && L.understood) statusBadges.push(`<span class="badge badge-primary keep-mobile">${icon("award", 11)} Understood</span>`);
    if (L && L.review) statusBadges.push(`<span class="badge badge-warning keep-mobile">${icon("bookmark", 11)} Review</span>`);
    if (q.flags && q.flags.length) statusBadges.push(`<span class="badge badge-outline keep-mobile" title="Source note available">${icon("flag", 11)} Source note</span>`);
    if (P && P.mastered) statusBadges.push(`<span class="badge badge-primary keep-mobile">${icon("award", 11)} Mastered</span>`);

    return `<button type="button" class="question-row" data-open-q="${esc(questionHash(q, stage))}" aria-label="Open question ${esc(q.number)}${q.kind === "try" ? " Try It" : ""}">
      <span class="q-row-num ${q.kind === "try" ? "try" : ""}">${q.kind === "try" ? "Try<br>" + esc(q.number) : esc(q.number)}</span>
      <span class="q-row-main">
        <span class="q-row-title">${esc(q.question)}</span>
        <span class="q-row-meta">
          <span class="source-pill ${sourceCls}"><span class="dot">${esc(sourceMeta(q.source).initial)}</span>${esc(sourceMeta(q.source).name)}</span>
          <span class="badge ${q.kind === "try" ? "badge-try" : "badge-neutral"}">${esc(BIO_DATA.kindLabel(q))}</span>
          <span class="badge badge-outline">S${q.section}</span>
        </span>
      </span>
      <span class="q-row-status">${statusBadges.slice(0, 3).join("")}</span>
      <span class="q-row-chevron" aria-hidden="true">${icon("chevronRight", 17)}</span>
    </button>`;
  }

  function filteredQuestions(source, section) {
    const f = getFilters(source, section);
    return BIO_DATA.bySection(source, section).filter(q => matchesFilters(q, f));
  }

  function renderSection(source, section) {
    const meta = sourceMeta(source);
    const list = BIO_DATA.bySection(source, section);
    if (!meta || !list.length) return Router.notFound();
    const sec = Number(section);
    const cls = meta.accentClass;
    const g = Progress.groupStats(list);
    const f = getFilters(source, sec);
    const last = Store.state.sessions.lastLearn;
    const canResume = last && last.source === source && Number(last.section) === sec && BIO_DATA.get(last.qid);
    const firstTarget = list.find(q => {
      const L = learningRecord(q.id); const P = Store.state.practice[q.id];
      return !(L && L.studied) && !(P && P.sessions > 0);
    }) || list[0];

    const filtered = filteredQuestions(source, sec);
    const rowsHtml = filtered.length ? filtered.map(q => rowHtml(q)).join("") : "";

    const html = `<div class="page-enter">
      <div class="learn-topline">
        <a class="back-link" href="#/learn/${source}">${icon("arrowLeft", 16)} All ${esc(meta.name)} sections</a>
        <div class="learn-topline-right">
          <span class="source-pill ${cls}"><span class="dot">${esc(meta.initial)}</span>${esc(meta.name)}</span>
          <span class="badge badge-outline">Section ${sec}</span>
        </div>
      </div>

      <section class="card card-pad-lg mb-16" style="position:relative;overflow:hidden">
        <div class="flex items-start justify-between gap-wrap gap-16" style="flex-wrap:wrap">
          <div style="min-width:0;flex:1 1 320px">
            <span class="eyebrow ${cls}">${icon("bookOpen", 14)} Section ${sec} · ${esc(meta.name)}</span>
            <h2 style="font-size:clamp(1.4rem,2.4vw,1.85rem);margin:6px 0 4px">${esc(BIO_DATA.sectionTitle(source, sec))}</h2>
            <p class="muted mb-12" style="font-size:.87rem;max-width:70ch">${esc(BIO_DATA.sectionDescription(source, sec))}</p>
            <div class="overview-mini-stats">
              <span class="mini-pill">Questions <strong>${g.total}</strong></span>
              <span class="mini-pill">Studied <strong>${g.studied}</strong></span>
              <span class="mini-pill">Mastered <strong>${g.mastered}</strong></span>
              <span class="mini-pill">Completion <strong>${Math.round(g.completionPct)}%</strong></span>
            </div>
            <div class="progress lg mt-16" style="max-width:520px"><div class="progress-bar ${cls}" style="width:${g.completionPct.toFixed(1)}%"></div></div>
          </div>
          <div class="btn-group" style="align-items:stretch">
            ${canResume ? `<a class="btn ${btnCls(source)} btn-lg" href="${questionHash(BIO_DATA.get(last.qid), last.stage || 1)}">${icon("play", 17)} Resume last question</a>` : ""}
            <a class="btn ${canResume ? "btn-secondary" : btnCls(source)} btn-lg" href="${questionHash(firstTarget, initialStageFor(firstTarget))}">${icon("bookOpen", 17)} ${canResume ? "Start from beginning" : (g.studied ? "Review from start" : "Start studying")}</a>
            <button type="button" class="btn btn-secondary btn-lg" id="random-question-btn">${icon("shuffle", 17)} Random question</button>
          </div>
        </div>
      </section>

      <section class="card list-card">
        <div class="card-pad" style="padding-bottom:14px">
          <div class="toolbar">
            <div class="input-wrap" style="flex:1 1 260px">
              ${icon("search", 17)}
              <input class="input" id="learn-search" type="search" placeholder="Search questions in this section…" value="${esc(f.query)}" aria-label="Search questions in this section">
            </div>
            <div class="filter-chips" role="group" aria-label="Question type">
              <button type="button" class="chip ${f.kind === "all" ? "active" : ""}" data-kind="all" aria-pressed="${f.kind === "all"}">All <span class="count">${list.length}</span></button>
              <button type="button" class="chip ${f.kind === "main" ? "active" : ""}" data-kind="main" aria-pressed="${f.kind === "main"}">${source === "zama" ? "Solved" : source === "compilation" ? "Compiled" : "Bank"} <span class="count">${list.filter(q => q.kind !== "try").length}</span></button>
              ${source === "zama" ? `<button type="button" class="chip ${f.kind === "try" ? "active" : ""}" data-kind="try" aria-pressed="${f.kind === "try"}">Try It? <span class="count">${list.filter(q => q.kind === "try").length}</span></button>` : ""}
            </div>
            <select class="select sm" id="learn-status" aria-label="Filter by learning status" style="max-width:170px">
              <option value="all" ${f.status === "all" ? "selected" : ""}>All statuses</option>
              <option value="not_started" ${f.status === "not_started" ? "selected" : ""}>Not started</option>
              <option value="in_progress" ${f.status === "in_progress" ? "selected" : ""}>In progress</option>
              <option value="studied" ${f.status === "studied" ? "selected" : ""}>Studied</option>
              <option value="understood" ${f.status === "understood" ? "selected" : ""}>Understood</option>
              <option value="review" ${f.status === "review" ? "selected" : ""}>Marked for review</option>
              <option value="flagged" ${f.status === "flagged" ? "selected" : ""}>With source note</option>
            </select>
            <span class="toolbar-count" id="learn-count"></span>
          </div>
        </div>
        <div class="question-rows" id="learn-list">${rowsHtml}</div>
        <div id="learn-empty" class="empty-state ${filtered.length ? "hidden" : ""}">
          <div class="empty-icon">${icon("search", 26)}</div>
          <h3>No questions match these filters</h3>
          <p>Try a different keyword, status or question type.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="learn-clear-filters">${icon("rotateCcw", 14)} Clear filters</button>
        </div>
      </section>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    const listEl = document.getElementById("learn-list");
    const countEl = document.getElementById("learn-count");
    const emptyEl = document.getElementById("learn-empty");
    const searchEl = document.getElementById("learn-search");
    const statusEl = document.getElementById("learn-status");

    function bindRows() {
      listEl.querySelectorAll("[data-open-q]").forEach(btn => {
        btn.addEventListener("click", () => { location.hash = btn.getAttribute("data-open-q"); });
      });
    }
    function refreshList() {
      const items = filteredQuestions(source, sec);
      listEl.innerHTML = items.map(q => rowHtml(q)).join("");
      countEl.textContent = `Showing ${items.length} of ${list.length}`;
      emptyEl.classList.toggle("hidden", items.length > 0);
      listEl.classList.toggle("hidden", items.length === 0);
      bindRows();
    }
    const debouncedRefresh = Utils.debounce(() => { f.query = searchEl.value; refreshList(); }, 130);
    searchEl.addEventListener("input", debouncedRefresh);
    statusEl.addEventListener("change", () => { f.status = statusEl.value; refreshList(); });
    document.querySelectorAll("[data-kind]").forEach(chip => {
      chip.addEventListener("click", () => {
        f.kind = chip.getAttribute("data-kind");
        document.querySelectorAll("[data-kind]").forEach(c => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
        refreshList();
      });
    });
    document.getElementById("learn-clear-filters").addEventListener("click", () => {
      f.query = ""; f.kind = "all"; f.status = "all";
      searchEl.value = ""; statusEl.value = "all";
      document.querySelectorAll("[data-kind]").forEach(c => { const on = c.getAttribute("data-kind") === "all"; c.classList.toggle("active", on); c.setAttribute("aria-pressed", on ? "true" : "false"); });
      refreshList(); searchEl.focus();
    });
    const randomBtn = document.getElementById("random-question-btn");
    randomBtn.addEventListener("click", () => {
      const pool = filteredQuestions(source, sec);
      const from = pool.length ? pool : list;
      const q = Utils.shuffle(from)[0];
      location.hash = questionHash(q, initialStageFor(q));
    });
    countEl.textContent = `Showing ${filtered.length} of ${list.length}`;
    emptyEl.classList.toggle("hidden", filtered.length > 0);
    listEl.classList.toggle("hidden", filtered.length === 0);
    bindRows();
  }

  /* ------------------------------------------------------------------------
     Three-stage study player
     ------------------------------------------------------------------------ */
  const active = { state: null };

  function optionTextHtml(o) {
    if (o.image) {
      return `<span class="option-text option-text-img"><img class="option-img" src="${o.image}" alt="${esc(o.text || ("Option " + o.label))}" loading="lazy"></span>`;
    }
    return `<span class="option-text">${esc(o.text || "(blank in source)")}</span>`;
  }

  function staticOptionsHtml(q, opts = {}) {
    const correct = BIO_DATA.answerLabel(q);
    const options = BIO_DATA.options(q);
    const hasImages = options.some(o => o.image);
    return `<div class="option-list ${hasImages ? "has-images" : ""}" role="list">${options.map(o => {
      const isCorrect = opts.highlight && o.label === correct;
      return `<div class="option-row static ${o.image ? "has-image" : ""} ${isCorrect ? "is-correct" : ""}" role="listitem">
        <span class="option-letter">${esc(o.label)}</span>
        ${optionTextHtml(o)}
        ${isCorrect ? `<span class="option-mark correct" aria-label="Correct answer">${icon("checkCircle", 18)}</span>` : ""}
      </div>`;
    }).join("")}</div>`;
  }

  function imageHtml(q) {
    if (!q.image) return "";
    return `<figure class="q-image-wrap" style="margin-left:0;margin-right:0">
      <img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Diagram from the original question")}" loading="lazy">
    </figure>`;
  }

  function tableHtml(q) {
    return BIO_DATA.tableHtml(q);
  }

  function flagsHtml(q) {
    if (!q.flags || !q.flags.length) return "";
    return `<div class="hint-banner" style="border-style:solid;border-color:var(--warning-border);background:var(--warning-soft);margin-top:12px">
      <span class="hint-icon" style="color:var(--warning)">${icon("flag", 17)}</span>
      <div><strong>Source note</strong>${q.flags.map(f => `<p style="margin:0 0 4px;color:var(--text-2)">${esc(f)}</p>`).join("")}</div>
    </div>`;
  }

  function stageRail(stage) {
    const steps = [
      { n: 1, label: "Question only" },
      { n: 2, label: "Answer & explanation" },
      { n: 3, label: "Original Q + A" }
    ];
    return `<div class="stage-rail" role="list" aria-label="Three-stage learning progress">
      ${steps.map((s, i) => `<div class="stage-step ${stage === s.n ? "active" : ""} ${stage > s.n ? "done" : ""}" role="listitem" aria-current="${stage === s.n ? "step" : "false"}">
          <span class="stage-num">${stage > s.n ? icon("check", 13) : s.n}</span>
          <span class="stage-text">${s.label}</span>
        </div>${i < steps.length - 1 ? '<span class="stage-sep" aria-hidden="true"></span>' : ""}`).join("")}
    </div>`;
  }

  function stage1Html(q) {
    const cls = clsFor(q.source);
    return `<section class="card study-card page-enter" aria-labelledby="study-question">
      <div class="study-head">
        <div>
          <div class="q-kicker">
            <span class="q-number">Question ${esc(q.number)}</span>
            ${q.kind === "try" ? `<span class="badge badge-try">Try It?</span>` : ""}
            <span class="badge badge-outline">Section ${q.section}</span>
            ${q.source === "compilation" && q.partTitle ? `<span class="badge badge-neutral">${esc(q.partTitle)}</span>` : ""}
            ${q.source === "zama" && q.year ? `<span class="badge badge-neutral">${esc(q.year)}</span>` : ""}
            ${q.source === "abdulkareem" ? `<span class="badge badge-neutral">Bank Q${esc(q.number)}</span>` : ""}
          </div>
          <span class="study-sub">Stage 1 of 3 · The answer stays hidden until you reveal it</span>
        </div>
        <span class="source-pill ${cls}"><span class="dot">${esc(sourceMeta(q.source).initial)}</span>${esc(sourceMeta(q.source).name)}</span>
      </div>
      <h2 class="study-question" id="study-question">${esc(q.question)}</h2>
      ${imageHtml(q)}
      ${tableHtml(q)}
      ${staticOptionsHtml(q, { highlight: false })}
      <div class="ref-line" style="margin-top:14px">${icon("fileText", 13)} ${esc(BIO_DATA.sourceRef(q))}</div>
      <div class="study-actions">
        <a class="btn btn-ghost" href="#/learn/${q.source}/${q.section}">${icon("arrowLeft", 16)} Return to section</a>
        <button type="button" class="btn btn-primary btn-lg primary-action" id="show-answer-btn">Show Answer ${icon("arrowRight", 18)}</button>
      </div>
    </section>`;
  }

  function stage2Html(q) {
    const cls = clsFor(q.source);
    const ansLabel = BIO_DATA.answerLabel(q);
    const ansText = BIO_DATA.answerText(q) || "(blank in source)";
    const hasOriginal = q.explanation && q.explanation.trim().length > 0;
    const originalBox = hasOriginal
      ? `<div class="source-box ${cls}">
           <span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span>
           <p>${esc(q.explanation)}</p>
         </div>`
      : `<div class="source-box note-missing">
           <span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span>
           <p>No worked explanation is printed for this question in the source — only the answer key is provided. Use the study coach explanation below, then verify with the original source if needed.</p>
         </div>`;

    return `<section class="card study-card page-enter" aria-labelledby="stage2-answer">
      <div class="study-head">
        <div>
          <div class="q-kicker"><span class="q-number">Question ${esc(q.number)}</span>${q.kind === "try" ? `<span class="badge badge-try">Try It?</span>` : ""}<span class="badge badge-outline">Section ${q.section}</span></div>
          <span class="study-sub">Stage 2 of 3 · Correct answer, source explanation &amp; reasoning</span>
        </div>
        <span class="source-pill ${cls}"><span class="dot">${esc(sourceMeta(q.source).initial)}</span>${esc(sourceMeta(q.source).name)}</span>
      </div>
      <p class="study-sub" style="margin:0 0 4px;font-family:var(--font-serif);font-size:.92rem;color:var(--text-2)">${esc(q.question)}</p>
      ${imageHtml(q)}
      ${tableHtml(q)}
      ${staticOptionsHtml(q, { highlight: true })}
      <div class="answer-banner" id="stage2-answer">
        <span class="ans-icon">${icon("checkCircle", 20)}</span>
        <div><div class="ans-kicker">Correct answer</div><div class="ans-main"><span class="letter">${esc(ansLabel)}</span>${esc(ansText)}</div></div>
      </div>

      ${originalBox}

      <div class="coach-box">
        <span class="box-label">${icon("sparkles", 14)} Added study coach explanation</span>
        <ul class="steps-list">
          <li><span class="step-num">1</span><span><strong>Recall the concept.</strong> ${esc(q.teaching)}</span></li>
          <li><span class="step-num">2</span><span><strong>Rule out distractors.</strong> Compare each other option with that concept and eliminate choices that describe a different organism, process or structure.</span></li>
          <li><span class="step-num">3</span><span><strong>Match the answer.</strong> Option <strong>${esc(ansLabel)}</strong> — “${esc(ansText)}” — is the only choice consistent with the concept above.</span></li>
        </ul>
      </div>

      <div class="why-box">
        <span class="box-label">${icon("check", 14)} Why ${esc(ansLabel)} is correct</span>
        <p><strong>${esc(ansText)}.</strong> ${esc(q.teaching)}</p>
      </div>

      ${flagsHtml(q)}

      <div class="ref-line" style="margin-top:14px">${icon("fileText", 13)} ${esc(BIO_DATA.sourceRef(q))}</div>
      <div class="study-actions">
        <a class="btn btn-ghost" href="#/learn/${q.source}/${q.section}">${icon("arrowLeft", 16)} Return to section</a>
        <button type="button" class="btn btn-primary btn-lg primary-action" id="to-stage3-btn">Next ${icon("arrowRight", 18)}</button>
      </div>
    </section>`;
  }

  function stage3Html(q, L) {
    const cls = clsFor(q.source);
    const ansLabel = BIO_DATA.answerLabel(q);
    const ansText = BIO_DATA.answerText(q) || "(blank in source)";
    const hasOriginal = q.explanation && q.explanation.trim().length > 0;
    const total = BIO_DATA.bySection(q.source, q.section).length;
    return `<section class="card study-card page-enter" aria-label="Stage 3: original question and answer">
      <div class="study-head">
        <div>
          <div class="q-kicker"><span class="q-number">Question ${esc(q.number)}</span>${q.kind === "try" ? `<span class="badge badge-try">Try It?</span>` : ""}<span class="badge badge-outline">Section ${q.section}</span>${q.source === "compilation" && q.partTitle ? `<span class="badge badge-neutral">${esc(q.partTitle)}</span>` : ""}${L.studied ? `<span class="badge badge-success">${icon("check", 11)} Studied</span>` : ""}</div>
          <span class="study-sub">Stage 3 of 3 · Lock the exact original question and answer into memory</span>
        </div>
        <span class="source-pill ${cls}"><span class="dot">${esc(sourceMeta(q.source).initial)}</span>${esc(sourceMeta(q.source).name)}</span>
      </div>

      <div class="qa-pair">
        <div class="qa-block">
          <span class="qa-tag">${icon("fileText", 13)} Original question · unchanged</span>
          <div class="qa-question">${esc(q.question)}</div>
          ${imageHtml(q)}
          ${tableHtml(q)}
          ${staticOptionsHtml(q, { highlight: true })}
        </div>
        <div class="qa-block answer">
          <span class="qa-tag">${icon("checkCircle", 13)} Original answer</span>
          <div class="qa-answer-line"><span class="letter">${esc(ansLabel)}</span><span>${esc(ansText)}</span></div>
          ${hasOriginal ? `<div class="source-long" style="margin-top:10px;font-size:.86rem;line-height:1.6;color:var(--text-2)"><strong style="color:var(--text)">${esc(BIO_DATA.explanationLabel(q))}:</strong> ${esc(q.explanation)}</div>` : `<p class="small muted" style="margin:10px 0 0">The source prints the answer in its key but gives no written explanation for this item.</p>`}
          <div class="coach-box" style="margin-top:12px;background:var(--surface)">
            <span class="box-label">${icon("sparkles", 14)} Study coach takeaway</span>
            <p>${esc(q.teaching)}</p>
          </div>
          ${flagsHtml(q)}
          <div class="ref-line" style="margin-top:12px">${icon("fileText", 13)} ${esc(BIO_DATA.sourceRef(q))}</div>
        </div>
      </div>

      <div class="stage3-actions">
        <button type="button" class="btn btn-secondary" id="prev-question-btn" ${active.state.prevId ? "" : "disabled"}>${icon("arrowLeft", 16)} Previous Question</button>
        <button type="button" class="btn btn-primary" id="next-question-btn" ${active.state.nextId ? "" : "disabled"}>Next Question ${icon("arrowRight", 16)}</button>
        <span class="spacer"></span>
        <button type="button" class="btn ${L.understood ? "btn-success" : "btn-secondary"}" id="mark-understood-btn" aria-pressed="${L.understood ? "true" : "false"}">${icon(L.understood ? "checkCircle" : "award", 16)} ${L.understood ? "Understood" : "Mark as Understood"}</button>
        <button type="button" class="btn ${L.review ? "btn-warning-soft" : "btn-secondary"}" id="mark-review-btn" aria-pressed="${L.review ? "true" : "false"}">${icon(L.review ? "bookmarkCheck" : "bookmark", 16)} ${L.review ? "Marked for Review" : "Mark for Review"}</button>
        <a class="btn btn-ghost wide" href="#/learn/${q.source}/${q.section}">${icon("arrowLeft", 16)} Return to Section</a>
      </div>
    </section>`;
  }

  function footerHint(stage) {
    if (stage === 1) return `<div class="learn-footer-hint"><span class="hint-key"><kbd class="kbd">→</kbd> Show answer</span><span class="hint-key"><kbd class="kbd">Esc</kbd> Return to section</span></div>`;
    if (stage === 2) return `<div class="learn-footer-hint"><span class="hint-key"><kbd class="kbd">→</kbd> Next stage</span><span class="hint-key"><kbd class="kbd">Esc</kbd> Return to section</span></div>`;
    return `<div class="learn-footer-hint"><span class="hint-key"><kbd class="kbd">←</kbd> Previous question</span><span class="hint-key"><kbd class="kbd">→</kbd> Next question</span><span class="hint-key"><kbd class="kbd">U</kbd> Understood</span><span class="hint-key"><kbd class="kbd">R</kbd> Review</span><span class="hint-key"><kbd class="kbd">Esc</kbd> Section</span></div>`;
  }

  function renderQuestion(source, section, qid, requestedStage) {
    const q = BIO_DATA.get(decodeURIComponent(qid));
    if (!q || q.source !== source || Number(q.section) !== Number(section)) return Router.notFound();
    const L = ensureRecord(q.id);
    const now = Date.now();
    let requested = [1, 2, 3].includes(Number(requestedStage)) ? Number(requestedStage) : 1;

    // Enforce the three-stage order: never allow jumping ahead of progress.
    const maxAllowed = L.studied ? 3 : Math.max(1, L.lastStage || 1);
    let stage = Math.min(requested, maxAllowed);
    if (stage !== requested) {
      // Replace the URL without adding a history entry and inform the student.
      history.replaceState(null, "", questionHash(q, stage));
      UI.toast("Complete each stage in order — you've been taken to the next available stage.", "info", 3600);
    }

    const wasFirstStudy = stage === 3 && !L.studied;
    L.updatedAt = now;
    L.lastStage = Math.max(L.lastStage || 1, stage);
    if (stage === 1) L.visits = (L.visits || 0) + 1;
    if (stage === 3) {
      L.studied = true;
      if (!L.firstStudiedAt) L.firstStudiedAt = now;
      L.lastStudiedAt = now;
    }

    const siblings = BIO_DATA.bySection(q.source, q.section);
    const idx = siblings.findIndex(x => x.id === q.id);
    const prevQ = idx > 0 ? siblings[idx - 1] : null;
    const nextQ = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

    active.state = {
      source: q.source, section: Number(q.section), qid: q.id, stage,
      prevId: prevQ ? prevQ.id : null, nextId: nextQ ? nextQ.id : null
    };

    Store.state.sessions.lastLearn = {
      source: q.source, section: Number(q.section), qid: q.id, stage, updatedAt: now
    };

    if (wasFirstStudy) {
      Store.logActivity("learn", `Studied <strong>${esc(sourceMeta(q.source).name)} · Q ${esc(q.number)}</strong> (Section ${q.section})${q.kind === "try" ? " · Try It?" : ""}`, { qid: q.id });
    }
    Store.save();

    const cls = sourceMeta(q.source).accentClass;
    const body = stage === 1 ? stage1Html(q) : stage === 2 ? stage2Html(q) : stage3Html(q, L);
    const html = `<div class="learn-wrap">
      <div class="learn-topline">
        <a class="back-link" href="#/learn/${q.source}/${q.section}">${icon("arrowLeft", 16)} Section ${q.section} · ${esc(BIO_DATA.sectionTitle(q.source, q.section))}</a>
        <div class="learn-topline-right">
          <span class="source-pill ${cls}"><span class="dot">${esc(sourceMeta(q.source).initial)}</span>${esc(sourceMeta(q.source).name)}</span>
          <span class="badge badge-outline">${idx + 1} of ${siblings.length} in section</span>
          <button type="button" class="btn btn-secondary btn-sm" id="random-question-btn">${icon("shuffle", 14)} Random</button>
        </div>
      </div>
      ${stageRail(stage)}
      ${body}
      ${footerHint(stage)}
    </div>`;
    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    // Bind events for the current stage.
    const randBtn = document.getElementById("random-question-btn");
    if (randBtn) randBtn.addEventListener("click", () => {
      const pool = siblings.filter(x => x.id !== q.id);
      const pick = Utils.shuffle(pool.length ? pool : siblings)[0];
      location.hash = questionHash(pick, initialStageFor(pick));
    });

    if (stage === 1) {
      document.getElementById("show-answer-btn").addEventListener("click", () => advanceToStage2(q));
    } else if (stage === 2) {
      document.getElementById("to-stage3-btn").addEventListener("click", () => advanceToStage3(q));
    } else {
      const prevBtn = document.getElementById("prev-question-btn");
      const nextBtn = document.getElementById("next-question-btn");
      if (prevBtn && prevQ) prevBtn.addEventListener("click", () => { location.hash = questionHash(prevQ, initialStageFor(prevQ)); });
      if (nextBtn && nextQ) nextBtn.addEventListener("click", () => { location.hash = questionHash(nextQ, initialStageFor(nextQ)); });
      document.getElementById("mark-understood-btn").addEventListener("click", () => toggleUnderstood(q));
      document.getElementById("mark-review-btn").addEventListener("click", () => toggleReview(q));
    }
  }

  function advanceToStage2(q) {
    const L = ensureRecord(q.id);
    L.lastStage = Math.max(L.lastStage || 1, 2);
    L.updatedAt = Date.now();
    Store.state.sessions.lastLearn = { source: q.source, section: Number(q.section), qid: q.id, stage: 2, updatedAt: Date.now() };
    Store.save();
    location.hash = questionHash(q, 2);
  }

  function advanceToStage3(q) {
    const L = ensureRecord(q.id);
    L.lastStage = 3;
    L.updatedAt = Date.now();
    Store.state.sessions.lastLearn = { source: q.source, section: Number(q.section), qid: q.id, stage: 3, updatedAt: Date.now() };
    Store.save();
    location.hash = questionHash(q, 3);
  }

  function toggleUnderstood(q) {
    const L = ensureRecord(q.id);
    L.understood = !L.understood;
    L.updatedAt = Date.now();
    if (L.understood) {
      Store.logActivity("learn", `Marked <strong>${esc(sourceMeta(q.source).name)} · Q ${esc(q.number)}</strong> as understood`, { qid: q.id });
      UI.toast("Marked as understood.", "success");
    } else {
      UI.toast("Removed from understood.", "info");
    }
    Store.save();
    renderQuestion(q.source, q.section, q.id, 3);
  }

  function toggleReview(q) {
    const L = ensureRecord(q.id);
    L.review = !L.review;
    L.updatedAt = Date.now();
    if (L.review) UI.toast("Added to review bookmarks.", "success");
    else UI.toast("Removed from review bookmarks.", "info");
    Store.save();
    renderQuestion(q.source, q.section, q.id, 3);
  }

  function clearActive() { active.state = null; }

  function onKeydown(e) {
    const st = active.state;
    if (!st) return;
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector(".modal-backdrop")) return;
    if (!location.hash.startsWith("#/learn/" + st.source + "/" + st.section + "/")) return;
    const q = BIO_DATA.get(st.qid);
    if (!q) return;

    if (e.key === "Escape") {
      e.preventDefault();
      location.hash = `#/learn/${q.source}/${q.section}`;
      return;
    }
    if (e.key === "ArrowRight") {
      if (st.stage === 1) { e.preventDefault(); advanceToStage2(q); }
      else if (st.stage === 2) { e.preventDefault(); advanceToStage3(q); }
      else if (st.nextId) { e.preventDefault(); const n = BIO_DATA.get(st.nextId); location.hash = questionHash(n, initialStageFor(n)); }
    } else if (e.key === "ArrowLeft" && st.stage === 3 && st.prevId) {
      e.preventDefault(); const p = BIO_DATA.get(st.prevId); location.hash = questionHash(p, initialStageFor(p));
    } else if (st.stage === 3 && (e.key === "u" || e.key === "U")) {
      e.preventDefault(); toggleUnderstood(q);
    } else if (st.stage === 3 && (e.key === "r" || e.key === "R")) {
      e.preventDefault(); toggleReview(q);
    }
  }

  document.addEventListener("keydown", onKeydown);

  window.Learning = { renderLanding, renderSection, renderQuestion, clearActive, initialStageFor, questionHash, active };
})();
