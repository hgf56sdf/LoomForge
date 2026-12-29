/* Folio — light/dark theme bootstrap
 * Loaded synchronously in <head> so the saved theme is applied before first paint.
 * Theme preference is stored separately from study progress.
 */
(function () {
  'use strict';

  var KEY = 'folio.ela12.theme';
  var current = 'light';

  function readStored() {
    try {
      var value = window.localStorage.getItem(KEY);
      return value === 'dark' || value === 'light' ? value : 'light';
    } catch (err) {
      return 'light';
    }
  }

  function writeStored(value) {
    try {
      window.localStorage.setItem(KEY, value);
    } catch (err) {
      /* If storage is blocked, the theme still works for this tab. */
    }
  }

  function updateMeta() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'dark' ? '#121815' : '#F4F1EA');
  }

  function syncButtons() {
    var dark = current === 'dark';
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    var text = dark ? 'Light mode' : 'Dark mode';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', 'Dark mode');
      btn.setAttribute('title', label);
      var textEl = btn.querySelector('.theme-toggle-text');
      if (textEl) textEl.textContent = text;
    });
  }

  function apply(theme) {
    current = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', current);
    updateMeta();
    syncButtons();
  }

  function set(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    if (next === current) {
      apply(next);
      return;
    }
    current = next;
    writeStored(current);
    apply(current);
    try {
      document.dispatchEvent(new CustomEvent('folio:themechange', { detail: { theme: current } }));
    } catch (err) {
      /* CustomEvent is supported in target browsers. */
    }
  }

  function toggle() {
    set(current === 'dark' ? 'light' : 'dark');
  }

  function buttonHtml(options) {
    var opts = options || {};
    var dark = current === 'dark';
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    var text = dark ? 'Light mode' : 'Dark mode';
    return '<button type="button" class="theme-toggle' + (opts.compact ? ' theme-toggle-compact' : '') + (opts.className ? ' ' + opts.className : '') + '" data-theme-toggle aria-pressed="' + (dark ? 'true' : 'false') + '" aria-label="Dark mode" title="' + label + '">' +
      '<span class="theme-icon theme-icon-moon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z"/></svg></span>' +
      '<span class="theme-icon theme-icon-sun" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg></span>' +
      '<span class="theme-toggle-text">' + text + '</span>' +
      '</button>';
  }

  function init() {
    apply(current);
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-theme-toggle]') : null;
      if (!btn) return;
      toggle();
    });
  }

  current = readStored();
  // Apply before first paint.
  document.documentElement.setAttribute('data-theme', current);

  window.App = window.App || {};
  window.App.Theme = {
    init: init,
    toggle: toggle,
    set: set,
    sync: syncButtons,
    buttonHtml: buttonHtml,
    key: KEY,
    get current() { return current; }
  };
})();
