/* ==========================================================================
   code-challenge.js — Practical Code Practice (code writing challenges)
   Stage One: reproduce Codes 1–4 → unlocks Stage Two: Codes 5–9.
   Strict reproduction check with detailed feedback. Original code is hidden
   until the learner reproduces it correctly (or after it was already mastered).
   ========================================================================== */
(function () {
  window.Views = window.Views || {};

  const CODES = questionBank.practicalCodes;
  let viewEl = null;
  let selectedId = null;
  const drafts = {};       /* codeId -> draft text (kept while on this page) */
  const feedback = {};     /* codeId -> { result } last check in this page session */
  const revealed = {};     /* codeId -> bool */

  function codeById(id) { return CODES.find(function (c) { return c.id === id; }) || null; }

  function defaultCodeId() {
    const s1 = CODES.filter(function (c) { return c.stage === 1; });
    const pick = s1.find(function (c) { return !Progress.isChallengePassed(c.id); }) || CODES.find(function (c) { return !Progress.isChallengePassed(c.id); }) || CODES[0];
    return pick.id;
  }

  function ensureSelected() {
    if (!selectedId || !codeById(selectedId)) selectedId = defaultCodeId();
  }

  function showUnlockModal(code) {
    App.openModal({
      title: "Stage One complete — Stage Two unlocked!",
      subtitle: "Codes 5–9 are now available",
      icon: "unlock",
      iconTone: "success",
      bodyHtml: "<p>You reproduced all four Stage One codes and marked them as studied. <strong>Codes 5, 6, 7, 8 and 9</strong> are now unlocked in both Practical Code Learning and Practical Code Practice.</p><p>Code " + (code ? code.index : "") + " is mastered. Continue with the remaining codes whenever you are ready.</p>",
      footerHtml: '<button type="button" class="btn btn-primary" data-close-modal data-autofocus>Continue</button>'
    });
  }

  function checkCode(codeId) {
    const code = codeById(codeId);
    if (!code) return;
    const submitted = drafts[codeId] || "";
    if (!submitted.trim()) {
      App.toast("The editor is empty. Write the code before checking.", "info");
      return;
    }
    const wasPassed = Progress.isChallengePassed(codeId);
    const wasUnlocked = Progress.isStage2Unlocked();
    const result = CodeChecker.compareCode(code.code, submitted);
    Progress.recordChallenge(codeId, result.passed);
    feedback[codeId] = { result: result };
    if (result.passed) revealed[codeId] = true;
    renderView();
    const nowUnlocked = Progress.isStage2Unlocked();
    if (!wasPassed && result.passed) App.toast("Code " + code.index + " mastered! Perfect reproduction.", "success", 2400);
    if (!wasUnlocked && nowUnlocked) showUnlockModal(code);
    const fbEl = viewEl.querySelector(".challenge-feedback");
    if (fbEl && fbEl.scrollIntoView) {
      try { fbEl.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
    }
  }

  function codeListHtml(m) {
    function group(stage, label) {
      const items = CODES.filter(function (c) { return c.stage === stage; });
      const rows = items.map(function (c) {
        const locked = c.stage === 2 && !Progress.isStage2Unlocked();
        const passed = Progress.isChallengePassed(c.id);
        const ch = Progress.getState().practical.challenges[c.id];
        const attempts = ch ? ch.attempts : 0;
        const cls = ["code-list-item"];
        if (c.id === selectedId) cls.push("active");
        if (locked) cls.push("locked");
        else if (passed) cls.push("passed");
        else if (attempts > 0) cls.push("weak");
        let sub;
        if (locked) sub = "Locked · finish Stage One";
        else if (passed) sub = "Mastered · " + attempts + " check" + (attempts === 1 ? "" : "s");
        else if (attempts > 0) sub = "Not passed yet · " + attempts + " attempt" + (attempts === 1 ? "" : "s");
        else sub = "Not attempted";
        const iconName = locked ? "lock" : passed ? "check-circle" : attempts > 0 ? "rotate-ccw" : "circle";
        return '<button type="button" class="' + cls.join(" ") + '" data-select-code="' + c.id + '">' +
          '<span class="code-num">' + c.index + '</span>' +
          '<span class="code-list-text"><span class="code-list-title">' + App.esc(c.title.length > 38 ? c.title.slice(0, 37) + "…" : c.title) + '</span><span class="code-list-sub">' + App.esc(sub) + "</span></span>" +
          '<span class="code-status-icon">' + App.icon(iconName, 16) + "</span></button>";
      }).join("");
      return '<div class="code-list-group-label"><span>Stage ' + stage + ' · Codes ' + (stage === 1 ? "1–4" : "5–9") + '</span><span>' + (stage === 1 ? m.stage1.passed : m.stage2.passed) + "/" + (stage === 1 ? 4 : 5) + " mastered</span></div>" + rows;
    }
    return '<div class="card code-list-card"><div class="code-list">' + group(1, "Stage One · Codes 1–4") + group(2, "Stage Two · Codes 5–9") + "</div></div>";
  }

  function lockPanelHtml(code, m) {
    const s1 = m.stage1;
    return '<div class="card challenge-panel"><div class="lock-panel">' +
      '<div class="lock-badge">' + App.icon("lock", 34) + "</div>" +
      "<h3>Code " + code.index + " is locked</h3>" +
      "<p>To unlock Codes 5–9 you must finish the Stage One learning and writing stage for <strong>all four</strong> first codes: mark each one as studied, and reproduce each one correctly here.</p>" +
      '<ul class="unlock-list">' +
        '<li class="' + (s1.allLearned ? "done" : "") + '">' + App.icon(s1.allLearned ? "check-circle" : "circle", 17) + "<span>Mark Codes 1–4 as learned in Practical Code Learning (" + s1.learned + "/4)</span></li>" +
        '<li class="' + (s1.allPassed ? "done" : "") + '">' + App.icon(s1.allPassed ? "check-circle" : "circle", 17) + "<span>Reproduce Codes 1–4 correctly in this writing challenge (" + s1.passed + "/4)</span></li>" +
      "</ul>" +
      '<div class="lock-actions"><button type="button" class="btn btn-secondary" data-goto="practical-learning">' + App.icon("book", 16) + ' Open Practical Learning</button><button type="button" class="btn btn-primary" data-select-code="pc-1">' + App.icon("keyboard", 16) + " Start with Code 1</button></div>" +
      '<p class="tiny muted" style="margin-top:6px">You cannot skip Stage One — Stage Two opens automatically the moment all four Stage One codes are studied and reproduced.</p>' +
      "</div></div>";
  }

  function issueHints(result) {
    return App.issueList(result.issues);
  }

  function renderPanel(code, m) {
    const locked = code.stage === 2 && !m.stage2Unlocked;
    if (locked) return lockPanelHtml(code, m);

    const passed = Progress.isChallengePassed(code.id);
    const ch = Progress.getState().practical.challenges[code.id];
    const attempts = ch ? ch.attempts : 0;
    const fb = feedback[code.id] || null;
    const draft = drafts[code.id] || "";
    const nextCode = CODES[code.index]; /* index is 1-based; next is CODES[index] */

    const tags = '<span class="chip chip-primary">' + App.esc(code.programLabel) + "</span>" +
      '<span class="chip ' + (code.stage === 1 ? "chip-info" : "chip-success") + '">Stage ' + (code.stage === 1 ? "One" : "Two") + " · Code " + code.index + " of 9</span>" +
      '<span class="chip ' + (passed ? "chip-success" : attempts > 0 ? "chip-warning" : "chip-muted") + '">' + App.icon(passed ? "check-circle" : "keyboard", 13) + (passed ? " Mastered" : attempts > 0 ? " Needs practice" : " Not attempted") + "</span>" +
      (attempts > 0 ? '<span class="chip chip-muted">' + attempts + " check" + (attempts === 1 ? "" : "s") + "</span>" : "");

    let feedbackHtml = "";
    if (fb) {
      const r = fb.result;
      if (r.passed) {
        feedbackHtml =
          '<div class="challenge-feedback pass">' +
            '<div class="cf-head">' + App.icon("check-circle", 19) + "Mastered — perfect reproduction!</div>" +
            '<p class="cf-sub">' + (r.empty ? "" : "Every line, name, value, string and punctuation mark matches the original code. " + (attempts > 1 ? "It took " + attempts + " checks in total." : "First try — excellent!")) + "</p>" +
            '<div class="revealed-code-wrap"><div class="revealed-label">' + App.icon("unlock", 14) + ' Original code — now revealed</div>' +
              App.codeBlock(code.code, { title: "code_" + code.index + ".py · original PDF code", copy: true }) +
            "</div>" +
            '<div class="flex flex-wrap gap-8 mt-12">' +
              (nextCode ? '<button type="button" class="btn btn-primary btn-sm" data-select-code="' + nextCode.id + '">' + App.icon("arrow-right", 15) + " " + (nextCode.stage === 2 && !m.stage2Unlocked ? "Next: Code " + nextCode.index : "Next: Code " + nextCode.index) + "</button>" : "") +
              '<button type="button" class="btn btn-secondary btn-sm" data-goto="practical-learning">' + App.icon("book", 15) + " Review the explanation</button>" +
            "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="challenge-feedback fail">' +
            '<div class="cf-head">' + App.icon("alert", 19) + "Not yet — keep trying</div>" +
            '<p class="cf-sub">' + App.esc(r.summary || "Your code does not match the original yet.") + " Compare each point below with your code. The original code stays hidden until you reproduce it correctly.</p>" +
            issueHints(r) +
            '<p class="cf-sub mt-12">' + App.icon("info", 13) + " Line numbers in the feedback count only non-empty lines. Spaces around punctuation and blank lines are ignored; indentation, names, values, strings and line order are checked.</p>" +
          "</div>";
      }
    } else if (passed) {
      const show = !!revealed[code.id];
      feedbackHtml =
        '<div class="success-banner">' + App.icon("check-circle", 20) + '<div><strong>Already mastered</strong>You reproduced this code correctly before. Type it again to keep it fresh, or reveal the original code to compare.</div></div>' +
        '<div class="mt-12"><button type="button" class="btn btn-secondary btn-sm" data-reveal-original>' + App.icon(show ? "eye-off" : "eye", 15) + (show ? " Hide original code" : " Reveal original code") + "</button>" +
        (show ? '<div class="revealed-code-wrap"><div class="revealed-label">' + App.icon("unlock", 14) + ' Original code — revealed</div>' + App.codeBlock(code.code, { title: "code_" + code.index + ".py · original PDF code", copy: true }) + "</div>" : "") + "</div>";
    } else {
      feedbackHtml =
        '<div class="callout callout-info">' + App.icon("lightbulb", 18) + '<div><p class="callout-title">Write the original code from memory</p><p>Read the prompt above and reproduce the teacher\'s exact code. You can check as many times as you need — every check gives detailed feedback and never shows you the answer until it is correct.</p></div></div>';
    }

    return '<div class="card challenge-panel">' +
      '<div class="challenge-topline"><div style="min-width:0"><div class="code-index-label">' + App.icon("keyboard", 14) + " Code Writing Challenge</div><h2 class=\"challenge-title\">Reproduce Code " + code.index + " from memory</h2><div class=\"learn-tags\">" + tags + "</div></div></div>" +

      '<div class="challenge-prompt"><div class="cp-label">' + App.icon("file-text", 13) + " Original question · same prompt as G 12 Practical revision.pdf, page " + code.sourcePage + "</div>" + App.esc(code.originalPrompt) + "</div>" +

      '<div>' +
        App.editorHTML("challenge-editor", { value: draft, className: "code-editor-lg", title: "code_" + code.index + ".py · your answer", ariaLabel: "Write the full Python code for challenge " + code.index, placeholder: "Write the full code here exactly as you remember it…" }) +
        '<div class="challenge-actions">' +
          '<button type="button" class="btn btn-primary" data-check-code>' + App.icon("check-circle", 16) + " Check my code</button>" +
          '<button type="button" class="btn btn-secondary" data-clear-draft>' + App.icon("trash", 15) + " Clear editor</button>" +
          '<span class="tiny muted">Attempts are saved automatically. Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to check.</span>' +
        "</div>" +
        '<div class="editor-hint">' + App.icon("info", 14) + " The checker compares tokens, string text, numbers, punctuation, line order and indentation exactly. Blank lines and cosmetic spaces around punctuation are ignored. Type the exact code printed in the PDF — even where the prompt wording looks slightly different.</div>" +
      "</div>" +

      feedbackHtml +
      "</div>";
  }

  function renderView() {
    if (!viewEl) return;
    ensureSelected();
    const state = Progress.getState();
    const m = Progress.getMetrics();
    const code = codeById(selectedId);

    const stageCard = function (stage, title, ids) {
      const info = stage === 1 ? m.stage1 : m.stage2;
      const locked = stage === 2 && !m.stage2Unlocked;
      return '<div class="stage-card ' + (locked ? "locked" : "unlocked") + '">' +
        '<div class="stage-card-head"><span class="stage-card-title">' + App.icon(locked ? "lock" : "unlock", 16) + " " + title + '</span><span class="chip ' + (locked ? "chip-warning" : info.complete ? "chip-success" : "chip-info") + '">' + (locked ? "Locked" : info.complete ? "Complete" : "In progress") + "</span></div>" +
        '<div class="stage-card-meta"><span class="chip chip-muted">Studied ' + info.learned + "/" + info.total + '</span><span class="chip ' + (info.allPassed ? "chip-success" : "chip-muted") + '">Reproduced ' + info.passed + "/" + info.total + "</span></div>" +
        '<div class="progress progress-sm ' + (info.complete ? "progress-green" : "") + '"><div class="progress-bar" style="width:' + Math.round(((info.learned + info.passed) / (info.total * 2)) * 100) + '%"></div></div>' +
        "</div>";
    };

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><span class="eyebrow">' + App.icon("keyboard", 14) + ' Practical · Code Writing Challenge</span><h2 class="page-title">Practical Code Practice</h2><p class="page-sub">Write the <strong>same original codes</strong> from <strong>G 12 Practical revision.pdf</strong> without looking. The checker finds missing lines, wrong commands, wrong variable names, wrong values, missing punctuation, wrong strings, wrong order and indentation mistakes. Retry until every code is mastered.</p></div>' +
        '<div class="mastery-banner" style="margin:0"><span>' + App.icon("trophy", 16) + ' Mastery</span><strong>' + m.codesPassed + "/9 codes reproduced</strong><div class=\"progress progress-sm\" style=\"width:150px\"><div class=\"progress-bar\" style=\"width:" + m.practicalPassPct + '%"></div></div></div>' +
      "</div>" +
      '<div class="stage-strip">' + stageCard(1, "Stage One · Codes 1–4", m.stage1.ids) + stageCard(2, "Stage Two · Codes 5–9", m.stage2.ids) + "</div>" +
      '<div class="challenge-layout">' + codeListHtml(m) + renderPanel(code, m) + "</div>";

    bindEvents(code, m);
  }

  function bindEvents(code, m) {
    viewEl.querySelectorAll("[data-select-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedId = btn.getAttribute("data-select-code");
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const checkBtn = viewEl.querySelector("[data-check-code]");
    if (checkBtn) checkBtn.addEventListener("click", function () { checkCode(code.id); });
    const clearBtn = viewEl.querySelector("[data-clear-draft]");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      drafts[code.id] = "";
      delete feedback[code.id];
      if (!Progress.isChallengePassed(code.id)) delete revealed[code.id];
      renderView();
      App.toast("Editor cleared.", "info", 1600);
      const ta = viewEl.querySelector("#challenge-editor");
      if (ta) ta.focus();
    });
    const editorTa = viewEl.querySelector("#challenge-editor");
    if (editorTa) {
      App.bindEditor(viewEl, "challenge-editor", {
        onInput: function (val) { drafts[code.id] = val; },
        onKeydown: function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); checkCode(code.id); return true; }
          return false;
        }
      });
    }
    const revealBtn = viewEl.querySelector("[data-reveal-original]");
    if (revealBtn) revealBtn.addEventListener("click", function () {
      revealed[code.id] = !revealed[code.id];
      renderView();
    });
  }

  Views.codeChallenge = {
    render: function (container, params) {
      viewEl = container;
      if (params && params.codeId && codeById(params.codeId)) selectedId = params.codeId;
      ensureSelected();
      renderView();
    },
    resetLocalState: function () {
      selectedId = null;
      Object.keys(drafts).forEach(function (k) { delete drafts[k]; });
      Object.keys(feedback).forEach(function (k) { delete feedback[k]; });
      Object.keys(revealed).forEach(function (k) { delete revealed[k]; });
    }
  };
})();
