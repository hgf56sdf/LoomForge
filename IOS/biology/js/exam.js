/* ==========================================================================
   exam.js — Final Exam Simulator: setup, exam runner, results, retry missed.
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon } = Utils;

  const setup = { sourcesMode: "both", sections: [3, 4, 5], count: 20, randomize: true };
  let timerHandle = null;
  let activeFlag = false;

  function clearTimer() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }
  function clearActive() { activeFlag = false; clearTimer(); }

  function sourcesForMode(mode) { return mode === "both" ? ["zama", "abdulkareem"] : [mode]; }

  function setupPool(cfg = setup) {
    return BIO_DATA.scoredPool({ sources: sourcesForMode(cfg.sourcesMode), sections: cfg.sections });
  }

  function activeExam() { return Store.state.activeExam || null; }

  /* ------------------------------------------------------------------------
     Setup screen
     ------------------------------------------------------------------------ */
  function renderSetup() {
    clearActive();
    const counts = BIO_DATA.counts();
    const active = activeExam();
    const st = Progress.computeStats();

    const modeLabel = setup.sourcesMode === "both" ? "Both resources" : (setup.sourcesMode === "zama" ? "Zama only" : "Abdulkareem only");
    const pool = setupPool();
    const available = pool.length;
    if (setup.count !== "all" && setup.count > available) setup.count = available > 0 ? "all" : 10;
    const effectiveCount = setup.count === "all" ? available : Math.min(Number(setup.count) || 0, available);

    const activeBanner = active ? `<section class="card card-pad mb-16" style="border-color:var(--warning-border);background:var(--warning-soft)">
      <div class="flex items-center justify-between gap-12 flex-wrap">
        <div class="flex items-center gap-12" style="min-width:0">
          <div class="quick-tool-icon" style="width:42px;height:42px;border-radius:12px;background:var(--surface);color:var(--warning)">${icon("clipboardCheck", 19)}</div>
          <div><strong style="display:block;font-size:.93rem">Exam in progress</strong><span class="small muted">Question ${Math.min((active.index || 0) + 1, active.questionIds.length)} of ${active.questionIds.length} · ${Object.keys(active.answers || {}).length} answered · started ${esc(Utils.timeAgo(active.startedAt))}</span></div>
        </div>
        <div class="btn-group">
          <a class="btn btn-primary" href="#/exam/session">${icon("play", 16)} Resume exam</a>
          <button type="button" class="btn btn-secondary" id="discard-active-exam">${icon("trash", 15)} Discard</button>
        </div>
      </div>
    </section>` : "";

    const modeCards = [
      { v: "both", title: "Both resources", desc: `${counts.bySource.zama.scored + counts.bySource.abdulkareem.scored} questions · mixed exam`, ic: "layers" },
      { v: "zama", title: "Zama only", desc: `${counts.bySource.zama.scored} Zama questions`, ic: "bookOpen" },
      { v: "abdulkareem", title: "Abdulkareem only", desc: `${counts.bySource.abdulkareem.scored} Abdulkareem questions`, ic: "bookOpen" }
    ].map(c => `<label class="choice-card"><input type="radio" name="exam-source" value="${c.v}" ${setup.sourcesMode === c.v ? "checked" : ""}><span class="choice-card-inner"><strong>${icon(c.ic, 15)} ${c.title}</strong><span>${esc(c.desc)}</span></span></label>`).join("");

    const sectionChecks = BIO_DATA.SECTIONS.map(sec => {
      const zc = BIO_DATA.bySection("zama", sec).filter(BIO_DATA.isScored).length;
      const ac = BIO_DATA.bySection("abdulkareem", sec).filter(BIO_DATA.isScored).length;
      const n = setup.sourcesMode === "both" ? zc + ac : setup.sourcesMode === "zama" ? zc : ac;
      return `<label class="check-row" data-exam-section-row="${sec}">
        <input type="checkbox" class="exam-section-check" value="${sec}" ${setup.sections.includes(sec) ? "checked" : ""} ${n === 0 ? "disabled" : ""}>
        <span class="check-text"><span class="check-title">Section ${sec} · ${esc(BIO_DATA.sectionTitle("zama", sec))}</span><span class="check-desc"><span data-exam-section-count="${sec}">${n}</span> scorable questions</span></span>
      </label>`;
    }).join("");

    const countOptions = [10, 20, 30, 40, 50].map(n => {
      const disabled = n > available;
      return `<label class="count-chip" ${disabled ? 'title="Not enough questions in this pool"' : ""}><input type="radio" name="exam-count" value="${n}" ${setup.count === n ? "checked" : ""} ${disabled ? "disabled" : ""}><span>${n}</span></label>`;
    }).join("") + `<label class="count-chip"><input type="radio" name="exam-count" value="all" ${setup.count === "all" ? "checked" : ""}><span>All (<span data-exam-pool-count>${available}</span>)</span></label>`;

    const estMinutes = Math.max(5, Math.round(effectiveCount * 0.85));
    const priorExams = st.exams.list.length;

    const html = `<div class="page-enter">
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("clipboardCheck", 14)} Final Exam Simulator</span>
          <h2>Rehearse exam day, question by question.</h2>
          <p>A mixed paper drawn at random from the original Zama and Abdulkareem question banks. No answers are revealed while the exam is running.</p>
        </div>
        <div class="page-head-actions">
          ${priorExams ? `<a class="btn btn-secondary" href="#/progress">${icon("barChart", 16)} Exam history (${priorExams})</a>` : ""}
        </div>
      </div>

      ${activeBanner}

      <div class="exam-setup-grid">
        <section class="card exam-setup-card">
          <div class="card-head"><div><h3>Set up your exam</h3><p>Choose the resources, sections and paper length. Question order is drawn without repeats.</p></div><span class="badge badge-neutral">${icon("shield", 12)} ${BIO_DATA.counts().disputed} disputed keys excluded</span></div>

          <div class="exam-block">
            <div class="exam-block-title"><span class="step-badge">1</span> Resources</div>
            <div class="choice-cards">${modeCards}</div>
          </div>

          <div class="exam-block">
            <div class="exam-block-title"><span class="step-badge">2</span> Sections</div>
            <div class="section-checks">${sectionChecks}</div>
            <p class="xs muted" style="margin:8px 0 0">All three sections are included by default, just like the real final.</p>
          </div>

          <div class="exam-block">
            <div class="exam-block-title"><span class="step-badge">3</span> Number of questions</div>
            <div class="count-chips" id="exam-count-chips">${countOptions}</div>
            <p class="xs muted" style="margin:8px 0 0" id="exam-count-note"></p>
          </div>

          <div class="exam-block">
            <div class="exam-block-title"><span class="step-badge">4</span> Options</div>
            <label class="switch-row">
              <span class="switch-text"><strong>Randomise question order</strong><span>Each exam is a fresh random sample from the selected pool. Answer choices always keep their original order.</span></span>
              <span class="switch"><input type="checkbox" id="exam-randomize" ${setup.randomize ? "checked" : ""}><span class="track"></span></span>
            </label>
          </div>
        </section>

        <aside class="card card-pad exam-summary-panel">
          <div class="card-head" style="margin-bottom:12px"><div><span class="eyebrow">Exam blueprint</span><h3 style="margin-top:4px">Your paper at a glance</h3></div></div>
          <div class="blueprint-list">
            <div class="blueprint-row"><span>Resources</span><strong id="bp-resources">${esc(modeLabel)}</strong></div>
            <div class="blueprint-row"><span>Sections</span><strong id="bp-sections">${setup.sections.length ? setup.sections.join(", ") : "None"}</strong></div>
            <div class="blueprint-row"><span>Available pool</span><strong id="bp-pool">${available}</strong></div>
            <div class="blueprint-row"><span>Questions in paper</span><strong id="bp-count">${effectiveCount}</strong></div>
            <div class="blueprint-row"><span>Estimated time</span><strong id="bp-time">~${estMinutes} min</strong></div>
          </div>
          <ul class="rule-list">
            <li>${icon("checkCircle", 15)}<span>Answers stay hidden until you submit.</span></li>
            <li>${icon("checkCircle", 15)}<span>Move freely with Previous / Next or the question navigator.</span></li>
            <li>${icon("checkCircle", 15)}<span>Unanswered questions are counted as incorrect.</span></li>
            <li>${icon("checkCircle", 15)}<span>A confirmation dialog appears before you submit.</span></li>
            <li>${icon("checkCircle", 15)}<span>Missed questions are tagged as exam mistakes in Mistakes Review.</span></li>
          </ul>
          <button type="button" class="btn btn-primary btn-lg btn-block" id="start-exam-btn" ${effectiveCount === 0 ? "disabled" : ""}>${icon("play", 18)} Start Exam</button>
          <p class="xs muted text-center" style="margin:10px 0 0">Your progress is saved after every answer, so a refresh will not lose your exam.</p>
        </aside>
      </div>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    function effective() {
      const p = setupPool();
      const av = p.length;
      let c = setup.count === "all" ? av : Math.min(Number(setup.count) || 0, av);
      return { av, c, pool: p };
    }

    function refreshSetup() {
      const { av, c } = effective();
      const both = setup.sourcesMode === "both";
      BIO_DATA.SECTIONS.forEach(sec => {
        const zc = BIO_DATA.bySection("zama", sec).filter(BIO_DATA.isScored).length;
        const ac = BIO_DATA.bySection("abdulkareem", sec).filter(BIO_DATA.isScored).length;
        const n = both ? zc + ac : setup.sourcesMode === "zama" ? zc : ac;
        const el = document.querySelector(`[data-exam-section-count="${sec}"]`);
        if (el) el.textContent = n;
        const inp = document.querySelector(`.exam-section-check[value="${sec}"]`);
        if (inp) { inp.disabled = n === 0; if (n === 0) { inp.checked = false; setup.sections = setup.sections.filter(x => x !== sec); } }
      });
      // Count chips availability.
      document.querySelectorAll('input[name="exam-count"]').forEach(inp => {
        const val = inp.value;
        const chip = inp.closest(".count-chip");
        if (val === "all") { inp.disabled = av === 0; chip.title = ""; }
        else { const dis = Number(val) > av; inp.disabled = dis; chip.title = dis ? "Not enough questions in this pool" : ""; }
      });
      document.querySelectorAll("[data-exam-pool-count]").forEach(el => { el.textContent = av; });
      // Keep count selection valid.
      if (setup.count !== "all" && Number(setup.count) > av) setup.count = av > 0 ? "all" : 20;
      const chosen = document.querySelector(`input[name="exam-count"][value="${setup.count}"]`);
      if (chosen && !chosen.disabled) chosen.checked = true;
      const finalEffective = effective().c;
      const modeLbl = setup.sourcesMode === "both" ? "Both resources" : (setup.sourcesMode === "zama" ? "Zama only" : "Abdulkareem only");
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set("bp-resources", modeLbl);
      set("bp-sections", setup.sections.length ? setup.sections.slice().sort().join(", ") : "None");
      set("bp-pool", av);
      set("bp-count", finalEffective);
      set("bp-time", "~" + Math.max(5, Math.round(finalEffective * 0.85)) + " min");
      const note = document.getElementById("exam-count-note");
      if (note) {
        if (setup.sections.length === 0) note.textContent = "Select at least one section to build an exam.";
        else if (setup.count !== "all" && Number(setup.count) > av) note.textContent = `Only ${av} scorable questions match these choices, so the paper will use all ${av}.`;
        else if (setup.count === "all") note.textContent = `The exam will include every one of the ${av} scorable questions in this pool.`;
        else note.textContent = `${finalEffective} questions will be randomly drawn from ${av} available.`;
      }
      const startBtn = document.getElementById("start-exam-btn");
      if (startBtn) startBtn.disabled = finalEffective === 0 || setup.sections.length === 0;
    }

    document.querySelectorAll('input[name="exam-source"]').forEach(inp => {
      inp.addEventListener("change", () => { if (inp.checked) { setup.sourcesMode = inp.value; refreshSetup(); } });
    });
    document.querySelectorAll(".exam-section-check").forEach(inp => {
      inp.addEventListener("change", () => {
        setup.sections = Array.from(document.querySelectorAll(".exam-section-check:checked")).map(el => Number(el.value));
        refreshSetup();
      });
    });
    document.querySelectorAll('input[name="exam-count"]').forEach(inp => {
      inp.addEventListener("change", () => {
        if (!inp.checked) return;
        setup.count = inp.value === "all" ? "all" : Number(inp.value);
        refreshSetup();
      });
    });
    const randomEl = document.getElementById("exam-randomize");
    if (randomEl) randomEl.addEventListener("change", () => { setup.randomize = randomEl.checked; });

    const discardBtn = document.getElementById("discard-active-exam");
    if (discardBtn) discardBtn.addEventListener("click", async () => {
      const ok = await UI.confirm({
        title: "Discard exam in progress?",
        message: "Your answers for the unfinished exam will be removed. Mistakes already recorded from completed exams are not affected.",
        confirmText: "Discard exam", cancelText: "Keep exam", danger: true
      });
      if (!ok) return;
      Store.state.activeExam = null; Store.save(); UI.toast("Unfinished exam discarded.", "info"); renderSetup();
    });

    document.getElementById("start-exam-btn").addEventListener("click", async () => {
      const { c, av } = effective();
      if (c === 0) { UI.toast("No questions match these choices.", "warning"); return; }
      if (activeExam()) {
        const ok = await UI.confirm({
          title: "Start a new exam?",
          message: "You already have an exam in progress. Starting a new exam will discard the unfinished one.",
          confirmText: "Start new exam", cancelText: "Keep current exam", danger: false
        });
        if (!ok) return;
      }
      startExam({
        sources: sourcesForMode(setup.sourcesMode),
        sections: setup.sections.slice(),
        count: setup.count,
        randomize: setup.randomize
      });
    });

    refreshSetup();
  }

  function startExam(config, opts = {}) {
    let pool;
    if (opts.questionIds && opts.questionIds.length) {
      pool = opts.questionIds.map(id => BIO_DATA.get(id)).filter(q => q && BIO_DATA.isScored(q));
      if (config.randomize !== false) pool = Utils.shuffle(pool);
    } else {
      pool = BIO_DATA.scoredPool({ sources: config.sources, sections: config.sections });
      if (config.randomize !== false) pool = Utils.shuffle(pool);
      const requested = config.count === "all" ? pool.length : Math.min(Number(config.count) || pool.length, pool.length);
      pool = pool.slice(0, requested);
    }
    if (!pool.length) { UI.toast("No scorable questions match that exam setup.", "warning"); return false; }
    const now = Date.now();
    Store.state.activeExam = {
      id: Utils.uid("exam"), createdAt: now, startedAt: now, updatedAt: now,
      config: {
        sources: config.sources.slice(), sections: config.sections.slice(),
        count: config.count, randomize: config.randomize !== false
      },
      questionIds: pool.map(q => q.id), answers: {}, index: 0,
      isRetry: !!opts.isRetry, retryOf: opts.retryOf || null
    };
    Store.save();
    location.hash = "#/exam/session";
    return true;
  }

  /* ------------------------------------------------------------------------
     Exam runner
     ------------------------------------------------------------------------ */
  function updateChrome(ex) {
    const ids = ex.questionIds;
    const total = ids.length;
    const answered = ids.filter(id => ex.answers[id]).length;
    const unanswered = total - answered;
    const bar = document.getElementById("exam-progress-fill");
    if (bar) bar.style.width = (total ? (answered / total) * 100 : 0).toFixed(1) + "%";
    document.querySelectorAll("[data-exam-answered]").forEach(el => { el.textContent = answered; });
    document.querySelectorAll("[data-exam-unanswered]").forEach(el => { el.textContent = unanswered; });
    document.querySelectorAll("[data-exam-nav-id]").forEach(btn => {
      const id = btn.getAttribute("data-exam-nav-id");
      btn.classList.toggle("answered", !!ex.answers[id]);
    });
    const clearBtn = document.getElementById("exam-clear-btn");
    if (clearBtn) {
      const q = BIO_DATA.get(ids[ex.index]);
      clearBtn.disabled = !(q && ex.answers[q.id]);
    }
  }

  function currentExamQuestion(ex) { return BIO_DATA.get(ex.questionIds[ex.index]); }

  function selectExamOption(label) {
    const ex = activeExam();
    if (!ex) return;
    const q = currentExamQuestion(ex);
    if (!q) return;
    ex.answers[q.id] = label;
    ex.updatedAt = Date.now();
    Store.save();
    document.querySelectorAll("[data-exam-option]").forEach(btn => {
      const on = btn.getAttribute("data-exam-option") === label;
      btn.classList.toggle("selected", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
    updateChrome(ex);
  }

  function clearExamAnswer() {
    const ex = activeExam();
    if (!ex) return;
    const q = currentExamQuestion(ex);
    if (!q) return;
    delete ex.answers[q.id];
    ex.updatedAt = Date.now();
    Store.save();
    document.querySelectorAll("[data-exam-option]").forEach(btn => {
      btn.classList.remove("selected");
      btn.setAttribute("aria-checked", "false");
    });
    updateChrome(ex);
  }

  function goToExamQuestion(index) {
    const ex = activeExam();
    if (!ex) return;
    const i = Utils.clamp(index, 0, ex.questionIds.length - 1);
    if (i === ex.index) return;
    ex.index = i; ex.updatedAt = Date.now(); Store.save();
    renderSession();
    Utils.scrollTop();
  }

  function saveAndExitExam() {
    clearTimer();
    UI.toast("Exam saved — resume it any time from the Final Exam Simulator.", "info");
    location.hash = "#/exam";
  }

  function renderSession() {
    clearTimer();
    const ex = activeExam();
    if (!ex || !ex.questionIds || !ex.questionIds.length) {
      location.replace("#/exam");
      return;
    }
    activeFlag = true;
    ex.index = Utils.clamp(Number(ex.index) || 0, 0, ex.questionIds.length - 1);
    const q = currentExamQuestion(ex);
    if (!q) { Store.state.activeExam = null; Store.save(); location.replace("#/exam"); return; }
    const total = ex.questionIds.length;
    const selected = ex.answers[q.id] || null;
    const answered = ex.questionIds.filter(id => ex.answers[id]).length;
    const unanswered = total - answered;
    const isMixed = ex.config.sources && ex.config.sources.length > 1;
    const srcClass = q.source === "abdulkareem" ? "abd" : "zama";

    const sourceSummary = isMixed ? "Mixed · Zama + Abdulkareem" : (q.source === "zama" ? "Zama only" : "Abdulkareem only");
    const sectionList = ex.config.sections && ex.config.sections.length ? ex.config.sections.slice().sort().join(", ") : "—";

    const navButtons = ex.questionIds.map((id, i) => {
      const qq = BIO_DATA.get(id);
      const ans = !!ex.answers[id];
      return `<button type="button" class="nav-dot ${ans ? "answered" : ""} ${i === ex.index ? "current" : ""}" data-exam-nav-id="${esc(id)}" data-exam-nav-index="${i}" aria-label="Question ${i + 1}${ans ? ", answered" : ", unanswered"}${i === ex.index ? ", current" : ""}" ${i === ex.index ? 'aria-current="true"' : ""}>${i + 1}</button>`;
    }).join("");

    const optionButtons = BIO_DATA.options(q).map(o => {
      const on = selected === o.label;
      return `<button type="button" class="option-row option-btn ${on ? "selected" : ""}" data-exam-option="${esc(o.label)}" role="radio" aria-checked="${on ? "true" : "false"}">
        <span class="option-letter">${esc(o.label)}</span>
        <span class="option-text">${esc(o.text || "(blank in source)")}</span>
        <span class="option-mark ${on ? "correct" : ""}" style="${on ? "" : "display:none"}">${icon("checkCircle", 18)}</span>
      </button>`;
    }).join("");

    const html = `<div class="exam-layout">
      <div class="exam-main">
        <div class="exam-head">
          <div class="exam-head-left">
            <button type="button" class="btn btn-ghost btn-sm" id="exam-save-exit">${icon("arrowLeft", 15)} Save &amp; exit</button>
            ${ex.isRetry ? `<span class="badge badge-warning">${icon("repeat", 11)} Retry exam</span>` : `<span class="badge badge-primary">${icon("clipboardCheck", 12)} Final Exam Simulator</span>`}
            ${isMixed ? `<span class="badge badge-neutral">Mixed sources</span>` : `<span class="source-pill ${srcClass}"><span class="dot">${esc(BIO_DATA.SOURCES[q.source].initial)}</span>${esc(BIO_DATA.SOURCES[q.source].name)} only</span>`}
            <span class="badge badge-outline">Sections ${esc(sectionList)}</span>
          </div>
          <div class="exam-head-right">
            <span class="timer-chip" title="Elapsed time">${icon("clock", 14)} <span id="exam-timer">${esc(Utils.fmtDuration(Date.now() - ex.startedAt))}</span></span>
          </div>
        </div>

        <div class="exam-progress-wrap">
          <div class="exam-progress-labels"><span>Question <strong>${ex.index + 1}</strong> of <strong>${total}</strong></span><span><strong data-exam-answered>${answered}</strong> answered · <strong data-exam-unanswered>${unanswered}</strong> left</span></div>
          <div class="progress lg"><div class="progress-bar" id="exam-progress-fill" style="width:${(answered / total * 100).toFixed(1)}%"></div></div>
        </div>

        <section class="card exam-qcard page-enter" aria-label="Exam question ${ex.index + 1}">
          <div class="study-head">
            <div>
              <div class="q-kicker">
                <span class="q-number">Question ${ex.index + 1} of ${total}</span>
                <span class="badge badge-outline">Section ${q.section}</span>
                ${q.kind === "try" ? `<span class="badge badge-try">Try It?</span>` : q.source === "zama" && q.year ? `<span class="badge badge-neutral">${esc(q.year)}</span>` : ""}
              </div>
              <span class="study-sub">Original question ${esc(q.source === "zama" ? "Q" + q.number : "Q" + q.number)} · ${esc(BIO_DATA.SOURCES[q.source].name)} · answers are hidden until submission</span>
            </div>
            <span class="source-pill ${srcClass}"><span class="dot">${esc(BIO_DATA.SOURCES[q.source].initial)}</span>${esc(BIO_DATA.SOURCES[q.source].name)}</span>
          </div>
          <h2 class="study-question">${esc(q.question)}</h2>
          ${q.image ? `<figure class="q-image-wrap" style="margin-left:0;margin-right:0"><img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Diagram from the original question")}" loading="lazy"></figure>` : ""}
          <div class="option-list" role="radiogroup" aria-label="Answer choices">${optionButtons}</div>

          <div class="exam-footer">
            <button type="button" class="btn btn-secondary" id="exam-prev-btn" ${ex.index === 0 ? "disabled" : ""}>${icon("arrowLeft", 16)} Previous</button>
            <button type="button" class="btn btn-ghost btn-sm" id="exam-clear-btn" ${selected ? "" : "disabled"}>Clear selection</button>
            <div class="right">
              <button type="button" class="btn btn-secondary" id="exam-next-btn" ${ex.index >= total - 1 ? "disabled" : ""}>Next ${icon("arrowRight", 16)}</button>
              <button type="button" class="btn btn-primary" data-submit-exam>${icon("clipboardCheck", 16)} Submit Exam</button>
            </div>
          </div>
        </section>

        <div class="learn-footer-hint"><span class="hint-key"><kbd class="kbd">←</kbd><kbd class="kbd">→</kbd> Navigate</span><span class="hint-key"><kbd class="kbd">1</kbd>–<kbd class="kbd">4</kbd> Select answer</span><span class="hint-key">No answers are revealed until you submit</span></div>
      </div>

      <aside class="exam-aside" aria-label="Exam navigation">
        <div class="exam-nav-card aside-card">
          <div class="exam-nav-head"><h4>Question navigator</h4><span><strong data-exam-answered>${answered}</strong> / ${total}</span></div>
          <div class="exam-nav-grid">${navButtons}</div>
          <div class="exam-nav-legend">
            <span class="legend-item"><span class="legend-swatch answered"></span> Answered</span>
            <span class="legend-item"><span class="legend-swatch current"></span> Current</span>
            <span class="legend-item"><span class="legend-swatch"></span> Unanswered</span>
          </div>
        </div>
        <div class="exam-aside-actions">
          <button type="button" class="btn btn-primary btn-block" data-submit-exam>${icon("clipboardCheck", 16)} Submit Exam</button>
          <button type="button" class="btn btn-secondary btn-block" id="exam-save-exit-2">${icon("save", 15)} Save &amp; exit</button>
        </div>
        <p class="exam-aside-note">You can move back and forth freely. Unanswered questions are counted as incorrect. A confirmation dialog appears before the exam is submitted.</p>
      </aside>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    // Events
    document.querySelectorAll("[data-exam-option]").forEach(btn => {
      btn.addEventListener("click", () => selectExamOption(btn.getAttribute("data-exam-option")));
    });
    document.querySelectorAll("[data-exam-nav-index]").forEach(btn => {
      btn.addEventListener("click", () => goToExamQuestion(Number(btn.getAttribute("data-exam-nav-index"))));
    });
    document.getElementById("exam-prev-btn").addEventListener("click", () => goToExamQuestion(ex.index - 1));
    document.getElementById("exam-next-btn").addEventListener("click", () => goToExamQuestion(ex.index + 1));
    document.getElementById("exam-clear-btn").addEventListener("click", clearExamAnswer);
    document.getElementById("exam-save-exit").addEventListener("click", saveAndExitExam);
    document.getElementById("exam-save-exit-2").addEventListener("click", saveAndExitExam);
    document.querySelectorAll("[data-submit-exam]").forEach(btn => btn.addEventListener("click", confirmSubmitExam));
    updateChrome(ex);

    // Elapsed timer
    timerHandle = setInterval(() => {
      const el = document.getElementById("exam-timer");
      if (!el) return;
      const live = activeExam();
      if (!live) { clearTimer(); return; }
      el.textContent = Utils.fmtDuration(Date.now() - live.startedAt);
    }, 1000);

    window.Exam.active = { selectOption: selectExamOption, goTo: goToExamQuestion };
  }

  async function confirmSubmitExam() {
    const ex = activeExam();
    if (!ex) return;
    if (document.querySelector(".modal-backdrop")) return;
    const total = ex.questionIds.length;
    const answered = ex.questionIds.filter(id => ex.answers[id]).length;
    const unanswered = total - answered;
    const ok = await UI.confirm({
      title: "Submit final exam?",
      message: `You have answered <strong>${answered}</strong> of <strong>${total}</strong> questions. ${unanswered > 0 ? `<strong>${unanswered}</strong> unanswered question${unanswered === 1 ? "" : "s"} will be marked as incorrect. ` : "Every question has an answer. "}You cannot change your answers after submitting.`,
      confirmText: "Submit exam", cancelText: "Keep working", icon: "clipboardCheck"
    });
    if (!ok) return;
    finalizeExam();
  }

  function finalizeExam() {
    const ex = activeExam();
    if (!ex) return;
    const now = Date.now();
    const results = ex.questionIds.map(qid => {
      const q = BIO_DATA.get(qid);
      const selected = ex.answers[qid] || null;
      const correct = !!selected && selected === q.answer;
      return { qid, selected, correct, unanswered: !selected };
    }).filter(r => BIO_DATA.get(r.qid));

    const total = results.length;
    const correct = results.filter(r => r.correct).length;
    const incorrect = results.filter(r => !r.correct && !r.unanswered).length;
    const unanswered = results.filter(r => r.unanswered).length;
    const percent = total ? Math.round((correct / total) * 100) : 0;

    const sourceMap = {};
    const sectionMap = {};
    results.forEach(r => {
      const q = BIO_DATA.get(r.qid);
      if (!sourceMap[q.source]) sourceMap[q.source] = { source: q.source, total: 0, correct: 0, unanswered: 0, incorrect: 0, percent: 0 };
      sourceMap[q.source].total++;
      if (r.correct) sourceMap[q.source].correct++;
      else if (r.unanswered) sourceMap[q.source].unanswered++;
      else sourceMap[q.source].incorrect++;
      if (!sectionMap[q.section]) sectionMap[q.section] = { section: q.section, title: BIO_DATA.sectionTitle(q.source, q.section), total: 0, correct: 0, unanswered: 0, incorrect: 0, percent: 0 };
      sectionMap[q.section].total++;
      if (r.correct) sectionMap[q.section].correct++;
      else if (r.unanswered) sectionMap[q.section].unanswered++;
      else sectionMap[q.section].incorrect++;
    });
    const bySource = Object.values(sourceMap).map(o => Object.assign(o, { percent: o.total ? Math.round(o.correct / o.total * 100) : 0 }));
    const bySection = Object.values(sectionMap).sort((a, b) => a.section - b.section).map(o => Object.assign(o, { percent: o.total ? Math.round(o.correct / o.total * 100) : 0 }));

    const exam = {
      id: ex.id, createdAt: ex.createdAt, submittedAt: now, elapsedMs: now - ex.startedAt,
      config: ex.config, questionIds: ex.questionIds.slice(), answers: Object.assign({}, ex.answers),
      results, score: { total, correct, incorrect, unanswered, percent },
      bySource, bySection, isRetry: !!ex.isRetry, retryOf: ex.retryOf || null
    };

    // Exam mistakes are tracked and tagged separately by origin.
    results.forEach(r => {
      if (r.correct) return;
      const q = BIO_DATA.get(r.qid);
      Store.recordExamMistake(q, exam.id, r.selected, r.unanswered);
    });

    Store.state.exams.push(exam);
    Store.state.activeExam = null;
    Store.logActivity("exam", `Completed <strong>${esc(Progress.examLabel(exam))}</strong>: ${correct}/${total} correct (${percent}%)${unanswered ? ` · ${unanswered} unanswered` : ""}`, { examId: exam.id });
    Store.save();
    clearActive();
    location.hash = `#/exam/results/${exam.id}`;
  }

  /* ------------------------------------------------------------------------
     Results screen
     ------------------------------------------------------------------------ */
  function colorForScore(p) { return p >= 75 ? ["#16A34A", "#4ADE80"] : p >= 50 ? ["#D97706", "#FBBF24"] : ["#DC2626", "#F87171"]; }

  function perfRows(list, labelFn) {
    return list.map(o => {
      const colors = colorForScore(o.percent);
      return `<div class="perf-row">
        <div class="perf-label" title="${esc(labelFn(o))}">${esc(labelFn(o))}</div>
        <div class="progress sm"><div class="progress-bar" style="width:${o.percent.toFixed(1)}%;background:linear-gradient(90deg, ${colors[0]}, ${colors[1]})"></div></div>
        <div class="perf-value">${o.correct}/${o.total} · ${o.percent}%</div>
      </div>`;
    }).join("");
  }

  function renderResults(examId) {
    clearActive();
    const exam = (Store.state.exams || []).find(e => e.id === examId);
    if (!exam) return Router.notFound();
    const score = exam.score;
    const missed = exam.results.filter(r => !r.correct);
    const [c1, c2] = colorForScore(score.percent);
    let headline = "Strong work — you're exam-ready.";
    let sub = "You handled the majority of this paper. Review any missed questions below, then retry them to close the gaps.";
    if (score.percent === 100) { headline = "Outstanding — a perfect paper."; sub = "Every question was answered correctly. Try a longer or mixed-resource exam next to keep your first-try accuracy sharp."; }
    else if (score.percent >= 90) { headline = "Outstanding — exam ready."; sub = "An excellent result across this paper. Review the few misses below, then retry them to make the set perfect."; }
    else if (score.percent >= 75) { headline = "Strong work — you're exam-ready."; }
    else if (score.percent >= 50) { headline = "Solid base — let's close the gaps."; sub = "You have a working foundation. Use the review below and retry the missed questions to turn them into marks."; }
    else { headline = "Plenty of room to grow — start with the misses."; sub = "This paper exposed the gaps early, which is exactly what a simulator is for. Study each missed answer, then retry them."; }

    const badges = [];
    badges.push(exam.isRetry ? `<span class="badge badge-warning">${icon("repeat", 11)} Retry exam</span>` : `<span class="badge badge-primary">${icon("clipboardCheck", 12)} Final exam simulation</span>`);
    badges.push(`<span class="badge badge-neutral">${exam.sourceConfigLabel || (exam.config.sources.length > 1 ? "Both resources" : (exam.config.sources[0] === "zama" ? "Zama only" : "Abdulkareem only"))}</span>`);
    badges.push(`<span class="badge badge-neutral">Sections ${exam.config.sections.slice().sort().join(", ")}</span>`);
    if (exam.isRetry) badges.push(`<span class="badge badge-outline">Original exam ${esc(Utils.formatDate(examsOriginTime(exam), false))}</span>`);

    const reviewHtml = missed.length ? missed.map(r => {
      const q = BIO_DATA.get(r.qid);
      if (!q) return "";
      const srcCls = q.source === "abdulkareem" ? "abd" : "zama";
      const selectedText = r.selected ? BIO_DATA.optionText(q, r.selected) : "";
      const correctLabel = BIO_DATA.answerLabel(q);
      const correctText = BIO_DATA.answerText(q) || "(blank in source)";
      return `<article class="review-card ${r.unanswered ? "unanswered" : "wrong"}">
        <div class="review-card-head">
          <span class="badge ${r.unanswered ? "badge-warning" : "badge-error"}">${r.unanswered ? icon("clock", 11) + " Unanswered" : icon("xCircle", 11) + " Incorrect"}</span>
          <span class="source-pill ${srcCls}"><span class="dot">${esc(BIO_DATA.SOURCES[q.source].initial)}</span>${esc(BIO_DATA.SOURCES[q.source].name)}</span>
          <span class="badge badge-outline">Section ${q.section} · Q ${esc(q.number)}</span>
          ${q.kind === "try" ? `<span class="badge badge-try">Try It?</span>` : ""}
        </div>
        <div class="review-card-q">${esc(q.question)}</div>
        ${q.image ? `<figure class="q-image-wrap" style="margin:10px 0 12px"><img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Diagram from the original question")}" loading="lazy"></figure>` : ""}
        <div class="review-answer-table">
          <div class="review-answer-row ${r.unanswered ? "unanswered" : "wrong"}"><span class="lbl">Your answer</span><span>${r.unanswered ? "Not answered" : `<strong>${esc(r.selected)}</strong> — ${esc(selectedText)}`}</span></div>
          <div class="review-answer-row correct"><span class="lbl">Correct answer</span><span><strong>${esc(correctLabel)}</strong> — ${esc(correctText)}</span></div>
        </div>
        ${q.explanation && q.explanation.trim() ? `<div class="source-box ${srcCls}"><span class="box-label">${icon("fileText", 14)} From the original PDF</span><p>${esc(q.explanation)}</p></div>` : `<div class="source-box note-missing"><span class="box-label">${icon("fileText", 14)} From the original PDF</span><p>This item has an answer key in the original PDF but no printed worked explanation.</p></div>`}
        <div class="coach-box"><span class="box-label">${icon("sparkles", 14)} Added study coach explanation</span><p>${esc(q.teaching)}</p></div>
        ${q.flags && q.flags.length ? `<div class="hint-banner" style="border-style:solid;background:var(--warning-soft);border-color:var(--warning-border);margin-top:9px"><span class="hint-icon">${icon("flag", 17)}</span><div><strong>Source note</strong>${q.flags.map(f => `<p style="margin:0 0 4px">${esc(f)}</p>`).join("")}</div></div>` : ""}
        <div class="ref-line" style="margin-top:10px">${icon("fileText", 13)} ${esc(BIO_DATA.sourceRef(q))}</div>
      </article>`;
    }).join("") : `<div class="card empty-state"><div class="empty-icon success">${icon("trophy", 28)}</div><h3>Every question was correct</h3><p>There are no incorrect or unanswered questions in this exam. Nothing to review — try a longer or mixed paper for a new challenge.</p></div>`;

    const html = `<div class="page-enter">
      <div class="learn-topline">
        <a class="back-link" href="#/exam">${icon("arrowLeft", 16)} Final Exam Simulator</a>
        <div class="learn-topline-right"><span class="badge badge-outline">${icon("clock", 12)} Completed ${esc(Utils.formatDateTime(exam.submittedAt))}</span></div>
      </div>

      <section class="result-hero">
        <div class="result-ring-wrap">${Charts.donut(score.percent, { size: "lg", sub: "score", color: c1, color2: c2, label: `Exam score ${score.percent} percent` })}</div>
        <div class="result-copy">
          <div class="result-badges">${badges.join("")}</div>
          <h2>${esc(headline)}</h2>
          <p>${esc(sub)} Final score: <strong>${score.correct} / ${score.total}</strong> (${score.percent}%) · Time taken: <strong>${esc(Utils.fmtDuration(exam.elapsedMs))}</strong>.</p>
          <div class="result-actions">
            ${missed.length ? `<button type="button" class="btn btn-primary btn-lg" id="retry-missed-btn">${icon("repeat", 17)} Retry missed questions (${missed.length})</button>` : ""}
            <a class="btn btn-secondary btn-lg" href="#/exam">${icon("clipboardCheck", 17)} New exam</a>
            ${missed.length ? `<a class="btn btn-ghost btn-lg" href="#/mistakes">${icon("flag", 17)} Open Mistakes Review</a>` : ""}
          </div>
        </div>
      </section>

      <section class="result-stats" aria-label="Exam statistics">
        <div class="result-stat"><span class="result-stat-icon indigo">${icon("target", 18)}</span><div><strong>${score.correct}/${score.total}</strong><span>Final score</span></div></div>
        <div class="result-stat"><span class="result-stat-icon green">${icon("checkCircle", 18)}</span><div><strong>${score.correct}</strong><span>Correct answers</span></div></div>
        <div class="result-stat"><span class="result-stat-icon red">${icon("xCircle", 18)}</span><div><strong>${score.incorrect}</strong><span>Incorrect answers</span></div></div>
        <div class="result-stat"><span class="result-stat-icon amber">${icon("clock", 18)}</span><div><strong>${score.unanswered}</strong><span>Unanswered questions</span></div></div>
      </section>

      <div class="result-two-col">
        <section class="perf-card">
          <h3>${icon("layers", 16)} Performance by resource</h3>
          ${perfRows(exam.bySource, o => BIO_DATA.SOURCES[o.source] ? BIO_DATA.SOURCES[o.source].name : o.source)}
          <p class="xs muted" style="margin:10px 0 0">Shows correct answers out of all questions from each resource. Unanswered questions count as not correct.</p>
        </section>
        <section class="perf-card">
          <h3>${icon("listChecks", 16)} Performance by section</h3>
          ${perfRows(exam.bySection, o => "Section " + o.section + " · " + o.title)}
          <p class="xs muted" style="margin:10px 0 0">Sections combine both resources when both were selected. Retry the weak areas from Mistakes Review.</p>
        </section>
      </div>

      <section class="review-section">
        <div class="section-head">
          <div><h3>${icon("flag", 17)} Review of missed questions <span class="badge ${missed.length ? "badge-error" : "badge-success"}" style="margin-left:5px">${missed.length}</span></h3><p>Each item below was either answered incorrectly or left blank. Correct answers and explanations are shown — these have not been changed from the source.</p></div>
        </div>
        ${reviewHtml}
      </section>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    const retryBtn = document.getElementById("retry-missed-btn");
    if (retryBtn) retryBtn.addEventListener("click", async () => {
      const missedIds = missed.map(r => r.qid);
      if (activeExam()) {
        const ok = await UI.confirm({ title: "Replace exam in progress?", message: "Starting this retry will discard the exam you currently have in progress. Your completed exam results and mistakes are saved.", confirmText: "Start retry", cancelText: "Cancel", danger: false });
        if (!ok) return;
      }
      startExam({
        sources: exam.config.sources.slice(), sections: exam.config.sections.slice(),
        count: missedIds.length, randomize: true
      }, { questionIds: missedIds, isRetry: true, retryOf: exam.id });
    });
  }

  function examsOriginTime(exam) {
    if (!exam.retryOf) return exam.submittedAt;
    const orig = (Store.state.exams || []).find(e => e.id === exam.retryOf);
    return orig ? orig.submittedAt : exam.submittedAt;
  }

  function onKeydown(e) {
    if (!activeFlag || !window.Exam || !Exam.active) return;
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector(".modal-backdrop")) return;
    if (!location.hash.startsWith("#/exam/session")) return;
    const ex = activeExam();
    if (!ex) return;
    const q = currentExamQuestion(ex);
    if (!q) return;

    if (e.key === "ArrowLeft") { e.preventDefault(); goToExamQuestion(ex.index - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goToExamQuestion(ex.index + 1); }
    else if (/^[1-9]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const o = BIO_DATA.options(q)[idx];
      if (o) { e.preventDefault(); selectExamOption(o.label); }
    }
  }

  document.addEventListener("keydown", onKeydown);

  window.Exam = { renderSetup, renderSession, renderResults, clearActive, startExam, active: null, setup };
})();
