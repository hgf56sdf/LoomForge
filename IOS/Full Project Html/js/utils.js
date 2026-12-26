/* ==========================================================================
   Physics Final Study Platform — Utilities
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});

  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    book: '<path d="M12 6.5C10.6 5.2 8.4 4.5 5 4.5H3v13h2c3.4 0 5.6.7 7 2 1.4-1.3 3.6-2 7-2h2v-13h-2c-3.4 0-5.6.7-7 2Z"/><path d="M12 6.5v13"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="m9 12 2 2 4-4"/><path d="M9 17h6"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    close: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    x: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
    alert: '<path d="M10.3 4.2 2.7 17.4A1.8 1.8 0 0 0 4.3 20h15.4a1.8 1.8 0 0 0 1.6-2.6L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 16.5h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.6.5-1 1.2-1 2h-5c0-.8-.4-1.5-1-2Z"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    play: '<path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" stroke="none"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v1.5A3.5 3.5 0 0 0 7.5 11"/><path d="M16 6h4v1.5A3.5 3.5 0 0 1 16.5 11"/><path d="M12 13v4"/><path d="M8.5 20h7"/><path d="M10 17h4v3h-4z"/>',
    flame: '<path d="M12 22c4 0 6.5-2.6 6.5-6.2 0-2.8-1.7-4.8-3.5-6.8-.6 1.5-1.5 2.3-2.4 2.8.3-3.8-1.3-7-4.6-9.3.2 3-1 5.3-2 7.2-.8 1.5-1 3-1 4.6C5 18.4 7.8 22 12 22Z"/>',
    sparkles: '<path d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/><path d="m5 15 .6 1.6L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.4L5 15Z"/>',
    list: '<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none"/>',
    shield: '<path d="M12 3 5 6v5c0 4.4 2.8 8 7 10 4.2-2 7-5.6 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 10-13h-7l0-7Z"/>',
    calculator: '<rect x="5" y="2.5" width="14" height="19" rx="2.2"/><path d="M8 7h8"/><path d="M8.5 11.5h.01"/><path d="M12 11.5h.01"/><path d="M15.5 11.5h.01"/><path d="M8.5 15h.01"/><path d="M12 15h.01"/><path d="M15.5 15h.01"/><path d="M8.5 18.2h.01"/><path d="M12 18.2h.01"/><path d="M15.5 18.2h.01"/>',
    pencil: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m13.5 7.5 3 3"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    file: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    atom: '<circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.8-3.5"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.8 3.5"/><path d="M20 20v-4h-4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 5c4-3 7 2 14-1v10c-7 3-10-2-14 1"/>',
    'circle-check': '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.6 2.6L16 9.5"/>',
    'circle-x': '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7 7.5 21h9L17.5 7"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    cap: '<path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z"/><path d="M6.5 11.2V16c1.6 1.7 3.5 2.5 5.5 2.5s3.9-.8 5.5-2.5v-4.8"/><path d="M21.5 9v5"/>',
    send: '<path d="m21 3-7 18-3.5-7.5L3 10l18-7Z"/><path d="M10.5 13.5 21 3"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
    volume: '<path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>'
  };

  function icon(name, className) {
    const body = ICONS[name] || ICONS.info;
    return `<svg class="${className || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function setIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (name && !el.dataset.iconDone) {
        el.innerHTML = icon(name);
        el.dataset.iconDone = '1';
      }
    });
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function pct(part, total) {
    if (!total) return 0;
    return Math.round((part / total) * 100);
  }

  function pct1(part, total) {
    if (!total) return 0;
    return Math.round((part / total) * 1000) / 10;
  }

  function round(value, digits) {
    const p = Math.pow(10, digits == null ? 3 : digits);
    return Math.round((value + Number.EPSILON) * p) / p;
  }

  function fmt(n) {
    if (n == null || Number.isNaN(Number(n))) return '—';
    return Number(n).toLocaleString('en-US');
  }

  function fmtCompact(n) {
    if (n == null || Number.isNaN(Number(n))) return '—';
    return Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
  }

  function pluralize(count, singular, plural) {
    return `${count} ${count === 1 ? singular : (plural || singular + 's')}`;
  }

  function toRoman(num) {
    const map = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let n = num;
    let out = '';
    map.forEach(([v, s]) => { while (n >= v) { out += s; n -= v; } });
    return out || String(num);
  }

  function letter(index) {
    return 'ABCDEFGH'.charAt(index);
  }

  function formatDate(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatDateTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function timeAgo(ts) {
    if (!ts) return '';
    const seconds = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  /* ---- Toast ---- */
  let toastTimer = null;
  function toast(message, type) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    root.innerHTML = '';
    const el = document.createElement('div');
    el.className = `toast ${type ? 'is-' + type : ''}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span data-icon="${type === 'error' ? 'alert' : type === 'success' ? 'circle-check' : 'info'}"></span><span>${escapeHtml(message)}</span>`;
    root.appendChild(el);
    setIcons(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2800);
  }

  /* ---- Modal ---- */
  let modalResolve = null;
  let lastFocused = null;

  function closeModal(result) {
    const root = document.getElementById('modal-root');
    if (!root || root.hidden) return;
    root.hidden = true;
    root.innerHTML = '';
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      try { lastFocused.focus(); } catch (e) { /* noop */ }
    }
    const resolve = modalResolve;
    modalResolve = null;
    if (resolve) resolve(Boolean(result));
  }

  function openModal(options) {
    const opts = options || {};
    const root = document.getElementById('modal-root');
    if (!root) return Promise.resolve(false);
    if (!root.hidden) closeModal(false);

    lastFocused = document.activeElement;
    return new Promise((resolve) => {
      modalResolve = resolve;
      root.hidden = false;
      document.body.classList.add('modal-open');
      root.innerHTML = `
        <div class="modal-backdrop" data-modal-cancel></div>
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-head">
            <div class="modal-icon ${opts.danger ? 'is-danger' : ''}">${icon(opts.icon || (opts.danger ? 'alert' : 'info'))}</div>
            <h3 id="modal-title">${escapeHtml(opts.title || 'Are you sure?')}</h3>
          </div>
          <div class="modal-body">${opts.body || ''}</div>
          <div class="modal-actions">
            <button class="btn btn-outline" type="button" data-modal-cancel>${escapeHtml(opts.cancelLabel || 'Cancel')}</button>
            <button class="btn ${opts.danger ? 'btn-solid-danger' : 'btn-primary'}" type="button" data-modal-confirm>${escapeHtml(opts.confirmLabel || 'Confirm')}</button>
          </div>
        </div>`;
      const dialog = root.querySelector('.modal');
      const confirmBtn = root.querySelector('[data-modal-confirm]');
      const cancelBtn = root.querySelector('[data-modal-cancel].btn');
      root.querySelectorAll('[data-modal-cancel]').forEach((el) => el.addEventListener('click', () => closeModal(false)));
      confirmBtn.addEventListener('click', () => closeModal(true));
      cancelBtn.addEventListener('click', () => closeModal(false));
      setTimeout(() => {
        if (opts.focusCancel) cancelBtn.focus(); else confirmBtn.focus();
      }, 20);
      dialog.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(false); }
        if (e.key === 'Tab') {
          const focusables = dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
    });
  }

  function confirmDialog(options) {
    return openModal(Object.assign({ focusCancel: true }, options));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const root = document.getElementById('modal-root');
      if (root && !root.hidden) closeModal(false);
    }
  });

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function qs(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (e) { return null; }
  }

  /* Add slight visual emphasis to keywords inside authored lesson HTML. */
  function decorateKeywords(html) {
    return String(html || '');
  }

  PP.utils = {
    icon,
    setIcons,
    escapeHtml,
    clamp,
    pct,
    pct1,
    round,
    fmt,
    fmtCompact,
    pluralize,
    toRoman,
    letter,
    formatDate,
    formatDateTime,
    timeAgo,
    toast,
    modal: openModal,
    confirmDialog,
    closeModal,
    scrollTop,
    decorateKeywords
  };
})();
