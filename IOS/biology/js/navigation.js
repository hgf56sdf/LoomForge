/* ==========================================================================
   navigation.js — theme, sidebar, hash router, global search, shortcuts.
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon } = Utils;

  /* ======================================================================
     Theme
     ====================================================================== */
  const Theme = {
    init() {
      const saved = Store.state.theme;
      const sys = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
      const theme = (saved === "light" || saved === "dark") ? saved : sys;
      if (!saved) { Store.state.theme = theme; Store.save(); }
      this.apply(theme, false);
      const btn = document.getElementById("theme-toggle");
      if (btn) btn.addEventListener("click", () => Theme.toggle());
    },
    apply(theme, animate = true) {
      const root = document.documentElement;
      if (animate) {
        root.classList.add("theme-switching");
        window.setTimeout(() => root.classList.remove("theme-switching"), 340);
      }
      root.setAttribute("data-theme", theme);
      const btn = document.getElementById("theme-toggle");
      if (btn) {
        btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
        btn.setAttribute("title", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      }
    },
    toggle() {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = cur === "dark" ? "light" : "dark";
      Store.state.theme = next; Store.save();
      this.apply(next, true);
      UI.toast(`${next === "dark" ? "Dark" : "Light"} theme enabled.`, "info", 1800);
    }
  };

  /* ======================================================================
     Sidebar
     ====================================================================== */
  const NAV_SECTIONS = [
    { label: "Overview", items: [{ key: "home", href: "#/home", label: "Dashboard", icon: "home" }] },
    { label: "Learn", items: [
      { key: "learn-zama", href: "#/learn/zama", label: "Learn Zama", icon: "bookOpen" },
      { key: "learn-abdulkareem", href: "#/learn/abdulkareem", label: "Learn Abdulkareem", icon: "bookOpen" },
      { key: "learn-compilation", href: "#/learn/compilation", label: "Learn Compilation", icon: "bookOpen" }
    ] },
    { label: "Practice", items: [
      { key: "practice-zama", href: "#/practice/zama", label: "Practise Zama", icon: "target" },
      { key: "practice-abdulkareem", href: "#/practice/abdulkareem", label: "Practise Abdulkareem", icon: "target" },
      { key: "practice-compilation", href: "#/practice/compilation", label: "Practise Compilation", icon: "target" },
      { key: "exam", href: "#/exam", label: "Final Exam Simulator", icon: "clipboardCheck" }
    ] },
    { label: "Review & tools", items: [
      { key: "mistakes", href: "#/mistakes", label: "Mistakes Review", icon: "flag", badge: "mistakes" },
      { key: "progress", href: "#/progress", label: "My Progress", icon: "barChart" },
      { key: "downloads", href: "#/downloads", label: "Downloads & PDFs", icon: "download" }
    ] }
  ];

  function renderSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;
    sidebar.innerHTML = `
      <div class="brand" style="padding-bottom:6px">
        <a class="brand" href="#/home" style="padding:0;flex:1;min-width:0" aria-label="BioFinal dashboard">
          <span class="brand-mark">${icon("dna", 24)}</span>
          <span class="brand-text"><span class="brand-name">Bio<em>Final</em></span><span class="brand-sub">Biology exam studio</span></span>
        </a>
        <button type="button" class="icon-btn sidebar-close" id="sidebar-close-btn" aria-label="Close navigation">${icon("x", 18)}</button>
      </div>
      <nav class="side-nav" id="side-nav" aria-label="Main navigation">
        ${NAV_SECTIONS.map(sec => `<div class="nav-section-label">${esc(sec.label)}</div>${sec.items.map(it => `<a class="nav-link" href="${it.href}" data-nav-key="${it.key}"><span class="nav-icon">${icon(it.icon, 19)}</span><span class="nav-label">${esc(it.label)}</span>${it.badge === "mistakes" ? `<span class="nav-dot hidden" id="nav-mistakes-dot" aria-label="Unresolved mistakes"></span><span class="nav-count" id="nav-mistakes-count">0</span>` : ""}</a>`).join("")}`).join("")}
      </nav>
      <div class="sidebar-footer">
        <div class="side-progress">
          <div class="side-progress-top"><span class="side-progress-title">Overall completion</span><span class="side-progress-value" id="side-overall-pct">0%</span></div>
          <div class="progress"><div class="progress-bar" id="side-overall-bar" style="width:0%"></div></div>
          <div class="side-progress-note" id="side-overall-note">Saved privately in this browser.</div>
        </div>
        <div class="sidebar-foot-links">
          <button type="button" data-open-shortcuts>${icon("compass", 14)} Keyboard shortcuts</button>
        </div>
      </div>`;
    document.getElementById("sidebar-close-btn").addEventListener("click", () => setSidebar(false));
    sidebar.querySelectorAll(".nav-link").forEach(a => a.addEventListener("click", () => setSidebar(false)));
  }

  function updateSidebar(activeKey) {
    document.querySelectorAll(".nav-link").forEach(a => {
      const on = a.getAttribute("data-nav-key") === activeKey;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const st = Progress.computeStats();
    const pctVal = Math.round(st.overall.completionPct);
    const pctEl = document.getElementById("side-overall-pct");
    const barEl = document.getElementById("side-overall-bar");
    const noteEl = document.getElementById("side-overall-note");
    if (pctEl) pctEl.textContent = pctVal + "%";
    if (barEl) barEl.style.width = pctVal + "%";
    if (noteEl) noteEl.textContent = `${st.overall.completed} of ${st.overall.total} questions completed · ${st.overall.studied} studied · ${st.overall.mastered} mastered`;
    const unresolved = st.overall.unresolved;
    const countEl = document.getElementById("nav-mistakes-count");
    const dotEl = document.getElementById("nav-mistakes-dot");
    if (countEl) countEl.textContent = unresolved;
    if (dotEl) dotEl.classList.toggle("hidden", unresolved === 0);
  }

  function setSidebar(open) {
    document.body.classList.toggle("sidebar-open", !!open);
    const btn = document.getElementById("menu-toggle");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      const first = document.querySelector("#sidebar .nav-link");
      if (first) setTimeout(() => { try { first.focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 60);
    }
  }

  /* ======================================================================
     Global search
     ====================================================================== */
  function searchResultHtml(q, query) {
    const cls = BIO_DATA.SOURCES[q.source].accentClass;
    return `<button type="button" class="search-result-item" data-search-qid="${esc(q.id)}">
      <span class="search-result-num">${esc(q.number)}</span>
      <span class="search-result-body">
        <span class="search-result-q">${Utils.highlight(q.question, query)}</span>
        <span class="search-result-meta">
          <span class="source-pill ${cls}"><span class="dot">${esc(BIO_DATA.SOURCES[q.source].initial)}</span>${esc(BIO_DATA.SOURCES[q.source].name)}</span>
          <span class="badge badge-outline">Section ${q.section}</span>
          <span class="badge ${q.kind === "try" ? "badge-try" : "badge-neutral"}">${esc(BIO_DATA.kindLabel(q))}</span>
          ${q.flags && q.flags.length ? `<span class="badge badge-warning">Source note</span>` : ""}
        </span>
      </span>
      <span class="q-row-chevron">${icon("chevronRight", 17)}</span>
    </button>`;
  }

  function openSearch(initialQuery = "") {
    const state = { query: initialQuery || "", source: "all", section: "all" };
    const body = `
      <div class="search-input-row">${icon("search", 19)}
        <input type="search" id="global-search-input" placeholder="Search all ${BIO_DATA.all.length} questions by keyword…" value="${esc(state.query)}" aria-label="Search questions by keyword" autocomplete="off" data-autofocus>
      </div>
      <div class="search-filters">
        <select class="select sm" id="global-search-source" aria-label="Filter search by source">
          <option value="all">All resources</option>
          ${BIO_DATA.SOURCE_ORDER.map(s => `<option value="${s}">${esc(BIO_DATA.SOURCES[s].name)}</option>`).join("")}
        </select>
        <select class="select sm" id="global-search-section" aria-label="Filter search by section">
          <option value="all">All sections</option>
        </select>
        <span class="xs muted" style="align-self:center;margin-left:auto">Question text, choices &amp; explanations</span>
      </div>
      <div class="search-meta"><span id="global-search-count"></span><span>Press <span class="kbd">Esc</span> to close</span></div>
      <div class="search-results" id="global-search-results"></div>`;

    UI.openModal({
      title: "Search questions",
      subtitle: "Find any Zama, Abdulkareem or Compilation question by keyword, resource and section.",
      size: "lg",
      body,
      onMount: (modalEl, close) => {
        const input = modalEl.querySelector("#global-search-input");
        const srcSel = modalEl.querySelector("#global-search-source");
        const secSel = modalEl.querySelector("#global-search-section");
        const resultsEl = modalEl.querySelector("#global-search-results");
        const countEl = modalEl.querySelector("#global-search-count");

        function fillSections() {
          const src = srcSel.value;
          const secs = src === "all" ? BIO_DATA.ALL_SECTIONS.slice() : BIO_DATA.sectionsFor(src);
          const prev = state.section;
          secSel.innerHTML = `<option value="all">All sections</option>` + secs.map(sec => {
            const label = src === "all" ? `Section ${sec}` : `Section ${sec} · ${esc(BIO_DATA.sectionTitle(src, sec))}`;
            return `<option value="${sec}">${label}</option>`;
          }).join("");
          if (prev !== "all" && secs.includes(Number(prev))) secSel.value = prev;
          else { state.section = "all"; secSel.value = "all"; }
        }
        fillSections();

        function renderResults() {
          const hasCriteria = state.query.trim() || state.source !== "all" || state.section !== "all";
          if (!hasCriteria) {
            countEl.textContent = "Start typing or choose a filter";
            resultsEl.innerHTML = `<div class="empty-state compact"><div class="empty-icon">${icon("search", 26)}</div><h3>What do you want to look up?</h3><p>Try a term like “chitin”, “blastula”, “tsetse fly”, “Jacobson” or “keratin”. You can narrow by resource and section above.</p></div>`;
            return;
          }
          const list = BIO_DATA.search(state.query, { source: state.source, section: state.section, allowEmpty: true });
          countEl.textContent = list.length ? `${list.length} matching question${list.length === 1 ? "" : "s"}${BIO_DATA.search(state.query, { source: state.source, section: state.section, allowEmpty: true }).length >= 60 ? " (showing the first 60)" : ""}` : "No matches";
          if (!list.length) {
            resultsEl.innerHTML = `<div class="empty-state compact"><div class="empty-icon warning">${icon("search", 26)}</div><h3>No questions match “${esc(state.query)}”</h3><p>Check the spelling or widen the filters. Try a shorter keyword.</p></div>`;
            return;
          }
          resultsEl.innerHTML = list.map(q => searchResultHtml(q, state.query)).join("");
        }

        const debounced = Utils.debounce(renderResults, 90);
        input.addEventListener("input", () => { state.query = input.value; debounced(); });
        srcSel.addEventListener("change", () => { state.source = srcSel.value; fillSections(); renderResults(); });
        secSel.addEventListener("change", () => { state.section = secSel.value; renderResults(); });
        resultsEl.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-search-qid]");
          if (!btn) return;
          const q = BIO_DATA.get(btn.getAttribute("data-search-qid"));
          if (!q) return;
          close();
          Router.go(`#/learn/${q.source}/${q.section}/${encodeURIComponent(q.id)}/1`);
        });
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            const first = resultsEl.querySelector("[data-search-qid]");
            if (first) { e.preventDefault(); first.click(); }
          }
        });
        renderResults();
      }
    });
  }

  function showShortcuts() {
    UI.openModal({
      title: "Keyboard shortcuts",
      subtitle: "Work through questions without reaching for the mouse.",
      size: "md",
      body: `<div class="stack-16">
        <div><h4 style="margin-bottom:8px">${icon("compass", 16)} Anywhere</h4>
          <div class="stack-8">
            <div class="flex items-center justify-between gap-12"><span class="small">Search questions</span><span class="nowrap"><span class="kbd">/</span> or <span class="kbd">Ctrl</span>+<span class="kbd">K</span></span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Show this shortcut list</span><span class="kbd">?</span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Close a dialog</span><span class="kbd">Esc</span></div>
          </div>
        </div>
        <hr class="divider" style="margin:4px 0">
        <div><h4 style="margin-bottom:8px">${icon("bookOpen", 16)} Learn (three stages)</h4>
          <div class="stack-8">
            <div class="flex items-center justify-between gap-12"><span class="small">Show answer / go to next stage</span><span class="kbd">→</span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Previous / next question (Stage 3)</span><span class="nowrap"><span class="kbd">←</span> <span class="kbd">→</span></span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Mark as understood (Stage 3)</span><span class="kbd">U</span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Mark for review (Stage 3)</span><span class="kbd">R</span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Return to section</span><span class="kbd">Esc</span></div>
          </div>
        </div>
        <hr class="divider" style="margin:4px 0">
        <div><h4 style="margin-bottom:8px">${icon("target", 16)} Practice &amp; Final Exam</h4>
          <div class="stack-8">
            <div class="flex items-center justify-between gap-12"><span class="small">Select an answer option</span><span class="nowrap"><span class="kbd">1</span>–<span class="kbd">4</span></span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Practice: submit / next question</span><span class="kbd">Enter</span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Practice: end session</span><span class="kbd">Esc</span></div>
            <div class="flex items-center justify-between gap-12"><span class="small">Exam: previous / next question</span><span class="nowrap"><span class="kbd">←</span> <span class="kbd">→</span></span></div>
          </div>
        </div>
      </div>`
    });
  }

  /* ======================================================================
     Router
     ====================================================================== */
  let current = { name: "home", key: "home" };
  let renderToken = 0;

  function go(hash) {
    if (location.hash === hash) { navigate(); return; }
    location.hash = hash;
  }
  function replace(hash) {
    if (location.hash === hash) { navigate(); return; }
    history.replaceState(null, "", hash);
    navigate();
  }

  function parseHash() {
    const raw = (location.hash || "#/home").replace(/^#\/?/, "");
    const clean = raw.split("?")[0];
    let seg;
    try { seg = clean.split("/").filter(Boolean).map(decodeURIComponent); }
    catch (e) { seg = clean.split("/").filter(Boolean); }
    return seg;
  }

  function pageMeta(title, kicker, key) {
    const tEl = document.getElementById("page-title");
    const kEl = document.getElementById("page-kicker");
    if (tEl) tEl.textContent = title;
    if (kEl) kEl.textContent = kicker;
    document.title = `${title} · BioFinal`;
    updateSidebar(key);
  }

  function notFound() {
    pageMeta("Page not found", "404", "");
    document.getElementById("main").innerHTML = `<div class="main-inner"><div class="card notfound page-enter">
      <div class="empty-icon warning" style="margin:0 auto 14px">${icon("compass", 28)}</div>
      <h2>We couldn't find that page</h2>
      <p class="muted">The link may be outdated, or the session it points to has been cleared. Use one of the buttons below to get back on track.</p>
      <div class="btn-group" style="justify-content:center;margin-top:14px">
        <a class="btn btn-primary" href="#/home">${icon("home", 16)} Dashboard</a>
        <button type="button" class="btn btn-secondary" data-open-search>${icon("search", 16)} Search questions</button>
      </div>
    </div></div>`;
    const btn = document.querySelector("[data-open-search]");
    if (btn) btn.addEventListener("click", () => openSearch());
  }

  function navigate() {
    renderToken++;
    // Close any modal (search, retry, confirm) that was left open by a hash change.
    if (document.querySelector(".modal-backdrop")) UI.closeModal();
    // Leaving a live question/session clears its keyboard hooks.
    if (window.Learning) Learning.clearActive();
    if (window.Practice) Practice.clearActive();
    if (window.Exam) Exam.clearActive();
    setSidebar(false);

    const seg = parseHash();
    const a = seg[0] || "home";
    const main = document.getElementById("main");

    // Defaults for bare routes.
    if (a === "learn" && seg.length === 1) return replace("#/learn/zama");
    if (a === "practice" && seg.length === 1) return replace("#/practice/zama");

    if (a === "home" || seg.length === 0) {
      pageMeta("Dashboard", "Overview · Biology Final Exam Studio", "home");
      if (window.Progress) Progress.renderHome();
      window.scrollTo(0, 0);
      return;
    }

    if (a === "learn") {
      const source = seg[1];
      const meta = BIO_DATA.SOURCES[source];
      if (!meta) return notFound();
      if (seg.length === 2) {
        pageMeta(`Learn ${meta.name}`, "Study mode · three-stage learning", `learn-${source}`);
        Learning.renderLanding(source);
      } else if (seg.length === 3) {
        const section = Number(seg[2]);
        if (!BIO_DATA.sectionsFor(source).includes(section) || !BIO_DATA.bySection(source, section).length) return notFound();
        pageMeta(`Section ${section} · ${BIO_DATA.sectionTitle(source, section)}`, `Learn ${meta.name} · Question list`, `learn-${source}`);
        Learning.renderSection(source, section);
      } else if (seg.length >= 5) {
        const q = BIO_DATA.get(seg[3]);
        const stage = Number(seg[4]) || 1;
        if (!q || q.source !== source || Number(q.section) !== Number(seg[2])) return notFound();
        pageMeta(`Question ${q.number}`, `Learn ${meta.name} · Section ${q.section}`, `learn-${source}`);
        Learning.renderQuestion(source, Number(seg[2]), seg[3], stage);
      } else return notFound();
      window.scrollTo(0, 0);
      return;
    }

    if (a === "practice") {
      const source = seg[1];
      const meta = BIO_DATA.SOURCES[source];
      if (!meta) return notFound();
      const sub = seg[2] || "";
      if (!sub) {
        pageMeta(`Practise ${meta.name}`, "Practice mode · questions from one resource only", `practice-${source}`);
        Practice.renderLanding(source);
      } else if (sub === "session") {
        pageMeta(`${meta.name} practice`, "Practice in progress · auto-saved", `practice-${source}`);
        Practice.renderSession(source);
      } else if (sub === "summary") {
        pageMeta(`${meta.name} practice summary`, "Practice results", `practice-${source}`);
        Practice.renderSummary(source);
      } else return notFound();
      window.scrollTo(0, 0);
      return;
    }

    if (a === "exam") {
      if (seg.length === 1) {
        pageMeta("Final Exam Simulator", "Exam mode · mixed final rehearsal", "exam");
        Exam.renderSetup();
      } else if (seg[1] === "session" && seg.length === 2) {
        pageMeta("Exam in progress", "Final Exam Simulator · auto-saved", "exam");
        Exam.renderSession();
      } else if (seg[1] === "results" && seg[2]) {
        pageMeta("Exam results", "Final Exam Simulator · score & review", "exam");
        Exam.renderResults(seg[2]);
      } else return notFound();
      window.scrollTo(0, 0);
      return;
    }

    if (a === "mistakes" && seg.length === 1) {
      pageMeta("Mistakes Review", "Review & retry · practice and exam mistakes", "mistakes");
      Mistakes.render();
      window.scrollTo(0, 0);
      return;
    }

    if (a === "progress" && seg.length === 1) {
      pageMeta("My Progress", "Analytics · saved on this device", "progress");
      Progress.renderProgressPage();
      window.scrollTo(0, 0);
      return;
    }

    if (a === "downloads" && seg.length === 1) {
      pageMeta("Downloads & PDFs", "Study materials · printable packs", "downloads");
      Downloads.render();
      window.scrollTo(0, 0);
      return;
    }

    return notFound();
  }

  function bindGlobal() {
    window.addEventListener("hashchange", navigate);

    const menuBtn = document.getElementById("menu-toggle");
    if (menuBtn) menuBtn.addEventListener("click", () => {
      setSidebar(!document.body.classList.contains("sidebar-open"));
    });
    const overlay = document.getElementById("sidebar-overlay");
    if (overlay) overlay.addEventListener("click", () => setSidebar(false));

    const searchTriggers = [document.getElementById("search-trigger")];
    searchTriggers.forEach(btn => { if (btn) btn.addEventListener("click", () => openSearch()); });

    // Static icons inside the top bar.
    const searchBtn = document.getElementById("search-trigger");
    if (searchBtn) {
      searchBtn.innerHTML = `${icon("search", 17)}<span>Search questions…</span><kbd class="kbd">/</kbd>`;
    }
    if (menuBtn) menuBtn.innerHTML = icon("menu", 19);
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.innerHTML = `<span class="icon-moon">${icon("moon", 19)}</span><span class="icon-sun">${icon("sun", 19)}</span>`;

    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open-search]");
      if (t) { e.preventDefault(); openSearch(); }
      const sc = e.target.closest("[data-open-shortcuts]");
      if (sc) { e.preventDefault(); showShortcuts(); }
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
      const modalOpen = !!document.querySelector(".modal-backdrop");
      if ((e.key === "/" && !typing && !modalOpen && !e.ctrlKey && !e.metaKey && !e.altKey) ||
          ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault(); openSearch(); return;
      }
      if (e.key === "?" && !typing && !modalOpen && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault(); showShortcuts();
      }
      if (e.key === "Escape" && document.body.classList.contains("sidebar-open")) {
        setSidebar(false);
      }
    });
  }

  window.Theme = Theme;
  window.Router = {
    go, replace, navigate, parseHash, openSearch, showShortcuts, notFound,
    get current() { return current; }
  };
  window.Navigation = { renderSidebar, bindGlobal, updateSidebar, Theme };
})();
