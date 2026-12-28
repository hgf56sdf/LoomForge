/* Application shell: sidebar drawer, theme, hash router and global reset. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;

  var routes = [];
  var currentRoute = null;
  var sidebarOpen = false;

  function S() { return App.storage.getState(); }

  function normalizeHash(hash) {
    var h = hash || '';
    if (!h || h === '#' || h === '#/') return '#/dashboard';
    if (h.charAt(0) !== '#') h = '#' + h;
    return h;
  }

  function closeDrawer() {
    sidebarOpen = false;
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    var mt = document.getElementById('menu-toggle');
    if (sb) sb.classList.remove('is-open');
    if (bd) bd.classList.remove('is-open');
    if (mt) { mt.setAttribute('aria-expanded', 'false'); mt.setAttribute('aria-label', 'Open navigation'); }
    document.body.classList.remove('drawer-open');
  }
  function openDrawer() {
    sidebarOpen = true;
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    var mt = document.getElementById('menu-toggle');
    if (sb) sb.classList.add('is-open');
    if (bd) bd.classList.add('is-open');
    if (mt) { mt.setAttribute('aria-expanded', 'true'); mt.setAttribute('aria-label', 'Close navigation'); }
    document.body.classList.add('drawer-open');
    var first = sb ? sb.querySelector('.nav-link') : null;
    if (first) setTimeout(function () { try { first.focus(); } catch (e) {} }, 60);
  }

  function applyTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = App.icon(t === 'dark' ? 'sun' : 'moon', 20);
      btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', t === 'dark' ? 'Light mode' : 'Dark mode');
    }
    var meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0d151d' : '#f6f4ee');
  }
  function toggleTheme() {
    var s = S();
    var next = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
    s.settings.theme = next;
    App.storage.save();
    applyTheme(next);
  }

  function markActiveNav(navId) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      var on = a.getAttribute('data-nav') === navId;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function setTopbarTitle(title) {
    var el = document.getElementById('topbar-title');
    if (el) el.textContent = title || 'Dashboard';
  }

  function refreshBadges() {
    var n = App.mistakes ? App.mistakes.countUnresolved() : 0;
    var badge = document.getElementById('nav-mistakes-badge');
    if (badge) {
      badge.textContent = n;
      badge.hidden = n === 0;
    }
  }

  function renderNotFound(view) {
    view.innerHTML = '<div class="empty-state"><div class="empty-icon">' + App.icon('learn', 28) + '</div><h2>Page not found</h2><p>The page you requested does not exist. Use the navigation to return to your study dashboard.</p><a class="btn btn-primary" href="#/dashboard">Go to Dashboard</a></div>';
    setTopbarTitle('Not found');
  }

  function routeNotFound() {
    var view = document.getElementById('view');
    if (view) { renderNotFound(view); App.util.scrollTop(); }
  }

  function renderRoute() {
    if (App.ui && App.ui.closeModal) App.ui.closeModal(true);
    if (App.test && App.test.stopTimer) App.test.stopTimer();
    if (App.exam && App.exam.stopTimer) App.exam.stopTimer();
    closeDrawer();
    var hash = normalizeHash(window.location.hash);
    var view = document.getElementById('view');
    if (!view) return;
    var matched = null, match = null;
    for (var i = 0; i < routes.length; i++) {
      var m = hash.match(routes[i].pattern);
      if (m) { matched = routes[i]; match = m; break; }
    }
    if (!matched) {
      currentRoute = null;
      markActiveNav('');
      renderNotFound(view);
      return;
    }
    currentRoute = matched;
    markActiveNav(matched.nav || '');
    setTopbarTitle(matched.topbar || matched.label || '');
    try {
      matched.handler(view, match);
    } catch (err) {
      if (window.console && console.error) console.error('Route render failed:', err);
      view.innerHTML = '<div class="empty-state"><div class="empty-icon">' + App.icon('close', 26) + '</div><h2>Something went wrong while drawing this page</h2><p>' + esc(err && err.message ? err.message : 'Unexpected error') + '</p><p class="muted">Your saved progress is safe. Try reloading the page or returning to the dashboard.</p><a class="btn btn-primary" href="#/dashboard">Go to Dashboard</a></div>';
    }
    App.util.scrollTop();
    refreshBadges();
  }

  function go(hash) {
    var target = normalizeHash(hash);
    if (window.location.hash === target) {
      renderRoute();
    } else {
      window.location.hash = target;
    }
  }

  function confirmReset() {
    var s = S();
    var stats = App.progress.stats();
    var body = '<p>This will erase <strong>all saved progress on this device</strong>:</p>' +
      '<ul class="modal-list">' +
        '<li>Rule progress and bookmarks (' + App.progress.rulesStats().understood + ' understood)</li>' +
        '<li>Learning attempts, test attempts and results (' + stats.questionsSolved + ' unique questions answered)</li>' +
        '<li>Mistakes Review history, resolved mistakes and retry sessions' + (stats.totalMistakes ? ' (' + stats.totalMistakes + ' recorded)' : '') + '</li>' +
        '<li>Final Exam Simulator attempts and histories (' + stats.examAttempts + ' attempts)</li>' +
      '</ul>' +
      '<p>This cannot be undone. Your light/dark theme preference is kept. Printable papers and the source question bank are not affected.</p>';
    App.ui.confirm({
      title: 'Reset all progress?', bodyHTML: body, confirmLabel: 'Yes, reset all progress', cancelLabel: 'Cancel', danger: true
    }).then(function (ok) {
      if (!ok) return;
      App.storage.resetProgress();
      applyTheme(App.storage.getState().settings.theme);
      refreshBadges();
      var target = '#/dashboard';
      if (window.location.hash === target || window.location.hash === '' || window.location.hash === '#/') renderRoute();
      else window.location.hash = target;
      App.ui.toast('All progress has been reset.', 'success');
      closeDrawer();
    });
  }

  function init(options) {
    routes = options.routes || [];
    // theme
    applyTheme(S().settings.theme || 'light');
    // icons for static shell
    document.querySelectorAll('[data-shell-icon]').forEach(function (el) {
      el.innerHTML = App.icon(el.getAttribute('data-shell-icon'), 20);
    });
    // drawer
    var mt = document.getElementById('menu-toggle');
    var bd = document.getElementById('sidebar-backdrop');
    if (mt) mt.addEventListener('click', function () { if (sidebarOpen) closeDrawer(); else openDrawer(); });
    if (bd) bd.addEventListener('click', closeDrawer);
    var sc = document.getElementById('sidebar-close');
    if (sc) sc.addEventListener('click', function () { closeDrawer(); if (mt) mt.focus(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebarOpen) { closeDrawer(); if (mt) mt.focus(); }
    });
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(); });
    });
    // theme toggle
    var tt = document.getElementById('theme-toggle');
    if (tt) tt.addEventListener('click', toggleTheme);
    // reset progress
    var resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) resetBtn.addEventListener('click', confirmReset);
    // hash routing
    window.addEventListener('hashchange', renderRoute);
    if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
      // avoid adding an extra history entry if possible
      try { history.replaceState(null, '', '#/dashboard'); } catch (e) { window.location.hash = '#/dashboard'; }
    }
    // download buttons (delegated globally)
    App.downloads.init();
    renderRoute();
  }

  App.nav = {
    init: init,
    go: go,
    refresh: renderRoute,
    notFound: routeNotFound,
    refreshBadges: refreshBadges,
    closeDrawer: closeDrawer,
    applyTheme: applyTheme
  };
})();
