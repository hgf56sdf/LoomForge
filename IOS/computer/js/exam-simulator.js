/* ==========================================================================
   exam-simulator.js — Final Exam Simulator
   3 full exam models (teacher's structure), full-screen exam overlay with
   countdown timer & navigator, auto-grading, results, full review with
   source-type indicators (review only), retry-incorrect mode.
   ========================================================================== */
(function () {
  window.Views = window.Views || {};

  const MODELS = questionBank.examModels;
  const SOURCE_ORDER = ["EXACT", "MODIFIED", "CONVERTED", "PREDICTED"];
  const PART_LABELS = {
    tf: "Part 1 · True / False",
    complete: "Part 2 · Complete",
    matching: "Part 3 · Matching",
    coding: "Part 4 · Practical Coding"
  };
  const NAV_PART_LABELS = {
    tf: "Part 1 · True / False",
    complete: "Part 2 · Complete",
    matching: "Part 3 · Matching",
    coding: "Part 4 · Coding"
  };
  const PART_NAMES = { tf: "True or False", complete: "Complete", matching: "Matching", coding: "Practical Coding" };

  let viewEl = null;
  let active = null;       /* in-progress attempt (exam overlay) */
  const state = {
    view: "landing",       /* landing | results | review */
    currentModelId: null,
    currentResults: null,
    review: null           /* { modelId, model, questions, result, isRetry } */
  };

  /* ------------------------------- Utilities ------------------------------- */
  function getModel(modelId) { return MODELS.find(function (m) { return m.id === modelId; }) || null; }

  function esc(s) { return App.esc(s); }

  function sourceBadge(type) {
    return '<span class="src-badge src-' + esc(type) + '">' + esc(type) + "</span>";
  }

  function formatClock(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const mm = Math.floor(totalSec / 60);
    const ss = totalSec % 60;
    return (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
  }

  function formatDuration(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    const mm = Math.floor(sec / 60);
    const ss = sec % 60;
    if (mm === 0) return ss + " sec";
    return mm + " min " + (ss < 10 ? "0" : "") + ss + " sec";
  }

  function partName(part) { return PART_NAMES[part] || part; }

  function modelQuestionCount(model) { return model.questions.length; }

  function isQuestionAnswered(q, ans) {
    if (q.part === "tf") return ans === true || ans === false;
    if (q.part === "complete") return typeof ans === "string" && ans.trim().length > 0;
    if (q.part === "matching") return !!ans && typeof ans === "object" && Object.keys(ans).length > 0;
    if (q.part === "coding") return typeof ans === "string" && ans.trim().length > 0;
    return false;
  }

  function answeredCount(questions, answers) {
    return questions.filter(function (q) { return isQuestionAnswered(q, answers[q.id]); }).length;
  }

  function flaggedCount(questions, flagged) {
    return questions.filter(function (q) { return !!flagged[q.id]; }).length;
  }

  function mixBarHtml(mix) {
    const total = mix.total || 1;
    let bar = '<div class="mix-bar">';
    SOURCE_ORDER.forEach(function (k) {
      if (mix[k] > 0) bar += '<span class="mix-seg mix-' + k + '" style="width:' + ((mix[k] / total) * 100).toFixed(1) + '%" title="' + k + ": " + mix[k] + '"></span>';
    });
    bar += "</div>";
    let legend = '<div class="mix-legend">';
    SOURCE_ORDER.forEach(function (k) {
      legend += '<span><i class="mix-dot ' + k + '"></i>' + k + " " + mix[k] + "</span>";
    });
    legend += "</div>";
    return bar + legend;
  }

  function sourceSummaryHtml(mix) {
    const total = mix.total || 1;
    const colors = { EXACT: "#34d399", MODIFIED: "#38bdf8", CONVERTED: "#a78bfa", PREDICTED: "#fbbf24" };
    return '<div class="mix-summary-list">' + SOURCE_ORDER.map(function (k) {
      const pct = Math.round((mix[k] / total) * 100);
      return '<div class="mix-summary-row"><span>' + sourceBadge(k) + '</span><div class="mix-summary-bar"><span style="width:' + pct + "%;background:" + colors[k] + '"></span></div><strong>' + mix[k] + "</strong></div>";
    }).join("") + "</div>";
  }

  /* ==========================================================================
     GRADING
     ========================================================================== */
  function gradeExam(model, questions, answers, meta) {
    meta = meta || {};
    questions = questions || model.questions;
    const outcomes = {};
    const parts = {
      tf: { score: 0, max: 0, correct: 0, count: 0, answered: 0 },
      complete: { score: 0, max: 0, correct: 0, count: 0, answered: 0 },
      matching: { score: 0, max: 0, correctPairs: 0, pairCount: 0, fullyCorrect: false, count: 0, answered: 0 },
      coding: { score: 0, max: 0, correct: 0, count: 0, answered: 0 }
    };
    let score = 0;
    let total = 0;
    let correctQuestions = 0;
    let unanswered = 0;
    const savedAnswers = {};

    questions.forEach(function (q) {
      const raw = answers[q.id];
      const part = q.part;
      const answered = isQuestionAnswered(q, raw);
      parts[part].count += 1;
      parts[part].max += q.marks;
      total += q.marks;
      if (answered) parts[part].answered += 1;
      else unanswered += 1;

      if (part === "tf") {
        const userAns = raw === true || raw === false ? raw : null;
        const ok = userAns === q.answer;
        savedAnswers[q.id] = userAns;
        if (ok) { parts.tf.score += q.marks; parts.tf.correct += 1; score += q.marks; correctQuestions += 1; }
        outcomes[q.id] = { correct: ok, earned: ok ? q.marks : 0, max: q.marks, userAnswer: userAns };
      } else if (part === "complete") {
        const userAns = typeof raw === "string" ? raw : "";
        savedAnswers[q.id] = userAns;
        const accepted = q.accepted && q.accepted.length ? q.accepted : [q.answer];
        const ok = answered && App.checkTextAnswer(userAns, accepted);
        if (ok) { parts.complete.score += q.marks; parts.complete.correct += 1; score += q.marks; correctQuestions += 1; }
        outcomes[q.id] = { correct: ok, earned: ok ? q.marks : 0, max: q.marks, userAnswer: userAns };
      } else if (part === "matching") {
        const userObj = raw && typeof raw === "object" ? raw : {};
        const saved = {};
        let correctPairs = 0;
        let answeredPairs = 0;
        const pairOutcomes = {};
        q.pairs.forEach(function (p) {
          const chosen = typeof userObj[p.id] === "string" ? userObj[p.id] : null;
          if (chosen) { saved[p.id] = chosen; answeredPairs += 1; }
          const ok = chosen === p.id;
          if (ok) correctPairs += 1;
          pairOutcomes[p.id] = { correct: ok, chosen: chosen };
        });
        savedAnswers[q.id] = saved;
        const fully = correctPairs === q.pairs.length;
        const earned = Math.min(q.marks, correctPairs);
        parts.matching.score += earned;
        parts.matching.correctPairs += correctPairs;
        parts.matching.pairCount += q.pairs.length;
        if (fully) { parts.matching.fullyCorrect = true; correctQuestions += 1; }
        score += earned;
        outcomes[q.id] = {
          correct: fully, partial: correctPairs > 0 && !fully, earned: earned, max: q.marks,
          userAnswer: saved, pairOutcomes: pairOutcomes, correctPairs: correctPairs,
          answeredPairs: answeredPairs, pairCount: q.pairs.length
        };
      } else if (part === "coding") {
        const userAns = typeof raw === "string" ? raw : "";
        savedAnswers[q.id] = userAns;
        let ev = null;
        let ok = false;
        if (answered) {
          ev = CodeChecker.evaluateSubmission(userAns, q.expectedCode, {
            acceptedVariations: q.acceptedVariations || [],
            acceptPatterns: q.acceptPatterns || []
          });
          ok = ev.passed;
        }
        if (ok) { parts.coding.score += q.marks; parts.coding.correct += 1; score += q.marks; correctQuestions += 1; }
        outcomes[q.id] = { correct: ok, earned: ok ? q.marks : 0, max: q.marks, userAnswer: userAns, evalResult: ev };
      }
    });

    const pct = total ? Math.round((score / total) * 100) : 0;
    return {
      modelId: model.id,
      modelName: model.name,
      mode: meta.mode || "official",
      submittedAt: new Date().toISOString(),
      timeUsedSec: meta.timeUsedSec || 0,
      timedOut: !!meta.timedOut,
      score: score,
      total: total,
      pct: pct,
      correctQuestions: correctQuestions,
      totalQuestions: questions.length,
      wrongCount: Math.max(0, questions.length - correctQuestions - unanswered),
      unanswered: unanswered,
      parts: parts,
      outcomes: outcomes,
      userAnswers: savedAnswers
    };
  }

  /* ==========================================================================
     EXAM OVERLAY — taking the exam
     ========================================================================== */
  function openOverlayRoot() {
    const root = document.getElementById("exam-overlay");
    root.classList.add("open");
    root.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeOverlayDom() {
    const root = document.getElementById("exam-overlay");
    root.classList.remove("open");
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = "";
    document.body.style.overflow = "";
  }

  function closeMobileNav() {
    const nav = document.getElementById("exam-nav");
    const bd = document.getElementById("exam-nav-backdrop");
    if (nav) nav.classList.remove("open");
    if (bd) bd.classList.remove("open");
  }

  function activeTitle(att) {
    const m = getModel(att.modelId);
    return (att.mode === "official" ? "Final Exam · " : "Retry Practice · ") + "Model " + m.modelNumber + " — " + m.name;
  }

  function activeSubtitle(att) {
    const m = getModel(att.modelId);
    if (att.mode === "retry") {
      const marks = att.questions.reduce(function (s, q) { return s + q.marks; }, 0);
      return "Retry of incorrect questions · " + att.questions.length + " question" + (att.questions.length === 1 ? "" : "s") + " · " + marks + " marks · no time limit";
    }
    return m.questions.length + " questions · " + m.totalMarks + " marks · " + m.timeLimitMin + " minutes · read every question carefully";
  }

  function questionMetaHtml(q, att) {
    let html = '<span class="exam-qnum">Question ' + q.number + " of " + getModel(att.modelId).questions.length + "</span>";
    html += '<span class="chip chip-primary">' + esc(PART_LABELS[q.part]) + "</span>";
    if (q.part === "coding") html += q.isBonus ? '<span class="chip chip-warning">Bonus</span>' : '<span class="chip chip-info">Regular</span>';
    html += '<span class="chip chip-muted">' + q.marks + " mark" + (q.marks === 1 ? "" : "s") + "</span>";
    if (att.flagged[q.id]) html += '<span class="chip chip-warning">' + App.icon("flag", 12) + " Flagged</span>";
    return html;
  }

  function examPromptHtml(q) {
    if (q.part === "complete") return esc(q.prompt).replace(/_{4,}/g, '<span class="inline-blank" aria-label="blank"></span>');
    return esc(q.prompt);
  }

  function examMatchingBoardHtml(q, att) {
    const cur = att.ui[q.id];
    const answers = att.answers[q.id] || {};
    const pairById = {};
    q.pairs.forEach(function (p) { pairById[p.id] = p; });
    const rightOrder = cur.rightOrder;
    const letterOf = {};
    rightOrder.forEach(function (pid, i) { letterOf[pid] = String.fromCharCode(65 + i); });

    const leftHtml = q.pairs.map(function (p) {
      const assigned = answers[p.id];
      const cls = ["match-item"];
      if (cur.selectedLeft === p.id) cls.push("selected");
      if (assigned) cls.push("assigned");
      return '<button type="button" class="' + cls.join(" ") + '" data-exam-match-left="' + p.id + '">' +
        '<span class="match-badge">' + (assigned ? letterOf[assigned] : "–") + '</span><span class="match-left-text">' + esc(p.left) + "</span></button>";
    }).join("");

    const rightHtml = rightOrder.map(function (pid) {
      const p = pairById[pid];
      const matchedLeft = Object.keys(answers).find(function (lid) { return answers[lid] === pid; });
      const cls = ["match-item"];
      if (matchedLeft) cls.push("assigned");
      return '<button type="button" class="' + cls.join(" ") + '" data-exam-match-right="' + pid + '">' +
        '<span class="match-badge">' + letterOf[pid] + '</span><span class="match-right-text">' + esc(p.right) + "</span></button>";
    }).join("");

    const assignedCount = Object.keys(answers).length;
    return '<p class="q-prompt-lead">Each pair = 1 mark. Column B is shuffled. Click an item in Column A, then its match in Column B.</p>' +
      '<div class="match-board">' +
        '<div class="match-col"><div class="match-col-title"><span>Column A · code / method</span><span>' + assignedCount + " of " + q.pairs.length + ' assigned</span></div>' + leftHtml + "</div>" +
        '<div class="match-col"><div class="match-col-title"><span>Column B · description</span><span>Shuffled</span></div>' + rightHtml + "</div>" +
      "</div>" +
      (assignedCount ? '<div class="match-tools"><span class="match-help">' + assignedCount + " of " + q.pairs.length + ' pairs matched. You can change any match before submitting.</span><button type="button" class="btn btn-ghost btn-sm" data-exam-match-clear>' + App.icon("rotate-ccw", 14) + " Clear all matches</button></div>" : '<div class="match-tools"><span class="match-help">No pairs matched yet. Matches can be changed at any time before you submit.</span></div>');
  }

  function questionCardHtml(q, att) {
    const curAns = att.answers[q.id];
    let answerHtml = "";

    if (q.part === "tf") {
      const choices = [{ val: true, label: "True", mark: "✓" }, { val: false, label: "False", mark: "✗" }];
      answerHtml = '<div class="choice-grid" role="group" aria-label="Choose True or False">' + choices.map(function (c) {
        const sel = curAns === c.val;
        return '<button type="button" class="choice-btn ' + (sel ? "selected" : "") + '" data-exam-choice="' + c.val + '" aria-pressed="' + sel + '"><span class="choice-dot">' + c.mark + "</span><span>" + c.label + "</span></button>";
      }).join("") + "</div>";
    } else if (q.part === "complete") {
      const model = getModel(att.modelId);
      answerHtml = '<div class="word-bank-inline"><span class="wb-label">Word bank:</span>' +
        model.wordBank.map(function (w) { return '<span class="wb-chip">' + esc(w) + "</span>"; }).join("") +
        "</div>" +
        '<div class="text-answer-row"><input type="text" class="text-input" id="exam-answer-input" value="' + esc(curAns || "") + '" placeholder="Type the missing word, symbol or command…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer for question ' + q.number + '">' +
        "</div>" +
        '<p class="input-hint">Type your answer. Capitalization and spacing around parentheses are ignored when marking. Not all word-bank words have to be used.</p>';
    } else if (q.part === "matching") {
      answerHtml = examMatchingBoardHtml(q, att);
    } else if (q.part === "coding") {
      answerHtml = '<div class="exam-code-wrap">' +
        App.editorHTML("exam-code-editor", {
          value: curAns || "", className: "code-editor-lg", title: "answer.py",
          ariaLabel: "Code answer for question " + q.number,
          placeholder: "Write your full Python code here…"
        }) +
        '<div class="editor-hint">' + App.icon("info", 14) + " Write complete Python code. Answers are checked only after you submit the exam. Blank lines and cosmetic spaces around punctuation are ignored; names, values, strings, indentation and line order matter.</div></div>";
    }

    const idx = att.index;
    const total = att.questions.length;
    const isLast = idx === total - 1;
    const flagged = !!att.flagged[q.id];
    const promptClass = q.part === "coding" ? "exam-qtext code-prompt" : "exam-qtext";

    return '<div class="exam-qmeta">' + questionMetaHtml(q, att) + "</div>" +
      '<h2 class="' + promptClass + '">' + examPromptHtml(q) + "</h2>" +
      '<div class="exam-answer-area">' + answerHtml + "</div>" +
      '<div class="exam-qfoot">' +
        '<div class="exam-qfoot-group">' +
          '<button type="button" class="btn btn-secondary" data-prev-q ' + (idx === 0 ? "disabled" : "") + ">" + App.icon("arrow-left", 16) + " Previous</button>" +
          '<button type="button" class="btn btn-outline exam-flag-btn ' + (flagged ? "active" : "") + '" data-flag-q aria-pressed="' + flagged + '">' + App.icon("flag", 16) + " " + (flagged ? "Flagged" : "Flag for review") + "</button>" +
        "</div>" +
        '<div class="exam-qfoot-group">' +
          (isLast
            ? '<button type="button" class="btn btn-primary" data-open-submit>' + App.icon("check-circle", 16) + " Review &amp; Submit</button>"
            : '<button type="button" class="btn btn-primary" data-next-q>Next ' + App.icon("arrow-right", 16) + "</button>") +
        "</div>" +
      "</div>";
  }

  function examNavHtml() {
    const att = active;
    let html = '<div class="exam-nav-head"><h3>' + App.icon("grid", 15) + ' Question navigator</h3><button type="button" class="icon-btn exam-nav-close" data-nav-close aria-label="Close navigator">' + App.icon("x", 18) + "</button></div>";
    ["tf", "complete", "matching", "coding"].forEach(function (part) {
      const items = [];
      att.questions.forEach(function (q, i) { if (q.part === part) items.push({ q: q, i: i }); });
      if (!items.length) return;
      const marks = items.reduce(function (s, x) { return s + x.q.marks; }, 0);
      const sub = part === "matching" ? "5 pairs · " + marks + " marks" : items.length + " question" + (items.length === 1 ? "" : "s") + " · " + marks + " marks";
      html += '<div class="exam-nav-group"><div class="exam-nav-group-label"><span>' + esc(NAV_PART_LABELS[part]) + "</span><span>" + sub + '</span></div><div class="exam-nav-grid">';
      items.forEach(function (x) {
        const ans = att.answers[x.q.id];
        const answered = isQuestionAnswered(x.q, ans);
        const cls = ["nav-q"];
        if (answered) cls.push("answered");
        if (x.i === att.index) cls.push("current");
        if (att.flagged[x.q.id]) cls.push("flagged");
        html += '<button type="button" class="' + cls.join(" ") + '" data-nav-index="' + x.i + '" aria-label="Question ' + x.q.number + (answered ? ", answered" : ", unanswered") + (att.flagged[x.q.id] ? ", flagged" : "") + '">' + x.q.number + "</button>";
      });
      html += "</div></div>";
    });
    const answered = answeredCount(att.questions, att.answers);
    const flagged = flaggedCount(att.questions, att.flagged);
    html += '<div class="exam-nav-legend"><span><i class="nav-dot answered"></i>Answered</span><span><i class="nav-dot"></i>Unanswered</span><span><i class="nav-dot current"></i>Current</span><span><i class="nav-dot flagged"></i>Flagged</span></div>';
    html += '<div class="exam-nav-summary"><strong>' + answered + "</strong> of " + att.questions.length + " answered · <strong>" + flagged + "</strong> flagged</div>";
    html += '<button type="button" class="btn btn-primary exam-nav-submit" data-open-submit>' + App.icon("check-circle", 16) + (att.mode === "official" ? " Submit Exam" : " Submit Retry") + "</button>";
    return html;
  }

  function updateExamChrome() {
    if (!active) return;
    const nav = document.getElementById("exam-nav");
    if (nav) nav.innerHTML = examNavHtml();
    const status = document.getElementById("exam-paper-status");
    if (status) {
      const answered = answeredCount(active.questions, active.answers);
      const flagged = flaggedCount(active.questions, active.flagged);
      status.textContent = "Answered " + answered + " / " + active.questions.length + " · Flagged " + flagged;
    }
  }

  function renderExamQuestion() {
    if (!active) return;
    const card = document.getElementById("exam-qcard");
    if (!card) return;
    const q = active.questions[active.index];
    card.innerHTML = questionCardHtml(q, active);

    /* Bind live inputs (clicks are delegated) */
    const textInput = document.getElementById("exam-answer-input");
    if (textInput) {
      textInput.addEventListener("input", function () {
        if (!active) return;
        active.answers[q.id] = textInput.value;
        updateExamChrome();
      });
    }
    const codeTa = document.getElementById("exam-code-editor");
    if (codeTa) {
      App.bindEditor(document.getElementById("exam-overlay"), "exam-code-editor", {
        onInput: function (val) {
          if (!active) return;
          active.answers[q.id] = val;
          updateExamChrome();
        }
      });
    }
  }

  function goToQuestion(index) {
    if (!active) return;
    const max = active.questions.length - 1;
    active.index = Math.max(0, Math.min(max, index));
    closeMobileNav();
    renderExamQuestion();
    updateExamChrome();
    const scroller = document.getElementById("exam-overlay-inner");
    if (scroller) scroller.scrollTop = 0;
  }

  function openExamOverlay() {
    const att = active;
    const overlay = document.getElementById("exam-overlay");
    openOverlayRoot();
    overlay.innerHTML =
      '<div class="exam-overlay" id="exam-overlay-inner">' +
        '<div class="exam-topbar">' +
          '<div class="exam-topbar-left"><div class="exam-topbar-badge">' + App.icon("clipboard", 19) + '</div><div class="exam-topbar-text"><div class="exam-topbar-title">' + esc(activeTitle(att)) + '</div><div class="exam-topbar-sub">' + esc(activeSubtitle(att)) + "</div></div></div>" +
          '<div class="exam-topbar-right">' +
            (att.mode === "official"
              ? '<div class="exam-timer" id="exam-timer" aria-label="Time remaining">' + App.icon("clock", 15) + "<span>60:00</span></div>"
              : '<span class="chip chip-warning">' + App.icon("rotate-ccw", 13) + " Practice retry</span>") +
            '<button type="button" class="btn btn-secondary btn-sm exam-nav-toggle" data-nav-toggle>' + App.icon("grid", 15) + ' <span class="btn-text-long">Questions</span></button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-open-submit>' + App.icon("check-circle", 15) + ' <span class="btn-text-long">Submit</span></button>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-exit-exam aria-label="Exit exam">' + App.icon("x", 15) + ' <span class="btn-text-long">Exit</span></button>' +
          "</div>" +
        "</div>" +
        '<div class="exam-body">' +
          '<div class="exam-paper">' +
            '<div class="exam-paper-head"><span class="paper-title">' + App.icon("file-text", 14) + " " + (att.mode === "official" ? "Final Exam Paper" : "Retry Practice Paper") + '</span><span id="exam-paper-status"></span></div>' +
            '<div class="exam-qcard" id="exam-qcard"></div>' +
          "</div>" +
          '<aside class="exam-nav" id="exam-nav" aria-label="Question navigator"></aside>' +
          '<div class="exam-nav-backdrop" id="exam-nav-backdrop"></div>' +
        "</div>" +
      "</div>";
    overlay.onclick = onOverlayClick;
    renderExamQuestion();
    updateExamChrome();
  }

  function startExam(modelId, mode, opts) {
    const model = getModel(modelId);
    if (!model) return;
    if (active) abortActive();
    opts = opts || {};
    const questions = opts.questions && opts.questions.length ? opts.questions.slice() : model.questions.slice();
    const answers = {};
    const flagged = {};
    const ui = {};
    questions.forEach(function (q) {
      answers[q.id] = q.part === "tf" ? null : q.part === "matching" ? {} : "";
      flagged[q.id] = false;
      if (q.part === "matching") ui[q.id] = { rightOrder: App.shuffle(q.pairs.map(function (p) { return p.id; })), selectedLeft: null };
    });
    const now = Date.now();
    active = {
      attemptId: now + "-" + Math.random().toString(36).slice(2, 8),
      modelId: model.id,
      mode: mode === "retry" ? "retry" : "official",
      questions: questions,
      answers: answers,
      flagged: flagged,
      ui: ui,
      index: 0,
      startedAt: now,
      endAt: mode === "retry" ? null : now + model.timeLimitMin * 60 * 1000,
      timerId: null,
      finalizing: false
    };
    openExamOverlay();
    if (active.mode === "official") {
      active.timerId = setInterval(timerTick, 250);
      timerTick();
    }
  }

  function timerTick() {
    if (!active || active.mode !== "official") return;
    const remaining = active.endAt - Date.now();
    const el = document.getElementById("exam-timer");
    if (el) {
      const span = el.querySelector("span");
      if (span) span.textContent = formatClock(remaining);
      el.classList.toggle("warning", remaining <= 10 * 60 * 1000 && remaining > 2 * 60 * 1000);
      el.classList.toggle("danger", remaining <= 2 * 60 * 1000);
    }
    if (remaining <= 0) finalizeAttempt(true);
  }

  function abortActive() {
    if (active) {
      if (active.timerId) clearInterval(active.timerId);
      active = null;
    }
    closeOverlayDom();
  }

  function onOverlayClick(e) {
    const t = e.target;
    if (!active || !t.closest) return;
    const att = active;
    const q = att.questions[att.index];

    const choice = t.closest("[data-exam-choice]");
    if (choice && q.part === "tf") {
      att.answers[q.id] = choice.getAttribute("data-exam-choice") === "true";
      renderExamQuestion();
      updateExamChrome();
      return;
    }
    const flagBtn = t.closest("[data-flag-q]");
    if (flagBtn) {
      att.flagged[q.id] = !att.flagged[q.id];
      renderExamQuestion();
      updateExamChrome();
      return;
    }
    if (t.closest("[data-prev-q]")) { goToQuestion(att.index - 1); return; }
    if (t.closest("[data-next-q]")) { goToQuestion(att.index + 1); return; }
    const navBtn = t.closest("[data-nav-index]");
    if (navBtn) { goToQuestion(parseInt(navBtn.getAttribute("data-nav-index"), 10)); return; }
    if (t.closest("[data-open-submit]")) { openSubmitConfirm(); return; }
    if (t.closest("[data-nav-toggle]")) {
      const nav = document.getElementById("exam-nav");
      const bd = document.getElementById("exam-nav-backdrop");
      if (nav) nav.classList.add("open");
      if (bd) bd.classList.add("open");
      return;
    }
    if (t.closest("[data-nav-close]") || t.closest("#exam-nav-backdrop")) { closeMobileNav(); return; }
    if (t.closest("[data-exit-exam]")) { confirmExitExam(); return; }

    if (q.part === "matching") {
      const cur = att.ui[q.id];
      const leftBtn = t.closest("[data-exam-match-left]");
      if (leftBtn) {
        const lid = leftBtn.getAttribute("data-exam-match-left");
        cur.selectedLeft = cur.selectedLeft === lid ? null : lid;
        renderExamQuestion();
        return;
      }
      const rightBtn = t.closest("[data-exam-match-right]");
      if (rightBtn) {
        const rid = rightBtn.getAttribute("data-exam-match-right");
        const ans = att.answers[q.id] || {};
        if (cur.selectedLeft) {
          Object.keys(ans).forEach(function (lid) { if (lid !== cur.selectedLeft && ans[lid] === rid) delete ans[lid]; });
          ans[cur.selectedLeft] = rid;
          att.answers[q.id] = ans;
          cur.selectedLeft = null;
          renderExamQuestion();
          updateExamChrome();
        } else {
          const owner = Object.keys(ans).find(function (lid) { return ans[lid] === rid; });
          if (owner) {
            delete ans[owner];
            att.answers[q.id] = ans;
            renderExamQuestion();
            updateExamChrome();
          } else {
            App.toast("First click an item in Column A, then click its match in Column B.", "info", 2100);
          }
        }
        return;
      }
      if (t.closest("[data-exam-match-clear]")) {
        att.answers[q.id] = {};
        cur.selectedLeft = null;
        renderExamQuestion();
        updateExamChrome();
        return;
      }
    }
  }

  function openSubmitConfirm() {
    if (!active || active.finalizing) return;
    const att = active;
    const answered = answeredCount(att.questions, att.answers);
    const flagged = flaggedCount(att.questions, att.flagged);
    const unanswered = att.questions.length - answered;
    let extra = "";
    if (att.mode === "official") {
      const rem = Math.max(0, att.endAt - Date.now());
      extra = "<p>Time remaining: <strong>" + formatClock(rem) + "</strong>.</p>";
    }
    const summary = "<p>You have answered <strong>" + answered + " of " + att.questions.length + "</strong> questions. <strong>" + unanswered + "</strong> " + (unanswered === 1 ? "is" : "are") + " unanswered and <strong>" + flagged + "</strong> " + (flagged === 1 ? "is" : "are") + " flagged for review.</p>" + extra + "<p>You will not be able to change your answers after submitting.</p>";
    App.confirmDialog({
      title: att.mode === "official" ? "Submit your exam?" : "Submit this retry?",
      messageHtml: summary,
      confirmLabel: att.mode === "official" ? "Submit exam" : "Submit retry",
      cancelLabel: "Keep working",
      icon: "clipboard",
      danger: false
    }).then(function (ok) {
      if (!ok) return;
      if (active !== att || att.finalizing) return;
      finalizeAttempt(false);
    });
  }

  function confirmExitExam() {
    if (!active) return;
    const att = active;
    App.confirmDialog({
      title: "Exit the exam without submitting?",
      message: "Your answers for this attempt will be discarded and no result will be saved. If this is an official exam, the timer keeps running while this dialog is open.",
      confirmLabel: "Exit exam",
      cancelLabel: "Stay in exam",
      icon: "alert",
      danger: true
    }).then(function (ok) {
      if (!ok) return;
      if (active !== att) return;
      abortActive();
      App.toast("Exam exited — no result was saved.", "info", 2400);
    });
  }

  function finalizeAttempt(timedOut) {
    if (!active || active.finalizing) return;
    active.finalizing = true;
    const att = active;
    const model = getModel(att.modelId);
    if (att.timerId) { clearInterval(att.timerId); att.timerId = null; }
    const limitSec = model.timeLimitMin * 60;
    const elapsed = Math.max(0, Math.round((Date.now() - att.startedAt) / 1000));
    const timeUsedSec = att.mode === "official" ? Math.min(limitSec, elapsed) : elapsed;
    const result = gradeExam(model, att.questions, att.answers, { mode: att.mode, timeUsedSec: timeUsedSec, timedOut: !!timedOut });

    active = null;
    /* Close an open submit confirmation (e.g. when time ran out while it was open) */
    const modalRoot = document.getElementById("modal-root");
    if (modalRoot && modalRoot.classList.contains("open")) App.closeModal();
    closeOverlayDom();

    if (att.mode === "official") {
      Progress.recordExam(model.id, result);
      state.currentResults = result;
      state.currentModelId = model.id;
      state.review = null;
      state.view = "results";
      renderView();
      window.scrollTo(0, 0);
      if (timedOut) App.toast("Time is up! Your exam was submitted automatically.", "info", 4500);
    } else {
      state.review = { modelId: model.id, model: model, questions: att.questions.slice(), result: result, isRetry: true };
      state.view = "review";
      renderView();
      window.scrollTo(0, 0);
    }
  }

  /* ==========================================================================
     BRIEFING & LANDING
     ========================================================================== */
  function openBriefing(modelId) {
    const model = getModel(modelId);
    if (!model) return;
    const mix = questionBank.getSourceMix(model);
    const totalQ = model.questions.length;
    const codingMarks = model.questions.filter(function (q) { return q.part === "coding"; }).reduce(function (s, q) { return s + q.marks; }, 0);
    const bodyHtml =
      '<p style="margin-bottom:12px">' + esc(model.description) + "</p>" +
      '<div class="brief-meta">' +
        '<div class="brief-meta-cell"><strong>' + totalQ + "</strong><span>Questions</span></div>" +
        '<div class="brief-meta-cell"><strong>' + model.totalMarks + "</strong><span>Marks</span></div>" +
        '<div class="brief-meta-cell"><strong>' + model.timeLimitMin + " min</strong><span>Time</span></div>" +
        '<div class="brief-meta-cell"><strong>' + mix.total + "</strong><span>Source items</span></div>" +
      "</div>" +
      '<table class="brief-table"><thead><tr><th>Part</th><th>What you do</th><th>Questions</th><th>Marks</th></tr></thead><tbody>' +
        '<tr><td><strong>Part 1</strong></td><td>True or False — put ✓ or ✗ (click True / False)</td><td>5</td><td>5</td></tr>' +
        '<tr><td><strong>Part 2</strong></td><td>Complete the sentence — one word bank is shown</td><td>10</td><td>10</td></tr>' +
        '<tr><td><strong>Part 3</strong></td><td>Matching — 5 pairs on one board, 1 mark per pair</td><td>5 pairs</td><td>5</td></tr>' +
        '<tr><td><strong>Part 4</strong></td><td>Practical coding — 2 regular + 1 bonus</td><td>3</td><td>' + codingMarks + "</td></tr>" +
        '<tr><td colspan="2"><strong>Total</strong></td><td><strong>' + totalQ + " questions</strong></td><td><strong>" + model.totalMarks + " marks</strong></td></tr>" +
      "</tbody></table>" +
      '<div class="brief-instructions"><h4>Exam instructions</h4><ol>' +
        "<li>The exam has <strong>" + totalQ + " questions</strong> in 4 parts. The matching question contains 5 pairs and is worth 5 marks (1 per pair).</li>" +
        "<li>You have <strong>" + model.timeLimitMin + " minutes</strong>. The countdown starts when you click <em>Start Exam</em> and the exam submits automatically at 00:00.</li>" +
        "<li>Move between questions with <em>Previous</em> / <em>Next</em> or the question navigator. You can change any answer and flag questions for review before submitting.</li>" +
        "<li>No answers, explanations or source-type labels are shown during the exam. Submit to see your score and full corrections.</li>" +
        "<li>For coding questions, write complete Python code. Blank lines and cosmetic spaces around punctuation are ignored; names, values, strings, punctuation, indentation and line order are checked.</li>" +
      "</ol></div>" +
      '<p class="brief-source-note"><strong>Source alignment of this model:</strong> ' + mix.EXACT + " " + sourceBadge("EXACT") + ", " + mix.MODIFIED + " " + sourceBadge("MODIFIED") + ", " + mix.CONVERTED + " " + sourceBadge("CONVERTED") + " across " + mix.total + " scored items. Source-type labels appear only in the review. This simulator is a preparation target built from your teacher's materials — it is not a guarantee of the actual exam contents.</p>";

    App.openModal({
      title: "Model " + model.modelNumber + " — " + model.name,
      subtitle: "Read the instructions before you start",
      icon: "clipboard",
      wide: true,
      dismissible: true,
      modalClass: "briefing-modal",
      bodyHtml: bodyHtml,
      footerHtml: '<button type="button" class="btn btn-secondary" data-close-modal>Cancel</button><button type="button" class="btn btn-primary" id="briefing-start-btn">' + App.icon("play", 16) + " Start Exam</button>",
      onMount: function (modalEl) {
        const btn = modalEl.querySelector("#briefing-start-btn");
        if (btn) btn.addEventListener("click", function () {
          App.closeModal();
          startExam(model.id, "official");
        });
      }
    });
  }

  function modelCardHtml(model, ex) {
    const mix = questionBank.getSourceMix(model);
    const attempted = ex && ex.attempts > 0;
    const hasLast = !!(ex && ex.lastResult);
    const lastDate = ex && ex.bestAt ? App.fmtDate(ex.bestAt) : "";
    const bestScore = attempted && ex.bestScore != null ? ex.bestScore + " / " + model.totalMarks : "—";
    const bestPct = attempted && typeof ex.bestPct === "number" ? Math.round(ex.bestPct) + "%" : "—";
    return '<article class="model-card model-' + model.modelNumber + '">' +
      '<span class="model-badge">MODEL ' + model.modelNumber + " · " + esc(model.name.toUpperCase()) + "</span>" +
      '<div class="model-main">' +
        '<h3 class="model-title">' + esc(model.name) + "</h3>" +
        '<p class="model-tagline">' + esc(model.tagline) + "</p>" +
        '<div class="model-focus">' + model.focus.map(function (f) { return '<span class="chip chip-muted">' + esc(f) + "</span>"; }).join("") + "</div>" +
        '<div class="model-mix">' + mixBarHtml(mix) + "</div>" +
      "</div>" +
      '<div class="model-side">' +
        '<div class="model-stats">' +
          '<div class="model-stat"><strong>' + esc(bestPct) + "</strong><span>Best %</span></div>" +
          '<div class="model-stat"><strong>' + esc(bestScore) + "</strong><span>Best score</span></div>" +
          '<div class="model-stat"><strong>' + (ex && ex.attempts ? ex.attempts : 0) + "</strong><span>Attempts</span></div>" +
        "</div>" +
        '<div class="model-best">' + (attempted ? App.icon("trophy", 14) + " Best attempt: " + esc(lastDate) : App.icon("info", 14) + " Not attempted yet · 19 questions · 50 marks · 60 min") + "</div>" +
        '<div class="model-actions">' +
          '<button type="button" class="btn btn-primary" data-exam-start="' + model.id + '">' + App.icon("play", 15) + " " + (attempted ? "Retake Exam" : "Start Exam") + "</button>" +
          (hasLast ? '<button type="button" class="btn btn-secondary" data-exam-review-last="' + model.id + '">' + App.icon("eye", 15) + " Review last attempt</button>" : "") +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function renderLanding() {
    const st = Progress.getState();
    const simMix = questionBank.getSimulatorSourceMix();
    const strongCount = simMix.EXACT + simMix.MODIFIED;
    const strongPct = Math.round((strongCount / simMix.total) * 100);

    const html =
      '<div class="page-head">' +
        '<div><span class="eyebrow">' + App.icon("clipboard", 14) + ' Exam · 3 complete models</span><h2 class="page-title">Final Exam Simulator</h2><p class="page-sub">Three complete exam models in your teacher\'s final-exam format: <strong>5 True/False</strong>, <strong>10 Complete</strong>, a <strong>Matching section</strong>, and <strong>3 Coding questions</strong> (2 regular + 1 bonus). Every question comes from Worksheet 2, the G 12 Practical Revision, or the patterns in your old chapter test.</p></div>' +
        '<div class="flex flex-wrap gap-8"><span class="chip chip-primary">50 marks</span><span class="chip chip-info">60 minutes</span><span class="chip chip-muted">Auto-graded</span></div>' +
      "</div>" +

      '<section class="exam-intro">' +
        '<div><span class="eyebrow">' + App.icon("sparkles", 14) + ' Built around your teacher\'s materials</span><h2>Three full exam models.<br><span class="gradient-text">One teacher\'s style.</span></h2>' +
          "<p>Each model has the same structure as the real final: 5 True/False, 10 Complete, a matching board with 5 pairs, and 3 practical coding questions. The questions change between models — some are copied exactly, some have changed wording or values, and some are converted from another question type, just like your teacher did on the old chapter test.</p>" +
          '<div class="flex flex-wrap gap-8"><span class="chip chip-muted">' + App.icon("shield", 13) + ' No answers shown during the exam</span><span class="chip chip-muted">' + App.icon("clock", 13) + ' 60-minute countdown</span><span class="chip chip-muted">' + App.icon("target", 13) + ' Source labels only in review</span></div>' +
        "</div>" +
        '<div class="exam-intro-stats">' +
          '<div class="intro-stat"><strong>19</strong><span>questions per model<br>(5 T/F · 10 complete · 1 matching · 3 coding)</span></div>' +
          '<div class="intro-stat"><strong>50</strong><span>marks per model<br>(5 + 10 + 5 + 30 coding)</span></div>' +
          '<div class="intro-stat"><strong>60:00</strong><span>minutes on the timer<br>auto-submits at zero</span></div>' +
          '<div class="intro-stat"><strong>' + strongCount + " / " + simMix.total + '</strong><span>scored items are EXACT or MODIFIED<br>(' + strongPct + '% across all three models)</span></div>' +
        "</div>" +
      "</section>" +

      '<div class="callout callout-info mb-16">' + App.icon("info", 18) + '<div><p class="callout-title">How to read the source-mix bars</p><p>Every scored item is classified as ' + sourceBadge("EXACT") + " (copied from your materials), " + sourceBadge("MODIFIED") + " (same idea, wording or values changed), " + sourceBadge("CONVERTED") + " (a question transformed into another format) or " + sourceBadge("PREDICTED") + ". Across all 3 models: <strong>" + simMix.EXACT + " EXACT</strong>, <strong>" + simMix.MODIFIED + " MODIFIED</strong>, <strong>" + simMix.CONVERTED + " CONVERTED</strong> (" + simMix.PREDICTED + " predicted). This is a preparation target, not a guarantee of the actual exam.</p></div></div>" +

      '<div class="section-head"><div><h2 class="section-title">' + App.icon("layers", 18) + ' Choose an exam model</h2><p class="section-sub">Each model is a complete 50-mark paper. Your best score for each model is saved separately.</p></div></div>' +
      '<div class="model-grid">' + MODELS.map(function (model) { return modelCardHtml(model, st.exams[model.id]); }).join("") + "</div>" +

      '<div class="section-head"><div><h2 class="section-title">' + App.icon("target", 18) + " How your teacher builds the exam</h2><p class=\"section-sub\">Patterns identified from your old chapter test (page1.jpg and page2.jpg), compared with Worksheet 2 and the practical revision PDF.</p></div></div>" +
      '<div class="pattern-grid">' + SOURCE_META.oldTest.patterns.map(function (p) {
        return '<div class="pattern-card"><h4>' + App.icon("check-circle", 15) + " " + esc(p.title) + "</h4><p>" + esc(p.detail) + "</p></div>";
      }).join("") + "</div>" +
      '<div class="callout callout-tip mt-16">' + App.icon("lightbulb", 18) + '<div><p class="callout-title">How the three models differ</p><p><strong>Model 1 — Most Likely Exam</strong> follows the old chapter test most closely: exact worksheet statements and completion items, original practical codes, and a values-changed turtle question in the old-test style. <strong>Model 2 — Modified Questions Exam</strong> changes wording, flips function names, converts True/False lines into completion items, changes matching pairs and changes the numbers in three practical programs. <strong>Model 3 — Challenge Exam</strong> uses items that did not appear in Models 1 and 2: unused worksheet facts, code lines and practical programs turned into completion and matching questions, plus three different coding tasks. All 9 practical revision codes are covered across the three practical sections.</p></div></div>';

    viewEl.innerHTML = html;

    viewEl.querySelectorAll("[data-exam-start]").forEach(function (btn) {
      btn.addEventListener("click", function () { openBriefing(btn.getAttribute("data-exam-start")); });
    });
    viewEl.querySelectorAll("[data-exam-review-last]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const modelId = btn.getAttribute("data-exam-review-last");
        const lr = st.exams[modelId] && st.exams[modelId].lastResult;
        if (!lr) { App.toast("No saved attempt found for this model yet.", "info"); return; }
        state.currentModelId = modelId;
        state.currentResults = lr;
        state.review = null;
        state.view = "results";
        renderView();
        window.scrollTo(0, 0);
      });
    });
  }

  /* ==========================================================================
     RESULTS
     ========================================================================== */
  function headlineForResult(pct) {
    if (pct >= 90) return "Excellent — exam ready!";
    if (pct >= 75) return "Strong result — almost there!";
    if (pct >= 50) return "Good effort — revise the gaps.";
    return "Keep going — review, then retake.";
  }

  function renderResults() {
    const result = state.currentResults;
    const model = getModel(result.modelId);
    if (!result || !model) { state.view = "landing"; renderLanding(); return; }

    const mix = questionBank.getSourceMix(model);
    const p = result.parts;
    const wrongToRetry = model.questions.filter(function (q) { const o = result.outcomes[q.id]; return !o || !o.correct; });

    function partRow(name, sub, score, max, extra) {
      const pct = max ? (score / max) * 100 : 0;
      const cls = pct >= 80 ? "progress-green" : pct >= 50 ? "progress-amber" : pct > 0 ? "progress-sky" : "progress-rose";
      return '<div class="part-row"><div class="part-row-name">' + esc(name) + "<small>" + esc(sub) + '</small></div><div class="progress progress-sm ' + cls + '"><div class="progress-bar" style="width:' + pct + '%"></div></div><div class="part-row-score">' + score + " / " + max + (extra ? " <small>" + esc(extra) + "</small>" : "") + "</div></div>";
    }

    const partRows =
      partRow("Part 1 · True or False", p.tf.correct + " of " + p.tf.count + " correct", p.tf.score, p.tf.max) +
      partRow("Part 2 · Complete", p.complete.correct + " of " + p.complete.count + " correct", p.complete.score, p.complete.max) +
      partRow("Part 3 · Matching", p.matching.correctPairs + " of " + p.matching.pairCount + " pairs correct" + (p.matching.fullyCorrect ? " · full question correct" : ""), p.matching.score, p.matching.max) +
      partRow("Part 4 · Practical Coding", p.coding.correct + " of " + p.coding.count + " programs correct", p.coding.score, p.coding.max);

    const answered = model.questions.length - result.unanswered;
    const statusChips = '<span class="chip ' + (result.pct >= 75 ? "chip-success" : result.pct >= 50 ? "chip-warning" : "chip-danger") + '">' + esc(headlineForResult(result.pct)) + "</span>";

    viewEl.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-10 mb-12"><span class="eyebrow" style="margin:0">' + App.icon("clipboard", 14) + " Model " + model.modelNumber + " · " + esc(model.name) + ' · Results</span><button type="button" class="btn btn-ghost btn-sm" data-exam-home>' + App.icon("arrow-left", 15) + " All exam models</button></div>" +
      '<section class="result-hero">' +
        App.ring(result.pct, { size: 176, stroke: 14, label: "Score", ariaLabel: "Exam score " + result.pct + " percent" }) +
        '<div class="result-hero-copy">' +
          '<div class="flex flex-wrap gap-8 mb-8">' + statusChips + '<span class="chip chip-muted">' + App.icon("clock", 13) + " Time used: " + formatDuration(result.timeUsedSec) + "</span>" + (result.timedOut ? '<span class="chip chip-warning">Auto-submitted at 00:00</span>' : "") + "</div>" +
          "<h2>" + esc(headlineForResult(result.pct)) + "</h2>" +
          '<p>You scored <strong>' + result.score + " out of " + result.total + "</strong> marks on Model " + model.modelNumber + ". " +
            (result.wrongCount ? "Review every mistake below, then retry the incorrect questions to lock in the corrections." : (result.unanswered ? "Some questions were left unanswered — review them below." : "Every question is correct. Review the source notes, then try another model.")) + "</p>" +
          '<div class="result-score-line"><strong>' + result.score + " / " + result.total + '</strong><span>marks · ' + result.pct + '%</span></div>' +
          '<div class="result-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-review-exam>' + App.icon("eye", 17) + " Review entire exam</button>" +
            (wrongToRetry.length ? '<button type="button" class="btn btn-secondary btn-lg" data-retry-wrong>' + App.icon("rotate-ccw", 17) + " Retry " + wrongToRetry.length + " incorrect question" + (wrongToRetry.length === 1 ? "" : "s") + "</button>" : "") +
            '<button type="button" class="btn btn-secondary btn-lg" data-retake-model>' + App.icon("refresh", 17) + " Retake this model</button>" +
            '<button type="button" class="btn btn-ghost btn-lg" data-goto="dashboard">' + App.icon("grid", 17) + " Dashboard</button>" +
          "</div>" +
          '<p class="tiny muted" style="margin:0">Submitted ' + esc(App.fmtDateTime(result.submittedAt)) + " · Best score for this model: " + (Progress.getState().exams[model.id].bestScore != null ? Progress.getState().exams[model.id].bestScore + " / " + model.totalMarks : "—") + "</p>" +
        "</div>" +
      "</section>" +

      '<div class="result-stats">' +
        '<div class="result-stat good"><strong>' + result.correctQuestions + " / " + result.totalQuestions + '</strong><span>Correct questions</span></div>' +
        '<div class="result-stat ' + (result.wrongCount ? "bad" : "") + '"><strong>' + result.wrongCount + '</strong><span>Incorrect questions</span></div>' +
        '<div class="result-stat ' + (result.unanswered ? "bad" : "") + '"><strong>' + result.unanswered + '</strong><span>Unanswered questions</span></div>' +
        '<div class="result-stat"><strong>' + result.pct + '%</strong><span>Percentage</span></div>' +
      "</div>" +

      '<div class="result-grid">' +
        '<div class="card card-pad"><h3 class="section-title mb-12">' + App.icon("chart", 18) + ' Part breakdown</h3><div class="part-breakdown">' + partRows + "</div>" +
          '<p class="tiny muted mt-12" style="margin-bottom:0">Matching is scored 1 mark per correct pair (5 pairs). A partially correct matching board still counts as an incorrect question in the “Correct questions” count above.</p></div>' +
        '<div class="card card-pad"><h3 class="section-title mb-12">' + App.icon("layers", 18) + ' Source mix of this model</h3>' + sourceSummaryHtml(mix) +
          '<p class="tiny muted mt-12" style="margin-bottom:0">Counted across ' + mix.total + " scored items (5 T/F + 10 complete + 5 matching pairs + 3 coding). Open “Review entire exam” to see the source type of every question.</p></div>" +
      "</div>" +

      '<div class="card card-pad"><div class="flex flex-wrap items-center justify-between gap-12"><div><h3 class="section-title mb-4">' + App.icon("rotate-ccw", 18) + ' What to do next</h3><p class="small muted" style="margin:0">' + (wrongToRetry.length ? "Retry only the questions you missed. This retry is practice and does not replace your official best score." : "Nothing was missed. Retake the model later or try a different exam model.") + '</p></div><div class="flex flex-wrap gap-8">' + (wrongToRetry.length ? '<button type="button" class="btn btn-primary" data-retry-wrong>' + App.icon("rotate-ccw", 16) + " Retry incorrect questions</button>" : "") + '<button type="button" class="btn btn-secondary" data-exam-home>' + App.icon("grid", 16) + " Choose another model</button></div></div></div>";

    viewEl.querySelector("[data-review-exam]").addEventListener("click", function () {
      state.review = { modelId: model.id, model: model, questions: model.questions.slice(), result: result, isRetry: false };
      state.view = "review";
      renderView();
      window.scrollTo(0, 0);
    });
    viewEl.querySelectorAll("[data-retry-wrong]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const wrongQs = model.questions.filter(function (q) { const o = result.outcomes[q.id]; return !o || !o.correct; });
        if (!wrongQs.length) { App.toast("There are no incorrect questions to retry.", "info"); return; }
        startExam(model.id, "retry", { questions: wrongQs });
      });
    });
    viewEl.querySelector("[data-retake-model]").addEventListener("click", function () { openBriefing(model.id); });
    viewEl.querySelectorAll("[data-exam-home]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = "landing"; state.currentResults = null; state.review = null;
        renderView();
        window.scrollTo(0, 0);
      });
    });
  }

  /* ==========================================================================
     REVIEW (full exam + retry)
     ========================================================================== */
  function originalSourceHtml(q) {
    if (!q.originalSourceQuestion) return "";
    const norm = function (s) { return String(s || "").replace(/\s+/g, " ").trim(); };
    if (q.sourceType === "EXACT" && norm(q.originalSourceQuestion) === norm(q.prompt)) return "";
    const codeLike = q.originalSourceQuestion.indexOf("\n") >= 0 || /^[a-zA-Z_][\w.]*\s*[=(]/.test(q.originalSourceQuestion);
    return '<div class="source-original"><strong>Original source question:</strong> ' + (codeLike ? "<code>" + esc(q.originalSourceQuestion) + "</code>" : esc(q.originalSourceQuestion)) + "</div>";
  }

  function outcomePill(q, outcome) {
    if (outcome.correct) return '<span class="status-pill ok">' + App.icon("check", 12) + " Correct +" + outcome.earned + "</span>";
    if (q.part === "matching") {
      if (!outcome.answeredPairs) return '<span class="status-pill muted">Not answered</span>';
      return '<span class="status-pill partial">' + outcome.correctPairs + " / " + outcome.pairCount + " pairs correct</span>";
    }
    if (!isQuestionAnswered(q, outcome.userAnswer)) return '<span class="status-pill muted">Not answered</span>';
    return '<span class="status-pill bad">' + App.icon("x", 12) + " Incorrect</span>";
  }

  function reviewMatchingHtml(q, outcome) {
    const pairById = {};
    q.pairs.forEach(function (p) { pairById[p.id] = p; });
    const rows = q.pairs.map(function (p, idx) {
      const po = outcome.pairOutcomes[p.id] || { correct: false, chosen: null };
      const chosenText = po.chosen && pairById[po.chosen] ? pairById[po.chosen].right : "Not matched";
      const letter = String.fromCharCode(65 + idx);
      return '<div class="review-matching-row ' + (po.correct ? "ok" : "bad") + '">' +
        '<div class="review-matching-main">' +
          '<div class="review-matching-left">' + esc(p.left) + "</div>" +
          '<div class="review-matching-ans">' + App.icon(po.correct ? "check-circle" : "x", 13) + " " + (po.correct ? "Your match: " : "Your match: ") + esc(chosenText) + (po.correct ? "" : "<small>Correct: " + esc(letter + " — " + p.right) + "</small>") + "</div>" +
          '<div class="flex flex-wrap gap-6 items-center">' + sourceBadge(p.sourceType) + '<span class="status-pill ' + (po.correct ? "ok" : "bad") + '">' + (po.correct ? "+1" : "0 / 1") + "</span></div>" +
        "</div>" +
        '<div class="review-matching-extra"><strong>Why:</strong> ' + esc(p.explanation) + '<br><span class="muted">' + esc(p.sourceRef) + "</span>" + (p.originalSourceQuestion ? "<br><strong>Original source:</strong> " + esc(p.originalSourceQuestion) : "") + "</div>" +
      "</div>";
    }).join("");
    return '<div class="review-matching-list">' + rows + "</div>";
  }

  function reviewQuestionHtml(q, outcome) {
    const statusClass = outcome.correct ? "correct" : outcome.partial ? "partial" : "incorrect";
    const sourceHtml = q.part === "matching"
      ? '<span class="tiny muted">Source type shown for each pair ↓</span>'
      : sourceBadge(q.sourceType);

    let body = "";

    if (q.part === "tf") {
      const yours = outcome.userAnswer === true ? "True" : outcome.userAnswer === false ? "False" : "Not answered";
      const correct = q.answer ? "True" : "False";
      body =
        '<div class="review-answer-grid">' +
          '<div class="review-answer-box ' + (outcome.correct ? "good" : "bad") + '"><span class="ral">Your answer</span><strong>' + esc(yours) + "</strong></div>" +
          '<div class="review-answer-box good"><span class="ral">Correct answer</span><strong>' + correct + "</strong></div>" +
        "</div>";
    } else if (q.part === "complete") {
      const yours = outcome.userAnswer && outcome.userAnswer.trim() ? outcome.userAnswer : "Not answered";
      body =
        '<div class="review-answer-grid">' +
          '<div class="review-answer-box ' + (outcome.correct ? "good" : "bad") + '"><span class="ral">Your answer</span><strong>' + esc(yours) + "</strong></div>" +
          '<div class="review-answer-box good"><span class="ral">Correct answer</span><strong>' + esc(q.answer) + "</strong>" +
            (q.accepted && q.accepted.length > 1 ? '<div class="tiny muted" style="margin-top:5px">Also accepted: ' + esc(q.accepted.filter(function (a) { return a !== q.answer; }).join(" · ")) + "</div>" : "") +
          "</div>" +
        "</div>";
    } else if (q.part === "matching") {
      body = reviewMatchingHtml(q, outcome);
    } else if (q.part === "coding") {
      const ev = outcome.evalResult;
      const userCode = outcome.userAnswer || "";
      body = '<div class="review-code-grid">' +
          '<div class="review-code-col"><div class="review-code-col-label ' + (outcome.correct ? "ok" : "bad") + '">' + App.icon(outcome.correct ? "check-circle" : "x", 13) + " Your answer</div>" +
            (userCode.trim() ? App.codeBlock(userCode, { title: "your_answer.py", copy: true }) : '<div class="review-answer-box bad">Not answered</div>') +
          "</div>" +
          '<div class="review-code-col"><div class="review-code-col-label ok">' + App.icon("check-circle", 13) + " Expected solution</div>" +
            App.codeBlock(q.expectedCode, { title: "expected_solution.py", copy: true }) +
          "</div>" +
        "</div>";
      if (outcome.correct && ev && ev.matched && ev.matched !== "expected") {
        const note = ev.matchedNote || (ev.matched === "pattern" ? "Your code matches an accepted equivalent solution." : "Your code matches an accepted variation.");
        body += '<div class="callout callout-success mt-8">' + App.icon("check-circle", 17) + '<div><p class="callout-title">Accepted ' + (ev.matched === "pattern" ? "equivalent solution" : "variation") + "</p><p>" + esc(note) + "</p></div></div>";
      }
      if (!outcome.correct && ev) {
        body += '<div class="tiny muted strong" style="letter-spacing:.08em;text-transform:uppercase;margin-top:12px">Differences found in your code</div>' + App.issueList(ev.issues);
      }
      if (!outcome.correct && !ev) {
        body += '<div class="callout callout-danger mt-12">' + App.icon("alert", 17) + '<div><p class="callout-title">No code was submitted</p><p>Compare the expected solution above with the prompt and write the full program next time.</p></div></div>';
      }
    }

    const promptHtml = q.part === "coding"
      ? '<div class="review-prompt" style="font-size:14.5px">' + esc(q.prompt) + "</div>"
      : '<div class="review-prompt">' + (q.part === "complete" ? esc(q.prompt).replace(/_{4,}/g, '<span class="inline-blank" style="min-width:64px"></span>') : esc(q.prompt)) + "</div>";

    const metaChips = '<span class="chip chip-muted">' + esc(PART_NAMES[q.part]) + "</span>" +
      '<span class="tiny muted">' + q.marks + " mark" + (q.marks === 1 ? "" : "s") + (q.part === "coding" && q.isBonus ? " · Bonus" : "") + "</span>";

    return '<article class="review-q ' + statusClass + '">' +
      '<div class="review-q-head">' +
        '<div class="review-q-title"><span class="review-q-num">Q' + q.number + "</span>" + metaChips + "</div>" +
        '<div class="flex flex-wrap gap-6 items-center">' + sourceHtml + outcomePill(q, outcome) + "</div>" +
      "</div>" +
      promptHtml +
      body +
      '<div class="review-explain"><span class="lbl">' + App.icon("lightbulb", 13) + " Explanation</span><p>" + esc(q.explanation) + "</p></div>" +
      (q.part !== "matching" ? '<div class="source-line">' + sourceBadge(q.sourceType) + '<span class="src-ref">' + esc(q.sourceRef) + "</span></div>" + originalSourceHtml(q) : "") +
    "</article>";
  }

  function renderReview() {
    const rev = state.review;
    if (!rev) { state.view = "landing"; renderLanding(); return; }
    const model = rev.model || getModel(rev.modelId);
    const result = rev.result;
    const isRetry = !!rev.isRetry;
    const wrongQs = rev.questions.filter(function (q) { const o = result.outcomes[q.id]; return !o || !o.correct; });
    const mix = questionBank.getSourceMix(model);

    const banner = isRetry
      ? '<div class="retry-banner"><div>' + App.icon("rotate-ccw", 16) + " <strong>Retry practice result:</strong> " + result.score + " / " + result.total + " marks (" + result.pct + "%) · " + (rev.questions.length - wrongQs.length) + " of " + rev.questions.length + ' fully correct. This does not change your official best score.</div><button type="button" class="btn btn-secondary btn-sm" data-back-results>Back to official results</button></div>'
      : "";

    const actions =
      (isRetry
        ? (state.currentResults ? '<button type="button" class="btn btn-secondary btn-sm" data-back-results>' + App.icon("arrow-left", 15) + " Back to results</button>" : "")
        : '<button type="button" class="btn btn-secondary btn-sm" data-back-results>' + App.icon("arrow-left", 15) + " Back to results</button>") +
      (wrongQs.length ? '<button type="button" class="btn btn-primary btn-sm" data-retry-again>' + App.icon("rotate-ccw", 15) + " Retry " + wrongQs.length + " incorrect</button>" : "") +
      '<button type="button" class="btn btn-secondary btn-sm" data-retake-full>' + App.icon("refresh", 15) + " Retake full model</button>" +
      '<button type="button" class="btn btn-ghost btn-sm" data-exam-home>' + App.icon("grid", 15) + " All exam models</button>";

    const cards = rev.questions.map(function (q) {
      return reviewQuestionHtml(q, result.outcomes[q.id] || { correct: false, earned: 0, max: q.marks, userAnswer: null });
    }).join("");

    viewEl.innerHTML =
      '<div class="review-header">' +
        '<div><span class="eyebrow">' + App.icon("eye", 14) + " Review · Model " + model.modelNumber + " — " + esc(model.name) + (isRetry ? " · Retry practice" : "") + '</span><h2 class="page-title">' + (isRetry ? "Retry Review" : "Review Entire Exam") + '</h2><p class="page-sub">' + (isRetry ? "You retried the questions you missed. Check each correction below — this practice does not replace your official score." : "Every question with your answer, the correct answer, the explanation, the original source question and its source type. Source-type labels are shown only here, after submission.") + "</p></div>" +
        '<div class="review-header-actions">' + actions + "</div>" +
      "</div>" +
      banner +
      (isRetry ? "" : '<div class="callout callout-info mb-16">' + App.icon("layers", 18) + '<div><p class="callout-title">Source mix for this model: ' + mix.EXACT + " EXACT · " + mix.MODIFIED + " MODIFIED · " + mix.CONVERTED + " CONVERTED · " + mix.PREDICTED + " PREDICTED</p><p>Counted across the " + mix.total + " scored items (5 T/F + 10 complete + 5 matching pairs + 3 coding). Each question below carries a small source-type indicator.</p></div></div>") +
      '<div class="review-list-exam">' + cards + "</div>" +
      '<div class="card card-pad mt-20"><div class="flex flex-wrap items-center justify-between gap-12"><div><h3 class="section-title mb-4">' + App.icon("compass", 18) + ' Review complete</h3><p class="small muted" style="margin:0">' + (wrongQs.length ? "Retry the " + wrongQs.length + " question" + (wrongQs.length === 1 ? "" : "s") + " you missed, or retake the full model to improve your best score." : "All questions are correct. Retake the full model later to keep it sharp.") + "</p></div><div class=\"review-header-actions\">" + actions + "</div></div></div>";

    bindReviewEvents(model, result, rev);
  }

  function bindReviewEvents(model, result, rev) {
    viewEl.querySelectorAll("[data-back-results]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.currentResults) {
          state.view = "results";
          state.review = null;
          renderView();
          window.scrollTo(0, 0);
        } else {
          state.view = "landing";
          state.review = null;
          renderView();
        }
      });
    });
    viewEl.querySelectorAll("[data-retry-again]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const wrongQs = rev.questions.filter(function (q) { const o = result.outcomes[q.id]; return !o || !o.correct; });
        if (!wrongQs.length) { App.toast("Nothing incorrect to retry — well done!", "success"); return; }
        startExam(rev.modelId, "retry", { questions: wrongQs });
      });
    });
    viewEl.querySelectorAll("[data-retake-full]").forEach(function (btn) {
      btn.addEventListener("click", function () { openBriefing(rev.modelId); });
    });
    viewEl.querySelectorAll("[data-exam-home]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = "landing"; state.currentResults = null; state.review = null;
        renderView();
        window.scrollTo(0, 0);
      });
    });
  }

  /* ==========================================================================
     VIEW ENTRY / LIFECYCLE
     ========================================================================== */
  function renderView() {
    if (!viewEl) return;
    if (state.view === "results" && state.currentResults) renderResults();
    else if (state.view === "review" && state.review) renderReview();
    else renderLanding();
  }

  window.addEventListener("beforeunload", function (e) {
    if (active) {
      e.preventDefault();
      e.returnValue = "";
      return "";
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && active) {
      const nav = document.getElementById("exam-nav");
      if (nav && nav.classList.contains("open")) closeMobileNav();
    }
  });

  Views.exam = {
    render: function (container, params) {
      viewEl = container;
      if (params && params.model && params.action) {
        const model = getModel(params.model);
        if (model) {
          if (params.action === "start") {
            try { window.history.replaceState(null, "", "#/final-exam"); } catch (e) {}
            state.view = "landing"; state.currentResults = null; state.review = null;
            renderView();
            openBriefing(model.id);
            return;
          }
          if (params.action === "review") {
            const lr = Progress.getState().exams[model.id] && Progress.getState().exams[model.id].lastResult;
            try { window.history.replaceState(null, "", "#/final-exam"); } catch (e) {}
            if (lr) {
              state.currentModelId = model.id;
              state.currentResults = lr;
              state.review = null;
              state.view = "results";
            } else {
              state.view = "landing";
              state.currentResults = null;
              state.review = null;
            }
            renderView();
            return;
          }
        }
      }
      renderView();
    },
    isActive: function () { return !!active; },
    abortActive: abortActive,
    onLeave: function () {
      if (!active) {
        state.view = "landing";
        state.currentResults = null;
        state.currentModelId = null;
        state.review = null;
      }
    },
    resetLocalState: function () {
      abortActive();
      state.view = "landing";
      state.currentResults = null;
      state.currentModelId = null;
      state.review = null;
    },
    /* exposed for automated tests */
    _gradeExam: gradeExam
  };
})();
