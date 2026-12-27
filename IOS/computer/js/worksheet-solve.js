/* ==========================================================================
   worksheet-solve.js — Worksheet Solve Mode (Stage 2 of theory)
   Uses the SAME Worksheet 2 questions as Study Mode. Immediate feedback,
   scoring out of 26 points, review wrong answers & retry incorrect questions.
   ========================================================================== */
(function () {
  window.Views = window.Views || {};

  const WORKSHEET = questionBank.worksheet;
  const SOLVE_WORD_BANK = ["==", "turtle", "import", "input( )", "%", "if", "list"];

  const CARD_DEFS = (function () {
    const cards = [];
    ["tf", "complete", "code"].forEach(function (cat) {
      WORKSHEET.filter(function (q) { return q.category === cat; }).forEach(function (q) {
        cards.push({ key: q.id, type: "single", category: cat, items: [q], max: 1 });
      });
    });
    const matchItems = WORKSHEET.filter(function (q) { return q.category === "match"; });
    cards.push({ key: "ws-matching-board", type: "matching", category: "match", items: matchItems, max: matchItems.length });
    return cards;
  })();
  const CARD_BY_KEY = {};
  CARD_DEFS.forEach(function (c) { CARD_BY_KEY[c.key] = c; });

  let viewEl = null;
  let session = null;

  function categoryTitle(cat) {
    return { tf: "First Question · True or False", complete: "Second Question · Complete", code: "Third Question · Write a line of code", match: "Fourth Question · Match column A with B" }[cat] || cat;
  }

  function formatPrompt(text) {
    return App.esc(text).replace(/_{4,}/g, '<span class="blank-line" aria-label="blank"></span>');
  }

  function freshCur(card) {
    if (card.type === "matching") {
      return { matches: {}, selectedLeft: null, rightOptions: App.shuffle(card.items.map(function (q) { return q.id; })), checked: false, pairResults: null };
    }
    if (card.category === "tf") return { selected: null, checked: false, correct: null };
    if (card.category === "complete") return { text: "", checked: false, correct: null };
    return { code: "", checked: false, evalResult: null };
  }

  function startSession(cardKeys, mode) {
    const cards = (cardKeys && cardKeys.length ? cardKeys.map(function (k) { return CARD_BY_KEY[k]; }).filter(Boolean) : CARD_DEFS.slice());
    session = {
      mode: mode || "full",
      cards: cards,
      index: 0,
      cur: freshCur(cards[0]),
      results: {},
      finished: false,
      summary: null,
      startedAt: Date.now()
    };
  }

  function ensureSession() {
    if (!session) startSession(null, "full");
  }

  function currentCard() { return session.cards[session.index]; }

  function pointsSoFar() {
    let pts = 0;
    session.cards.forEach(function (c) { if (session.results[c.key]) pts += session.results[c.key].points; });
    return pts;
  }

  function totalPoints() {
    return session.cards.reduce(function (s, c) { return s + c.max; }, 0);
  }

  function fullyCorrect(result) {
    return !!(result && result.fullyCorrect);
  }

  /* ------------------------------- Submitting ------------------------------ */
  function submitCurrent() {
    if (!session || session.finished || session.cur.checked) return;
    const card = currentCard();
    const cur = session.cur;

    if (card.type === "matching") {
      if (Object.keys(cur.matches).length === 0) { App.toast("Match at least one pair before checking.", "info"); return; }
      const pairResults = {};
      let pts = 0;
      card.items.forEach(function (p) {
        const ok = cur.matches[p.id] === p.id;
        pairResults[p.id] = ok;
        if (ok) pts++;
        Progress.recordSolveItem(p.id, ok);
      });
      cur.pairResults = pairResults;
      cur.checked = true;
      session.results[card.key] = {
        cardKey: card.key, points: pts, max: card.max, fullyCorrect: pts === card.max,
        pairResults: pairResults, userMatches: Object.assign({}, cur.matches)
      };
      renderActive();
      return;
    }

    const q = card.items[0];
    let correct = false;
    let detail = null;

    if (card.category === "tf") {
      if (cur.selected === null) { App.toast("Choose True or False first.", "info"); return; }
      correct = cur.selected === q.answer;
    } else if (card.category === "complete") {
      if (!cur.text.trim()) { App.toast("Type your answer first.", "info"); return; }
      correct = App.checkTextAnswer(cur.text, q.accepted);
    } else if (card.category === "code") {
      if (!cur.code.trim()) { App.toast("Write your code first.", "info"); return; }
      detail = CodeChecker.compareCode(q.answer, cur.code);
      cur.evalResult = detail;
      correct = detail.passed;
    }

    cur.checked = true;
    cur.correct = correct;
    Progress.recordSolveItem(q.id, correct);
    session.results[card.key] = {
      cardKey: card.key, points: correct ? 1 : 0, max: 1, fullyCorrect: correct,
      userAnswer: card.category === "tf" ? cur.selected : (card.category === "complete" ? cur.text : cur.code),
      detail: detail
    };
    renderActive();
  }

  function nextCard() {
    if (!session || session.finished) return;
    if (session.index < session.cards.length - 1) {
      session.index += 1;
      session.cur = freshCur(currentCard());
      renderActive();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishSession();
    }
  }

  function finishSession() {
    const total = totalPoints();
    const score = pointsSoFar();
    const pct = total ? Math.round((score / total) * 100) : 0;
    const wrongCardKeys = [];
    const wrongIds = [];
    session.cards.forEach(function (card) {
      const res = session.results[card.key];
      if (fullyCorrect(res)) return;
      wrongCardKeys.push(card.key);
      if (card.type === "matching") {
        card.items.forEach(function (p) { if (!res || !res.pairResults[p.id]) wrongIds.push(p.id); });
      } else {
        wrongIds.push(card.items[0].id);
      }
    });
    session.finished = true;
    session.summary = { score: score, total: total, pct: pct, wrongCardKeys: wrongCardKeys, wrongIds: wrongIds };
    Progress.recordSolveSession({ score: score, total: total, pct: pct, wrongIds: wrongIds, mode: session.mode });
    renderActive();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------ Matching board --------------------------- */
  function matchingBoardHtml(card, cur) {
    const pairById = {};
    card.items.forEach(function (p) { pairById[p.id] = p; });
    const rightOptions = cur.rightOptions;
    const letterOf = {};
    rightOptions.forEach(function (pid, i) { letterOf[pid] = String.fromCharCode(65 + i); });
    const checked = cur.checked;
    const pairResults = cur.pairResults || {};

    const leftHtml = card.items.map(function (p) {
      const assigned = cur.matches[p.id];
      const cls = ["match-item"];
      if (cur.selectedLeft === p.id) cls.push("selected");
      if (assigned) cls.push("assigned");
      if (checked) cls.push(pairResults[p.id] ? "correct" : "wrong");
      return '<button type="button" class="' + cls.join(" ") + '" data-match-left="' + p.id + '"' + (checked ? " disabled" : "") + '>' +
        '<span class="match-badge">' + (assigned ? letterOf[assigned] : "–") + '</span><span class="match-left-text">' + App.esc(p.left) + "</span></button>";
    }).join("");

    const rightHtml = rightOptions.map(function (pid) {
      const p = pairById[pid];
      const matchedLeft = Object.keys(cur.matches).find(function (lid) { return cur.matches[lid] === pid; });
      const cls = ["match-item"];
      if (matchedLeft) cls.push("assigned");
      if (checked && matchedLeft) cls.push(matchedLeft === pid ? "correct" : "wrong");
      return '<button type="button" class="' + cls.join(" ") + '" data-match-right="' + pid + '"' + (checked ? " disabled" : "") + '>' +
        '<span class="match-badge">' + letterOf[pid] + '</span><span class="match-right-text">' + App.esc(p.right) + "</span></button>";
    }).join("");

    let feedback = "";
    if (checked) {
      const correctCount = card.items.filter(function (p) { return pairResults[p.id]; }).length;
      const rows = card.items.map(function (p) {
        const ok = !!pairResults[p.id];
        const chosen = cur.matches[p.id];
        const chosenText = chosen ? pairById[chosen].right : "Not matched";
        return '<div class="match-feedback-row ' + (ok ? "ok" : "bad") + '">' +
          '<span>' + App.icon(ok ? "check-circle" : "x", 15) + "</span>" +
          '<strong>' + App.esc(p.left) + "</strong>" +
          "<span>" + (ok ? "→ " + App.esc(chosenText) : "→ Your match: " + App.esc(chosenText) + " · Correct: <code>" + App.esc(p.letter + " — " + p.right) + "</code>") + "</span>" +
          "</div>";
      }).join("");
      feedback = '<div class="feedback-panel ' + (correctCount === card.items.length ? "correct" : "wrong") + '">' +
        '<div class="feedback-head">' + App.icon(correctCount === card.items.length ? "check-circle" : "alert", 18) + (correctCount === card.items.length ? "All matches correct!" : "You matched " + correctCount + " of " + card.items.length + " pairs correctly.") + "</div>" +
        '<div class="match-feedback">' + rows + "</div></div>";
    }

    const hasMatches = Object.keys(cur.matches).length > 0;
    const tools = checked ? "" :
      '<div class="match-tools">' +
        '<span class="match-help">Click an item in Column A (left), then click its match in Column B (right).</span>' +
        (hasMatches ? '<button type="button" class="btn btn-ghost btn-sm" data-match-clear>' + App.icon("rotate-ccw", 14) + " Clear matches</button>" : "") +
      "</div>";

    return '<div class="match-board">' +
        '<div class="match-col"><div class="match-col-title"><span>Column A · code / method</span><span>' + card.items.length + " items</span></div>" + leftHtml + "</div>" +
        '<div class="match-col"><div class="match-col-title"><span>Column B · description (shuffled)</span><span>' + rightOptions.length + " options</span></div>" + rightHtml + "</div>" +
      "</div>" + tools + feedback;
  }

  /* ------------------------------- Card HTML ------------------------------- */
  function answerAreaHtml(card, cur) {
    const q = card.items[0];
    if (card.type === "matching") {
      return '<p class="q-prompt-lead">Each correct pair = 1 point · 5 points total. Right-hand options are shuffled every time.</p>' + matchingBoardHtml(card, cur);
    }
    if (card.category === "tf") {
      const choices = [{ val: true, label: "True", mark: "✓" }, { val: false, label: "False", mark: "✗" }];
      return '<div class="choice-grid" role="group" aria-label="Choose True or False">' + choices.map(function (c) {
        const cls = ["choice-btn"];
        const isSel = cur.selected === c.val;
        if (isSel) cls.push("selected");
        if (cur.checked) {
          if (q.answer === c.val) cls.push("correct");
          else if (isSel) cls.push("wrong");
        }
        let markHtml = c.mark;
        if (cur.checked && q.answer === c.val) markHtml = App.icon("check", 15);
        else if (cur.checked && isSel) markHtml = App.icon("x", 15);
        return '<button type="button" class="' + cls.join(" ") + '" data-choice="' + c.val + '"' + (cur.checked ? " disabled" : "") + ' aria-pressed="' + isSel + '"><span class="choice-dot">' + markHtml + "</span><span>" + c.label + "</span></button>";
      }).join("") + "</div>";
    }
    if (card.category === "complete") {
      const cls = ["text-input"];
      if (cur.checked) cls.push(cur.correct ? "correct" : "wrong");
      return '<div class="text-answer-row">' +
          '<input type="text" class="' + cls.join(" ") + '" id="solve-text-input" value="' + App.esc(cur.text) + '" placeholder="Type the missing word or symbol…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"' + (cur.checked ? " disabled" : "") + ">" +
        "</div>" +
        '<p class="input-hint">Capitalization and extra spaces are ignored. For code-like answers, input( ) and input() are both accepted.</p>' +
        '<div class="flex flex-wrap items-center gap-8">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-toggle-bank>' + App.icon("eye", 14) + " Show word bank</button>" +
          '<span class="tiny muted">The original worksheet is a “choose from the brackets” question.</span>' +
        "</div>" +
        '<div class="word-bank-inline" id="solve-word-bank" hidden><span class="wb-label">Word bank:</span>' + SOLVE_WORD_BANK.map(function (w) { return '<span class="wb-chip">' + App.esc(w) + "</span>"; }).join("") + "</div>";
    }
    // code
    return App.editorHTML("solve-code-editor", {
        value: cur.code, className: "code-editor-sm", title: "worksheet_answer.py",
        ariaLabel: "Write your Python code for this worksheet question",
        placeholder: "Write the Python code exactly as required…"
      }) +
      '<div class="editor-hint">' + App.icon("info", 14) + " Write your own code first. Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> or click Submit. Spacing around punctuation does not matter, but names, values and order do.</div>";
  }

  function feedbackHtml(card, cur) {
    if (!cur.checked) return "";
    const q = card.items[0];
    if (card.type === "matching") return ""; /* matching feedback is rendered inside the board */

    const ok = !!cur.correct;
    let html = '<div class="feedback-panel ' + (ok ? "correct" : "wrong") + '">' +
      '<div class="feedback-head">' + App.icon(ok ? "check-circle" : "alert", 18) + (ok ? "Correct!" : "Not quite.") + "</div>";

    if (card.category === "tf") {
      const yours = cur.selected ? "True" : "False";
      const correct = q.answer ? "True" : "False";
      html += '<p class="feedback-line">Your answer: <strong>' + yours + "</strong>" + (ok ? "" : " · Correct answer: <strong>" + correct + "</strong>") + "</p>";
    } else if (card.category === "complete") {
      html += '<p class="feedback-line">Your answer: <strong>' + App.esc(cur.text) + "</strong>" + (ok ? "" : ' · Correct answer: <code>' + App.esc(q.originalAnswer) + "</code>") + "</p>";
    } else if (card.category === "code") {
      html += '<p class="feedback-line">' + (ok ? "Your code matches the worksheet answer." : "Your code is not an exact match yet.") + "</p>";
      if (!ok && cur.evalResult) html += App.issueList(cur.evalResult.issues);
    }

    html += '<p class="feedback-line"><strong>Why:</strong> ' + App.esc(q.explanation) + "</p>";

    if (card.category === "code") {
      html += '<div class="mt-12"><div class="tiny muted strong" style="letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px">Original worksheet answer</div>' + App.codeBlock(q.answer, { title: "worksheet_answer.py", copy: true }) + "</div>";
    } else if (card.category === "complete") {
      html += '<p class="feedback-line"><strong>Memory tip:</strong> ' + App.esc(q.tip) + "</p>";
    } else if (card.category === "tf") {
      html += '<p class="feedback-line"><strong>Memory tip:</strong> ' + App.esc(q.tip) + "</p>";
    }
    return html + "</div>";
  }

  function renderActive() {
    if (!viewEl) return;
    ensureSession();
    if (session.finished) { renderSummary(); return; }

    const card = currentCard();
    const cur = session.cur;
    const q = card.items[0];
    const totalCards = session.cards.length;
    const totalPts = totalPoints();
    const pts = pointsSoFar();
    const progressPct = ((session.index + (cur.checked ? 1 : 0)) / totalCards) * 100;
    const modeLabel = session.mode === "retry" ? "Retry incorrect" : "Full solve";
    const isLast = session.index === totalCards - 1;

    const metaChips = '<span class="chip chip-primary">' + App.esc(categoryTitle(card.category)) + "</span>" +
      '<span class="chip chip-muted">' + (card.max === 1 ? "1 point" : card.max + " points") + "</span>" +
      (card.type === "single" ? '<span class="chip ' + (q.difficulty === "Easy" ? "chip-success" : "chip-warning") + '">' + App.esc(q.difficulty) + "</span>" : '<span class="chip chip-info">5 matching pairs</span>');

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><span class="eyebrow">' + App.icon("edit", 14) + ' Theory · Stage 2 of 2</span><h2 class="page-title">Worksheet Solve</h2><p class="page-sub">Answer the <strong>same Worksheet 2 questions</strong> on your own. You get instant feedback after every question, a score out of 26, and a review of every mistake.</p></div>' +
        '<div class="flex flex-wrap gap-8"><span class="chip ' + (session.mode === "retry" ? "chip-warning" : "chip-primary") + '">' + App.icon(session.mode === "retry" ? "rotate-ccw" : "edit", 13) + " " + modeLabel + '</span><span class="chip chip-muted">22 cards · 26 points</span></div>' +
      "</div>" +
      '<div class="solve-top">' +
        '<div class="pill-row">' +
          '<span class="pill-stat">' + App.icon("target", 15) + " Score <strong>" + pts + " / " + totalPts + "</strong></span>" +
          '<span class="pill-stat">' + App.icon("list", 15) + " Question <strong>" + (session.index + 1) + " / " + totalCards + "</strong></span>" +
          '<span class="pill-stat">' + App.icon("check-circle", 15) + " Checked <strong>" + Object.keys(session.results).length + " / " + totalCards + "</strong></span>" +
        "</div>" +
      "</div>" +
      '<div class="solve-progress"><div class="progress"><div class="progress-bar" style="width:' + progressPct + '%"></div></div></div>' +

      '<div class="card solve-card mt-16">' +
        '<div class="study-card-top"><div class="study-tags">' + metaChips + '</div><span class="qcounter">Card ' + (session.index + 1) + " of " + totalCards + "</span></div>" +
        '<p class="q-category">' + App.icon("file-text", 14) + " " + App.esc(q.categoryLabel) + ' <span class="dot-sep">·</span> <span>Worksheet 2</span></p>' +
        '<h2 class="qtext">' + (card.type === "matching" ? "Match each item in column A with the correct description in column B." : formatPrompt(q.prompt)) + "</h2>" +
        '<div class="solve-answer-area">' + answerAreaHtml(card, cur) + "</div>" +
        feedbackHtml(card, cur) +
        '<div class="solve-footer">' +
          '<div class="tiny muted">' + (cur.checked ? "Answer checked — read the feedback, then continue." : (card.type === "matching" ? "5 pairs · each correct pair earns 1 point." : card.category === "code" ? "Ctrl + Enter checks your code." : "Choose or type your answer, then submit.")) + "</div>" +
          (cur.checked
            ? '<button type="button" class="btn btn-primary" data-next>' + (isLast ? "See my results " : "Next question ") + App.icon("arrow-right", 16) + "</button>"
            : '<button type="button" class="btn btn-primary" data-submit>' + App.icon(card.category === "code" ? "check-circle" : "check", 16) + " " + (card.category === "code" ? "Check my code" : card.type === "matching" ? "Check all matches" : "Submit answer") + "</button>") +
        "</div>" +
      "</div>";

    bindCardEvents(card, cur);
  }

  function bindCardEvents(card, cur) {
    /* True / False */
    viewEl.querySelectorAll("[data-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (cur.checked) return;
        cur.selected = btn.getAttribute("data-choice") === "true";
        renderActive();
      });
    });

    /* Complete text input */
    const textInput = viewEl.querySelector("#solve-text-input");
    if (textInput) {
      textInput.addEventListener("input", function () { cur.text = textInput.value; });
      textInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); submitCurrent(); }
      });
      const bankBtn = viewEl.querySelector("[data-toggle-bank]");
      const bank = viewEl.querySelector("#solve-word-bank");
      if (bankBtn && bank) {
        if (cur.bankOpen) bank.hidden = false;
        bankBtn.addEventListener("click", function () {
          bank.hidden = !bank.hidden;
          cur.bankOpen = !bank.hidden;
          bankBtn.innerHTML = App.icon(bank.hidden ? "eye" : "eye-off", 14) + (bank.hidden ? " Show word bank" : " Hide word bank");
        });
      }
      if (!cur.checked) setTimeout(function () { try { textInput.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }

    /* Code editor */
    const codeTa = viewEl.querySelector("#solve-code-editor");
    if (codeTa) {
      const ctrl = App.bindEditor(viewEl, "solve-code-editor", {
        onInput: function (val) { cur.code = val; },
        onKeydown: function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); submitCurrent(); return true; }
          return false;
        }
      });
      if (cur.checked && ctrl) ctrl.textarea.readOnly = true;
    }

    /* Matching board */
    if (card.type === "matching") {
      viewEl.querySelectorAll("[data-match-left]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (cur.checked) return;
          const id = btn.getAttribute("data-match-left");
          cur.selectedLeft = cur.selectedLeft === id ? null : id;
          renderActive();
        });
      });
      viewEl.querySelectorAll("[data-match-right]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (cur.checked) return;
          const rightId = btn.getAttribute("data-match-right");
          if (cur.selectedLeft) {
            Object.keys(cur.matches).forEach(function (lid) {
              if (lid !== cur.selectedLeft && cur.matches[lid] === rightId) delete cur.matches[lid];
            });
            cur.matches[cur.selectedLeft] = rightId;
            cur.selectedLeft = null;
            renderActive();
          } else {
            const owner = Object.keys(cur.matches).find(function (lid) { return cur.matches[lid] === rightId; });
            if (owner) {
              delete cur.matches[owner];
              renderActive();
            } else {
              App.toast("First click an item in Column A (left), then click its match here.", "info", 2300);
            }
          }
        });
      });
      const clearBtn = viewEl.querySelector("[data-match-clear]");
      if (clearBtn) clearBtn.addEventListener("click", function () {
        if (cur.checked) return;
        cur.matches = {};
        cur.selectedLeft = null;
        renderActive();
      });
    }

    const submitBtn = viewEl.querySelector("[data-submit]");
    if (submitBtn) submitBtn.addEventListener("click", submitCurrent);
    const nextBtn = viewEl.querySelector("[data-next]");
    if (nextBtn) nextBtn.addEventListener("click", nextCard);
  }

  /* -------------------------------- Summary -------------------------------- */
  function summaryWrongHtml(card, res) {
    if (!res || res.fullyCorrect) return "";
    if (card.type === "matching") {
      const pairById = {};
      card.items.forEach(function (p) { pairById[p.id] = p; });
      const rows = card.items.map(function (p) {
        const ok = !!(res.pairResults && res.pairResults[p.id]);
        const chosen = res.userMatches ? res.userMatches[p.id] : null;
        const chosenText = chosen ? pairById[chosen].right : "Not matched";
        return '<div class="match-feedback-row ' + (ok ? "ok" : "bad") + '"><span>' + App.icon(ok ? "check-circle" : "x", 15) + "</span><strong>" + App.esc(p.left) + "</strong><span>" + (ok ? "→ " + App.esc(chosenText) : "→ Your match: " + App.esc(chosenText) + " · Correct: <code>" + App.esc(p.letter + " — " + p.right) + "</code>") + "</span></div>";
      }).join("");
      return '<div class="review-item"><div class="review-item-head"><span class="status-pill bad">Matching · ' + res.points + "/" + res.max + ' points</span><span class="chip chip-muted">Fourth Question</span></div><p class="review-item-q">Match column A with column B</p>' + rows + "</div>";
    }
    const q = card.items[0];
    let yours = "";
    let correctHtml = "";
    if (card.category === "tf") {
      yours = res.userAnswer === true ? "True" : res.userAnswer === false ? "False" : "Not answered";
      correctHtml = q.answer ? "True" : "False";
    } else if (card.category === "complete") {
      yours = App.esc(res.userAnswer || "—");
      correctHtml = "<code>" + App.esc(q.originalAnswer) + "</code>";
    }
    let extra = "";
    if (card.category === "code") {
      extra = '<div class="tiny muted strong" style="letter-spacing:.08em;text-transform:uppercase;margin:10px 0 6px">Your answer</div>' +
        '<div class="output-block" style="color:#fecdd3">' + (res.userAnswer ? App.esc(res.userAnswer) : "Not answered") + "</div>" +
        '<div class="tiny muted strong" style="letter-spacing:.08em;text-transform:uppercase;margin:12px 0 6px">Original worksheet answer</div>' +
        App.codeBlock(q.answer, { title: "original_answer.py", copy: true }) +
        (res.detail && !res.detail.passed ? App.issueList(res.detail.issues) : "") +
        '<p class="review-item-ans mt-8"><strong>Why:</strong> ' + App.esc(q.explanation) + "</p>";
    } else {
      extra = '<p class="review-item-ans"><strong>Your answer:</strong> ' + (card.category === "tf" ? App.esc(yours) : yours) + "</p>" +
        '<p class="review-item-ans"><strong>Correct answer:</strong> ' + correctHtml + "</p>" +
        '<p class="review-item-ans"><strong>Why:</strong> ' + App.esc(q.explanation) + "</p>";
    }
    return '<div class="review-item"><div class="review-item-head"><span class="status-pill bad">Incorrect</span><span class="chip chip-muted">' + App.esc(categoryTitle(card.category)) + "</span></div>" +
      '<p class="review-item-q">' + App.esc(q.prompt) + "</p>" + extra + "</div>";
  }

  function renderSummary() {
    const sum = session.summary;
    const m = Progress.getMetrics();
    const isRetry = session.mode === "retry";
    const wrongCards = session.cards.filter(function (c) { return !fullyCorrect(session.results[c.key]); });
    const totalCards = session.cards.length;

    let message = "Keep building — review the explanations, then try again.";
    if (sum.pct >= 90) message = "Outstanding! You are ready for the exam questions on this material.";
    else if (sum.pct >= 75) message = "Great work! Review the few mistakes below and retry them.";
    else if (sum.pct >= 50) message = "Good progress. Study the missed items and retry the incorrect questions.";

    /* breakdown by category (only categories present in this session) */
    const cats = ["tf", "complete", "code", "match"];
    const cells = cats.map(function (cat) {
      const cards = session.cards.filter(function (c) { return c.category === cat; });
      if (!cards.length) return "";
      let pts = 0, max = 0;
      cards.forEach(function (c) { max += c.max; const r = session.results[c.key]; if (r) pts += r.points; });
      return '<div class="summary-cell ' + (pts === max ? "good" : pts === 0 ? "bad" : "") + '"><span>' + App.esc(categoryTitle(cat).split("·")[1].trim()) + "</span><strong>" + pts + " / " + max + " pts</strong></div>";
    }).join("");

    const wrongHtml = wrongCards.length
      ? '<div class="section-head" style="margin-bottom:8px"><h3 class="section-title" style="font-size:16px">' + App.icon("alert", 17) + ' Review your mistakes (' + wrongCards.length + ")</h3></div><div class=\"review-list\">" + wrongCards.map(function (c) { return summaryWrongHtml(c, session.results[c.key]); }).join("") + "</div>"
      : '<div class="callout callout-success mt-16">' + App.icon("trophy", 18) + '<div><p class="callout-title">Perfect score — no mistakes to review!</p><p>You answered every card correctly. Try the full solve again later to keep it fresh.</p></div></div>';

    viewEl.innerHTML =
      '<div class="page-head"><div><span class="eyebrow">' + App.icon("trophy", 14) + (isRetry ? " Retry complete" : " Solve complete") + '</span><h2 class="page-title">' + (isRetry ? "Retry Results" : "Solve Results") + '</h2><p class="page-sub">' + App.esc(message) + "</p></div></div>" +
      '<div class="card summary-card">' +
        '<div class="summary-hero">' + App.ring(sum.pct, { size: 170, stroke: 14, label: "Score", ariaLabel: "Score " + sum.pct + " percent" }) +
          "<h2>" + sum.score + " / " + sum.total + " points</h2><p>" + sum.pct + "% · " + (totalCards - wrongCards.length) + " of " + totalCards + " cards fully correct</p></div>" +
        '<div class="summary-grid">' + cells + "</div>" +
        '<div class="callout ' + (sum.pct >= 75 ? "callout-success" : "callout-info") + '">' + App.icon(sum.pct >= 75 ? "check-circle" : "info", 18) + '<div><p class="callout-title">' + (isRetry ? "Retry session saved" : "Progress saved automatically") + "</p><p>Your overall worksheet mastery is now " + m.masteredCount + " of " + m.totalWorksheet + " answer parts (" + Math.round(m.solvePct) + "%).</p></div></div>" +
        '<div class="flex flex-wrap gap-8 justify-center mt-16">' +
          (wrongCards.length ? '<button type="button" class="btn btn-primary" data-retry-wrong>' + App.icon("rotate-ccw", 16) + " Retry " + wrongCards.length + " incorrect card" + (wrongCards.length === 1 ? "" : "s") + "</button>" : "") +
          '<button type="button" class="btn btn-secondary" data-restart-full>' + App.icon("refresh", 16) + " Restart full solve</button>" +
          '<button type="button" class="btn btn-secondary" data-goto="worksheet-study">' + App.icon("book", 16) + " Back to Study</button>" +
          '<button type="button" class="btn btn-ghost" data-goto="dashboard">Dashboard</button>' +
        "</div>" +
        wrongHtml +
      "</div>";

    const retryBtn = viewEl.querySelector("[data-retry-wrong]");
    if (retryBtn) retryBtn.addEventListener("click", function () {
      startSession(wrongCards.map(function (c) { return c.key; }), "retry");
      renderActive();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const restartBtn = viewEl.querySelector("[data-restart-full]");
    if (restartBtn) restartBtn.addEventListener("click", function () {
      startSession(null, "full");
      renderActive();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  Views.worksheetSolve = {
    render: function (container) {
      viewEl = container;
      ensureSession();
      renderActive();
    },
    resetLocalState: function () {
      session = null;
    }
  };
})();
