/* Folio — hash router and responsive sidebar navigation */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;
  var Store = App.Store;
  var UI = App.UI;

  var routes = [
    {
      pattern: ['home'], section: 'home', title: 'Overview',
      handler: function (main) { App.Learning.renderHome(main); }
    },
    {
      pattern: ['learn'], section: 'learn', title: 'Learn',
      handler: function (main) { App.Learning.renderLearn(main); }
    },
    {
      pattern: ['learn', ':topicId'], section: 'learn',
      title: function (params) { var t = Data.getTopic(params.topicId); return t ? t.title : 'Lesson'; },
      handler: function (main, params) { App.Learning.renderLesson(main, params.topicId); }
    },
    {
      pattern: ['vocabulary'], section: 'learn', title: 'Vocabulary',
      handler: function (main) { App.Learning.renderVocabulary(main); }
    },
    {
      pattern: ['practice'], section: 'practice', title: 'Test Yourself',
      handler: function (main) { App.Practice.renderOverview(main); }
    },
    {
      pattern: ['practice', 'session'], section: 'practice', title: 'Practice',
      handler: function (main) { App.Practice.renderSession(main); }
    },
    {
      pattern: ['practice', 'results'], section: 'practice', title: 'Practice results',
      handler: function (main) { App.Practice.renderResults(main); }
    },
    {
      pattern: ['exam'], section: 'exam', title: 'Final Exam Simulator',
      handler: function (main) { App.Exam.renderOverview(main); }
    },
    {
      pattern: ['exam', 'take'], section: 'exam', title: 'Mock Exam',
      handler: function (main) { App.Exam.renderTaking(main); }
    },
    {
      pattern: ['exam', 'results', ':attemptId'], section: 'exam', title: 'Mock Exam results',
      handler: function (main, params) { App.Exam.renderResults(main, params.attemptId); }
    },
    {
      pattern: ['mistakes'], section: 'mistakes', title: 'Mistakes Review',
      handler: function (main) { App.Mistakes.renderOverview(main); }
    },
    {
      pattern: ['mistakes', 'review', ':mistakeId'], section: 'mistakes', title: 'Review mistake',
      handler: function (main, params) { App.Mistakes.renderReview(main, params.mistakeId); }
    },
    {
      pattern: ['mistakes', 'revise'], section: 'mistakes', title: 'Revise My Mistakes',
      handler: function (main) { App.Mistakes.renderRevision(main); }
    }
  ];

  function parseHash() {
    var raw = window.location.hash.replace(/^#\/?/, '');
    if (!raw) return [];
    return raw.split('/').filter(Boolean).map(function (part) {
      try { return decodeURIComponent(part); } catch (err) { return part; }
    });
  }

  function matchRoute(parts) {
    for (var i = 0; i < routes.length; i++) {
      var route = routes[i];
      if (route.pattern.length !== parts.length) continue;
      var params = {};
      var ok = true;
      for (var j = 0; j < route.pattern.length; j++) {
        var token = route.pattern[j];
        if (token.charAt(0) === ':') params[token.slice(1)] = parts[j];
        else if (token !== parts[j]) { ok = false; break; }
      }
      if (ok) return { route: route, params: params };
    }
    return null;
  }

  function renderNotFound(main) {
    main.innerHTML = '<div class="page"><div class="empty-state card"><span class="empty-state-icon">' + UI.icon('alert', 26) + '</span><h1>Page not found</h1><p>That page does not exist. Use the navigation to return to your study desk.</p><div class="empty-actions"><a class="btn btn-primary" href="#/home">Back to Overview</a></div></div></div>';
    return 'Page not found';
  }

  function handleRoute() {
    var main = document.getElementById('main-content');
    if (!main) return;

    UI.closeModal();
    UI.setFocusMode(false);
    if (App.Navigation && App.Navigation.closeMobile) App.Navigation.closeMobile(false);

    var parts = parseHash();
    var routeInfo = null;
    var pageTitle = '';

    main.innerHTML = '';
    window.scrollTo(0, 0);

    if (!parts.length) {
      App.Learning.renderHome(main);
      pageTitle = 'Overview';
      if (App.Navigation && App.Navigation.sync) App.Navigation.sync('home');
    } else {
      routeInfo = matchRoute(parts);
      if (!routeInfo) {
        pageTitle = renderNotFound(main);
        if (App.Navigation && App.Navigation.sync) App.Navigation.sync('');
      } else {
        routeInfo.route.handler(main, routeInfo.params);
        // A handler may have redirected; only finish UI updates if the main element still belongs to the document.
        if (!document.body.contains(main)) return;
        pageTitle = typeof routeInfo.route.title === 'function' ? routeInfo.route.title(routeInfo.params) : routeInfo.route.title;
        if (App.Navigation && App.Navigation.sync) App.Navigation.sync(routeInfo.route.section);
      }
    }

    if (App.injectBanners) App.injectBanners(main);
    document.title = (pageTitle ? pageTitle + ' · ' : '') + 'Folio — Grade 12 English';
    // On exam-taking and redirected routes, keep focus handling predictable.
    if (document.body.classList.contains('exam-focus')) {
      // Keep the exam screen calm on first load; its own controls manage focus after navigation.
    } else if (!document.body.classList.contains('modal-open')) {
      try { main.focus({ preventScroll: true }); } catch (err) { main.focus(); }
    }
  }

  function normalizePath(path) {
    return String(path || '').replace(/^#?\/?/, '');
  }

  var Router = {
    start: function () {
      window.addEventListener('hashchange', handleRoute);
      handleRoute();
    },
    navigate: function (path) {
      var target = '#/' + normalizePath(path);
      if (window.location.hash === target) handleRoute();
      else window.location.hash = target;
    },
    replace: function (path) {
      var target = '#/' + normalizePath(path);
      if (window.location.hash === target) handleRoute();
      else window.location.replace(target);
    },
    currentPath: function () {
      return parseHash().join('/');
    }
  };

  /* ---------------------------------------------------------------------- */
  /* Sidebar navigation                                                      */
  /* ---------------------------------------------------------------------- */

  var navEls = null;

  function refreshChrome() {
    if (!navEls) return;
    var ls = App.Learning.learningStats();
    var counts = App.Mistakes.counts();

    var pct = ls.percent;
    var bar = document.getElementById('sidebar-progress-bar');
    if (bar) {
      bar.setAttribute('aria-valuenow', String(ls.completed));
      var fill = bar.querySelector('span');
      if (fill) fill.style.width = pct + '%';
    }
    var pText = document.getElementById('sidebar-progress-text');
    if (pText) pText.textContent = ls.completed + ' / ' + ls.total;
    var pNote = document.getElementById('sidebar-progress-note');
    if (pNote) {
      if (ls.completed === ls.total) pNote.textContent = 'All lessons completed';
      else if (ls.learning > 0) pNote.textContent = ls.learning + ' lesson' + (ls.learning === 1 ? '' : 's') + ' in progress';
      else if (ls.completed > 0) pNote.textContent = 'Next lesson is ready';
      else pNote.textContent = 'Start with Lesson 1';
    }

    var badge = document.getElementById('nav-mistakes-badge');
    if (badge) {
      if (counts.unresolved > 0) {
        badge.textContent = String(counts.unresolved);
        badge.hidden = false;
      } else {
        badge.textContent = '';
        badge.hidden = true;
      }
    }
  }

  function setActiveNav(section) {
    document.querySelectorAll('.nav-link[data-nav]').forEach(function (link) {
      var isActive = link.getAttribute('data-nav') === section;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function openMobileNav() {
    document.body.classList.add('nav-open');
    if (navEls && navEls.menuBtn) navEls.menuBtn.setAttribute('aria-expanded', 'true');
    if (navEls && navEls.sidebar) {
      navEls.sidebar.removeAttribute('aria-hidden');
      var closeBtn = document.getElementById('sidebar-close');
      if (closeBtn) window.setTimeout(function () { closeBtn.focus(); }, 30);
    }
  }

  function closeMobileNav(restoreFocus) {
    var wasOpen = document.body.classList.contains('nav-open');
    document.body.classList.remove('nav-open');
    if (navEls && navEls.menuBtn) navEls.menuBtn.setAttribute('aria-expanded', 'false');
    if (wasOpen && restoreFocus && navEls && navEls.menuBtn) {
      try { navEls.menuBtn.focus(); } catch (err) { /* no-op */ }
    }
  }

  function initNavigation() {
    navEls = {
      menuBtn: document.getElementById('menu-btn'),
      sidebar: document.getElementById('sidebar'),
      scrim: document.getElementById('sidebar-scrim'),
      closeBtn: document.getElementById('sidebar-close')
    };

    if (navEls.menuBtn) {
      navEls.menuBtn.addEventListener('click', function () {
        if (document.body.classList.contains('nav-open')) closeMobileNav(true);
        else openMobileNav();
      });
    }
    if (navEls.closeBtn) {
      navEls.closeBtn.addEventListener('click', function () { closeMobileNav(true); });
    }
    if (navEls.scrim) {
      navEls.scrim.addEventListener('click', function () { closeMobileNav(true); });
    }
    document.querySelectorAll('.sidebar a[href^="#/"]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMobileNav(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        closeMobileNav(true);
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && document.body.classList.contains('nav-open')) {
        closeMobileNav(false);
      }
    });
    document.addEventListener('folio:statechange', function () {
      refreshChrome();
    });
    refreshChrome();
  }

  App.Router = Router;
  App.Navigation = {
    init: initNavigation,
    sync: function (section) {
      setActiveNav(section || '');
      refreshChrome();
    },
    closeMobile: closeMobileNav
  };
})();
