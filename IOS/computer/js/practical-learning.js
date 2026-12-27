/* ==========================================================================
   practical-learning.js — Practical Code Learning (Codes 1–4 then 5–9)
   ========================================================================== */
(function () {
  window.Views = window.Views || {};

  const CODES = questionBank.practicalCodes;
  let viewEl = null;
  let selectedId = null;
  let explainOpen = true;

  function codeById(id) { return CODES.find(function (c) { return c.id === id; }) || null; }

  function defaultCodeId() {
    const half = CODES.filter(function (c) { return c.stage === 1; });
    const pick = half.find(function (c) { return !Progress.isCodeLearned(c.id); }) || half.find(function (c) { return !Progress.isChallengePassed(c.id); }) || CODES[0];
    return pick.id;
  }

  function ensureSelected() {
    if (!selectedId || !codeById(selectedId)) selectedId = defaultCodeId();
  }

  function showUnlockModal() {
    App.openModal({
      title: "Stage Two unlocked!",
      subtitle: "Codes 5–9 are now available",
      icon: "unlock",
      iconTone: "success",
      bodyHtml: "<p>You have studied and reproduced all four <strong>Stage One</strong> codes. Codes <strong>5, 6, 7, 8 and 9</strong> are now unlocked in Practical Code Learning and Practical Code Practice.</p><p>Keep going — the second code-writing stage is ready when you are.</p>",
      footerHtml: '<button type="button" class="btn btn-primary" data-close-modal data-autofocus>Continue</button>'
    });
  }

  function codeListHtml(state, metrics) {
    function group(stage, label) {
      const items = CODES.filter(function (c) { return c.stage === stage; });
      const rows = items.map(function (c) {
        const locked = c.stage === 2 && !Progress.isStage2Unlocked();
        const passed = Progress.isChallengePassed(c.id);
        const learned = Progress.isCodeLearned(c.id);
        const cls = ["code-list-item"];
        if (c.id === selectedId) cls.push("active");
        if (locked) cls.push("locked");
        else if (passed) cls.push("passed");
        else if (learned) cls.push("learned");
        else cls.push("pending");
        let statusIcon = "circle";
        if (locked) statusIcon = "lock";
        else if (passed) statusIcon = "check-circle";
        else if (learned) statusIcon = "eye";
        else statusIcon = "circle";
        let sub = locked ? "Locked · finish Stage One" : passed ? "Challenge mastered" : learned ? "Studied · challenge to do" : "Not studied yet";
        return '<button type="button" class="' + cls.join(" ") + '" data-select-code="' + c.id + '">' +
          '<span class="code-num">' + c.index + '</span>' +
          '<span class="code-list-text"><span class="code-list-title">' + App.esc(shortTitle(c.title)) + '</span><span class="code-list-sub">' + App.esc(sub) + "</span></span>" +
          '<span class="code-status-icon">' + App.icon(statusIcon, 16) + "</span></button>";
      }).join("");
      return '<div class="code-list-group-label"><span>Stage ' + stage + ' · Codes ' + (stage === 1 ? "1–4" : "5–9") + '</span><span>' + metrics.stageLearned(stage) + "/" + metrics.stageTotal(stage) + " learned</span></div>" + rows;
    }
    return '<div class="card code-list-card"><div class="code-list">' + group(1, "Stage One · Codes 1–4") + group(2, "Stage Two · Codes 5–9") + "</div></div>";
  }

  function shortTitle(title) {
    return title.length > 38 ? title.slice(0, 37) + "…" : title;
  }

  function lockPanelHtml(code, metrics) {
    const s1 = metrics.stage1;
    const items = [
      { ok: s1.allLearned, text: "Mark all four Stage One codes as learned (" + s1.learned + "/4)" },
      { ok: s1.allPassed, text: "Reproduce all four Stage One codes in the writing challenge (" + s1.passed + "/4)" }
    ];
    return '<div class="card learn-panel"><div class="lock-panel">' +
      '<div class="lock-badge">' + App.icon("lock", 34) + "</div>" +
      "<h3>Code " + code.index + " is locked</h3>" +
      "<p>Stage Two (Codes 5–9) unlocks only after you finish the Stage One learning and code-writing challenge for <strong>all four</strong> first codes. That rule is here on purpose: the first four codes build the habits you need for the last five.</p>" +
      '<ul class="unlock-list">' + items.map(function (it) {
        return '<li class="' + (it.ok ? "done" : "") + '">' + App.icon(it.ok ? "check-circle" : "circle", 17) + "<span>" + App.esc(it.text) + "</span></li>";
      }).join("") + "</ul>" +
      '<div class="lock-actions"><button type="button" class="btn btn-primary" data-goto="practical-practice">' + App.icon("keyboard", 16) + ' Open Code Writing Challenges</button><button type="button" class="btn btn-secondary" data-select-code="pc-1">' + App.icon("book", 16) + " Study Code 1</button></div>" +
      '<p class="tiny muted" style="margin-top:6px">Tip: in Practical Code Learning mark a code as learned; in Practical Code Practice reproduce it correctly. Both are required.</p>' +
      "</div></div>";
  }

  function explainHtml(code) {
    const lines = code.lineByLine.map(function (l) {
      return '<div class="line-explain"><code>' + App.esc(l.line) + "</code><p>" + App.esc(l.text) + "</p></div>";
    }).join("");
    const commands = code.commands.map(function (c) {
      return '<div class="kv-item"><span class="kv-key">' + App.esc(c.term) + '</span><span class="kv-val">' + App.esc(c.meaning) + "</span></div>";
    }).join("");
    const syntax = code.syntax.map(function (s) { return "<li>" + App.icon("check-circle", 15) + "<span>" + App.esc(s) + "</span></li>"; }).join("");
    const memorize = code.memorize.map(function (s) { return "<li>" + App.icon("star", 15) + "<span>" + App.esc(s) + "</span></li>"; }).join("");
    const mistakes = code.mistakes.map(function (s) { return "<li>" + App.icon("x", 15) + "<span>" + App.esc(s) + "</span></li>"; }).join("");

    return '<div class="explain-wrap">' +
      (code.teacherNote ? '<div class="callout callout-tip">' + App.icon("info", 18) + '<div><p class="callout-title">Note from the original PDF</p><p>' + App.esc(code.teacherNote) + "</p></div></div>" : "") +
      '<div class="explain-grid">' +
        '<div class="explain-block wide"><h4>' + App.icon("info", 17) + ' What this code does</h4><p>' + App.esc(code.whatItDoes) + "</p></div>" +
        '<div class="explain-block wide"><h4>' + App.icon("list", 17) + ' Line-by-line explanation</h4><div class="line-explain-list">' + lines + "</div></div>" +
        '<div class="explain-block"><h4>' + App.icon("code", 17) + ' Commands &amp; syntax</h4><div class="kv-list">' + commands + "</div></div>" +
        '<div class="explain-block"><h4>' + App.icon("check-circle", 17) + ' Syntax rules to remember</h4><ul class="plain-list indigo">' + syntax + "</ul></div>" +
        '<div class="explain-block"><h4>' + App.icon("star", 17) + ' Memorize this</h4><ul class="plain-list amber">' + memorize + "</ul></div>" +
        '<div class="explain-block"><h4>' + App.icon("alert", 17) + ' Common mistakes to avoid</h4><ul class="plain-list rose">' + mistakes + "</ul></div>" +
        '<div class="explain-block wide"><h4>' + App.icon("zap", 17) + " Expected " + App.esc(code.example.title.toLowerCase()) + '</h4><div class="output-block">' + App.esc(code.example.content) + '</div><p class="output-note">' + App.esc(code.example.note) + "</p></div>" +
      "</div></div>";
  }

  function renderView() {
    if (!viewEl) return;
    ensureSelected();
    const m0 = Progress.getMetrics();
    const metrics = {
      stage1: m0.stage1,
      stageLearned: function (stage) { return stage === 1 ? m0.stage1.learned : m0.stage2.learned; },
      stageTotal: function (stage) { return stage === 1 ? 4 : 5; }
    };
    const code = codeById(selectedId);
    const locked = code.stage === 2 && !m0.stage2Unlocked;
    const learned = Progress.isCodeLearned(code.id);
    const passed = Progress.isChallengePassed(code.id);
    const ch = Progress.getState().practical.challenges[code.id];

    let rightHtml;
    if (locked) {
      rightHtml = lockPanelHtml(code, metrics);
    } else {
      const prevCode = CODES[code.index - 2];
      const nextCode = CODES[code.index];
      const tags = '<span class="chip chip-primary">' + App.esc(code.programLabel) + "</span>" +
        '<span class="chip ' + (code.stage === 1 ? "chip-info" : "chip-success") + '">Stage ' + (code.stage === 1 ? "One" : "Two") + "</span>" +
        '<span class="chip ' + (learned ? "chip-success" : "chip-muted") + '">' + App.icon(learned ? "check-circle" : "circle", 13) + (learned ? " Studied" : " Not marked as learned") + "</span>" +
        '<span class="chip ' + (passed ? "chip-success" : "chip-warning") + '">' + App.icon(passed ? "check-circle" : "keyboard", 13) + (passed ? " Challenge mastered" : (ch && ch.attempts ? " Challenge attempts: " + ch.attempts : " Challenge not tried")) + "</span>";

      rightHtml =
        '<div class="card learn-panel">' +
          '<div class="learn-head"><div class="learn-head-left">' +
            '<div class="code-index-label">' + App.icon("code", 14) + " Practical Code " + code.index + " of 9</div>" +
            '<h2 class="learn-title">' + App.esc(code.title) + "</h2>" +
            '<div class="learn-tags">' + tags + "</div>" +
          "</div></div>" +

          '<div class="prompt-quote"><div class="pq-label">' + App.icon("file-text", 13) + " Original prompt · G 12 Practical revision.pdf, page " + code.sourcePage + '</div>' + App.esc(code.originalPrompt) + '<div class="pq-original-label">PDF heading: ' + App.esc(code.programLabel) + "</div></div>" +

          App.codeBlock(code.code, { title: "code_" + code.index + ".py · exact code from the PDF", copy: true, ariaLabel: "Original code for practical code " + code.index }) +

          '<div class="learn-code-actions">' +
            '<div class="left">' +
              '<button type="button" class="btn btn-learned ' + (learned ? "active" : "btn-secondary") + '" data-toggle-code-learned aria-pressed="' + learned + '">' + App.icon(learned ? "check-circle" : "circle", 16) + " " + (learned ? "Studied" : "Mark as learned") + "</button>" +
              '<button type="button" class="btn btn-primary" data-practice-code="' + code.id + '">' + App.icon("keyboard", 16) + " Practice writing this code</button>" +
              '<button type="button" class="btn btn-ghost" data-toggle-explain aria-expanded="' + explainOpen + '">' + App.icon(explainOpen ? "eye-off" : "eye", 16) + " " + (explainOpen ? "Hide explanation" : "Show explanation") + "</button>" +
            "</div>" +
            '<div class="right">' +
              '<button type="button" class="btn btn-outline btn-sm" data-code-nav="' + (prevCode ? prevCode.id : "") + '" ' + (!prevCode ? "disabled" : "") + ">" + App.icon("arrow-left", 15) + " Prev</button>" +
              '<button type="button" class="btn btn-outline btn-sm" data-code-nav="' + (nextCode ? nextCode.id : "") + '" ' + (!nextCode ? "disabled" : "") + ">Next " + App.icon("arrow-right", 15) + "</button>" +
            "</div>" +
          "</div>" +

          (explainOpen ? explainHtml(code) : '<div class="callout callout-info">' + App.icon("eye-off", 17) + '<div><p class="callout-title">Explanation hidden</p><p>Try to explain the code to yourself line by line, then click “Show explanation” to check your understanding.</p></div></div>') +
        "</div>";
    }

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><span class="eyebrow">' + App.icon("code", 14) + ' Practical · All 9 codes</span><h2 class="page-title">Practical Code Learning</h2><p class="page-sub">Every program from <strong>G 12 Practical revision.pdf</strong>, in original order. Codes 1–4 are <strong>Stage One</strong>. Codes 5–9 are <strong>Stage Two</strong> and unlock after you study and correctly reproduce the first four codes.</p></div>' +
        '<div class="flex flex-wrap gap-8"><span class="chip chip-info">Stage One · 4 codes</span><span class="chip ' + (m0.stage2Unlocked ? "chip-success" : "chip-warning") + '">' + App.icon(m0.stage2Unlocked ? "unlock" : "lock", 13) + " Stage Two · " + (m0.stage2Unlocked ? "unlocked" : "locked") + "</span></div>" +
      "</div>" +
      '<div class="mastery-banner mb-16"><span>' + App.icon("trophy", 16) + ' Practical mastery</span><strong>' + m0.codesLearned + "/9 studied</strong><div class=\"progress progress-sm\" style=\"flex:1;min-width:120px;max-width:280px\"><div class=\"progress-bar\" style=\"width:" + m0.practicalLearnPct + '%"></div></div><strong style="color:#6ee7b7">' + m0.codesPassed + '/9 reproduced</strong><div class="progress progress-sm" style="flex:1;min-width:120px;max-width:280px"><div class="progress-bar" style="width:' + m0.practicalPassPct + '%"></div></div></div>' +
      '<div class="challenge-layout">' + codeListHtml(Progress.getState(), metrics) + rightHtml + "</div>";

    bindEvents(m0, code, locked);
  }

  function bindEvents(m0, code, locked) {
    viewEl.querySelectorAll("[data-select-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedId = btn.getAttribute("data-select-code");
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    const learnBtn = viewEl.querySelector("[data-toggle-code-learned]");
    if (learnBtn) learnBtn.addEventListener("click", function () {
      const wasUnlocked = Progress.isStage2Unlocked();
      const wasLearned = Progress.isCodeLearned(code.id);
      Progress.setCodeLearned(code.id, !wasLearned);
      const nowUnlocked = Progress.isStage2Unlocked();
      App.toast(!wasLearned ? "Code " + code.index + " marked as studied." : "Code " + code.index + " unmarked.", !wasLearned ? "success" : "info", 1900);
      renderView();
      if (!wasUnlocked && nowUnlocked) showUnlockModal();
    });
    const practiceBtn = viewEl.querySelector("[data-practice-code]");
    if (practiceBtn) practiceBtn.addEventListener("click", function () {
      App.navigate("practical-practice", { codeId: practiceBtn.getAttribute("data-practice-code") });
    });
    const explainBtn = viewEl.querySelector("[data-toggle-explain]");
    if (explainBtn) explainBtn.addEventListener("click", function () {
      explainOpen = !explainOpen;
      renderView();
    });
    viewEl.querySelectorAll("[data-code-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-code-nav");
        if (!id) return;
        selectedId = id;
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  Views.practicalLearning = {
    render: function (container, params) {
      viewEl = container;
      if (params && params.codeId && codeById(params.codeId)) selectedId = params.codeId;
      ensureSelected();
      renderView();
    },
    resetLocalState: function () {
      selectedId = null;
      explainOpen = true;
    }
  };
})();
