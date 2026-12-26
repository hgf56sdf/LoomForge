/* ==========================================================================
   Physics Final Study Platform — Hash router, shell updates, drawer, reset
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const U = PP.utils;

  let initialised = false;
  let renderLock = false;

  function navKeyFor(parts) {
    const top = parts[0] || 'dashboard';
    if (top === 'study-plan' || top === 'formulas') return 'plan';
    return ['dashboard', 'learn', 'saat', 'compilation', 'quizzes', 'mistakes', 'exam', 'progress'].indexOf(top) >= 0 ? top : 'dashboard';
  }

  function normalizeParts() {
    let raw = location.hash.replace(/^#/, '');
    if (!raw) raw = '/dashboard';
    if (raw.charAt(0) !== '/') raw = '/' + raw;
    raw = raw.split('?')[0];
    const parts = raw.split('/').filter(Boolean).map((p) => {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return parts;
  }

  function findLesson(id) {
    return (PP.lessons || []).find((l) => l.id === id) || null;
  }

  function setActiveNav(navKey) {
    document.querySelectorAll('.nav-item').forEach((el) => {
      const key = el.getAttribute('data-nav');
      const active = key === navKey;
      el.classList.toggle('active', active);
      if (active) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
  }

  function updateShell() {
    if (!PP.progress) return;
    const stats = PP.progress.computeStats();
    const countdown = PP.progress.getExamCountdown();

    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

    setText('nav-badge-learn', `${stats.lessonsCompleted}/${stats.lessonsTotal}`);
    setText('nav-badge-saat', `${stats.saatCompleted}/${stats.saatTotal}`);
    setText('nav-badge-compilation', `${stats.compCompleted}/${stats.compTotal}`);
    setText('nav-badge-quizzes', `${stats.quizCompleted}/${stats.quizTotal}`);

    const setComplete = (id, complete) => { const el = document.getElementById(id); if (el) el.classList.toggle('is-complete', Boolean(complete)); };
    setComplete('nav-badge-learn', stats.lessonsCompleted === stats.lessonsTotal);
    setComplete('nav-badge-saat', stats.saatCompleted === stats.saatTotal);
    setComplete('nav-badge-compilation', stats.compCompleted === stats.compTotal);
    setComplete('nav-badge-quizzes', stats.quizCompleted === stats.quizTotal);

    // New practice + plan badges
    setText('nav-badge-mistakes', String(stats.totalMistakes));
    const mistakeBadge = document.getElementById('nav-badge-mistakes');
    if (mistakeBadge) {
      mistakeBadge.classList.toggle('is-empty', stats.totalMistakes === 0);
      mistakeBadge.classList.toggle('is-warn', stats.repeatedMistakes > 0 || stats.mistakesNeedingRetry > 0);
    }
    setText('nav-badge-exam', stats.bestExamPct == null ? '—' : (PP.exam ? PP.exam.percentText(stats.bestExamPct) : `${Math.round(stats.bestExamPct)}%`));
    const examBadge = document.getElementById('nav-badge-exam');
    if (examBadge) {
      examBadge.classList.toggle('is-empty', stats.examAttempts === 0);
      examBadge.classList.toggle('is-warn', stats.hasActiveExam);
      examBadge.title = stats.hasActiveExam ? 'Timed exam in progress' : (stats.examAttempts ? `Best exam score: ${PP.exam ? PP.exam.percentText(stats.bestExamPct) : ''}` : 'No exam attempts yet');
    }
    if (PP.studyPlan) {
      try {
        const plan = PP.studyPlan.getSummary();
        setText('nav-badge-plan', `${plan.completedAll}/${plan.totalAll}`);
        const planBadge = document.getElementById('nav-badge-plan');
        if (planBadge) planBadge.classList.toggle('is-complete', plan.completedAll >= plan.totalAll);
      } catch (e) { /* plan badge is optional */ }
    }

    setText('sidebar-overall-pct', `${stats.overallPercent}%`);
    setText('sidebar-overall-note', `${stats.lessonsCompleted}/10 lessons · ${stats.questionsDone}/${stats.questionsTotal} questions`);
    const bar = document.getElementById('sidebar-overall-bar');
    if (bar) {
      const fill = bar.querySelector('.progress-fill');
      if (fill) fill.style.width = `${stats.overallPercent}%`;
      bar.setAttribute('aria-valuenow', String(stats.overallPercent));
    }
    setText('sidebar-countdown', countdown.sidebarLabel);
    setText('topbar-countdown-text', countdown.short);
    const chip = document.getElementById('topbar-countdown');
    if (chip) {
      chip.classList.toggle('is-urgent', countdown.urgent && !countdown.passed);
      chip.title = countdown.passed ? 'Exam day' : `Exam target: ${U.formatDateTime(countdown.target)}`;
    }
    const sidebarChip = document.getElementById('sidebar-exam-chip');
    if (sidebarChip) sidebarChip.classList.toggle('is-urgent', countdown.urgent && !countdown.passed);
  }

  function closeDrawer() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const btn = document.getElementById('menu-btn');
    if (sidebar) sidebar.classList.remove('is-open');
    if (overlay) overlay.hidden = true;
    document.body.classList.remove('sidebar-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openDrawer() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const btn = document.getElementById('menu-btn');
    if (sidebar) sidebar.classList.add('is-open');
    if (overlay) overlay.hidden = false;
    document.body.classList.add('sidebar-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function navigate(path, opts) {
    const clean = path.charAt(0) === '#' ? path : '#' + (path.charAt(0) === '/' ? path : '/' + path);
    if (location.hash === clean) {
      renderRoute(opts || {});
    } else {
      location.hash = clean;
    }
  }

  function renderRoute(opts) {
    if (renderLock) return;
    renderLock = true;
    const options = opts || {};
    const root = document.getElementById('view-root');
    if (!root) { renderLock = false; return; }

    let parts = normalizeParts();

    // Default route
    if (parts.length === 0) {
      history.replaceState(null, '', '#/dashboard');
      parts = ['dashboard'];
    } else if (!location.hash || location.hash === '#/') {
      history.replaceState(null, '', '#/dashboard');
      parts = ['dashboard'];
    }

    // /saat opens the saved or first unfinished SAAT question
    if (parts[0] === 'saat' && !parts[1]) {
      if (PP.saatMeta) {
        const state = PP.progress.getState();
        let target = state.current.saat;
        if (!target || !PP.saatMeta.byId[target]) {
          const nextQ = PP.progress.nextIncompleteSaat();
          target = nextQ ? nextQ.id : PP.saatMeta.sequence[0];
        }
        history.replaceState(null, '', `#/saat/${encodeURIComponent(target)}`);
        parts = ['saat', target];
      }
    }

    const navKey = navKeyFor(parts);
    let viewKey = navKey;
    let title = 'Dashboard';
    let eyebrow = 'Physics Final';
    let html = '';
    let bind = null;
    let trackStudy = true;
    let studyLabel = '';
    let studyRoute = '#/' + parts.join('/');

    // Cleanup route-specific observers/timers before swapping DOM
    if (PP.views.cleanupLesson) PP.views.cleanupLesson();
    if (PP.views.cleanupExam) PP.views.cleanupExam();
    if (parts[0] !== 'mistakes' && PP.mistakes && PP.mistakes.leaveSection) PP.mistakes.leaveSection();

    try {
      if (parts[0] === 'dashboard' || !parts[0]) {
        viewKey = 'dashboard';
        title = 'Dashboard';
        eyebrow = 'Physics Final';
        html = PP.views.dashboard();
        trackStudy = false;
        studyLabel = 'Dashboard';
      } else if (parts[0] === 'learn') {
        viewKey = 'learn';
        if (parts[1]) {
          const lesson = findLesson(parts[1]);
          title = lesson ? lesson.title : 'Lesson not found';
          eyebrow = lesson ? `Learn · Chapter ${lesson.chapterNumber} · Section ${lesson.section}` : 'Learn';
          html = PP.views.lesson(parts[1]);
          if (lesson) {
            bind = () => PP.views.bindLesson(parts[1]);
            studyLabel = lesson.title;
          }
        } else {
          title = 'Learn';
          eyebrow = 'Course · 10 lessons';
          html = PP.views.learnOverview();
          studyLabel = 'Learn overview';
        }
      } else if (parts[0] === 'saat') {
        viewKey = 'saat';
        const qid = parts[1];
        if (!qid) {
          // Safety fallback if saatMeta was unavailable
          navigate('/saat/7.21', { replace: true });
          renderLock = false;
          return;
        }
        const q = PP.saatMeta ? PP.saatMeta.byId[qid] : null;
        title = `SAAT ${qid}`;
        eyebrow = 'SAAT Questions · 7.21 – 8.29';
        html = PP.views.saat(qid);
        bind = () => PP.views.bindSaat(qid);
        studyLabel = q ? `SAAT ${qid} · ${q.unit}` : `SAAT ${qid}`;
      } else if (parts[0] === 'compilation') {
        viewKey = 'compilation';
        if (parts[1] === 'q' && parts[2]) {
          const n = parseInt(parts[2], 10);
          title = `Compilation · Question ${Number.isFinite(n) ? n : parts[2]}`;
          eyebrow = 'Question Bank · Compilation';
          html = PP.views.compilationQuestion(parts[2]);
          bind = () => PP.views.bindCompilationQuestion(parts[2]);
          studyLabel = `Compilation Q${parts[2]}`;
        } else {
          title = 'Compilation';
          eyebrow = 'Question Bank · 105 questions';
          html = PP.views.compilationOverview();
          studyLabel = 'Compilation overview';
        }
      } else if (parts[0] === 'quizzes') {
        viewKey = 'quizzes';
        if (parts[1] && parts[2] === 'q' && parts[3]) {
          const catId = parts[1];
          const cat = PP.oldQuizzes.categoryById[catId];
          const qs = cat ? cat.questionIds.map((id) => PP.oldQuizzes.byId[id]) : [];
          const q = qs[parseInt(parts[3], 10) - 1];
          title = q && cat ? `${cat.shortTitle} · ${q.numberLabel}` : 'Old Quiz question';
          eyebrow = 'Question Bank · Old Quizzes';
          html = PP.views.quizQuestion(catId, parts[3]);
          bind = () => PP.views.bindQuizQuestion(catId, parts[3]);
          studyLabel = q && cat ? `${cat.shortTitle} · ${q.numberLabel}` : 'Old Quiz';
        } else {
          title = 'Old Quizzes';
          eyebrow = 'Question Bank · 82 unique questions';
          html = PP.views.quizzesOverview();
          studyLabel = 'Old Quizzes overview';
        }
      } else if (parts[0] === 'mistakes') {
        viewKey = 'mistakes';
        if (parts[1] === 'retry') {
          if (parts[2]) {
            const key = parts.slice(2).join('/');
            const m = PP.mistakes ? PP.mistakes.get(key) : null;
            title = 'Retry mistake';
            eyebrow = 'Mistake Review · Single retry';
            html = PP.views.mistakeRetry('single', key);
            bind = () => PP.views.bindMistakeRetry('single', key);
            studyLabel = m ? `Mistake retry · ${m.sourceLabel}` : 'Mistake retry';
          } else {
            title = 'Priority Mistake Retry';
            eyebrow = 'Mistake Review · Repeated mistakes first';
            html = PP.views.mistakeRetry('queue', null);
            bind = () => PP.views.bindMistakeRetry('queue', null);
            studyLabel = 'Mistake retry queue';
          }
        } else {
          title = 'Mistake Review';
          eyebrow = 'Practice · Auto-collected mistakes';
          html = PP.views.mistakes();
          bind = () => PP.views.bindMistakes();
          studyLabel = 'Mistake Review';
        }
      } else if (parts[0] === 'exam') {
        viewKey = 'exam';
        if (parts[1] === 'take') {
          title = 'Exam in Progress';
          eyebrow = 'Exam Simulator · Answers hidden until submission';
          html = PP.views.examTake();
          bind = () => PP.views.bindExamTake();
          studyLabel = 'Exam Simulator attempt';
        } else if (parts[1] === 'results' && parts[2]) {
          const st = PP.progress.getState();
          const a = (st.exam && Array.isArray(st.exam.history)) ? st.exam.history.find((x) => x.id === parts[2]) : null;
          title = a ? `${a.modeLabel} Result` : 'Exam Result';
          eyebrow = 'Exam Simulator · Results & review';
          html = PP.views.examResults(parts[2]);
          bind = () => PP.views.bindExamResults();
          studyLabel = a ? `Exam result · ${a.modeLabel} ${a.correct}/${a.total}` : 'Exam result';
        } else {
          title = 'Exam Simulator';
          eyebrow = 'Exam Simulator · Full 40Q / Short 20Q';
          html = PP.views.exam();
          bind = () => PP.views.bindExam();
          studyLabel = 'Exam Simulator';
        }
      } else if (parts[0] === 'study-plan') {
        viewKey = 'plan';
        title = 'My 2-Day Study Plan';
        eyebrow = 'Study Plan · Day 1 Learning → Day 2 Practice';
        html = PP.views.studyPlan();
        bind = () => PP.views.bindStudyPlan();
        studyLabel = 'My 2-Day Study Plan';
      } else if (parts[0] === 'formulas') {
        viewKey = 'plan';
        title = 'Formula Sheet';
        eyebrow = 'Study Plan · Formula revision';
        html = PP.views.formulaSheet();
        bind = () => PP.views.bindFormulaSheet();
        studyLabel = 'Formula Sheet';
      } else if (parts[0] === 'progress') {
        viewKey = 'progress';
        title = 'My Progress';
        eyebrow = 'Insights';
        html = PP.views.progress();
        bind = () => PP.views.bindProgress();
        trackStudy = false;
        studyLabel = 'My Progress';
      } else {
        history.replaceState(null, '', '#/dashboard');
        parts = ['dashboard'];
        viewKey = 'dashboard';
        title = 'Dashboard';
        eyebrow = 'Physics Final';
        html = PP.views.dashboard();
        trackStudy = false;
        studyLabel = 'Dashboard';
      }

      // Swap DOM
      root.innerHTML = html;
      U.setIcons(root);
      const topTitle = document.getElementById('topbar-title');
      const topEyebrow = document.getElementById('topbar-eyebrow');
      if (topTitle) topTitle.textContent = title;
      if (topEyebrow) topEyebrow.textContent = eyebrow;
      document.title = `${title} · Physics Final`;

      setActiveNav(navKey);
      PP.progress.setLastVisited(studyRoute, studyLabel, trackStudy && Boolean(studyLabel));
      updateShell();

      if (bind) {
        try { bind(); } catch (err) {
          console.error('View bind failed:', err);
          U.toast('Something went wrong while opening this page. Please refresh.', 'error');
        }
      }
      closeDrawer();
      if (options.scroll !== false) U.scrollTop();
    } catch (err) {
      console.error('Render failed:', err);
      root.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>Something went wrong</h3><p>${U.escapeHtml(err && err.message ? err.message : 'Unexpected error')}</p><a class="btn btn-primary" href="#/dashboard">Back to Dashboard</a></div>`;
      U.setIcons(root);
    } finally {
      renderLock = false;
    }
  }

  function refresh(opts) {
    renderRoute(opts || {});
  }

  async function confirmReset() {
    const ok = await U.confirmDialog({
      title: 'Reset all progress?',
      body: `<p>This will permanently clear <strong>all saved progress</strong> in this browser:</p>
        <p>lessons, lesson test scores, SAAT walkthroughs, compilation answers, old quiz answers, correct/incorrect totals, <strong>Mistake Review</strong>, <strong>Exam Simulator history</strong> and any active exam, your <strong>2-Day Study Plan</strong> checklists, activity history and exam countdown setting.</p>
        <p class="mb-0"><strong>This cannot be undone.</strong> Your original PDFs and DOCX files are not touched.</p>`,
      confirmLabel: 'Yes, reset everything',
      cancelLabel: 'Cancel',
      danger: true,
      icon: 'trash',
      focusCancel: true
    });
    if (!ok) return;
    PP.progress.resetAll();
    if (PP.mistakes && PP.mistakes.ensureMigrated) PP.mistakes.ensureMigrated();
    if (PP.quizEngine && PP.quizEngine.clearTransient) PP.quizEngine.clearTransient();
    if (PP.views.clearLessonTransient) PP.views.clearLessonTransient();
    if (PP.views.clearSaatTransient) PP.views.clearSaatTransient();
    closeDrawer();
    updateShell();
    navigate('/dashboard');
    setTimeout(() => U.toast('Progress reset. You are starting fresh.', 'success'), 120);
  }

  function goContinue() {
    const target = PP.progress.getContinueTarget();
    closeDrawer();
    navigate(target.route);
  }

  function bindStaticUi() {
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('sidebar-close');
    const overlay = document.getElementById('sidebar-overlay');
    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);
    document.querySelectorAll('.nav-item').forEach((a) => a.addEventListener('click', () => { if (window.innerWidth <= 960) closeDrawer(); }));
    const sc = document.getElementById('sidebar-continue');
    const tc = document.getElementById('topbar-continue');
    if (sc) sc.addEventListener('click', goContinue);
    if (tc) tc.addEventListener('click', goContinue);
    const resetBtn = document.getElementById('sidebar-reset');
    if (resetBtn) resetBtn.addEventListener('click', () => { closeDrawer(); confirmReset(); });
    window.addEventListener('hashchange', () => renderRoute());
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 960) closeDrawer(); });
  }

  function init() {
    if (initialised) return;
    initialised = true;
    U.setIcons(document);
    // Load and bind navigation first so the shell always responds even if saved data is unusual.
    PP.progress.loadState();
    bindStaticUi();
    try {
      if (PP.mistakes && PP.mistakes.ensureMigrated) PP.mistakes.ensureMigrated();
    } catch (err) {
      console.warn('Mistake migration skipped:', err);
    }
    try { updateShell(); } catch (err) { console.warn('Shell badge update skipped:', err); }
    renderRoute();
    // Update countdown text every 30 seconds
    setInterval(() => {
      try { if (PP.progress) updateShell(); } catch (err) { /* keep the app interactive */ }
    }, 30000);
    // Storage sync across tabs
    window.addEventListener('storage', (e) => {
      if (e.key === PP.progress.STORAGE_KEY) {
        try { PP.progress.loadState(); } catch (err) { return; }
        try { if (PP.mistakes && PP.mistakes.ensureMigrated) PP.mistakes.ensureMigrated(); } catch (err) { /* ignore */ }
        try { updateShell(); } catch (err) { /* ignore */ }
        renderRoute({ scroll: false });
      }
    });
  }

  PP.actions = { confirmReset, goContinue, openDrawer, closeDrawer };
  PP.router = { init, renderRoute, refresh, navigate, updateShell, closeDrawer };
})();
