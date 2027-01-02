/* ==========================================================================
   practice.js — Practise Zama / Practise Abdulkareem.
   Two-attempt engine: first miss gives a hint (no mistake); second miss is
   recorded in Mistakes Review and reveals the answer + explanation.
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon } = Utils;
  const lastConfig = {
    zama: { sections: [3, 4, 5], includeTry: true, randomize: true },
    abdulkareem: { sections: [3, 4, 5], includeTry: true, randomize: true },
    compilation: { sections: [5, 6, 8, 9], includeTry: true, randomize: true }
  };
  let selectedLabel = null;
  let currentSource = null;

  function getSession(source) { return Store.state.sessions.practice[source] || null; }
  function saveSession(source, s) { s.updatedAt = Date.now(); Store.state.sessions.practice[source] = s; Store.save(); }

  function poolFor(source, config) {
    let pool = BIO_DATA.scoredPool({ sources: [source], sections: config.sections });
    if (source === "zama" && config.includeTry === false) pool = pool.filter(q => q.kind !== "try");
    return pool;
  }

  function startNewSession(source, config) {
    const pool = poolFor(source, config);
    if (!config.sections || !config.sections.length || !pool.length) {
      UI.toast("Select at least one section with available questions.", "warning");
      return false;
    }
    const queue = config.randomize === false ? pool.slice() : Utils.shuffle(pool);
    const session = {
      id: Utils.uid("pr"), source, startedAt: Date.now(), updatedAt: Date.now(),
      config: { sections: config.sections.map(Number), includeTry: source === "zama" ? config.includeTry !== false : true, randomize: config.randomize !== false },
      queue: queue.map(q => q.id), index: 0, attempts: [], feedback: null, results: [], done: false
    };
    lastConfig[source] = { sections: session.config.sections.slice(), includeTry: session.config.includeTry, randomize: session.config.randomize };
    Store.state.sessions.practice[source] = session;
    Store.save();
    location.hash = `#/practice/${source}/session`;
    return true;
  }

  function activeSessionBanner(source, session) {
    if (!session) return "";
    const done = session.results.length, total = session.queue.length;
    return `<section class="card card-pad mb-16" style="border-color:var(--primary-border);background:var(--primary-soft)">
      <div class="flex items-center justify-between gap-12 flex-wrap">
        <div class="flex items-center gap-12" style="min-width:0">
          <div class="quick-tool-icon" style="width:42px;height:42px;border-radius:12px;background:var(--surface)">${icon("play", 19)}</div>
          <div><strong style="display:block;font-size:.92rem">Unfinished practice session</strong><span class="small muted">Question ${Math.min(session.index + 1, total)} of ${total} · ${done} resolved · started ${esc(Utils.timeAgo(session.startedAt))}</span></div>
        </div>
        <a class="btn btn-primary" href="#/practice/${source}/session">${icon("play", 16)} Resume session</a>
      </div>
    </section>`;
  }

  /* ------------------------------------------------------------------------
     Practice landing / setup
     ------------------------------------------------------------------------ */
  function renderLanding(source) {
    const meta = BIO_DATA.SOURCES[source];
    if (!meta) return Router.notFound();
    const cls = meta.accentClass;
    const st = Progress.computeStats()[source];
    const session = getSession(source);
    const cfg = lastConfig[source];
    const summary = Store.state.sessions.lastSummary;
    const last = summary && summary.source === source ? summary : null;
    const hasTry = BIO_DATA.bySource(source).some(q => q.kind === "try");

    const sectionChecks = BIO_DATA.sectionsFor(source).map(sec => {
      const c = BIO_DATA.sectionCount(source, sec);
      const count = source === "zama" && !cfg.includeTry ? c.main : c.total;
      return `<label class="check-row">
        <input type="checkbox" class="practice-section-check" value="${sec}" ${cfg.sections.includes(sec) ? "checked" : ""}>
        <span class="check-text"><span class="check-title">Section ${sec} · ${esc(BIO_DATA.sectionTitle(source, sec))}</span><span class="check-desc">${c.total} questions${source === "zama" && c.try ? ` · ${c.main} solved + ${c.try} Try It?` : ""} · ${c.scored} scorable</span></span>
      </label>`;
    }).join("");

    const activeHtml = activeSessionBanner(source, session);
    const lastHtml = last && !session ? `<section class="card card-pad mb-16">
      <div class="flex items-center justify-between gap-12 flex-wrap">
        <div><strong style="display:block;font-size:.9rem">Last session · ${esc(Utils.formatDate(last.finishedAt, true))}</strong><span class="small muted">${last.firstCorrect} first-try correct · ${last.secondCorrect} second-try · ${last.mistakes} mistake${last.mistakes === 1 ? "" : "s"} · ${last.accuracy}% accuracy</span></div>
        <a class="btn btn-secondary btn-sm" href="#/practice/${source}/summary">${icon("barChart", 14)} View last summary</a>
      </div>
    </section>` : "";

    const html = `<div class="page-enter">
      <section class="source-hero ${cls}">
        <div class="source-hero-copy">
          <span class="hero-pill">${icon("target", 13)} Practise ${esc(meta.name)}</span>
          <h2>Test yourself without the training wheels.</h2>
          <p>Only ${esc(meta.name)} questions are used here. Answer independently: a first miss earns a hint and another chance — a second miss records the question in Mistakes Review and reveals the reasoning.</p>
        </div>
        <div class="source-hero-stats">
          <div class="hero-stat-chip"><strong>${st.practiced}</strong><span>Practised</span></div>
          <div class="hero-stat-chip"><strong>${st.mastered}</strong><span>Mastered</span></div>
          <div class="hero-stat-chip"><strong>${st.accuracy == null ? "—" : Math.round(st.accuracy) + "%"}</strong><span>Accuracy</span></div>
          <div class="hero-stat-chip"><strong>${st.mistakes}</strong><span>Mistakes</span></div>
        </div>
      </section>

      ${activeHtml}${lastHtml}

      <div class="practice-grid">
        <section class="card practice-setup-card">
          <div class="card-head">
            <div><h3>Build your practice set</h3><p>Use only ${esc(meta.name)} questions. Choose the sections you want to drill.</p></div>
            <span class="badge badge-${cls}">${esc(meta.name)} only</span>
          </div>

          <div class="setup-block">
            <div class="setup-block-head"><h3>1 · Sections</h3><span>Pick one or more</span></div>
            <div class="check-list">${sectionChecks}</div>
          </div>

          <div class="setup-block">
            <div class="setup-block-head"><h3>2 · Question pool &amp; order</h3><span>Changes apply to the next session</span></div>
            ${hasTry ? `<label class="switch-row">
              <span class="switch-text"><strong>Include Try It? questions</strong><span>Adds the short Try It? drills from the Zama booklet.</span></span>
              <span class="switch"><input type="checkbox" id="practice-include-try" ${cfg.includeTry ? "checked" : ""}><span class="track"></span></span>
            </label>` : ""}
            <label class="switch-row">
              <span class="switch-text"><strong>Randomise question order</strong><span>Off = follow the ${source === "compilation" ? "ScienceGate test" : "original PDF"} order.</span></span>
              <span class="switch"><input type="checkbox" id="practice-randomize" ${cfg.randomize ? "checked" : ""}><span class="track"></span></span>
            </label>
            <label class="switch-row">
              <span class="switch-text"><strong>Skip flagged key issues</strong><span>Always on: ${BIO_DATA.counts().disputed} source items with a disputed answer key are excluded from scored practice.</span></span>
              <span class="switch"><input type="checkbox" checked disabled><span class="track"></span></span>
            </label>
          </div>

          <div class="setup-block">
            <div class="flex items-center justify-between gap-12 flex-wrap mb-12">
              <div><span class="eyebrow">Ready when you are</span><div class="small muted" id="practice-pool-count" style="margin-top:3px"></div></div>
              <span class="badge badge-neutral">${icon("shield", 12)} Offline · auto-saved</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-${cls} btn-lg" id="start-practice-btn">${icon("play", 18)} Start practice session</button>
              ${session ? `<a class="btn btn-secondary btn-lg" href="#/practice/${source}/session">${icon("clock", 17)} Resume unfinished</a>` : ""}
            </div>
          </div>
        </section>

        <aside class="setup-side">
          <div class="tip-card accent ${cls}">
            <h4>${icon("lightbulb", 16)} How the two-attempt rule works</h4>
            <ul>
              <li><strong>First try correct:</strong> success + the question counts as mastered.</li>
              <li><strong>First try wrong:</strong> a hint appears and you try again. <em>No mistake is recorded.</em></li>
              <li><strong>Second try correct:</strong> success after a hint; no mistake recorded.</li>
              <li><strong>Second try wrong:</strong> the mistake is recorded, the answer and explanation are revealed, and the question is added to Mistakes Review.</li>
            </ul>
          </div>
          <div class="tip-card">
            <h4>${icon("target", 16)} What gets tracked</h4>
            <ul>
              <li>First-attempt success (also your mastery measure)</li>
              <li>Second-attempt success</li>
              <li>Incorrect attempts and resolved questions</li>
              <li>Accuracy = correct resolutions ÷ resolved questions</li>
            </ul>
          </div>
          <div class="tip-card">
            <h4>${icon("bookmark", 16)} Shortcuts</h4>
            <p class="mb-0">Press <span class="kbd">1</span>–<span class="kbd">4</span> to select an option, <span class="kbd">Enter</span> to submit or continue. You can leave at any time — the session resumes exactly where you stopped.</p>
          </div>
        </aside>
      </div>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    function readConfig() {
      const sections = Array.from(document.querySelectorAll(".practice-section-check:checked")).map(el => Number(el.value));
      const tryEl = document.getElementById("practice-include-try");
      const rndEl = document.getElementById("practice-randomize");
      return { sections, includeTry: tryEl ? tryEl.checked : true, randomize: rndEl ? rndEl.checked : true };
    }
    function updatePool() {
      const c = readConfig();
      const n = poolFor(source, c).length;
      document.getElementById("practice-pool-count").textContent = n ? `${n} scorable question${n === 1 ? "" : "s"} selected from ${c.sections.length} section${c.sections.length === 1 ? "" : "s"}.` : "Select at least one section to build a set.";
      const btn = document.getElementById("start-practice-btn");
      btn.disabled = n === 0;
    }
    document.querySelectorAll(".practice-section-check, #practice-include-try, #practice-randomize").forEach(el => el.addEventListener("change", updatePool));
    updatePool();

    document.getElementById("start-practice-btn").addEventListener("click", async () => {
      const c = readConfig();
      if (!poolFor(source, c).length) { UI.toast("Select at least one section with available questions.", "warning"); return; }
      const existing = getSession(source);
      if (existing) {
        const ok = await UI.confirm({
          title: "Replace unfinished session?",
          message: "You already have a practice session in progress. Starting a new one will discard that unfinished session. Resolved answers and mistakes are already saved.",
          confirmText: "Start new session", cancelText: "Keep old session", danger: false
        });
        if (!ok) return;
      }
      startNewSession(source, c);
    });
  }

  /* ------------------------------------------------------------------------
     Active practice session
     ------------------------------------------------------------------------ */
  function questionProgressCard(session, label) {
    const total = session.queue.length;
    const evaluated = session.results.length;
    const pctVal = total ? (evaluated / total) * 100 : 0;
    return `<div class="session-progress-card">
      <span class="session-progress-text"><strong>${esc(label)}</strong></span>
      <div class="progress"><div class="progress-bar" style="width:${pctVal.toFixed(1)}%"></div></div>
      <span class="session-progress-text"><strong>${evaluated}</strong> / ${total} resolved</span>
    </div>`;
  }

  function optionTextHtml(o) {
    if (o.image) {
      return `<span class="option-text option-text-img"><img class="option-img" src="${o.image}" alt="${esc(o.text || ("Option " + o.label))}" loading="lazy"></span>`;
    }
    return `<span class="option-text">${esc(o.text || "(blank in source)")}</span>`;
  }

  function optionButtonsHtml(q, attempts, feedback) {
    const options = BIO_DATA.options(q);
    const hasImages = options.some(o => o.image);
    if (feedback) {
      const correctLabel = BIO_DATA.answerLabel(q);
      const wrongSet = new Set();
      (attempts || []).forEach(l => wrongSet.add(l));
      if (feedback.result) {
        if (feedback.result.firstWrong) wrongSet.add(feedback.result.firstWrong);
        if (feedback.result.secondWrong) wrongSet.add(feedback.result.secondWrong);
      }
      return `<div class="option-list ${hasImages ? "has-images" : ""}">${options.map(o => {
        const isCorrect = o.label === correctLabel;
        const isWrong = !isCorrect && wrongSet.has(o.label);
        return `<div class="option-row static ${o.image ? "has-image" : ""} ${isCorrect ? "is-correct" : ""} ${isWrong ? "is-wrong" : ""}">
          <span class="option-letter">${esc(o.label)}</span>
          ${optionTextHtml(o)}
          ${isCorrect ? `<span class="option-mark correct">${icon("checkCircle", 18)}</span>` : isWrong ? `<span class="option-mark wrong">${icon("xCircle", 18)}</span>` : ""}
        </div>`;
      }).join("")}</div>`;
    }
    return `<div class="option-list ${hasImages ? "has-images" : ""}" role="radiogroup" aria-label="Answer choices">${options.map(o => {
      const used = (attempts || []).includes(o.label);
      return `<button type="button" class="option-btn option-row ${o.image ? "has-image" : ""} ${used ? "is-wrong is-muted" : ""}" data-practice-option="${esc(o.label)}" role="radio" aria-checked="false" ${used ? "disabled" : ""}>
        <span class="option-letter">${esc(o.label)}</span>
        ${optionTextHtml(o)}
        ${used ? `<span class="option-mark wrong">${icon("xCircle", 18)}</span>` : ""}
      </button>`;
    }).join("")}</div>`;
  }

  function feedbackHtml(q, feedback) {
    const ansLabel = BIO_DATA.answerLabel(q);
    const ansText = BIO_DATA.answerText(q) || "(blank in source)";
    const firstWrongText = feedback.result && feedback.result.firstWrong ? BIO_DATA.optionText(q, feedback.result.firstWrong) : "";
    let cls = "success", iconName = "checkCircle", title = "", text = "";
    if (feedback.level === "first") {
      title = "Correct on your first try!";
      text = `You chose <strong>${esc(ansLabel)} — ${esc(ansText)}</strong> immediately. This question is now marked as <strong>mastered</strong>.`;
    } else if (feedback.level === "second") {
      cls = "warning"; iconName = "lightbulb";
      title = "Correct on your second try";
      text = `Your first choice (<strong>${esc(feedback.result.firstWrong)} — ${esc(firstWrongText)}</strong>) was not correct, so you received a hint. You recovered on the second attempt — <strong>no mistake was recorded</strong>. Correct answer: <strong>${esc(ansLabel)} — ${esc(ansText)}</strong>.`;
    } else {
      cls = "error"; iconName = "xCircle";
      title = "Not quite — recorded in Mistakes Review";
      text = `The correct answer is <strong>${esc(ansLabel)} — ${esc(ansText)}</strong>. Both attempts were incorrect, so this question has been added to <strong>Mistakes Review</strong> with its explanation. You can retry it there whenever you like.`;
    }
    const sourceCls = BIO_DATA.SOURCES[q.source].accentClass;
    const originalBox = q.explanation && q.explanation.trim()
      ? `<div class="source-box ${sourceCls}"><span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span><p>${esc(q.explanation)}</p></div>`
      : `<div class="source-box note-missing"><span class="box-label">${icon("fileText", 14)} ${esc(BIO_DATA.explanationSource(q))}</span><p>This item has an answer key in the source but no printed worked explanation.</p></div>`;
    return `<div class="feedback-box ${cls}" role="status" aria-live="polite">
      <div class="feedback-head">
        <span class="feedback-icon">${icon(iconName, 17)}</span>
        <div class="feedback-body">
          <p class="feedback-title">${title}</p>
          <p class="feedback-text">${text}</p>
        </div>
      </div>
      ${originalBox}
      <div class="coach-box"><span class="box-label">${icon("sparkles", 14)} Added study coach explanation</span><p>${esc(q.teaching)}</p></div>
      ${q.flags && q.flags.length ? `<div class="hint-banner" style="border-style:solid;background:var(--warning-soft);border-color:var(--warning-border)"><span class="hint-icon">${icon("flag", 17)}</span><div><strong>Source note</strong>${q.flags.map(f => `<p style="margin:0 0 4px">${esc(f)}</p>`).join("")}</div></div>` : ""}
    </div>`;
  }

  function renderSession(source) {
    const meta = BIO_DATA.SOURCES[source];
    if (!meta) return Router.notFound();
    let session = getSession(source);
    if (!session) {
      const sum = Store.state.sessions.lastSummary;
      location.replace(sum && sum.source === source ? `#/practice/${source}/summary` : `#/practice/${source}`);
      return;
    }
    const q = BIO_DATA.get(session.queue[session.index]);
    if (!q) { location.replace(`#/practice/${source}`); return; }
    const total = session.queue.length;
    const attempts = Array.isArray(session.attempts) ? session.attempts : [];
    const feedback = session.feedback;
    const cls = meta.accentClass;
    selectedLabel = null;
    currentSource = source;

    const wrongCount = session.results.filter(r => r.mistake).length;
    const firstCount = session.results.filter(r => r.firstCorrect).length;

    let hintHtml = "";
    if (!feedback && attempts.length === 1) {
      hintHtml = `<div class="feedback-box warning" style="margin-top:14px" role="status" aria-live="polite">
        <div class="feedback-head">
          <span class="feedback-icon">${icon("lightbulb", 17)}</span>
          <div class="feedback-body">
            <p class="feedback-title">Not quite — that's your first miss. No mistake recorded yet.</p>
            <p class="feedback-text">Read the hint, then choose again. You have one attempt left on this question.</p>
            <div class="hint-banner" style="margin-top:10px"><span class="hint-icon">${icon("lightbulb", 17)}</span><div><strong>Hint</strong><p>${esc(q.hint || "Re-read the key term in the question and recall the matching idea from the source notes.")}</p></div></div>
          </div>
        </div>
      </div>`;
    }

    const answerLocked = !!feedback;
    const nextLabel = session.index + 1 >= total ? "View session summary" : "Next Question";
    const attemptText = attempts.length === 0 ? "Attempt 1 of 2" : "Attempt 2 of 2 · hint shown";

    const html = `<div class="session-shell">
      <div class="session-topbar">
        <div class="session-topbar-left">
          <button type="button" class="btn btn-ghost btn-sm" id="practice-exit-btn">${icon("arrowLeft", 15)} End session</button>
          <span class="source-pill ${cls}"><span class="dot">${esc(meta.initial)}</span>${esc(meta.name)} practice</span>
          <span class="badge badge-outline">Section ${q.section}</span>
          ${q.kind === "try" ? `<span class="badge badge-try">Try It?</span>` : ""}
        </div>
        <div class="session-topbar-right">
          <span class="badge badge-success">${icon("check", 11)} ${firstCount} first-try</span>
          <span class="badge badge-error">${icon("alertTriangle", 11)} ${wrongCount} mistake${wrongCount === 1 ? "" : "s"}</span>
        </div>
      </div>

      ${questionProgressCard(session, `Question ${session.index + 1} of ${total}`)}

      <section class="card practice-card page-enter" aria-label="Practice question">
        <div class="study-head">
          <div>
            <div class="q-kicker">
              <span class="q-number">Question ${esc(q.number)}</span>
              <span class="badge badge-outline">Section ${q.section}</span>
              ${q.source === "zama" && q.year ? `<span class="badge badge-neutral">${esc(q.year)}</span>` : ""}
              ${q.source === "abdulkareem" ? `<span class="badge badge-neutral">Bank Q${esc(q.number)}</span>` : ""}
            </div>
            <span class="study-sub">${feedback ? (feedback.level === "mistake" ? "Question resolved · review the answer below" : "Question resolved · well done") : (attempts.length === 1 ? "Second attempt · use the hint below" : "Answer on your own · answer choices stay in their original order")}</span>
          </div>
          ${!answerLocked ? `<span class="attempt-indicator"><span class="attempt-dots"><span class="attempt-dot ${attempts.length >= 1 ? "used" : ""}"></span><span class="attempt-dot"></span></span>${attemptText}</span>` : ""}
        </div>

        <h2 class="study-question">${esc(q.question)}</h2>
        ${q.image ? `<figure class="q-image-wrap" style="margin-left:0;margin-right:0"><img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Diagram from the original question")}" loading="lazy"></figure>` : ""}
        ${BIO_DATA.tableHtml(q)}

        ${optionButtonsHtml(q, attempts, feedback)}
        ${hintHtml}
        ${feedback ? feedbackHtml(q, feedback) : ""}

        <div class="practice-actions">
          <span class="xs muted">${!feedback ? (attempts.length === 0 ? "Choose one option, then submit." : "Your first miss is not counted as a mistake.") : "Progress is saved automatically."}</span>
          <div class="right">
            ${feedback
              ? `<button type="button" class="btn btn-primary btn-lg" id="practice-next-btn">${esc(nextLabel)} ${icon("arrowRight", 18)}</button>`
              : `<button type="button" class="btn btn-primary btn-lg" id="practice-submit-btn" disabled>${attempts.length === 1 ? "Try Again" : "Submit Answer"} ${icon("arrowRight", 17)}</button>`}
          </div>
        </div>
      </section>

      <div class="learn-footer-hint">
        ${!feedback ? `<span class="hint-key"><kbd class="kbd">1</kbd>–<kbd class="kbd">4</kbd> Select</span><span class="hint-key"><kbd class="kbd">Enter</kbd> Submit</span>` : `<span class="hint-key"><kbd class="kbd">Enter</kbd> ${esc(nextLabel)}</span>`}
        <span class="hint-key"><kbd class="kbd">Esc</kbd> End session</span>
      </div>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    // Bind option selection.
    function selectOption(label) {
      if (answerLocked) return;
      const btn = document.querySelector(`[data-practice-option="${CSS.escape(label)}"]`);
      if (!btn || btn.disabled) return;
      selectedLabel = label;
      document.querySelectorAll("[data-practice-option]").forEach(el => {
        const on = el.getAttribute("data-practice-option") === label;
        el.classList.toggle("selected", on);
        el.setAttribute("aria-checked", on ? "true" : "false");
      });
      const submit = document.getElementById("practice-submit-btn");
      if (submit) submit.disabled = false;
    }
    document.querySelectorAll("[data-practice-option]").forEach(btn => {
      btn.addEventListener("click", () => selectOption(btn.getAttribute("data-practice-option")));
    });
    const submitBtn = document.getElementById("practice-submit-btn");
    if (submitBtn) submitBtn.addEventListener("click", () => { if (selectedLabel) submitAnswer(source, selectedLabel); });
    const nextBtn = document.getElementById("practice-next-btn");
    if (nextBtn) nextBtn.addEventListener("click", () => nextQuestion(source));
    document.getElementById("practice-exit-btn").addEventListener("click", exitSession);

    window.Practice = window.Practice || {};
    Practice.active = { source, selectOption, submit: () => { if (selectedLabel) submitAnswer(source, selectedLabel); }, next: () => nextQuestion(source) };
  }

  function submitAnswer(source, label) {
    const session = getSession(source);
    if (!session || session.feedback) return;
    const q = BIO_DATA.get(session.queue[session.index]);
    if (!q) return;
    const attempts = Array.isArray(session.attempts) ? session.attempts.slice() : [];
    const correct = label === q.answer;
    const now = Date.now();
    const level = attempts.length === 0 ? (correct ? "first" : "first-wrong") : (correct ? "second" : "mistake");

    if (level === "first-wrong") {
      session.attempts = [label];
      saveSession(source, session);
      selectedLabel = null;
      renderSession(source);
      return;
    }

    let result;
    if (level === "first") {
      result = { qid: q.id, firstWrong: null, secondWrong: null, firstCorrect: true, secondCorrect: false, correct: true, mistake: false };
    } else if (level === "second") {
      result = { qid: q.id, firstWrong: attempts[0], secondWrong: null, firstCorrect: false, secondCorrect: true, correct: true, mistake: false };
    } else {
      result = { qid: q.id, firstWrong: attempts[0], secondWrong: label, firstCorrect: false, secondCorrect: false, correct: false, mistake: true };
    }

    // Update per-question aggregate stats.
    const P = Store.state.practice[q.id] || { sessions: 0, firstCorrect: 0, secondCorrect: 0, incorrect: 0, mastered: false, lastAt: null };
    P.sessions = (P.sessions || 0) + 1;
    P.lastAt = now;
    if (result.firstCorrect) { P.firstCorrect = (P.firstCorrect || 0) + 1; P.mastered = true; }
    else if (result.secondCorrect) { P.secondCorrect = (P.secondCorrect || 0) + 1; }
    else { P.incorrect = (P.incorrect || 0) + 1; }
    Store.state.practice[q.id] = P;

    session.results.push(result);
    session.feedback = { level: result.mistake ? "mistake" : (result.firstCorrect ? "first" : "second"), selected: label, result };

    if (result.mistake) {
      Store.recordPracticeMistake(q, result.firstWrong, result.secondWrong);
      Store.logActivity("mistake", `Recorded a mistake on <strong>${esc(BIO_DATA.SOURCES[source].name)} · Q ${esc(q.number)}</strong> after two attempts (Practice)`, { qid: q.id });
    } else {
      Store.logActivity("practice", `Answered <strong>${esc(BIO_DATA.SOURCES[source].name)} · Q ${esc(q.number)}</strong> correctly on the ${result.firstCorrect ? "first try" : "second try after a hint"} (Practice)`, { qid: q.id });
    }
    saveSession(source, session);
    selectedLabel = null;
    renderSession(source);
  }

  function nextQuestion(source) {
    const session = getSession(source);
    if (!session || !session.feedback) return;
    if (session.index + 1 >= session.queue.length) { finishSession(source, session); return; }
    session.index += 1;
    session.attempts = [];
    session.feedback = null;
    saveSession(source, session);
    renderSession(source);
    Utils.scrollTop();
  }

  function finishSession(source, session) {
    const meta = BIO_DATA.SOURCES[source];
    const results = session.results.slice();
    const completed = results.length;
    const firstCorrect = results.filter(r => r.firstCorrect).length;
    const secondCorrect = results.filter(r => r.secondCorrect).length;
    const mistakes = results.filter(r => r.mistake).length;
    const incorrectAttempts = results.reduce((n, r) => n + (r.firstWrong ? 1 : 0) + (r.secondWrong ? 1 : 0), 0);
    const accuracy = completed ? Math.round(((firstCorrect + secondCorrect) / completed) * 100) : 0;
    const summary = {
      source, startedAt: session.startedAt, finishedAt: Date.now(), elapsedMs: Date.now() - session.startedAt,
      total: session.queue.length, completed, firstCorrect, secondCorrect, mistakes, incorrectAttempts, accuracy,
      results, config: session.config
    };
    Store.state.sessions.lastSummary = summary;
    Store.state.sessions.practice[source] = null;
    Store.logActivity("practice", `Completed a <strong>${esc(meta.name)} practice session</strong>: ${firstCorrect}/${completed} first-try correct · ${mistakes} mistake${mistakes === 1 ? "" : "s"}`, {});
    Store.save();
    Practice.active = null;
    location.hash = `#/practice/${source}/summary`;
  }

  async function exitSession() {
    const ok = await UI.confirm({
      title: "End this practice session?",
      message: "Your resolved answers are already saved and this unfinished session can be resumed later from the Practise page.",
      confirmText: "End session", cancelText: "Keep practising", danger: false
    });
    if (!ok) return;
    Practice.active = null;
    const s = currentSource || "zama";
    location.hash = `#/practice/${s}`;
  }

  /* ------------------------------------------------------------------------
     Session summary
     ------------------------------------------------------------------------ */
  function renderSummary(source) {
    const meta = BIO_DATA.SOURCES[source];
    if (!meta) return Router.notFound();
    const summary = Store.state.sessions.lastSummary;
    const main = document.getElementById("main");
    if (!summary || summary.source !== source) {
      main.innerHTML = `<div class="main-inner"><div class="card empty-state"><div class="empty-icon warning">${icon("barChart", 28)}</div><h3>No practice summary to show</h3><p>Finish a practice session for ${esc(meta.name)} and your results will appear here.</p><a class="btn btn-primary" href="#/practice/${source}">${icon("target", 16)} Set up practice</a></div></div>`;
      return;
    }
    const resRows = summary.results.map((r, i) => {
      const q = BIO_DATA.get(r.qid);
      if (!q) return "";
      let badge = r.firstCorrect ? `<span class="badge badge-success">${icon("check", 11)} First try</span>` : r.secondCorrect ? `<span class="badge badge-warning">${icon("lightbulb", 11)} Second try</span>` : `<span class="badge badge-error">${icon("alertTriangle", 11)} Mistake recorded</span>`;
      return `<div class="session-result-row" style="cursor:default">
        <span class="q-num-mini">${i + 1}</span>
        <span class="q-num-mini">Q${esc(q.number)}</span>
        <span class="q-text-mini">${esc(q.question)}</span>
        ${badge}
      </div>`;
    }).join("");

    const html = `<div class="page-enter">
      <div class="summary-hero">
        <div class="summary-emoji">${icon(summary.mistakes === 0 ? "trophy" : "target", 29)}</div>
        <h2>${summary.mistakes === 0 ? "Clean sweep!" : "Practice session complete"}</h2>
        <p>${esc(meta.name)} · ${summary.completed} questions resolved in ${esc(Utils.fmtDuration(summary.elapsedMs))}. First-try success is what builds mastery; every mistake now has a clear place to be fixed.</p>
      </div>

      <div class="summary-stats-grid">
        <div class="summary-stat success"><strong>${summary.firstCorrect}</strong><span>First-try correct</span></div>
        <div class="summary-stat warning"><strong>${summary.secondCorrect}</strong><span>Second-try correct</span></div>
        <div class="summary-stat error"><strong>${summary.mistakes}</strong><span>Mistakes recorded</span></div>
        <div class="summary-stat"><strong>${summary.incorrectAttempts}</strong><span>Incorrect attempts</span></div>
        <div class="summary-stat"><strong>${summary.accuracy}%</strong><span>Session accuracy</span></div>
      </div>

      <div class="grid-2">
        <section class="card card-pad">
          <div class="card-head"><div><h3>Session answers</h3><p>${summary.completed} of ${summary.total} questions</p></div><span class="badge badge-neutral">${esc(meta.name)} only</span></div>
          <div class="session-result-list">${resRows}</div>
        </section>
        <div class="stack-16">
          <section class="card card-pad">
            <div class="card-head"><div><h3>What happens next?</h3><p>Turn this session into lasting knowledge.</p></div></div>
            <div class="stack-12">
              ${summary.mistakes > 0 ? `<a class="btn btn-danger-soft btn-block" href="#/mistakes">${icon("flag", 16)} Review ${summary.mistakes} mistake${summary.mistakes === 1 ? "" : "s"} in Mistakes Review</a>` : `<div class="card-soft" style="padding:13px"><strong class="small">${icon("checkCircle", 15)} No new mistakes in this session.</strong><p class="xs muted mb-0 mt-4">Keep your streak going — mastery is built one first-try answer at a time.</p></div>`}
              <button type="button" class="btn btn-primary btn-block" id="practice-again-btn">${icon("repeat", 16)} Practise again with the same settings</button>
              <a class="btn btn-secondary btn-block" href="#/practice/${source}">${icon("target", 16)} Change practice settings</a>
              <a class="btn btn-ghost btn-block" href="#/learn/${source}">${icon("bookOpen", 16)} Back to Learn ${esc(meta.name)}</a>
            </div>
          </section>
          <section class="tip-card accent ${meta.accentClass}">
            <h4>${icon("lightbulb", 16)} Mastery rule</h4>
            <p class="mb-0">A question is mastered when you answer it correctly on the first attempt in Practice. Second-try successes still count as correct resolutions in your accuracy, but not as mastery.</p>
          </section>
        </div>
      </div>
    </div>`;

    main.innerHTML = `<div class="main-inner">${html}</div>`;
    document.getElementById("practice-again-btn").addEventListener("click", () => {
      const cfg = summary.config || lastConfig[source];
      startNewSession(source, cfg);
    });
    Practice.active = null;
  }

  function clearActive() { Practice.active = null; selectedLabel = null; }

  function onKeydown(e) {
    if (!Practice.active) return;
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector(".modal-backdrop")) return;
    const src = Practice.active.source;
    if (!location.hash.startsWith(`#/practice/${src}/session`)) return;
    const session = getSession(src);
    if (!session) return;
    const q = BIO_DATA.get(session.queue[session.index]);
    if (!q) return;

    if (e.key === "Escape") { e.preventDefault(); exitSession(); return; }
    if (session.feedback) {
      if (e.key === "Enter") { e.preventDefault(); nextQuestion(src); }
      return;
    }
    const opts = BIO_DATA.options(q);
    if (/^[1-9]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      if (opts[idx] && !(session.attempts || []).includes(opts[idx].label)) {
        e.preventDefault();
        Practice.active.selectOption(opts[idx].label);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      Practice.active.submit();
    }
  }

  document.addEventListener("keydown", onKeydown);

  window.Practice = { renderLanding, renderSession, renderSummary, startNewSession, clearActive, active: null };
})();
