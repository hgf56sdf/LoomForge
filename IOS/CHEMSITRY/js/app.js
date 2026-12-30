/* App shell: navigation, theme, header chrome, dashboard, global exam ticker. */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const Storage = window.CS.Storage;
  const Progress = window.CS.Progress;
  const U = window.CS.UI;
  const VIEWS = ['dashboard', 'learn', 'practice', 'exam', 'mistakes'];

  let currentView = 'dashboard';
  let programmaticHash = null;
  let tickHandle = null;

  function $(id) { return document.getElementById(id); }

  function viewFromHash() {
    const h = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
    return VIEWS.indexOf(h) >= 0 ? h : null;
  }

  /* ---------------- Theme ---------------- */
  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.style.colorScheme = t;
    const btn = $('themeToggle');
    if (btn) {
      btn.innerHTML = U.icon(t === 'dark' ? 'sun' : 'moon');
      btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('aria-pressed', String(t === 'dark'));
    }
  }

  function initTheme() {
    const saved = Storage.getTheme();
    applyTheme(saved || Storage.getSystemTheme());
    const btn = $('themeToggle');
    if (btn) btn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      Storage.setTheme(next);
      applyTheme(next);
      U.toast(next === 'dark' ? 'Dark theme on' : 'Light theme on', 'info', 1800);
    });
  }

  /* ---------------- Chrome ---------------- */
  function refreshChrome() {
    const st = Progress.computeStats();
    const pctText = U.fmtPct(st.overallProgress);
    const hp = $('headerProgressPct');
    if (hp) hp.textContent = pctText;
    const hb = $('headerProgressBar');
    if (hb) hb.style.width = st.overallProgress.toFixed(1) + '%';
    const pill = $('headerProgressPill');
    if (pill) pill.setAttribute('aria-label', 'Overall completion ' + pctText + '. Open dashboard.');

    const pending = st.mistakesPending;
    ['mistakeBadge', 'mobileMistakeBadge'].forEach(function (id) {
      const el = $(id);
      if (!el) return;
      el.textContent = String(pending);
      el.hidden = pending === 0;
    });
    const mbtn = $('mistakesBtn');
    if (mbtn) mbtn.setAttribute('aria-label', pending > 0 ? 'Open mistakes review. ' + pending + ' need review.' : 'Open mistakes review. No pending mistakes.');
    updateExamRibbon();
  }

  function updateExamRibbon() {
    const ribbon = $('examRibbon');
    if (!ribbon) return;
    const active = Progress.state.exam.active;
    if (!active) {
      ribbon.hidden = true;
      ribbon.innerHTML = '';
      delete ribbon.dataset.examId;
      return;
    }
    const remaining = window.CS.ExamCore.remainingSeconds(active, Date.now());
    if (currentView === 'exam') {
      ribbon.hidden = true;
      return;
    }
    ribbon.hidden = false;
    if (ribbon.dataset.examId !== active.id) {
      ribbon.dataset.examId = active.id;
      ribbon.innerHTML = '<button type="button" class="exam-ribbon-btn" data-nav="exam">' +
        '<span class="ribbon-dot"></span>' +
        '<span class="ribbon-main"><strong>Final exam in progress</strong><span>' + (String(active.scope) === 'all' ? 'All Parts' : 'Part ' + active.scope) + ' · 42 questions · answers saved</span></span>' +
        '<span class="ribbon-time"><span data-ribbon-clock>' + U.formatClock(remaining) + '</span><span>remaining</span></span>' +
        '<span class="ribbon-cta">Resume exam ' + U.icon('arrowRight') + '</span>' +
      '</button>';
    } else {
      const clock = ribbon.querySelector('[data-ribbon-clock]');
      if (clock) clock.textContent = U.formatClock(remaining);
    }
  }

  function updateNavState() {
    document.querySelectorAll('.nav-link[data-nav], .mobile-nav-btn[data-nav], #mistakesBtn').forEach(function (btn) {
      const v = btn.getAttribute('data-nav');
      const active = v === currentView;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });
    const brand = document.querySelector('.brand');
    if (brand) brand.classList.toggle('is-current', currentView === 'dashboard');
  }

  function announce(text) {
    const el = $('srAnnouncer');
    if (el) el.textContent = text;
  }

  function scrollToTop() {
    window.scrollTo(0, 0);
  }

  /* ---------------- Navigation ---------------- */
  function navigate(view, opts) {
    if (VIEWS.indexOf(view) === -1) view = 'dashboard';
    const o = opts || {};
    currentView = view;
    VIEWS.forEach(function (v) {
      const el = $('view-' + v);
      if (!el) return;
      const on = v === view;
      el.hidden = !on;
      el.classList.toggle('is-active', on);
    });
    const target = $('view-' + view);
    if (view === 'dashboard') {
      renderDashboard(target);
    } else if (view === 'learn') {
      if (o.part) window.CS.Learn.openPart(o.part, o.mode);
      window.CS.Learn.render(target);
    } else if (view === 'practice') {
      window.CS.Practice.onEnter();
      window.CS.Practice.render(target);
    } else if (view === 'exam') {
      window.CS.Exam.onEnter();
      window.CS.Exam.render(target);
    } else if (view === 'mistakes') {
      window.CS.Mistakes.render(target);
    }
    updateNavState();
    refreshChrome();
    document.title = ({ dashboard: 'Dashboard', learn: 'Learn', practice: 'Practice', exam: 'Final Exam', mistakes: 'Mistakes Review' }[view]) + ' · Chemistry SAAT Preparation';
    announce(({ dashboard: 'Dashboard', learn: 'Learn', practice: 'Practice', exam: 'Final exam simulator', mistakes: 'Mistakes review' }[view]) + ' opened.');
    if (!o.skipHash) {
      const h = '#' + view;
      if (window.location.hash !== h) {
        programmaticHash = h;
        window.location.hash = h;
      }
    }
    if (!o.preserveScroll) scrollToTop();
  }

  function onHashChange() {
    const h = window.location.hash;
    if (programmaticHash && h === programmaticHash) { programmaticHash = null; return; }
    const v = viewFromHash() || 'dashboard';
    if (v === currentView) return;
    navigate(v, { skipHash: true });
  }

  /* ---------------- Dashboard ---------------- */
  function renderDashboard(container, opts) {
    if (!container) return;
    const y = window.scrollY;
    const st = Progress.computeStats();
    const history = Progress.state.exam.history || [];
    const best = st.bestExamScore;
    const pending = st.mistakesPending;

    const statCards = [
      { label: 'Total questions', value: st.totalQuestions, note: 'Original questions in Parts 4–6', icon: 'list', cls: 'neutral' },
      { label: 'Questions completed', value: st.completedQuestions, note: 'After Learn, Practice or Exam activity', icon: 'checkCircle', cls: 'good' },
      { label: 'Questions remaining', value: st.remainingQuestions, note: 'Not yet completed', icon: 'clock', cls: 'neutral' },
      { label: 'Correct answers', value: st.correctAnswers, note: 'Latest outcome is correct', icon: 'check', cls: 'good' },
      { label: 'Incorrect answers', value: st.incorrectAnswers, note: 'Latest outcome is incorrect', icon: 'x', cls: 'bad' },
      { label: 'Overall progress', value: U.fmtPct(st.overallProgress), note: st.overallUnitsDone + ' of ' + st.overallUnitsTotal + ' study units', icon: 'target', cls: 'accent' }
    ];

    const partRows = st.parts.map(function (p) {
      const data = DATA.getPart(p.id);
      return '<div class="dash-part part-' + p.id + '">' +
        '<div class="dash-part-head">' +
          '<div class="dash-part-title">' + U.partBadge(p.id, true) + '<div><strong>Part ' + p.id + ' · ' + p.name + '</strong><span>' + p.completedQuestions + '/' + p.totalQuestions + ' questions · ' + p.completedBlocks + '/' + p.totalBlocks + ' blocks · ' + p.mastered + ' mastered</span></div></div>' +
          '<div class="dash-part-pct">' + U.fmtPct(p.progress) + '</div>' +
        '</div>' +
        U.progressBar(p.progress, { className: 'part-' + p.id, label: 'Part ' + p.id + ' overall progress' }) +
        '<div class="dash-part-actions"><button type="button" class="btn btn-ghost btn-sm" data-dash-learn-part="' + p.id + '">' + U.icon('book') + '<span>Study Part ' + p.id + '</span></button><button type="button" class="btn btn-ghost btn-sm" data-dash-practice-part="' + p.id + '">' + U.icon('practice') + '<span>Practice Part ' + p.id + '</span></button></div>' +
      '</div>';
    }).join('');

    const histRows = history.length ? history.slice(0, 5).map(function (r) {
      return '<div class="dash-history-row">' +
        '<div class="dh-main"><strong>' + U.fmtPct(r.percent) + '<span> · ' + r.correct + '/' + r.total + '</span></strong><span>' + U.escapeHtml(String(r.scope) === 'all' ? 'All Parts' : 'Part ' + r.scope) + ' · ' + U.escapeHtml(U.formatDate(r.date)) + ' · ' + U.escapeHtml(U.formatDuration(r.timeTakenSec)) + '</span></div>' +
        '<div class="dh-actions"><button type="button" class="btn btn-secondary btn-sm" data-dash-exam-view="' + U.escapeHtml(r.id) + '">View</button><button type="button" class="icon-btn icon-btn-bordered" data-dash-exam-download="' + U.escapeHtml(r.id) + '" aria-label="Download this exam report" title="Download exam report">' + U.icon('download') + '</button></div>' +
      '</div>';
    }).join('') : '<div class="empty-inline">' + U.icon('exam') + '<div><strong>No exams taken yet</strong><span>Your first 42-question final exam will create a record here with score, time and full review.</span></div></div>';

    container.innerHTML =
      '<section class="dash-hero panel">' +
        '<div class="dash-hero-copy">' +
          '<span class="eyebrow">' + U.icon('sparkles') + 'Your study dashboard</span>' +
          '<h1>Chemistry SAAT, <em>one clear step at a time.</em></h1>' +
          '<p>Concepts, original SAAT questions, two-attempt practice, mistakes review and a real 42-question final exam — all in one offline study space for Parts 4–6.</p>' +
          '<div class="dash-hero-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-dash-go="learn">' + U.icon('learn') + '<span>' + (st.completedBlocks > 0 ? 'Continue learning' : 'Start learning') + '</span></button>' +
            '<button type="button" class="btn btn-secondary btn-lg" data-dash-go="practice">' + U.icon('practice') + '<span>Practice questions</span></button>' +
            '<button type="button" class="btn btn-secondary btn-lg" data-dash-go="exam">' + U.icon('exam') + '<span>Final exam</span></button>' +
          '</div>' +
          '<div class="dash-hero-meta"><span>' + U.icon('book') + '<strong>' + DATA.meta.sourcePdf + '</strong></span><span>Parts 4–6 · ' + st.totalQuestions + ' original questions · ' + st.totalBlocks + ' learning blocks</span></div>' +
        '</div>' +
        '<div class="dash-hero-score">' +
          '<div class="score-ring score-ring-xl" style="--score:' + st.overallProgress + '" role="img" aria-label="Overall completion ' + U.fmtPct(st.overallProgress) + '">' +
            '<div class="score-ring-inner"><strong>' + U.fmtPct(st.overallProgress) + '</strong><span>Overall completion</span></div>' +
          '</div>' +
          '<div class="hero-score-caption"><span>' + U.icon('layers') + '</span><div><strong>' + st.overallUnitsDone + ' / ' + st.overallUnitsTotal + ' units</strong><span>questions completed + blocks completed</span></div></div>' +
        '</div>' +
      '</section>' +

      '<section class="dash-stats" aria-label="Study statistics">' + statCards.map(function (c) {
        return '<article class="dash-stat-card stat-' + c.cls + '"><div class="dash-stat-top"><span class="dash-stat-label">' + c.label + '</span><span class="dash-stat-icon">' + U.icon(c.icon) + '</span></div><strong>' + c.value + '</strong><span class="dash-stat-note">' + c.note + '</span></article>';
      }).join('') + '</section>' +

      '<div class="dash-two-col">' +
        '<section class="panel dash-panel">' +
          '<div class="panel-head"><div><span class="kicker">Progress by part</span><h3>Where you stand in each part</h3></div><button type="button" class="text-link" data-dash-go="learn">Open Learn ' + U.icon('arrowRight') + '</button></div>' +
          '<div class="dash-parts">' + partRows + '</div>' +
        '</section>' +
        '<div class="dash-side-stack">' +
          '<section class="panel dash-panel">' +
            '<div class="panel-head"><div><span class="kicker">Study streams</span><h3>Learning, practice &amp; exams</h3></div></div>' +
            '<div class="stream-list">' +
              '<div class="stream-row"><div class="stream-label"><span>' + U.icon('book') + 'Learning blocks</span><strong>' + st.completedBlocks + ' / ' + st.totalBlocks + '</strong></div>' + U.progressBar(st.learningProgress, { label: 'Learning completion' }) + '</div>' +
              '<div class="stream-row"><div class="stream-label"><span>' + U.icon('sparkles') + 'Questions mastered in Learn</span><strong>' + st.masteredQuestions + ' / ' + st.totalQuestions + '</strong></div>' + U.progressBar(st.masteryProgress, { label: 'Learn mastery' }) + '</div>' +
              '<div class="stream-row"><div class="stream-label"><span>' + U.icon('practice') + 'Practice coverage</span><strong>' + st.practicedQuestions + ' / ' + st.totalQuestions + '</strong></div>' + U.progressBar(st.practiceProgress, { label: 'Practice completion' }) + '</div>' +
              '<div class="stream-row"><div class="stream-label"><span>' + U.icon('target') + 'Overall accuracy</span><strong>' + U.fmtPct(st.overallAccuracy) + '</strong></div>' + U.progressBar(st.overallAccuracy, { label: 'Overall accuracy' }) + '</div>' +
              '<div class="stream-row"><div class="stream-label"><span>' + U.icon('exam') + 'Best final exam score</span><strong>' + U.fmtPct(best) + '</strong></div>' + U.progressBar(best, { label: 'Best exam score' }) + '</div>' +
            '</div>' +
            '<div class="stream-mini-grid">' +
              '<div><strong>' + st.firstAttemptCorrect + '</strong><span>first-attempt correct</span></div>' +
              '<div><strong>' + st.secondAttemptCorrect + '</strong><span>second-attempt correct</span></div>' +
              '<div><strong>' + st.incorrectAfterTwo + '</strong><span>incorrect after 2 tries</span></div>' +
              '<div><strong>' + st.examsCompleted + '</strong><span>exams completed</span></div>' +
            '</div>' +
          '</section>' +
          '<section class="panel mistakes-callout' + (pending > 0 ? ' has-pending' : '') + '">' +
            '<div class="mistakes-callout-icon">' + U.icon(pending > 0 ? 'mistakes' : 'checkCircle') + '</div>' +
            '<div class="mistakes-callout-copy"><span class="kicker">Mistakes review</span><h3>' + (pending > 0 ? U.plural(pending, 'mistake needs', 'mistakes need') + ' another look.' : 'No mistakes waiting for review.') + '</h3><p>' + (pending > 0 ? 'Retry each missed question successfully to mark it as understood. They stay saved until you do.' : 'Wrong answers from two-attempt practice sessions will collect here automatically, with the full solution and a retry.') + '</p></div>' +
            '<button type="button" class="btn ' + (pending > 0 ? 'btn-primary' : 'btn-secondary') + '" data-nav="mistakes">' + U.icon('mistakes') + '<span>' + (pending > 0 ? 'Review mistakes' : 'Open Mistakes') + '</span></button>' +
          '</section>' +
        '</div>' +
      '</div>' +

      '<div class="dash-two-col">' +
        '<section class="panel dash-panel dashboard-exports" id="dashboardExports">' +
          '<div class="panel-head"><div><span class="kicker">Downloads &amp; reports</span><h3>Take your study materials with you</h3></div><span class="export-badge">' + U.icon('download') + 'Print-ready PDF</span></div>' +
          '<p class="panel-note">Every file is generated right here in your browser and downloads as a real PDF. Figures and Unicode fonts are embedded, so the file opens and prints anywhere — no internet needed.</p>' +
          '<div class="export-grid">' +
            '<div class="export-card">' +
              '<div class="export-icon">' + U.icon('checkCircle') + '</div>' +
              '<div class="export-copy"><strong>Solved questions</strong><span>Questions + correct answers + full worked solutions + notes.</span></div>' +
              '<div class="export-controls"><label class="sr-only" for="exportSolvedScope">Scope for solved questions</label><select id="exportSolvedScope" class="select select-sm"><option value="all">All Parts (4–6)</option><option value="4">Part 4 only</option><option value="5">Part 5 only</option><option value="6">Part 6 only</option></select><button type="button" class="btn btn-primary btn-sm" id="exportSolvedBtn">' + U.icon('download') + '<span>Download solved</span></button></div>' +
            '</div>' +
            '<div class="export-card">' +
              '<div class="export-icon">' + U.icon('edit') + '</div>' +
              '<div class="export-copy"><strong>Unsolved questions</strong><span>A clean practice paper PDF with questions and choices only — no answers, hints or solutions.</span></div>' +
              '<div class="export-controls"><label class="sr-only" for="exportUnsolvedScope">Scope for unsolved questions</label><select id="exportUnsolvedScope" class="select select-sm"><option value="all">All Parts (4–6)</option><option value="4">Part 4 only</option><option value="5">Part 5 only</option><option value="6">Part 6 only</option></select><button type="button" class="btn btn-secondary btn-sm" id="exportUnsolvedBtn">' + U.icon('download') + '<span>Download unsolved</span></button></div>' +
            '</div>' +
            '<div class="export-card">' +
              '<div class="export-icon">' + U.icon('mistakes') + '</div>' +
              '<div class="export-copy"><strong>Mistakes report</strong><span>' + (st.mistakesTotal ? st.mistakesTotal + ' logged · ' + st.mistakesPending + ' pending · ' + st.mistakesReviewed + ' understood' : 'No mistakes logged yet — the report still downloads with an empty summary.') + '</span></div>' +
              '<div class="export-controls"><button type="button" class="btn btn-secondary btn-sm" id="exportMistakesBtn">' + U.icon('download') + '<span>Download mistakes report</span></button></div>' +
            '</div>' +
            '<div class="export-card">' +
              '<div class="export-icon">' + U.icon('exam') + '</div>' +
              '<div class="export-copy"><strong>Exam results</strong><span>' + (history.length ? 'Latest: ' + U.fmtPct(history[0].percent) + ' · ' + U.escapeHtml(U.formatDateShort(history[0].date)) + ' · full 42-question review included.' : 'Complete a final exam first; the download button activates with your result.') + '</span></div>' +
              '<div class="export-controls"><button type="button" class="btn btn-secondary btn-sm" id="exportExamBtn"' + (history.length ? '' : ' disabled') + '>' + U.icon('download') + '<span>Download latest exam report</span></button></div>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<div class="dash-side-stack">' +
          '<section class="panel dash-panel">' +
            '<div class="panel-head"><div><span class="kicker">Exam history</span><h3>Recent final exams</h3></div><button type="button" class="text-link" data-dash-go="exam">Open exam ' + U.icon('arrowRight') + '</button></div>' +
            '<div class="dash-history">' + histRows + '</div>' +
            (history.length > 5 ? '<p class="panel-note" style="margin:10px 0 0">Showing 5 most recent of ' + history.length + ' attempts. Open Final Exam to see all.</p>' : '') +
          '</section>' +
          '<section class="panel danger-zone">' +
            '<div class="danger-copy"><span class="kicker">' + U.icon('alert') + 'Danger zone</span><h3>Reset all study progress</h3><p>Clears learning progress, mastered questions, practice results, mistakes, exam history and any paused session. Your theme preference is kept.</p></div>' +
            '<button type="button" class="btn btn-danger-soft" id="resetProgressBtn">' + U.icon('trash') + '<span>Reset all progress</span></button>' +
          '</section>' +
        '</div>' +
      '</div>';

    bindDashboard(container);
    if (opts && opts.preserveScroll) window.scrollTo(0, y);
  }

  function bindDashboard(container) {
    container.querySelectorAll('[data-dash-go]').forEach(function (btn) {
      btn.addEventListener('click', function () { navigate(btn.getAttribute('data-dash-go')); });
    });
    container.querySelectorAll('[data-dash-learn-part]').forEach(function (btn) {
      btn.addEventListener('click', function () { navigate('learn', { part: Number(btn.getAttribute('data-dash-learn-part')) }); });
    });
    container.querySelectorAll('[data-dash-practice-part]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigate('practice');
        const target = document.querySelector('#view-practice [data-practice-start="' + btn.getAttribute('data-dash-practice-part') + '"]');
        if (target) target.focus({ preventScroll: true });
      });
    });
    container.querySelectorAll('[data-dash-exam-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.CS.Exam.openResult) window.CS.Exam.openResult(btn.getAttribute('data-dash-exam-view'));
        else navigate('exam');
      });
    });
    container.querySelectorAll('[data-dash-exam-download]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.CS.Export.examReport(btn.getAttribute('data-dash-exam-download')); });
    });

    const sSolved = container.querySelector('#exportSolvedBtn');
    if (sSolved) sSolved.addEventListener('click', function () { window.CS.Export.questions({ solved: true, part: container.querySelector('#exportSolvedScope').value }); });
    const sUnsolved = container.querySelector('#exportUnsolvedBtn');
    if (sUnsolved) sUnsolved.addEventListener('click', function () { window.CS.Export.questions({ solved: false, part: container.querySelector('#exportUnsolvedScope').value }); });
    const sMistakes = container.querySelector('#exportMistakesBtn');
    if (sMistakes) sMistakes.addEventListener('click', function () { window.CS.Export.mistakesReport(); });
    const sExam = container.querySelector('#exportExamBtn');
    if (sExam) sExam.addEventListener('click', function () {
      const history = Progress.state.exam.history || [];
      if (!history.length) { U.toast('Complete a final exam first to download a results report.', 'info'); return; }
      window.CS.Export.examReport(history[0].id);
    });

    const resetBtn = container.querySelector('#resetProgressBtn');
    if (resetBtn) resetBtn.addEventListener('click', async function () {
      const ok = await U.confirm({
        eyebrow: 'Please confirm',
        title: 'Reset all study progress?',
        size: 'sm',
        danger: true,
        confirmText: 'Yes, reset everything',
        cancelText: 'Keep my progress',
        icon: 'trash',
        html: '<div class="confirm-message reset-confirm">' +
          '<p>This will permanently erase:</p>' +
          '<ul class="confirm-list">' +
            '<li>Completed learning blocks and mastered questions</li>' +
            '<li>All practice results, tallies and any paused session</li>' +
            '<li>Every mistake in Mistakes Review</li>' +
            '<li>Final exam history and best score</li>' +
          '</ul>' +
          '<p>Your theme choice is kept. <strong>This cannot be undone.</strong></p>' +
        '</div>'
      });
      if (!ok) return;
      Progress.resetAll();
      window.CS.Learn.resetUi();
      window.CS.Practice.resetUi();
      window.CS.Mistakes.resetUi();
      window.CS.Exam.resetUi();
      U.toast('All study progress has been reset.', 'success');
      renderDashboard(container);
      refreshChrome();
    });
  }

  /* ---------------- State change hook ---------------- */
  function onStateChange() {
    refreshChrome();
    if (currentView === 'dashboard') {
      const dash = $('view-dashboard');
      if (dash) renderDashboard(dash, { preserveScroll: true });
    }
  }

  /* ---------------- Init ---------------- */
  function init() {
    initTheme();
    document.addEventListener('click', function (ev) {
      const navBtn = ev.target.closest ? ev.target.closest('[data-nav]') : null;
      if (navBtn) {
        ev.preventDefault();
        const v = navBtn.getAttribute('data-nav');
        navigate(v);
      }
    });
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('scroll', function () {
      const header = $('siteHeader');
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
    Progress.subscribe(onStateChange);

    const initial = viewFromHash() || 'dashboard';
    navigate(initial, { skipHash: !viewFromHash() });
    // If there was no hash, add #dashboard without adding an extra history entry.
    if (!viewFromHash()) {
      try { history.replaceState(null, '', '#dashboard'); } catch (err) { /* file:// may restrict history in some browsers */ }
    }

    // Global one-second ticker keeps the exam timer accurate even on other tabs.
    if (tickHandle) window.clearInterval(tickHandle);
    tickHandle = window.setInterval(function () {
      if (window.CS.Exam && window.CS.Exam.tick) window.CS.Exam.tick();
      else updateExamRibbon();
    }, 1000);
    if (window.CS.Exam && window.CS.Exam.tick) window.CS.Exam.tick();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.CS = window.CS || {};
  window.CS.App = {
    navigate: navigate,
    currentView: function () { return currentView; },
    refreshChrome: refreshChrome,
    updateExamRibbon: updateExamRibbon,
    renderDashboard: renderDashboard
  };
})();
