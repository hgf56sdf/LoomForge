/* ==========================================================================
   progress.js — progress calculations, chart helpers, Home & My Progress.
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon, pct } = Utils;
  let donutSeq = 0;

  function donut(percent, opts = {}) {
    const p = Utils.clamp(Math.round(percent), 0, 100);
    const r = 52;
    const c = 2 * Math.PI * r;
    const off = c * (1 - p / 100);
    const gid = "donutGrad" + (++donutSeq);
    const col1 = opts.color || "#6366F1";
    const col2 = opts.color2 || "#A855F7";
    const size = opts.size || "";
    return `<div class="donut ${size}" role="img" aria-label="${esc(opts.label || p + "% complete")}">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${col1}"/><stop offset="100%" stop-color="${col2}"/></linearGradient></defs>
        <circle class="donut-track" cx="60" cy="60" r="${r}"></circle>
        <circle class="donut-fill" cx="60" cy="60" r="${r}" stroke="url(#${gid})" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"></circle>
      </svg>
      <div class="donut-center"><strong>${p}%</strong><span>${esc(opts.sub || "complete")}</span></div>
    </div>`;
  }

  function groupStats(list) {
    const s = Store.state;
    let studied = 0, practiced = 0, mastered = 0, completed = 0, understood = 0, review = 0;
    let sessions = 0, firstCorrect = 0, secondCorrect = 0, incorrect = 0;
    let mistakes = 0, unresolved = 0, resolved = 0, examMistakes = 0;
    for (const q of list) {
      const L = s.learning[q.id];
      const P = s.practice[q.id];
      const M = s.mistakes[q.id];
      const isStudied = !!(L && L.studied);
      const isPract = !!(P && P.sessions > 0);
      if (isStudied) studied++;
      if (isPract) practiced++;
      if (P && P.mastered) mastered++;
      if (isStudied || isPract) completed++;
      if (L && L.understood) understood++;
      if (L && L.review) review++;
      if (P) {
        sessions += P.sessions || 0;
        firstCorrect += P.firstCorrect || 0;
        secondCorrect += P.secondCorrect || 0;
        incorrect += P.incorrect || 0;
      }
      if (M) {
        mistakes++;
        if (M.resolved) resolved++; else unresolved++;
        if (M.examEvents && M.examEvents.length) examMistakes++;
      }
    }
    const correct = firstCorrect + secondCorrect;
    return {
      total: list.length, studied, practiced, mastered, completed, understood, review,
      sessions, firstCorrect, secondCorrect, incorrect, correct,
      accuracy: sessions > 0 ? (correct / sessions) * 100 : null,
      firstTryRate: sessions > 0 ? (firstCorrect / sessions) * 100 : null,
      completionPct: list.length ? (completed / list.length) * 100 : 0,
      studiedPct: list.length ? (studied / list.length) * 100 : 0,
      masteryPct: list.length ? (mastered / list.length) * 100 : 0,
      mistakes, unresolved, resolved, examMistakes
    };
  }

  function examStats() {
    const exams = Store.state.exams || [];
    const list = exams.slice().sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));
    const avg = list.length ? list.reduce((sum, e) => sum + (Number(e.score && e.score.percent) || 0), 0) / list.length : null;
    return { list, count: list.length, average: avg, best: list.length ? Math.max(...list.map(e => Number(e.score && e.score.percent) || 0)) : null };
  }

  function computeStats() {
    const s = Store.state;
    const allList = BIO_DATA.all;
    const overall = groupStats(allList);
    const zama = groupStats(BIO_DATA.bySource("zama"));
    const abdulkareem = groupStats(BIO_DATA.bySource("abdulkareem"));
    const compilation = groupStats(BIO_DATA.bySource("compilation"));
    const sections = [];
    BIO_DATA.SOURCE_ORDER.forEach(src => {
      BIO_DATA.sectionsFor(src).forEach(sec => {
        const list = BIO_DATA.bySection(src, sec);
        sections.push({ source: src, section: sec, title: BIO_DATA.sectionTitle(src, sec), stats: groupStats(list) });
      });
    });
    const exams = examStats();
    const dayMap = {};
    (s.activity || []).forEach(a => { const dk = Utils.dayKey(a.at); dayMap[dk] = true; });
    const activeDays = Object.keys(dayMap).length;
    let streak = 0;
    const d = new Date();
    // A streak can end today or yesterday.
    if (!dayMap[Utils.dayKey(d.getTime())]) d.setDate(d.getDate() - 1);
    while (dayMap[Utils.dayKey(d.getTime())]) { streak++; d.setDate(d.getDate() - 1); }
    return { overall, zama, abdulkareem, compilation, sections, exams, activeDays, streak, lastSummary: s.sessions.lastSummary || null };
  }

  function continueInfo() {
    const s = Store.state;
    const candidates = [];
    const ll = s.sessions.lastLearn;
    if (ll && BIO_DATA.get(ll.qid)) {
      const q = BIO_DATA.get(ll.qid);
      const stage = [1, 2, 3].includes(Number(ll.stage)) ? Number(ll.stage) : 1;
      candidates.push({
        at: ll.updatedAt || ll.at || 0,
        href: `#/learn/${q.source}/${q.section}/${q.id}/${stage}`,
        title: "Continue learning",
        sub: `${BIO_DATA.SOURCES[q.source].name} · Section ${q.section} · Q ${q.number}${q.kind === "try" ? " (Try It?)" : ""} · Stage ${stage} of 3`,
        type: "learn", source: q.source, icon: "bookOpen"
      });
    }
    BIO_DATA.SOURCE_ORDER.forEach(src => {
      const ps = s.sessions.practice && s.sessions.practice[src];
      if (ps && ps.queue && ps.queue.length && ps.index < ps.queue.length) {
        candidates.push({
          at: ps.updatedAt || ps.startedAt || 0,
          href: `#/practice/${src}/session`,
          title: "Resume practice",
          sub: `${BIO_DATA.SOURCES[src].name} practice · Question ${Math.min(ps.index + 1, ps.queue.length)} of ${ps.queue.length}`,
          type: "practice", source: src, icon: "target"
        });
      }
    });
    if (s.activeExam && s.activeExam.questionIds && s.activeExam.questionIds.length) {
      const a = s.activeExam;
      candidates.push({
        at: a.updatedAt || a.startedAt || 0,
        href: "#/exam/session",
        title: "Resume final exam",
        sub: `Exam in progress · Question ${Math.min((a.index || 0) + 1, a.questionIds.length)} of ${a.questionIds.length}`,
        type: "exam", icon: "clipboardCheck"
      });
    }
    candidates.sort((a, b) => b.at - a.at);
    if (candidates.length) return candidates[0];
    return {
      href: "#/learn/zama", title: "Start learning", sub: "Begin with Zama · Section 3: Protoctista & Fungi",
      type: "start", icon: "bookOpen"
    };
  }

  /* ------------------------------------------------------------------------
     Home dashboard
     ------------------------------------------------------------------------ */
  function renderHome() {
    const st = computeStats();
    const cont = continueInfo();
    const o = st.overall;
    const z = st.zama, a = st.abdulkareem, c = st.compilation;
    const total = BIO_DATA.counts();
    const unresolved = o.unresolved, resolved = o.resolved;
    const donutColors = { zama: ["#6366F1", "#8B5CF6"], abdulkareem: ["#14B8A6", "#0F766E"], compilation: ["#F59E0B", "#B45309"] };

    const sectionRows = (src) => BIO_DATA.sectionsFor(src).map(sec => {
      const s = st[src].total ? st.sections.find(x => x.source === src && x.section === sec) : null;
      const g = s ? s.stats : { completed: 0, total: 0, completionPct: 0 };
      return `<a class="progress-row" href="#/learn/${src}/${sec}" style="text-decoration:none;color:inherit;display:block">
        <div class="progress-row"><span class="label">Section ${sec} · ${esc(BIO_DATA.sectionTitle(src, sec))}</span><span class="value">${Math.round(g.completionPct)}%</span></div>
        <div class="progress sm"><div class="progress-bar ${BIO_DATA.SOURCES[src].accentClass}" style="width:${g.completionPct.toFixed(1)}%"></div></div>
      </a>`;
    }).join("");

    const sourceCard = (src, label, data, desc) => {
      const cls = BIO_DATA.SOURCES[src].accentClass;
      const acc = data.accuracy == null ? "—" : Math.round(data.accuracy) + "%";
      const colors = donutColors[src] || donutColors.zama;
      return `<article class="card card-pad source-card ${cls}">
        <div class="source-card-head">
          <div class="source-logo" aria-hidden="true">${label}</div>
          <div>
            <h3>${esc(BIO_DATA.SOURCES[src].title)}</h3>
            <p>${esc(desc)}</p>
          </div>
          <div class="source-donut">${donut(data.completionPct, { size: "sm", color: colors[0], color2: colors[1], sub: "done", label: `${BIO_DATA.SOURCES[src].name} completion ${Math.round(data.completionPct)} percent` })}</div>
        </div>
        <div class="source-main-stat"><strong>${data.completed}</strong><span>of ${data.total} questions completed</span></div>
        <div class="progress"><div class="progress-bar ${cls}" style="width:${data.completionPct.toFixed(1)}%"></div></div>
        <div class="source-mini-grid">
          <div class="source-mini"><strong>${data.studied}</strong><span>Studied</span></div>
          <div class="source-mini"><strong>${data.mastered}</strong><span>Mastered</span></div>
          <div class="source-mini"><strong>${acc}</strong><span>Practice accuracy</span></div>
        </div>
        <div class="stack-8" style="margin-bottom:15px">${sectionRows(src)}</div>
        <div class="source-actions">
          <a class="btn btn-${cls} btn-sm" href="#/learn/${src}">${icon("bookOpen", 15)} Learn ${esc(BIO_DATA.SOURCES[src].name)}</a>
          <a class="btn btn-secondary btn-sm" href="#/practice/${src}">${icon("target", 15)} Practise</a>
          <span class="xs muted" style="margin-left:auto;align-self:center">${data.mistakes} mistake${data.mistakes === 1 ? "" : "s"} logged</span>
        </div>
      </article>`;
    };

    const activityHtml = Store.state.activity.length ? Store.state.activity.slice(0, 6).map(act => {
      const ic = act.type === "practice" ? "practice" : act.type === "exam" ? "exam" : act.type === "mistake" ? "mistake" : "learn";
      const iconName = act.type === "practice" ? "target" : act.type === "exam" ? "clipboardCheck" : act.type === "mistake" ? "alertTriangle" : act.type === "download" ? "download" : act.type === "exam-retry" ? "repeat" : "bookOpen";
      return `<div class="activity-item">
        <div class="activity-dot ${ic}">${icon(iconName, 15)}</div>
        <div class="activity-body"><div class="activity-text">${act.text}</div><div class="activity-time">${esc(Utils.timeAgo(act.at))}</div></div>
      </div>`;
    }).join("") : `<div class="empty-state compact"><div class="empty-icon">${icon("sparkles", 26)}</div><h3>Your learning story starts here</h3><p>Study a question, practise a section or try the exam simulator — your activity will appear here.</p><a class="btn btn-primary btn-sm" href="#/learn/zama">${icon("bookOpen", 15)} Open Learn Zama</a></div>`;

    const html = `<div class="page-enter">
      <section class="hero-banner" aria-labelledby="hero-title">
        <div class="hero-grid">
          <div class="hero-copy">
            <span class="hero-pill">${icon("sparkles", 14)} Biology Final Exam Studio</span>
            <h2 id="hero-title">${Utils.getGreeting()}. Let's make every question <em>feel familiar.</em></h2>
            <p class="hero-sub">${o.total} questions from Zama, Abdulkareem and the ScienceGate Compilation, organised into learning, practice, exam simulation and mistake review — all saved privately in this browser.</p>
            <div class="hero-actions">
              <a class="hero-btn-primary" href="${cont.href}">${icon(cont.icon, 17)} ${esc(cont.title)} ${icon("arrowRight", 16)}</a>
              <a class="hero-btn-ghost" href="#/exam">${icon("clipboardCheck", 16)} Final Exam Simulator</a>
            </div>
          </div>
          <div class="hero-side" aria-label="Quick access">
            <span class="hero-side-label">Jump back in</span>
            <a class="hero-mini-card" href="#/learn/zama">
              <span class="hero-mini-icon">${icon("bookOpen", 18)}</span>
              <span><strong>Learn Zama</strong><span>${z.completed} of ${z.total} completed · ${Math.round(z.completionPct)}%</span></span>
            </a>
            <a class="hero-mini-card" href="#/learn/abdulkareem">
              <span class="hero-mini-icon">${icon("bookOpen", 18)}</span>
              <span><strong>Learn Abdulkareem</strong><span>${a.completed} of ${a.total} completed · ${Math.round(a.completionPct)}%</span></span>
            </a>
            <a class="hero-mini-card" href="#/learn/compilation">
              <span class="hero-mini-icon">${icon("layers", 18)}</span>
              <span><strong>Learn Compilation</strong><span>${c.completed} of ${c.total} completed · ${Math.round(c.completionPct)}%</span></span>
            </a>
            <a class="hero-mini-card" href="#/mistakes">
              <span class="hero-mini-icon">${icon("flag", 18)}</span>
              <span><strong>Mistakes Review</strong><span>${unresolved} unresolved · ${resolved} resolved</span></span>
            </a>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="Key statistics">
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Total questions</span><span class="stat-icon indigo">${icon("layers", 17)}</span></div>
          <div class="stat-value">${total.total}</div>
          <div class="stat-meta"><strong>${total.zama}</strong> Zama · <strong>${total.abdulkareem}</strong> Abdulkareem · <strong>${total.compilation}</strong> Compilation</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Questions completed</span><span class="stat-icon green">${icon("checkCircle", 17)}</span></div>
          <div class="stat-value">${o.completed}<small>/ ${o.total}</small></div>
          <div class="stat-meta"><strong>${Math.round(o.completionPct)}%</strong> of the question bank</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Questions mastered</span><span class="stat-icon amber">${icon("award", 17)}</span></div>
          <div class="stat-value">${o.mastered}</div>
          <div class="stat-meta">First-try correct in Practice</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Total mistakes</span><span class="stat-icon red">${icon("alertTriangle", 17)}</span></div>
          <div class="stat-value">${o.mistakes}</div>
          <div class="stat-meta"><strong>${unresolved}</strong> unresolved · ${resolved} resolved</div>
        </div>
      </section>

      <section class="card card-pad-lg overview-card mb-20" aria-labelledby="overall-title">
        <div class="overview-donut-wrap">
          ${donut(o.completionPct, { size: "lg", sub: "completed", label: `Overall progress ${Math.round(o.completionPct)} percent` })}
          <div class="overview-copy">
            <span class="eyebrow">Overall progress</span>
            <h3 id="overall-title" style="margin-top:4px">${o.completed} of ${o.total} questions completed</h3>
            <p>Completion counts any question you have studied to Stage 3 or practised at least once. Accuracy is based on resolved practice questions.</p>
            <div class="overview-mini-stats">
              <span class="mini-pill">Studied <strong>${o.studied}</strong></span>
              <span class="mini-pill">Practised <strong>${o.practiced}</strong></span>
              <span class="mini-pill">Mastered <strong>${o.mastered}</strong></span>
              <span class="mini-pill">Practice accuracy <strong>${o.accuracy == null ? "—" : Math.round(o.accuracy) + "%"}</strong></span>
              <span class="mini-pill">Exam average <strong>${st.exams.average == null ? "—" : Math.round(st.exams.average) + "%"}</strong></span>
            </div>
          </div>
        </div>
        <div class="overview-actions">
          <a class="btn btn-primary" href="${cont.href}">${icon(cont.icon, 17)} ${esc(cont.title)}</a>
          <a class="btn btn-secondary" href="#/progress">${icon("barChart", 17)} View full progress</a>
        </div>
      </section>

      <section class="source-cards" aria-label="Progress by resource">
        ${sourceCard("zama", "Z", z, "Solved past-paper questions, explanations & Try It? drills")}
        ${sourceCard("abdulkareem", "A", a, "Question bank with answer keys & diagram-based items")}
        ${sourceCard("compilation", "C", c, "220 ScienceGate SAAT questions — Sections 5, 6, 8 & 9")}
      </section>

      <section class="dash-grid">
        <div class="card card-pad">
          <div class="card-head">
            <div><h3>Recent activity</h3><p>Your latest study moments, saved on this device</p></div>
            <a class="btn btn-ghost btn-sm" href="#/progress">${icon("barChart", 14)} Progress</a>
          </div>
          <div class="activity-list">${activityHtml}</div>
        </div>
        <div class="dash-stack">
          <div class="card card-pad">
            <div class="card-head"><div><h3>Continue where you left off</h3><p>${esc(cont.sub)}</p></div></div>
            <div class="card-soft" style="padding:14px;display:flex;align-items:center;gap:12px;margin-bottom:12px">
              <div class="quick-tool-icon" style="width:40px;height:40px;border-radius:12px">${icon(cont.icon, 19)}</div>
              <div class="flex-1" style="min-width:0"><strong style="display:block;font-size:.86rem">${esc(cont.title)}</strong><span class="xs muted" style="display:block;line-height:1.4">${esc(cont.sub)}</span></div>
            </div>
            <a class="btn btn-primary btn-block" href="${cont.href}">${icon("play", 16)} Resume now</a>
          </div>
          <div class="card card-pad">
            <div class="card-head"><div><h3>Quick tools</h3><p>Everything you need for revision</p></div></div>
            <div class="quick-tools">
              <a class="quick-tool" href="#/practice/zama"><span class="quick-tool-icon">${icon("target", 16)}</span><div><strong>Practise Zama</strong><span class="sub">Hints after a first miss</span></div></a>
              <a class="quick-tool" href="#/practice/abdulkareem"><span class="quick-tool-icon">${icon("target", 16)}</span><div><strong>Practise Abdulkareem</strong><span class="sub">Independent practice</span></div></a>
              <a class="quick-tool" href="#/practice/compilation"><span class="quick-tool-icon">${icon("target", 16)}</span><div><strong>Practise Compilation</strong><span class="sub">Sections 5, 6, 8 &amp; 9</span></div></a>
              <a class="quick-tool" href="#/exam"><span class="quick-tool-icon">${icon("clipboardCheck", 16)}</span><div><strong>Final Exam Simulator</strong><span class="sub">Mixed, timed-style paper</span></div></a>
              <a class="quick-tool" href="#/mistakes"><span class="quick-tool-icon">${icon("flag", 16)}</span><div><strong>Mistakes Review</strong><span class="sub">Retry &amp; resolve</span></div></a>
              <a class="quick-tool" href="#/downloads"><span class="quick-tool-icon">${icon("download", 16)}</span><div><strong>Downloads &amp; PDFs</strong><span class="sub">Solved &amp; unsolved packs</span></div></a>
              <button type="button" class="quick-tool" data-open-search><span class="quick-tool-icon">${icon("search", 16)}</span><div><strong>Search questions</strong><span class="sub">By keyword, source, section</span></div></button>
            </div>
          </div>
        </div>
      </section>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;
  }

  /* ------------------------------------------------------------------------
     My Progress page
     ------------------------------------------------------------------------ */
  function renderProgressPage() {
    const st = computeStats();
    const o = st.overall;
    const p = (v) => (v == null ? "—" : Math.round(v) + "%");

    const barRows = st.sections.map(s => {
      const cls = BIO_DATA.SOURCES[s.source].accentClass;
      return `<div class="bar-row">
        <div class="bar-label" title="${esc(BIO_DATA.SOURCES[s.source].name)} · Section ${s.section}">${esc(BIO_DATA.SOURCES[s.source].name)} · S${s.section}</div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${s.stats.completionPct.toFixed(1)}%"></div></div>
        <div class="bar-value">${Math.round(s.stats.completionPct)}%</div>
      </div>`;
    }).join("");

    const resourceCard = (src, data) => {
      const meta = BIO_DATA.SOURCES[src];
      const cls = meta.accentClass;
      return `<div class="resource-progress-card">
        <div class="resource-progress-head">
          <div class="source-logo ${cls}">${esc(meta.initial)}</div>
          <div class="flex-1"><h3>${esc(meta.name)}</h3><p>${data.completed} of ${data.total} questions completed</p></div>
          <strong style="font-family:var(--font-display);font-size:1.3rem;letter-spacing:-.03em">${Math.round(data.completionPct)}%</strong>
        </div>
        <div class="progress"><div class="progress-bar ${cls}" style="width:${data.completionPct.toFixed(1)}%"></div></div>
        <div class="resource-progress-stats">
          <div><strong>${data.studied}</strong><span>Studied</span></div>
          <div><strong>${data.mastered}</strong><span>Mastered</span></div>
          <div><strong>${p(data.accuracy)}</strong><span>Accuracy</span></div>
          <div><strong>${data.mistakes}</strong><span>Mistakes</span></div>
        </div>
      </div>`;
    };

    const rows = st.sections.map(s => {
      const g = s.stats;
      const cls = BIO_DATA.SOURCES[s.source].accentClass;
      return `<tr>
        <td><span class="source-pill ${cls}"><span class="dot">${esc(BIO_DATA.SOURCES[s.source].initial)}</span>${esc(BIO_DATA.SOURCES[s.source].name)}</span></td>
        <td class="num"><strong>S${s.section}</strong></td>
        <td>${esc(BIO_DATA.sectionTitle(s.source, s.section))}</td>
        <td><div class="table-progress"><div class="progress sm"><div class="progress-bar ${cls}" style="width:${g.completionPct.toFixed(1)}%"></div></div><span>${Math.round(g.completionPct)}%</span></div></td>
        <td class="num">${g.studied} / ${g.total}</td>
        <td class="num">${g.mastered}</td>
        <td class="num">${p(g.accuracy)}</td>
        <td class="num">${g.mistakes}${g.unresolved ? ` <span class="muted">(${g.unresolved} open)</span>` : ""}</td>
      </tr>`;
    }).join("");

    const examList = st.exams.list.length ? st.exams.list.slice(0, 5).map(e => {
      const score = Math.round(Number(e.score && e.score.percent) || 0);
      const cls = score >= 75 ? "high" : score < 50 ? "low" : "";
      return `<a class="exam-history-row" href="#/exam/results/${esc(e.id)}">
        <div class="history-score ${cls}">${score}%</div>
        <div class="history-main"><strong>${esc(examLabel(e))}</strong><span>${esc(Utils.formatDateTime(e.submittedAt))} · ${e.score.correct}/${e.score.total} correct${e.isRetry ? " · retry" : ""}</span></div>
        ${icon("chevronRight", 17, "muted")}
      </a>`;
    }).join("") : `<div class="empty-state compact"><div class="empty-icon warning">${icon("clipboardCheck", 26)}</div><h3>No exam attempts yet</h3><p>Simulate the final exam to see scores, section breakdowns and exam mistakes here.</p><a class="btn btn-primary btn-sm" href="#/exam">${icon("play", 14)} Set up an exam</a></div>`;

    const daysLabel = `${st.activeDays} active day${st.activeDays === 1 ? "" : "s"} recorded · ${st.streak} day streak`;

    const html = `<div class="page-enter">
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("barChart", 14)} My progress</span>
          <h2>Your preparation, clearly measured.</h2>
          <p>Every number comes from your own learning and practice history. Nothing is pre-filled or estimated.</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-secondary" href="#/home">${icon("home", 16)} Dashboard</a>
        </div>
      </div>

      <div class="progress-top-grid">
        <section class="card progress-donut-card">
          ${donut(o.completionPct, { size: "lg", sub: "completed", label: `Overall completion ${Math.round(o.completionPct)} percent`, color: "#6366F1", color2: "#A855F7" })}
          <div class="progress-donut-copy"><h3>Overall completion</h3><p>${o.completed} of ${o.total} unique questions studied or practised. ${daysLabel}.</p></div>
        </section>
        <section class="progress-kpis" aria-label="Detailed statistics">
          <div class="kpi-card"><div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary)">${icon("bookOpen", 17)}</div><div class="kpi-body"><strong>${o.studied}</strong><span>Questions studied</span><small>Reached Stage 3 in Learn</small></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:var(--success-soft);color:var(--success)">${icon("target", 17)}</div><div class="kpi-body"><strong>${o.practiced}</strong><span>Questions practised</span><small>${o.sessions} resolved practice session${o.sessions === 1 ? "" : "s"}</small></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:var(--warning-soft);color:var(--warning)">${icon("award", 17)}</div><div class="kpi-body"><strong>${o.mastered}</strong><span>Questions mastered</span><small>First-try correct in Practice</small></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:var(--success-soft);color:var(--success)">${icon("checkCircle", 17)}</div><div class="kpi-body"><strong>${p(o.firstTryRate)}</strong><span>First-try rate</span><small>${o.firstCorrect} of ${o.sessions} practice sessions</small></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary)">${icon("sparkles", 17)}</div><div class="kpi-body"><strong>${p(o.accuracy)}</strong><span>Overall practice accuracy</span><small>${o.correct} correct of ${o.sessions} sessions</small></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:var(--error-soft);color:var(--error)">${icon("alertTriangle", 17)}</div><div class="kpi-body"><strong>${o.mistakes}</strong><span>Mistakes logged</span><small>${o.unresolved} unresolved · ${o.resolved} resolved</small></div></div>
        </section>
      </div>

      <div class="resource-progress-cards">
        ${resourceCard("zama", st.zama)}
        ${resourceCard("abdulkareem", st.abdulkareem)}
        ${resourceCard("compilation", st.compilation)}
      </div>

      <div class="progress-two-col">
        <section class="card chart-card">
          <div class="section-head"><div><h3>Completion by section</h3><p>How much of each section you have completed</p></div><span class="badge badge-neutral">${o.completed} / ${o.total} overall</span></div>
          <div class="bar-chart">${barRows}</div>
          <hr class="divider">
          <div class="overview-mini-stats">
            <span class="mini-pill">Exam average <strong>${p(st.exams.average)}</strong></span>
            <span class="mini-pill">Best exam <strong>${p(st.exams.best)}</strong></span>
            <span class="mini-pill">Exams taken <strong>${st.exams.count}</strong></span>
            <span class="mini-pill">Bookmarked for review <strong>${o.review}</strong></span>
          </div>
        </section>
        <section class="card card-pad">
          <div class="card-head"><div><h3>Exam history</h3><p>Your latest simulator attempts</p></div>${st.exams.count ? `<a class="btn btn-ghost btn-sm" href="#/exam">New exam ${icon("arrowRight", 14)}</a>` : ""}</div>
          ${examList}
        </section>
      </div>

      <section class="card card-pad mb-20">
        <div class="card-head"><div><h3>Section breakdown</h3><p>Independent statistics for each resource and section</p></div></div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Resource</th><th>Section</th><th>Topic</th><th>Completion</th><th>Studied</th><th>Mastered</th><th>Accuracy</th><th>Mistakes</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>

      <section class="card card-pad">
        <div class="card-head"><div><h3>How these numbers are calculated</h3><p>Simple, transparent definitions — no filler stats</p></div></div>
        <div class="grid-3">
          <div class="card-soft" style="padding:14px"><h4 style="display:flex;align-items:center;gap:7px">${icon("bookOpen", 16)} Studied</h4><p class="small muted mb-0">A question counts as studied once you reach Stage 3 (Original Question + Answer) in Learn.</p></div>
          <div class="card-soft" style="padding:14px"><h4 style="display:flex;align-items:center;gap:7px">${icon("award", 16)} Mastered</h4><p class="small muted mb-0">A question counts as mastered when you answer it correctly on your first attempt in Practice.</p></div>
          <div class="card-soft" style="padding:14px"><h4 style="display:flex;align-items:center;gap:7px">${icon("target", 16)} Accuracy</h4><p class="small muted mb-0">Correct practice resolutions (first or second try) divided by all resolved practice questions. Retries and exams are tracked separately.</p></div>
        </div>
        <div class="danger-zone">
          <div><h3>${icon("alertTriangle", 16)} Reset all progress</h3><p>Clears learning progress, practice history, mistakes, exam results and activity from this browser. Your theme preference is kept. This cannot be undone.</p></div>
          <button type="button" class="btn btn-danger-soft" id="reset-progress-btn">${icon("trash", 16)} Reset progress</button>
        </div>
      </section>
    </div>`;

    const main = document.getElementById("main");
    main.innerHTML = `<div class="main-inner">${html}</div>`;
    const reset = document.getElementById("reset-progress-btn");
    if (reset) reset.addEventListener("click", async () => {
      const ok = await UI.confirm({
        title: "Reset all progress?",
        message: "This permanently clears your learning progress, practice history, mistakes, exam history and activity from this browser. The theme preference is kept. This cannot be undone.",
        confirmText: "Reset everything", cancelText: "Keep my progress", danger: true
      });
      if (!ok) return;
      Store.resetProgress();
      UI.toast("All progress has been reset.", "success");
      Router.go("#/home");
    });
  }

  function examLabel(e) {
    const cfg = e.config || {};
    const src = !cfg.sources || cfg.sources.length === 2 ? "Mixed exam" : (cfg.sources[0] === "zama" ? "Zama exam" : "Abdulkareem exam");
    const secs = cfg.sections && cfg.sections.length && cfg.sections.length < 3 ? " · Sections " + cfg.sections.join(", ") : " · Sections 3–5";
    return (e.isRetry ? "Retry · " : "") + src + secs;
  }

  window.Charts = { donut };
  window.Progress = { computeStats, groupStats, examStats, continueInfo, renderHome, renderProgressPage, examLabel };
})();
