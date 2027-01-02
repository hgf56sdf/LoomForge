/* ==========================================================================
   mistakes.js — Mistakes Review dashboard, filters, retry single / retry all.
   Mistake history is append-only: retrying never deletes past attempts.
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon } = Utils;

  function srcClsOf(src) { return BIO_DATA.SOURCES[src].accentClass; }
  function optionImageHtml(q, label) {
    const idx = BIO_DATA.labels(q).indexOf(label);
    const src = idx >= 0 ? BIO_DATA.optionImageSrc(q, idx) : null;
    return src ? `<img class="option-img-inline" src="${src}" alt="${esc("Option " + label)}" loading="lazy">` : "";
  }
  function optionTextHtml(o) {
    if (o.image) return `<span class="option-text option-text-img"><img class="option-img" src="${o.image}" alt="${esc(o.text || ("Option " + o.label))}" loading="lazy"></span>`;
    return `<span class="option-text">${esc(o.text || "(blank in source)")}</span>`;
  }

  const filters = { source: "all", section: "all", status: "open", type: "all", query: "" };
  let retrySession = null;
  let retryModalEl = null;

  function allMistakeRecords() {
    return Object.values(Store.state.mistakes || {}).map(m => {
      const q = BIO_DATA.get(m.qid);
      return q ? { m, q } : null;
    }).filter(Boolean);
  }

  function matchesBase(item, f) {
    const m = item.m, q = item.q;
    if (f.source !== "all" && q.source !== f.source) return false;
    if (f.section !== "all" && Number(q.section) !== Number(f.section)) return false;
    if (f.type === "practice" && !(m.practiceEvents.length || m.retryEvents.some(e => !e.correct))) return false;
    if (f.type === "exam" && !(m.examEvents && m.examEvents.length)) return false;
    const query = String(f.query || "").trim().toLowerCase();
    if (query) {
      const hay = [q.question, q.options.join(" "), q.number, q.teaching, q.explanation || ""].join(" ").toLowerCase();
      if (!query.split(/\s+/).some(part => hay.includes(part))) return false;
    }
    return true;
  }

  function matchesAll(item, f) {
    if (!matchesBase(item, f)) return false;
    if (f.status === "open" && item.m.resolved) return false;
    if (f.status === "resolved" && !item.m.resolved) return false;
    return true;
  }

  function retryPool() {
    return allMistakeRecords().filter(({ m, q }) => !m.resolved && matchesBase({ m, q }, filters))
      .sort((a, b) => (a.m.updatedAt || 0) - (b.m.updatedAt || 0))
      .map(x => x.q.id);
  }

  function attemptItems(m, q) {
    const items = [];
    (m.practiceEvents || []).forEach(ev => {
      const labels = (ev.attempts || []).map(a => `<strong>${esc(a.label || "?")}</strong> — ${esc(a.text || "")}`).join("; ");
      items.push({ cls: "error", icon: "xCircle", text: `<strong>Practice · two incorrect attempts</strong> — ${labels}`, at: ev.at });
    });
    (m.examEvents || []).forEach(ev => {
      const txt = ev.unanswered
        ? `<strong>Final exam · left unanswered</strong>`
        : `<strong>Final exam · incorrect answer</strong> — <strong>${esc(ev.selected || "?")}</strong> — ${esc(ev.selectedText || "")}`;
      items.push({ cls: "info", icon: "clipboardCheck", text: txt, at: ev.at });
    });
    (m.retryEvents || []).forEach(ev => {
      if (ev.correct) items.push({ cls: "resolved", icon: "checkCircle", text: `<strong>Retry · correct</strong> — marked resolved`, at: ev.at });
      else items.push({ cls: "error", icon: "xCircle", text: `<strong>Retry · still incorrect</strong> — <strong>${esc(ev.selected || "?")}</strong> — ${esc(ev.selectedText || "")}`, at: ev.at });
    });
    // Include resolved history entries that aren't already covered.
    (m.history || []).forEach(h => {
      if (h.type === "resolved" && !(m.retryEvents || []).some(e => e.correct && Math.abs((e.at || 0) - (h.at || 0)) < 1000)) {
        items.push({ cls: "resolved", icon: "checkCircle", text: `<strong>Resolved</strong>`, at: h.at });
      }
    });
    return items.sort((a, b) => (a.at || 0) - (b.at || 0));
  }

  function mistakeCardHtml(item) {
    const { m, q } = item;
    const srcCls = srcClsOf(q.source);
    const correctLabel = BIO_DATA.answerLabel(q);
    const correctText = BIO_DATA.answerText(q) || "(blank in source)";
    const attempts = attemptItems(m, q);
    const hasExam = m.examEvents && m.examEvents.length > 0;
    const hasPractice = m.practiceEvents && m.practiceEvents.length > 0;
    const latestOrigin = hasPractice ? "Practice" : hasExam ? "Final exam" : "Retry";

    return `<article class="mistake-card ${m.resolved ? "resolved" : ""}" data-mistake-id="${esc(q.id)}">
      <div class="mistake-head">
        <span class="source-pill ${srcCls}"><span class="dot">${esc(BIO_DATA.SOURCES[q.source].initial)}</span>${esc(BIO_DATA.SOURCES[q.source].name)}</span>
        <span class="badge badge-outline">Section ${q.section} · Q ${esc(q.number)}${q.kind === "try" ? " · Try It?" : ""}</span>
        ${m.resolved ? `<span class="badge badge-success">${icon("checkCircle", 11)} Resolved</span>` : `<span class="badge badge-error">${icon("alertTriangle", 11)} Unresolved</span>`}
        ${hasExam ? `<span class="badge badge-warning">${icon("clipboardCheck", 11)} Exam-tagged</span>` : ""}
        ${hasPractice ? `<span class="badge badge-neutral">${icon("target", 11)} Practice</span>` : ""}
        ${m.reopened ? `<span class="badge badge-error">${icon("repeat", 11)} Reopened</span>` : ""}
        <span class="spacer"></span>
        <span class="xs muted">Last updated ${esc(Utils.timeAgo(m.updatedAt))}</span>
      </div>

      <div class="mistake-question">${esc(q.question)}</div>
      ${q.image ? `<figure class="q-image-wrap" style="margin:0 0 12px"><img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Diagram from the original question")}" loading="lazy"></figure>` : ""}
      ${BIO_DATA.tableHtml(q)}

      <div class="mistake-answer-row">
        <span class="letter">${esc(correctLabel)}</span>
        <div><span class="ans-label">Correct answer</span><span class="ans-text">${esc(correctText)}</span>${optionImageHtml(q, correctLabel)}</div>
      </div>

      <div class="mistake-attempts">
        <h4>${icon("clock", 13)} Previous incorrect attempts &amp; history</h4>
        <ul class="attempt-list">
          ${attempts.length ? attempts.map(a => `<li class="attempt-item"><span class="attempt-bullet ${a.cls === "resolved" ? "resolved" : a.cls === "info" ? "info" : ""}">${icon(a.icon, 11)}</span><span>${a.text} <span class="xs muted">· ${esc(Utils.formatDateTime(a.at))}</span></span></li>`).join("") : `<li class="attempt-item"><span class="attempt-bullet">${icon("alertTriangle", 11)}</span><span>Recorded after two incorrect attempts in practice.</span></li>`}
          ${m.resolved && m.resolvedAt ? `<li class="attempt-item"><span class="attempt-bullet resolved">${icon("check", 11)}</span><span><strong>Resolved</strong> on ${esc(Utils.formatDateTime(m.resolvedAt))} <span class="xs muted">· full history kept</span></span></li>` : ""}
        </ul>
        <p class="xs muted" style="margin:8px 0 0">${latestOrigin === "Practice" ? "Recorded after the second incorrect attempt in Practice." : latestOrigin === "Final exam" ? "Tagged from a Final Exam Simulator attempt." : "Kept open after an unsuccessful retry."} Total wrong attempts logged: <strong>${m.count}</strong>.</p>
      </div>

      ${q.explanation && q.explanation.trim() ? `<div class="source-box ${srcCls}"><span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span><p>${esc(q.explanation)}</p></div>` : `<div class="source-box note-missing"><span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span><p>No worked explanation is printed in the source for this item — only an answer key.</p></div>`}
      <div class="coach-box"><span class="box-label">${icon("sparkles", 14)} Added study coach explanation</span><p>${esc(q.teaching)}</p></div>
      ${q.flags && q.flags.length ? `<div class="hint-banner" style="border-style:solid;background:var(--warning-soft);border-color:var(--warning-border);margin-top:9px"><span class="hint-icon">${icon("flag", 17)}</span><div><strong>Source note</strong>${q.flags.map(f => `<p style="margin:0 0 4px">${esc(f)}</p>`).join("")}</div></div>` : ""}

      <div class="mistake-actions">
        <button type="button" class="btn ${m.resolved ? "btn-secondary" : "btn-primary"}" data-retry-qid="${esc(q.id)}">${icon("rotateCcw", 16)} Retry Question</button>
        <a class="btn btn-ghost" href="#/learn/${q.source}/${q.section}/${enc(q.id)}/1">${icon("bookOpen", 15)} Open in Learn</a>
        <span class="spacer"></span>
        <span class="ref-line">${icon("fileText", 13)} ${esc(BIO_DATA.shortRef(q))}</span>
      </div>
    </article>`;
  }

  function enc(s) { return encodeURIComponent(s); }

  /* ------------------------------------------------------------------------
     Mistakes page
     ------------------------------------------------------------------------ */
  function renderMistakesPage() {
    const main = document.getElementById("main");
    const all = allMistakeRecords();
    const zama = all.filter(x => x.q.source === "zama").length;
    const abd = all.filter(x => x.q.source === "abdulkareem").length;
    const comp = all.filter(x => x.q.source === "compilation").length;
    const resolved = all.filter(x => x.m.resolved).length;
    const unresolved = all.length - resolved;

    const breakdown = [];
    BIO_DATA.SOURCE_ORDER.forEach(src => {
      BIO_DATA.sectionsFor(src).forEach(sec => {
        const n = all.filter(x => x.q.source === src && Number(x.q.section) === sec).length;
        if (n > 0) breakdown.push({ src, sec, n });
      });
    });

    const html = `<div class="page-enter">
      <div class="page-head">
        <div>
          <span class="eyebrow error">${icon("flag", 14)} Mistakes Review</span>
          <h2>Turn every mistake into a corrected answer.</h2>
          <p>Practice mistakes are added automatically after a second incorrect attempt; final-exam misses are tagged as exam mistakes. Retrying keeps your full history.</p>
        </div>
        <div class="page-head-actions">
          <button type="button" class="btn btn-primary" id="retry-all-btn">${icon("repeat", 16)} Retry All Unresolved <span class="badge badge-neutral" id="retry-all-count">0</span></button>
        </div>
      </div>

      <div class="mistake-summary-grid">
        <div class="mistake-summary-card">
          <div class="ms-top"><span class="ms-label">Total mistakes</span><span class="ms-icon">${icon("flag", 15)}</span></div>
          <strong>${all.length}</strong><div class="ms-sub">${unresolved} unresolved · ${resolved} resolved</div>
        </div>
        <div class="mistake-summary-card zama">
          <div class="ms-top"><span class="ms-label">Zama mistakes</span><span class="ms-icon" style="background:var(--zama-soft);color:var(--zama-strong)">${icon("bookOpen", 15)}</span></div>
          <strong>${zama}</strong><div class="ms-sub">${all.filter(x => x.q.source === "zama" && !x.m.resolved).length} still unresolved</div>
        </div>
        <div class="mistake-summary-card abd">
          <div class="ms-top"><span class="ms-label">Abdulkareem mistakes</span><span class="ms-icon" style="background:var(--abd-soft);color:var(--abd-strong)">${icon("bookOpen", 15)}</span></div>
          <strong>${abd}</strong><div class="ms-sub">${all.filter(x => x.q.source === "abdulkareem" && !x.m.resolved).length} still unresolved</div>
        </div>
        <div class="mistake-summary-card comp">
          <div class="ms-top"><span class="ms-label">Compilation mistakes</span><span class="ms-icon" style="background:var(--comp-soft);color:var(--comp-strong)">${icon("layers", 15)}</span></div>
          <strong>${comp}</strong><div class="ms-sub">${all.filter(x => x.q.source === "compilation" && !x.m.resolved).length} still unresolved</div>
        </div>
        <div class="mistake-summary-card ${unresolved ? "error" : "success"}">
          <div class="ms-top"><span class="ms-label">Questions corrected</span><span class="ms-icon" style="background:var(--success-soft);color:var(--success)">${icon("checkCircle", 15)}</span></div>
          <strong>${resolved}</strong><div class="ms-sub">${unresolved} not yet corrected</div>
        </div>
      </div>

      ${all.length ? `<div class="section-breakdown" aria-label="Mistakes by section">
        <button type="button" class="section-breakdown-pill ${filters.source === "all" && filters.section === "all" ? "active" : ""}" data-breakdown-source="all" data-breakdown-section="all">All sections <strong>${all.length}</strong></button>
        ${breakdown.map(b => `<button type="button" class="section-breakdown-pill ${filters.source === b.src && String(filters.section) === String(b.sec) ? "active" : ""}" data-breakdown-source="${b.src}" data-breakdown-section="${b.sec}">${esc(BIO_DATA.SOURCES[b.src].name)} · S${b.sec} <strong>${b.n}</strong></button>`).join("")}
      </div>` : ""}

      <div class="mistakes-toolbar-card">
        <div class="toolbar">
          <div class="input-wrap" style="flex:1 1 240px">
            ${icon("search", 17)}
            <input class="input" id="mistake-search" type="search" placeholder="Search mistakes by keyword…" value="${esc(filters.query)}" aria-label="Search mistakes">
          </div>
          <select class="select sm" id="mistake-source" aria-label="Filter by source" style="max-width:170px">
            <option value="all" ${filters.source === "all" ? "selected" : ""}>All resources</option>
            ${BIO_DATA.SOURCE_ORDER.map(s => `<option value="${s}" ${filters.source === s ? "selected" : ""}>${esc(BIO_DATA.SOURCES[s].name)}</option>`).join("")}
          </select>
          <select class="select sm" id="mistake-section" aria-label="Filter by section" style="max-width:160px">
            <option value="all" ${filters.section === "all" ? "selected" : ""}>All sections</option>
            ${BIO_DATA.ALL_SECTIONS.map(sec => `<option value="${sec}" ${String(filters.section) === String(sec) ? "selected" : ""}>Section ${sec}</option>`).join("")}
          </select>
          <select class="select sm" id="mistake-type" aria-label="Filter by origin" style="max-width:160px">
            <option value="all" ${filters.type === "all" ? "selected" : ""}>All origins</option>
            <option value="practice" ${filters.type === "practice" ? "selected" : ""}>Practice mistakes</option>
            <option value="exam" ${filters.type === "exam" ? "selected" : ""}>Exam mistakes</option>
          </select>
          <div class="filter-chips" role="group" aria-label="Filter by status">
            <button type="button" class="chip ${filters.status === "open" ? "active" : ""}" data-mstatus="open" aria-pressed="${filters.status === "open"}">Unresolved</button>
            <button type="button" class="chip ${filters.status === "resolved" ? "active" : ""}" data-mstatus="resolved" aria-pressed="${filters.status === "resolved"}">Resolved</button>
            <button type="button" class="chip ${filters.status === "all" ? "active" : ""}" data-mstatus="all" aria-pressed="${filters.status === "all"}">All</button>
          </div>
          <span class="toolbar-count" id="mistake-count"></span>
        </div>
      </div>

      <div class="mistake-list" id="mistake-list"></div>

      <div class="card empty-state" id="mistake-empty" style="display:none">
        <div class="empty-icon ${all.length ? "" : "success"}" id="mistake-empty-icon">${icon("checkCircle", 28)}</div>
        <h3 id="mistake-empty-title">No mistakes yet</h3>
        <p id="mistake-empty-text">When you miss a question twice in Practice, or miss one in the Final Exam Simulator, it will appear here for review and retry.</p>
        <div class="btn-group" id="mistake-empty-actions" style="justify-content:center">
          <a class="btn btn-primary" href="#/practice/zama">${icon("target", 16)} Practise Zama</a>
          <a class="btn btn-secondary" href="#/practice/abdulkareem">${icon("target", 16)} Practise Abdulkareem</a>
          <a class="btn btn-secondary" href="#/practice/compilation">${icon("target", 16)} Practise Compilation</a>
        </div>
      </div>
    </div>`;

    main.innerHTML = `<div class="main-inner">${html}</div>`;

    const listEl = document.getElementById("mistake-list");
    const countEl = document.getElementById("mistake-count");
    const emptyEl = document.getElementById("mistake-empty");
    const emptyTitle = document.getElementById("mistake-empty-title");
    const emptyText = document.getElementById("mistake-empty-text");
    const emptyActions = document.getElementById("mistake-empty-actions");
    const emptyIcon = document.getElementById("mistake-empty-icon");
    const retryAllBtn = document.getElementById("retry-all-btn");
    const retryAllCount = document.getElementById("retry-all-count");

    function updateList() {
      const itemsAll = allMistakeRecords();
      const filtered = itemsAll.filter(x => matchesAll(x, filters)).sort((a, b) => {
        if (a.m.resolved !== b.m.resolved) return a.m.resolved ? 1 : -1;
        return (b.m.updatedAt || 0) - (a.m.updatedAt || 0);
      });
      const pool = retryPool();
      retryAllCount.textContent = pool.length;
      retryAllBtn.disabled = pool.length === 0;
      countEl.textContent = `Showing ${filtered.length} of ${itemsAll.length}`;

      if (!filtered.length) {
        listEl.innerHTML = "";
        listEl.classList.add("hidden");
        emptyEl.style.display = "";
        if (!itemsAll.length) {
          emptyIcon.className = "empty-icon success";
          emptyIcon.innerHTML = icon("checkCircle", 28);
          emptyTitle.textContent = "No mistakes yet";
          emptyText.textContent = "When you miss a question twice in Practice, or miss one in the Final Exam Simulator, it will appear here for review and retry.";
          emptyActions.innerHTML = `<a class="btn btn-primary" href="#/practice/zama">${icon("target", 16)} Practise Zama</a><a class="btn btn-secondary" href="#/practice/abdulkareem">${icon("target", 16)} Practise Abdulkareem</a><a class="btn btn-secondary" href="#/practice/compilation">${icon("target", 16)} Practise Compilation</a>`;
        } else {
          emptyIcon.className = "empty-icon warning";
          emptyIcon.innerHTML = icon("filter", 28);
          emptyTitle.textContent = "No mistakes match these filters";
          emptyText.textContent = "Try a different resource, section, status or keyword.";
          emptyActions.innerHTML = `<button type="button" class="btn btn-secondary" id="mistake-clear-filters">${icon("rotateCcw", 15)} Clear filters</button>`;
          const cf = document.getElementById("mistake-clear-filters");
          if (cf) cf.addEventListener("click", clearFilters);
        }
      } else {
        emptyEl.style.display = "none";
        listEl.classList.remove("hidden");
        listEl.innerHTML = filtered.map(mistakeCardHtml).join("");
        listEl.querySelectorAll("[data-retry-qid]").forEach(btn => {
          btn.addEventListener("click", () => openRetry([btn.getAttribute("data-retry-qid")], "single"));
        });
      }
      // Refresh breakdown active states.
      document.querySelectorAll("[data-breakdown-source]").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-breakdown-source") === filters.source && btn.getAttribute("data-breakdown-section") === String(filters.section));
      });
      if (window.Navigation) Navigation.updateSidebar("mistakes");
    }

    function clearFilters() {
      filters.source = "all"; filters.section = "all"; filters.status = "open"; filters.type = "all"; filters.query = "";
      const s = document.getElementById("mistake-search"); if (s) s.value = "";
      const src = document.getElementById("mistake-source"); if (src) src.value = "all";
      const sec = document.getElementById("mistake-section"); if (sec) sec.value = "all";
      const ty = document.getElementById("mistake-type"); if (ty) ty.value = "all";
      document.querySelectorAll("[data-mstatus]").forEach(c => { const on = c.getAttribute("data-mstatus") === "open"; c.classList.toggle("active", on); c.setAttribute("aria-pressed", on ? "true" : "false"); });
      updateList();
    }

    const searchEl = document.getElementById("mistake-search");
    const debounced = Utils.debounce(() => { filters.query = searchEl.value; updateList(); }, 130);
    searchEl.addEventListener("input", debounced);
    document.getElementById("mistake-source").addEventListener("change", (e) => { filters.source = e.target.value; updateList(); });
    document.getElementById("mistake-section").addEventListener("change", (e) => { filters.section = e.target.value; updateList(); });
    document.getElementById("mistake-type").addEventListener("change", (e) => { filters.type = e.target.value; updateList(); });
    document.querySelectorAll("[data-mstatus]").forEach(chip => {
      chip.addEventListener("click", () => {
        filters.status = chip.getAttribute("data-mstatus");
        document.querySelectorAll("[data-mstatus]").forEach(c => { const on = c === chip; c.classList.toggle("active", on); c.setAttribute("aria-pressed", on ? "true" : "false"); });
        updateList();
      });
    });
    document.querySelectorAll("[data-breakdown-source]").forEach(btn => {
      btn.addEventListener("click", () => {
        filters.source = btn.getAttribute("data-breakdown-source");
        filters.section = btn.getAttribute("data-breakdown-section");
        document.getElementById("mistake-source").value = filters.source;
        document.getElementById("mistake-section").value = filters.section;
        updateList();
      });
    });
    retryAllBtn.addEventListener("click", () => {
      const pool = retryPool();
      if (!pool.length) { UI.toast("There are no unresolved mistakes in the current filter.", "info"); return; }
      openRetry(pool, "all");
    });

    // Expose updater for after the retry modal closes (no full re-render needed for list only).
    updateList._refresh = updateList;
    mistakesPageRefresh = () => { updateList(); };
    updateList();
  }

  let mistakesPageRefresh = null;

  /* ------------------------------------------------------------------------
     Retry modal (single / all)
     ------------------------------------------------------------------------ */
  function retryBody() {
    const s = retrySession;
    if (!s) return "";
    const q = BIO_DATA.get(s.queue[s.index]);
    if (!q) return "";
    const m = Store.state.mistakes[q.id] || {};
    const total = s.queue.length;
    const fb = s.feedback;
    const srcCls = srcClsOf(q.source);
    const correctLabel = BIO_DATA.answerLabel(q);
    const correctText = BIO_DATA.answerText(q) || "(blank in source)";
    const isLast = s.index + 1 >= total;

    const header = `<div class="retry-head">
      <div class="meta-row">
        <span class="badge badge-primary">${icon("rotateCcw", 12)} ${s.mode === "all" ? `Retry All · ${s.index + 1} of ${total}` : "Retry Question"}</span>
        <span class="source-pill ${srcCls}"><span class="dot">${esc(BIO_DATA.SOURCES[q.source].initial)}</span>${esc(BIO_DATA.SOURCES[q.source].name)}</span>
        <span class="badge badge-outline">Section ${q.section} · Q ${esc(q.number)}</span>
        ${m.resolved ? `<span class="badge badge-success">${icon("checkCircle", 11)} Previously resolved</span>` : `<span class="badge badge-error">${icon("alertTriangle", 11)} Currently unresolved</span>`}
      </div>
      ${s.mode === "all" ? `<span class="xs muted">Resolved this session: <strong>${s.resolved}</strong> · still unresolved: <strong>${s.wrong}</strong></span>` : ""}
    </div>`;

    const options = BIO_DATA.options(q);
    const hasImages = options.some(o => o.image);
    let optionsHtml;
    if (fb) {
      optionsHtml = `<div class="option-list ${hasImages ? "has-images" : ""}">${options.map(o => {
        const isCorrect = o.label === correctLabel;
        const isWrong = !isCorrect && o.label === fb.selected;
        return `<div class="option-row static ${o.image ? "has-image" : ""} ${isCorrect ? "is-correct" : ""} ${isWrong ? "is-wrong" : ""}">
          <span class="option-letter">${esc(o.label)}</span>${optionTextHtml(o)}
          ${isCorrect ? `<span class="option-mark correct">${icon("checkCircle", 18)}</span>` : isWrong ? `<span class="option-mark wrong">${icon("xCircle", 18)}</span>` : ""}
        </div>`;
      }).join("")}</div>`;
    } else {
      optionsHtml = `<div class="option-list ${hasImages ? "has-images" : ""}" role="radiogroup" aria-label="Answer choices">${options.map(o => {
        const on = s.selected === o.label;
        return `<button type="button" class="option-row option-btn ${o.image ? "has-image" : ""} ${on ? "selected" : ""}" data-retry-option="${esc(o.label)}" role="radio" aria-checked="${on ? "true" : "false"}">
          <span class="option-letter">${esc(o.label)}</span>${optionTextHtml(o)}
        </button>`;
      }).join("")}</div>`;
    }

    let fbHtml = "";
    if (fb) {
      const cls = fb.correct ? "success" : "error";
      fbHtml = `<div class="feedback-box ${cls} retry-feedback" role="status" aria-live="polite">
        <div class="feedback-head">
          <span class="feedback-icon">${icon(fb.correct ? "checkCircle" : "xCircle", 17)}</span>
          <div class="feedback-body">
            <p class="feedback-title">${fb.correct ? "Correct — mistake marked as resolved!" : "Still not corrected — question stays in Mistakes Review"}</p>
            <p class="feedback-text">${fb.correct
              ? `You answered <strong>${esc(correctLabel)} — ${esc(correctText)}</strong> correctly. The mistake is now resolved, and its previous attempt history has been kept.`
              : `Your answer <strong>${esc(fb.selected)} — ${esc(BIO_DATA.optionText(q, fb.selected))}</strong> is not correct. The correct answer is <strong>${esc(correctLabel)} — ${esc(correctText)}</strong>. This incorrect attempt has been added to the history and the question remains unresolved.`}</p>
          </div>
        </div>
        ${q.explanation && q.explanation.trim() ? `<div class="source-box ${srcCls}"><span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span><p>${esc(q.explanation)}</p></div>` : `<div class="source-box note-missing"><span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span><p>No worked explanation is printed in the source for this item — only an answer key.</p></div>`}
        <div class="coach-box"><span class="box-label">${icon("sparkles", 14)} Added study coach explanation</span><p>${esc(q.teaching)}</p></div>
      </div>`;
    } else {
      fbHtml = `<div class="hint-banner" style="border-style:dashed;background:var(--surface-2);border-color:var(--border);margin-top:14px"><span class="hint-icon" style="color:var(--muted)">${icon("info", 17)}</span><div><strong>Answer independently</strong><p>No hints or answers are shown during a retry. A correct answer resolves the mistake; an incorrect answer keeps it unresolved and records the new attempt.</p></div></div>`;
    }

    const footer = fb
      ? `<button type="button" class="btn btn-secondary" id="retry-close-btn">Close</button><button type="button" class="btn btn-primary" id="retry-next-btn">${isLast ? (s.mode === "all" ? "Finish retry" : "Done") : "Next Question"} ${icon("arrowRight", 16)}</button>`
      : `<button type="button" class="btn btn-secondary" id="retry-close-btn">Close</button><button type="button" class="btn btn-primary" id="retry-submit-btn" ${s.selected ? "" : "disabled"}>Submit Answer ${icon("arrowRight", 16)}</button>`;

    return `${header}
      <div class="retry-card">
        <div class="ref-line" style="margin-bottom:10px">${icon("fileText", 13)} ${esc(BIO_DATA.sourceRef(q))}</div>
        <div class="study-question" style="font-family:var(--font-serif);font-weight:600;font-size:1.08rem;line-height:1.55;margin:0 0 2px">${esc(q.question)}</div>
        ${q.image ? `<figure class="q-image-wrap" style="margin:12px 0 4px"><img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Diagram from the original question")}" loading="lazy"></figure>` : ""}
        ${BIO_DATA.tableHtml(q)}
        ${optionsHtml}
        ${fbHtml}
      </div>
      <div class="modal-foot" style="padding:14px 0 0;margin-top:14px;background:transparent">${footer}</div>`;
  }

  function refreshRetryModal() {
    if (!retrySession || !retryModalEl || !document.body.contains(retryModalEl)) return;
    const s = retrySession;
    const title = s.mode === "all" ? "Retry All Mistakes" : "Retry Question";
    const sub = s.mode === "all" ? `Question ${s.index + 1} of ${s.queue.length} · progress is saved after every retry` : "Answer independently — the mistake resolves only when you answer correctly";
    const h = retryModalEl.querySelector(".modal-head h3");
    const p = retryModalEl.querySelector(".modal-head p");
    if (h) h.textContent = title;
    if (p) p.textContent = sub;
    retryModalEl.querySelector(".modal-body").innerHTML = retryBody();
  }

  function openRetry(qids, mode) {
    const queue = qids.filter(id => BIO_DATA.get(id));
    if (!queue.length) return;
    retrySession = { queue, index: 0, selected: null, feedback: null, resolved: 0, wrong: 0, mode };
    UI.openModal({
      title: mode === "all" ? "Retry All Mistakes" : "Retry Question",
      subtitle: mode === "all" ? `Question 1 of ${queue.length} · progress is saved after every retry` : "Answer independently — the mistake resolves only when you answer correctly",
      size: "lg",
      body: retryBody(),
      dismissible: true,
      onMount: (modalEl, close) => {
        retryModalEl = modalEl;
        modalEl.classList.add("retry-modal");
        modalEl.addEventListener("click", (e) => {
          const s = retrySession;
          if (!s) return;
          const opt = e.target.closest("[data-retry-option]");
          if (opt) {
            if (s.feedback) return;
            s.selected = opt.getAttribute("data-retry-option");
            modalEl.querySelectorAll("[data-retry-option]").forEach(b => {
              const on = b.getAttribute("data-retry-option") === s.selected;
              b.classList.toggle("selected", on);
              b.setAttribute("aria-checked", on ? "true" : "false");
            });
            const sub = modalEl.querySelector("#retry-submit-btn");
            if (sub) sub.disabled = false;
            return;
          }
          if (e.target.closest("#retry-submit-btn")) {
            const q = BIO_DATA.get(s.queue[s.index]);
            if (!q || !s.selected || s.feedback) return;
            const correct = s.selected === q.answer;
            if (correct) { Store.recordRetryCorrect(q); s.resolved++; Store.logActivity("practice", `Resolved a mistake on <strong>${esc(BIO_DATA.SOURCES[q.source].name)} · Q ${esc(q.number)}</strong> (Mistakes Review)`, { qid: q.id }); }
            else { Store.recordRetryWrong(q, s.selected); s.wrong++; Store.logActivity("mistake", `Retry still incorrect on <strong>${esc(BIO_DATA.SOURCES[q.source].name)} · Q ${esc(q.number)}</strong> — kept unresolved`, { qid: q.id }); }
            Store.save();
            s.feedback = { correct, selected: s.selected };
            refreshRetryModal();
            return;
          }
          if (e.target.closest("#retry-next-btn")) {
            if (s.index + 1 < s.queue.length) {
              s.index += 1; s.selected = null; s.feedback = null;
              refreshRetryModal();
              const body = modalEl.querySelector(".modal-body"); if (body) body.scrollTop = 0;
            } else {
              const summary = s.mode === "all" ? `Retry session complete: ${s.resolved} resolved, ${s.wrong} still unresolved.` : (s.feedback && s.feedback.correct ? "Mistake resolved." : "Still unresolved — history updated.");
              UI.closeModal();
              UI.toast(summary, s.wrong === 0 ? "success" : "warning");
            }
            return;
          }
          if (e.target.closest("#retry-close-btn")) { close(); }
        });
      },
      onClose: () => {
        retrySession = null; retryModalEl = null;
        // Rebuild the page so summary counts, badges and lists reflect any retry just finished.
        if (location.hash === "#/mistakes") renderMistakesPage();
      }
    });
  }

  window.Mistakes = { render: renderMistakesPage, openRetry };
})();
