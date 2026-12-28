/* Core namespace, icons, rich-text/KaTeX rendering and shared UI helpers. */
(function () {
  window.App = window.App || {};
  var App = window.App;
  App.data = window.APP_DATA || {};

  App.escapeHTML = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };
  var esc = App.escapeHTML;

  /* Render mixed prose + $inline$ / $$display$$ TeX safely.
     Non-math text is HTML-escaped; math is rendered by local KaTeX. */
  App.rich = function (text) {
    if (text == null) return '';
    var s = String(text);
    if (s.indexOf('$') === -1) return esc(s).replace(/\n/g, '<br>');
    var out = '';
    var i = 0;
    var buffer = '';
    function flushText() {
      if (buffer) {
        out += esc(buffer).replace(/\n/g, '<br>');
        buffer = '';
      }
    }
    while (i < s.length) {
      if (s.charAt(i) === '$' && s.charAt(i + 1) === '$') {
        var endD = s.indexOf('$$', i + 2);
        if (endD === -1) { buffer += s.slice(i); break; }
        flushText();
        var texD = s.slice(i + 2, endD);
        out += renderTex(texD, true);
        i = endD + 2;
      } else if (s.charAt(i) === '$') {
        var j = i + 1;
        while (j < s.length) {
          if (s.charAt(j) === '$' && s.charAt(j - 1) !== '\\') break;
          j++;
        }
        if (j >= s.length) { buffer += s.slice(i); break; }
        flushText();
        var tex = s.slice(i + 1, j);
        out += renderTex(tex, false);
        i = j + 1;
      } else {
        buffer += s.charAt(i);
        i++;
      }
    }
    flushText();
    return out;
  };

  function renderTex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        var html = window.katex.renderToString(tex, {
          displayMode: displayMode,
          throwOnError: false,
          strict: 'ignore',
          trust: false
        });
        return displayMode ? '<span class="math-display">' + html + '</span>' : html;
      } catch (err) {
        /* fall through to plain fallback */
      }
    }
    return '<code class="math-raw">' + esc(tex) + '</code>';
  }
  App.renderTex = renderTex;

  /* Accessible inline SVG icons (stroke inherits currentColor). */
  var ICON_PATHS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/><path d="M8 7.5h8M8 11h5"/>',
    quiz: '<path d="M8 6h11M8 12h11M8 18h11"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    saat: '<path d="M4 19V5M4 19h16"/><path d="M7 15l4-5 3 3 5-7"/>',
    test: '<path d="M9 3h6v3H9z"/><path d="M7 5H5v16h14V5h-2"/><path d="M8.5 12h7M8.5 16h5"/>',
    mistakes: '<path d="M4 5h16v14H4z"/><path d="M8 9l3 3M11 9l-3 3M14 10h3M14 14h3M8 15h3"/>',
    exam: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="7" y="14" width="10" height="7"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.7-1.2 1.4-1.2 2.5h-4.6c0-1.1-.4-1.8-1.2-2.5z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/>'
  };
  App.icon = function (name, size, extraClass) {
    var sz = size || 20;
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICON_PATHS[name] || '') + '</svg>';
  };

  App.util = {
    uid: function (prefix) {
      return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    },
    pct: function (ratio) {
      if (!isFinite(ratio)) return 0;
      return Math.round(Math.max(0, Math.min(1, ratio)) * 100);
    },
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); },
    formatDate: function (ts, withTime) {
      if (!ts) return '—';
      var d = new Date(ts);
      var opts = { day: 'numeric', month: 'short', year: 'numeric' };
      if (withTime) { opts.hour = '2-digit'; opts.minute = '2-digit'; }
      return d.toLocaleDateString('en-GB', opts);
    },
    formatDuration: function (sec) {
      sec = Math.max(0, Math.round(sec || 0));
      var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
      if (h > 0) return h + 'h ' + String(m).padStart(2, '0') + 'm';
      return m + 'm ' + String(s).padStart(2, '0') + 's';
    },
    formatClock: function (sec) {
      sec = Math.max(0, Math.ceil(sec || 0));
      var m = Math.floor(sec / 60), s = sec % 60;
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    },
    plural: function (n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); },
    scrollTop: function () {
      window.scrollTo({ top: 0, behavior: 'auto' });
      var main = document.getElementById('main');
      if (main) { try { main.focus({ preventScroll: true }); } catch (e) {} }
    }
  };

  /* ───────── Modal + toast helpers ───────── */
  var activeModal = null;
  App.ui = {};
  App.ui.modal = function (opts) {
    var root = document.getElementById('modal-root');
    if (!root) return { close: function () {} };
    if (activeModal) activeModal.close(true);
    var prevFocus = document.activeElement;
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    var titleId = 'modal-title-' + Math.random().toString(36).slice(2, 7);
    var actions = opts.actions || [];
    var actionsHTML = actions.map(function (a, idx) {
      return '<button type="button" class="btn ' + (a.className || 'btn-secondary') + '" data-modal-action="' + idx + '">' + esc(a.label) + '</button>';
    }).join('');
    overlay.innerHTML =
      '<div class="modal ' + (opts.size ? 'modal-' + opts.size : '') + '" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '">' +
        '<div class="modal-head">' +
          '<h2 id="' + titleId + '">' + esc(opts.title || '') + '</h2>' +
          '<button type="button" class="icon-btn modal-x" data-modal-close aria-label="Close dialog">' + App.icon('close', 20) + '</button>' +
        '</div>' +
        '<div class="modal-body">' + (opts.bodyHTML || '') + '</div>' +
        (actionsHTML ? '<div class="modal-actions">' + actionsHTML + '</div>' : '') +
      '</div>';
    root.appendChild(overlay);
    document.body.classList.add('modal-open');
    var modalEl = overlay.querySelector('.modal');
    var closed = false;
    function close(silent) {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKeyDown);
      overlay.remove();
      if (!root.querySelector('.modal-overlay')) document.body.classList.remove('modal-open');
      activeModal = null;
      if (!silent && prevFocus && prevFocus.focus) { try { prevFocus.focus(); } catch (e) {} }
      if (typeof opts.onClose === 'function') opts.onClose();
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        var focusables = modalEl.querySelectorAll('button, [href], input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])');
        var list = Array.prototype.filter.call(focusables, function (el) { return !el.disabled && el.offsetParent !== null; });
        if (!list.length) return;
        var first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay && opts.dismissible !== false) close(); });
    overlay.querySelector('[data-modal-close]').addEventListener('click', function () { close(); });
    actions.forEach(function (a, idx) {
      var btn = overlay.querySelector('[data-modal-action="' + idx + '"]');
      if (btn) btn.addEventListener('click', function () { if (typeof a.onClick === 'function') a.onClick(close); else close(); });
    });
    document.addEventListener('keydown', onKeyDown);
    activeModal = { close: close, overlay: overlay, modal: modalEl };
    var focusTarget = overlay.querySelector('[data-autofocus]') ||
      (opts.focusFirst ? overlay.querySelector('.modal-actions .btn:first-child') : overlay.querySelector('.modal-actions .btn:last-child')) ||
      modalEl.querySelector('button');
    if (focusTarget) { setTimeout(function () { try { focusTarget.focus(); } catch (e) {} }, 30); }
    if (typeof opts.onMount === 'function') opts.onMount(modalEl, close);
    return activeModal;
  };

  App.ui.closeModal = function (silent) {
    if (activeModal) activeModal.close(silent);
  };
  App.ui.confirm = function (opts) {
    return new Promise(function (resolve) {
      var settled = false;
      function finish(value) { if (!settled) { settled = true; resolve(value); } }
      App.ui.modal({
        title: opts.title || 'Are you sure?',
        bodyHTML: opts.bodyHTML || '<p>' + esc(opts.message || '') + '</p>',
        size: opts.size || 'sm',
        focusFirst: !!opts.danger,
        onClose: function () { finish(false); },
        actions: [
          { label: opts.cancelLabel || 'Cancel', className: 'btn-secondary', onClick: function (close) { finish(false); close(); } },
          { label: opts.confirmLabel || 'Confirm', className: opts.danger ? 'btn-danger' : 'btn-primary', onClick: function (close) { finish(true); close(); } }
        ]
      });
    });
  };

  App.ui.alert = function (title, bodyHTML) {
    return new Promise(function (resolve) {
      var done = false;
      function finish() { if (!done) { done = true; resolve(); } }
      App.ui.modal({
        title: title, bodyHTML: bodyHTML, size: 'sm',
        onClose: finish,
        actions: [{ label: 'OK', className: 'btn-primary', onClick: function (close) { finish(); close(); } }]
      });
    });
  };

  App.ui.toast = function (message, tone) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast toast-' + (tone || 'default');
    el.setAttribute('role', 'status');
    el.innerHTML = App.icon(tone === 'error' ? 'close' : (tone === 'success' ? 'check' : 'lightbulb'), 18) + '<span>' + esc(message) + '</span>';
    root.appendChild(el);
    setTimeout(function () { el.classList.add('toast-out'); }, 3200);
    setTimeout(function () { el.remove(); }, 3600);
  };
})();
