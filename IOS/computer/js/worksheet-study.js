/* ==========================================================================
   worksheet-study.js — Worksheet Study Mode
   Learn all 26 answer parts of Worksheet 2: reveal answer, explanation,
   keywords, why, memory tip, mark learned / difficult, filters & shuffle.
   ========================================================================== */
(function () {
  window.Views = window.Views || {};

  const state = {
    ready: false,
    filter: "all",        /* all | unlearned | difficult */
    shuffle: false,
    order: [],            /* ids in current filtered/shuffled order */
    index: 0,
    revealed: false
  };
  let viewEl = null;

  const allItems = questionBank.worksheet;
  const byId = {};
  allItems.forEach(function (q) { byId[q.id] = q; });

  const groupMeta = [
    { category: "tf", label: "First Question · True / False" },
    { category: "complete", label: "Second Question · Complete" },
    { category: "code", label: "Third Question · Write code" },
    { category: "match", label: "Fourth Question · Matching" }
  ];

  function getPool() {
    let items = allItems.slice();
    if (state.filter === "unlearned") items = items.filter(function (q) { return !Progress.isLearned(q.id); });
    else if (state.filter === "difficult") items = items.filter(function (q) { return Progress.isDifficult(q.id); });
    return items;
  }

  function rebuild(preserveId) {
    const items = getPool();
    if (state.shuffle) {
      /* keep the preserved item first so the learner does not lose their place after marking */
      const shuffled = App.shuffle(items);
      state.order = shuffled.map(function (q) { return q.id; });
    } else {
      state.order = items.map(function (q) { return q.id; });
    }
    if (preserveId) {
      const idx = state.order.indexOf(preserveId);
      state.index = idx >= 0 ? idx : Math.max(0, Math.min(state.index, state.order.length - 1));
    } else {
      state.index = 0;
    }
  }

  function currentItem() {
    if (!state.order.length) return null;
    if (state.index < 0) state.index = 0;
    if (state.index >= state.order.length) state.index = state.order.length - 1;
    return byId[state.order[state.index]] || null;
  }

  function ensureReady() {
    if (state.ready) return;
    state.ready = true;
    rebuild(null);
  }

  function formatPrompt(text) {
    return App.esc(text).replace(/_{4,}/g, '<span class="blank-line" aria-label="blank"></span>');
  }

  function answerHtml(q) {
    if (q.category === "code") {
      return App.codeBlock(q.originalAnswer, { title: "original_worksheet_answer.py", ariaLabel: "Original worksheet answer" });
    }
    if (q.category === "tf") {
      return '<div class="oa-content">' + (q.answer ? "True (✓)" : "False (✗)") + '</div><p class="oa-hint">Original worksheet mark: ' + App.esc(q.originalAnswer) + "</p>";
    }
    if (q.category === "complete") {
      return '<div class="oa-content text-answer">' + App.esc(q.originalAnswer) + '</div><p class="oa-hint">Word bank for this question: ( == – turtle – import – input( ) – % – if – list )</p>';
    }
    if (q.category === "match") {
      return '<div class="oa-content">' + App.esc(q.letter) + " — " + App.esc(q.rightLetter) + ". " + App.esc(q.right) + '</div><p class="oa-hint">Column A: ' + App.esc(q.left) + " &nbsp;→&nbsp; answer letter: " + App.esc(q.letter) + "</p>";
    }
    return '<div class="oa-content">' + App.esc(q.originalAnswer) + "</div>";
  }

  function difficultyChip(difficulty) {
    const cls = difficulty === "Easy" ? "chip-success" : difficulty === "Medium" ? "chip-warning" : "chip-danger";
    return '<span class="chip ' + cls + '">' + App.esc(difficulty) + "</span>";
  }

  function buildQmap() {
    return groupMeta.map(function (g) {
      const items = allItems.filter(function (q) { return q.category === g.category; });
      const buttons = items.map(function (q) {
        const globalIdx = allItems.indexOf(q);
        const current = state.order[state.index] === q.id;
        const cls = ["qmap-btn"];
        if (Progress.isLearned(q.id)) cls.push("learned");
        if (Progress.isDifficult(q.id)) cls.push("difficult");
        if (current) cls.push("current");
        return '<button type="button" class="' + cls.join(" ") + '" data-jump="' + q.id + '" title="' + App.esc(q.prompt.slice(0, 70)) + '" aria-label="Go to question ' + (globalIdx + 1) + '">' + (globalIdx + 1) + "</button>";
      }).join("");
      return '<div class="qmap-group-label">' + App.esc(g.label) + '</div><div class="qmap-grid">' + buttons + "</div>";
    }).join("");
  }

  function emptyStateHtml() {
    let title = "Nothing to review here yet";
    let text = "Try another filter or show all questions.";
    if (state.filter === "unlearned") { title = "Every question is learned!"; text = "You have marked all worksheet questions as learned. Solve them in Worksheet Solve to prove you know them."; }
    if (state.filter === "difficult") { title = "No difficult questions marked"; text = "While studying, click “Mark difficult” on any question you want to review again. It will appear here."; }
    return '<div class="card study-card"><div class="empty-state" style="border:none;background:transparent;padding:40px 10px"><div class="empty-icon">' + App.icon(state.filter === "unlearned" ? "trophy" : "star", 26) + '</div><h3>' + App.esc(title) + "</h3><p>" + App.esc(text) + '</p><div class="flex flex-wrap gap-8 justify-center"><button type="button" class="btn btn-primary" data-show-all>' + App.icon("list", 15) + ' Show all questions</button><button type="button" class="btn btn-secondary" data-goto="worksheet-solve">' + App.icon("edit", 15) + " Open Worksheet Solve</button></div></div></div>";
  }

  function renderView() {
    if (!viewEl) return;
    ensureReady();
    const m = Progress.getMetrics();
    const total = allItems.length;
    const unlearnedCount = allItems.filter(function (q) { return !Progress.isLearned(q.id); }).length;
    const difficultCount = allItems.filter(function (q) { return Progress.isDifficult(q.id); }).length;
    const q = currentItem();
    const filterCount = state.order.length;
    const pos = q ? state.index + 1 : 0;

    const filterBtns =
      '<button type="button" class="seg-btn ' + (state.filter === "all" ? "active" : "") + '" data-filter="all">All <span class="count">' + total + "</span></button>" +
      '<button type="button" class="seg-btn ' + (state.filter === "unlearned" ? "active" : "") + '" data-filter="unlearned">Not learned <span class="count">' + unlearnedCount + "</span></button>" +
      '<button type="button" class="seg-btn ' + (state.filter === "difficult" ? "active" : "") + '" data-filter="difficult">Difficult <span class="count">' + difficultCount + "</span></button>";

    let cardHtml = "";
    if (!q) {
      cardHtml = emptyStateHtml();
    } else {
      const learned = Progress.isLearned(q.id);
      const difficult = Progress.isDifficult(q.id);
      cardHtml =
        '<div class="card study-card">' +
          '<div class="study-card-top">' +
            '<div class="study-tags">' +
              '<span class="chip chip-primary">' + App.esc(q.categoryLabel) + "</span>" +
              '<span class="chip chip-muted">Item ' + q.number + "</span>" +
              difficultyChip(q.difficulty) +
              (q.relatedCodeId ? '<span class="chip chip-info">' + App.icon("code", 12) + " Related: Code " + App.esc(String(q.relatedCodeId).replace("pc-", "")) + "</span>" : "") +
            "</div>" +
            '<span class="qcounter">Question ' + pos + " of " + filterCount + "</span>" +
          "</div>" +
          '<p class="q-category">' + App.icon(q.category === "tf" ? "check-circle" : q.category === "complete" ? "edit" : q.category === "code" ? "code" : "layers", 14) + " " + App.esc(q.categoryLabel) + ' <span class="dot-sep">·</span> <span>Worksheet 2, item ' + q.number + "</span></p>" +
          '<h2 class="qtext">' + formatPrompt(q.prompt) + "</h2>" +

          (state.revealed
            ? '<div class="answer-panel">' +
                '<div class="original-answer">' +
                  '<div class="oa-label">' + App.icon("check-circle", 14) + " Original answer · from Worksheet 2 — Answer.pdf</div>" +
                  answerHtml(q) +
                "</div>" +
                '<div class="tutor-block">' +
                  '<div class="tutor-label">' + App.icon("lightbulb", 14) + " Tutor explanation · simple language</div>" +
                  "<p>" + App.esc(q.explanation) + "</p>" +
                  (q.keywords && q.keywords.length ? '<div class="keyword-row"><span class="tiny muted strong" style="align-self:center;margin-right:2px">Keywords:</span>' + q.keywords.map(function (k) { return '<span class="kw-chip">' + App.esc(k) + "</span>"; }).join("") + "</div>" : "") +
                "</div>" +
                '<div class="tutor-block">' +
                  '<div class="tutor-label">' + App.icon("info", 14) + " Why this answer is correct</div>" +
                  "<p>" + App.esc(q.why) + "</p>" +
                "</div>" +
                '<div class="tip-box">' + App.icon("sparkles", 17) + '<div><span class="tip-label">Memory tip</span>' + App.esc(q.tip) + "</div></div>" +
              "</div>"
            : '<div class="callout callout-info" style="margin-top:4px">' + App.icon("eye", 17) + '<div><p class="callout-title">Try to answer first</p><p>Say the answer out loud or write it down, then reveal the original answer and check yourself.</p></div></div>') +

          '<div class="study-actions">' +
            '<div class="reveal-wrap">' +
              (state.revealed
                ? '<button type="button" class="btn btn-secondary" data-hide-answer>' + App.icon("eye-off", 16) + " Hide answer</button>"
                : '<button type="button" class="btn btn-primary" data-show-answer>' + App.icon("eye", 16) + " Show answer</button>") +
              '<button type="button" class="btn btn-learned ' + (learned ? "active" : "btn-secondary") + '" data-toggle-learned aria-pressed="' + learned + '">' + App.icon(learned ? "check-circle" : "circle", 16) + " " + (learned ? "Learned" : "Mark as learned") + "</button>" +
              '<button type="button" class="btn btn-difficult ' + (difficult ? "active" : "btn-secondary") + '" data-toggle-difficult aria-pressed="' + difficult + '">' + App.icon("star", 16) + " " + (difficult ? "Difficult" : "Mark difficult") + "</button>" +
            "</div>" +
            '<div class="study-nav">' +
              '<button type="button" class="btn btn-outline" data-prev ' + (state.index <= 0 ? "disabled" : "") + ">" + App.icon("arrow-left", 16) + " Previous</button>" +
              '<button type="button" class="btn btn-outline" data-next ' + (state.index >= filterCount - 1 ? "disabled" : "") + ">Next " + App.icon("arrow-right", 16) + "</button>" +
            "</div>" +
          "</div>" +
        "</div>";
    }

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><span class="eyebrow">' + App.icon("book", 14) + ' Theory · Stage 1 of 2</span><h2 class="page-title">Worksheet Study</h2><p class="page-sub">Learn every question from <strong>worksheet no 2 – Answer.pdf</strong> first. The green box always shows the teacher\'s original answer; everything in the blue tutor sections is extra help written for this site.</p></div>' +
        '<div class="flex flex-wrap gap-8"><span class="chip chip-muted">10 True / False</span><span class="chip chip-muted">7 Complete</span><span class="chip chip-muted">4 Code lines</span><span class="chip chip-muted">5 Matching pairs</span></div>' +
      "</div>" +
      '<div class="study-toolbar">' +
        '<div class="segmented" role="group" aria-label="Filter questions">' + filterBtns + "</div>" +
        '<button type="button" class="btn btn-sm ' + (state.shuffle ? "btn-primary" : "btn-secondary") + '" data-toggle-shuffle aria-pressed="' + state.shuffle + '">' + App.icon("shuffle", 15) + " Shuffle: " + (state.shuffle ? "On" : "Off") + "</button>" +
      "</div>" +
      '<div class="study-progress-row"><span class="strong" style="color:var(--text)">Worksheet progress</span><div class="progress"><div class="progress-bar" style="width:' + m.studyPct + '%"></div></div><span>' + m.learnedCount + " / " + total + " learned · " + Math.round(m.studyPct) + "%</span></div>" +
      '<div class="ws-layout">' +
        '<div class="ws-main">' + cardHtml + "</div>" +
        '<aside class="ws-side">' +
          '<div class="card qmap-card"><div class="qmap-title"><span>' + App.icon("grid", 16) + ' Question map</span><span class="tiny muted">' + total + " items</span></div>" + buildQmap() +
            '<div class="qmap-legend"><span><i class="legend-dot green"></i>Learned</span><span><i class="legend-dot amber"></i>Difficult</span><span><i class="legend-dot indigo"></i>Current</span></div>' +
          "</div>" +
          '<div class="side-note"><strong>How to use Study Mode</strong>1. Read the question and try to recall the answer.<br>2. Click <em>Show answer</em> and compare with the original.<br>3. Read the tutor explanation and memory tip.<br>4. Click <em>Mark as learned</em>. Star it as <em>Difficult</em> if you want to review it again.</div>' +
          '<div class="side-note"><strong>Original vs. explanation</strong>The green “Original answer” box is copied from your teacher\'s answer PDF. The blue tutor blocks are study helpers added by this site — they never replace the original answer.</div>' +
        "</aside>" +
      "</div>";

    bindEvents();
  }

  function bindEvents() {
    if (!viewEl) return;
    viewEl.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.filter = btn.getAttribute("data-filter");
        state.revealed = false;
        rebuild(null);
        renderView();
      });
    });
    const showAll = viewEl.querySelector("[data-show-all]");
    if (showAll) showAll.addEventListener("click", function () {
      state.filter = "all";
      state.revealed = false;
      rebuild(null);
      renderView();
    });
    const shuffleBtn = viewEl.querySelector("[data-toggle-shuffle]");
    if (shuffleBtn) shuffleBtn.addEventListener("click", function () {
      state.shuffle = !state.shuffle;
      state.revealed = false;
      rebuild(null);
      renderView();
    });
    const showBtn = viewEl.querySelector("[data-show-answer]");
    if (showBtn) showBtn.addEventListener("click", function () {
      state.revealed = true;
      renderView();
    });
    const hideBtn = viewEl.querySelector("[data-hide-answer]");
    if (hideBtn) hideBtn.addEventListener("click", function () {
      state.revealed = false;
      renderView();
    });
    const prevBtn = viewEl.querySelector("[data-prev]");
    if (prevBtn) prevBtn.addEventListener("click", function () {
      if (state.index > 0) { state.index--; state.revealed = false; renderView(); }
    });
    const nextBtn = viewEl.querySelector("[data-next]");
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (state.index < state.order.length - 1) { state.index++; state.revealed = false; renderView(); }
    });
    const learnedBtn = viewEl.querySelector("[data-toggle-learned]");
    if (learnedBtn) learnedBtn.addEventListener("click", function () {
      const q = currentItem();
      if (!q) return;
      const wasLearned = Progress.isLearned(q.id);
      Progress.setLearned(q.id, !wasLearned);
      if (!wasLearned) App.toast("Marked as learned. Keep going!", "success", 1800);
      if (!wasLearned && state.filter === "unlearned") {
        state.order.splice(state.index, 1);
        if (state.index >= state.order.length) state.index = Math.max(0, state.order.length - 1);
        state.revealed = false;
      }
      renderView();
    });
    const difficultBtn = viewEl.querySelector("[data-toggle-difficult]");
    if (difficultBtn) difficultBtn.addEventListener("click", function () {
      const q = currentItem();
      if (!q) return;
      const wasDifficult = Progress.isDifficult(q.id);
      Progress.setDifficult(q.id, !wasDifficult);
      App.toast(!wasDifficult ? "Marked as difficult — find it in the Difficult filter." : "Removed from difficult questions.", "info", 1900);
      if (wasDifficult && state.filter === "difficult") {
        state.order.splice(state.index, 1);
        if (state.index >= state.order.length) state.index = Math.max(0, state.order.length - 1);
        state.revealed = false;
      }
      renderView();
    });
    viewEl.querySelectorAll("[data-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-jump");
        let idx = state.order.indexOf(id);
        if (idx < 0) {
          state.filter = "all";
          rebuild(id);
          idx = state.order.indexOf(id);
        }
        if (idx >= 0) { state.index = idx; state.revealed = false; renderView(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      });
    });
  }

  Views.worksheetStudy = {
    render: function (container) {
      viewEl = container;
      ensureReady();
      renderView();
    },
    resetLocalState: function () {
      state.ready = false;
      state.filter = "all";
      state.shuffle = false;
      state.order = [];
      state.index = 0;
      state.revealed = false;
      if (viewEl) ensureReady();
    }
  };
})();
