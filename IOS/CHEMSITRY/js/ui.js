/* Shared UI helpers: icons, modal dialogs, toasts, formatting, and reusable question/solution renderers. */
(function () {
  'use strict';

  const ICONS = {
    dashboard: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    learn: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h6"/>',
    practice: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="M9 10h6M9 14h6M9 18h4"/>',
    mistakes: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 8v5l3 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
    check: '<path d="m4 12.5 5.2 5.2L20 6.8"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.2 9.4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1.5A3.5 3.5 0 0 0 7.5 11M16 6h4v1.5A3.5 3.5 0 0 1 16.5 11"/><path d="M12 13v4M8 21h8M9 17h6v4H9z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    sparkles: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="m5 14 .6 1.4L7 16l-1.4.6L5 18l-.6-1.4L3 16l1.4-.6z"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1.3 1.6 1.5 2.5h5c.2-.9.7-1.8 1.5-2.5A6 6 0 0 0 12 3z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    refresh: '<path d="M20 7h-5V2"/><path d="M20 7a9 9 0 1 0 1 8"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 13v6H5V6h6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    undo: '<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12h-1"/>'
  };

  function icon(name, cls) {
    const path = ICONS[name] || ICONS.info;
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + path + '</svg>';
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function percent(part, whole) {
    if (!whole) return 0;
    return clamp((part / whole) * 100, 0, 100);
  }

  function round1(n) { return Math.round(n * 10) / 10; }

  function fmtPct(n) {
    const v = Math.round((Number(n) || 0) * 10) / 10;
    return (Number.isInteger(v) ? v.toFixed(0) : v.toFixed(1)) + '%';
  }

  function formatClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(s / 60);
    const sec = s % 60;
    const pad = function (x) { return String(x).padStart(2, '0'); };
    return pad(m) + ':' + pad(sec);
  }

  function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.round(Number(totalSeconds) || 0));
    if (s < 60) return s + 's';
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return h + 'h ' + m + 'm';
    return m + 'm ' + String(sec).padStart(2, '0') + 's';
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    try {
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' · ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    } catch (err) {
      return d.toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    try { return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); }
    catch (err) { return d.toISOString().slice(0, 10); }
  }

  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function plural(n, singular, pluralWord) {
    return n + ' ' + (Math.abs(n) === 1 ? singular : (pluralWord || singular + 's'));
  }

  /* ---------- Toasts ---------- */
  function toast(message, type, duration) {
    const root = document.getElementById('toastRoot');
    if (!root) return;
    const kind = type || 'info';
    const iconName = kind === 'success' ? 'checkCircle' : kind === 'error' ? 'xCircle' : kind === 'warn' ? 'alert' : 'info';
    const el = document.createElement('div');
    el.className = 'toast toast-' + kind;
    el.setAttribute('role', 'status');
    el.innerHTML = icon(iconName) + '<span></span>';
    el.querySelector('span').textContent = message;
    root.appendChild(el);
    while (root.children.length > 4) root.removeChild(root.firstElementChild);
    window.setTimeout(function () {
      el.classList.add('toast-out');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, duration || 3400);
  }

  /* ---------- Modal dialogs ---------- */
  let activeModal = null;

  function closeModal(result) {
    if (!activeModal) return;
    const m = activeModal;
    activeModal = null;
    document.removeEventListener('keydown', m.onKeydown, true);
    if (m.el && m.el.parentNode) m.el.parentNode.removeChild(m.el);
    document.body.classList.remove('modal-open');
    if (m.lastFocus && typeof m.lastFocus.focus === 'function') {
      try { m.lastFocus.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
    if (typeof m.onClose === 'function') m.onClose(result);
  }

  function openModal(opts) {
    const options = opts || {};
    const root = document.getElementById('modalRoot');
    if (!root) return null;
    if (activeModal) {
      const old = activeModal;
      activeModal = null;
      document.removeEventListener('keydown', old.onKeydown, true);
      if (old.el && old.el.parentNode) old.el.parentNode.removeChild(old.el);
      document.body.classList.remove('modal-open');
    }
    const lastFocus = document.activeElement;
    const titleId = uid('modal-title');
    const actions = options.actions || [];
    const dismissible = options.dismissible !== false;
    const el = document.createElement('div');
    el.className = 'modal-backdrop';
    el.innerHTML =
      '<div class="modal-card modal-' + (options.size || 'md') + '" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '">' +
        '<div class="modal-head">' +
          '<div><span class="modal-eyebrow">' + (options.eyebrow || '') + '</span><h2 id="' + titleId + '">' + (options.title || '') + '</h2></div>' +
          (dismissible ? '<button type="button" class="icon-btn modal-close" data-modal-close aria-label="Close dialog">' + icon('x') + '</button>' : '') +
        '</div>' +
        '<div class="modal-body">' + (options.html || '') + '</div>' +
        (actions.length ? '<div class="modal-actions">' + actions.map(function (a, i) {
          return '<button type="button" class="btn ' + (a.className || ('btn-' + (a.variant || 'ghost'))) + '" data-modal-action="' + i + '">' + (a.icon ? icon(a.icon) : '') + '<span>' + (a.label || 'OK') + '</span></button>';
        }).join('') + '</div>' : '') +
      '</div>';
    root.appendChild(el);
    document.body.classList.add('modal-open');

    const m = {
      el: el, lastFocus: lastFocus, onClose: options.onClose,
      onKeydown: function (ev) {
        if (ev.key === 'Escape' && dismissible) { ev.preventDefault(); closeModal('dismiss'); return; }
        if (ev.key === 'Tab') {
          const focusables = Array.prototype.slice.call(el.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(function (n) { return n.offsetParent !== null; });
          if (!focusables.length) return;
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
          else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
        }
      }
    };
    activeModal = m;
    document.addEventListener('keydown', m.onKeydown, true);

    el.addEventListener('mousedown', function (ev) {
      if (ev.target === el && dismissible) closeModal('dismiss');
    });
    const closeBtn = el.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.addEventListener('click', function () { closeModal('dismiss'); });
    el.querySelectorAll('[data-modal-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const action = actions[Number(btn.getAttribute('data-modal-action'))];
        if (!action) return;
        let keepOpen = false;
        if (typeof action.onClick === 'function') {
          const res = action.onClick(el);
          if (res === false) keepOpen = true;
        }
        if (!keepOpen && action.close !== false) closeModal(action.value != null ? action.value : 'action');
      });
    });
    if (typeof options.onMount === 'function') options.onMount(el, closeModal);
    const firstFocusable = el.querySelector('.modal-body [autofocus], .modal-body button, .modal-body input, .modal-body select, .modal-actions .btn-primary, .modal-actions .btn-danger, .modal-close');
    if (firstFocusable) { try { firstFocusable.focus({ preventScroll: true }); } catch (err) { firstFocusable.focus(); } }
    return el;
  }

  function confirmDialog(opts) {
    const o = opts || {};
    return new Promise(function (resolve) {
      let settled = false;
      const finish = function (val) { if (!settled) { settled = true; resolve(val); } };
      openModal({
        eyebrow: o.eyebrow || 'Please confirm',
        title: o.title || 'Are you sure?',
        html: '<div class="confirm-message">' + (o.html || '<p>' + escapeHtml(o.message || '') + '</p>') + '</div>',
        size: o.size || 'sm',
        onClose: function () { finish(false); },
        actions: [
          { label: o.cancelText || 'Cancel', variant: 'ghost', onClick: function () { finish(false); } },
          { label: o.confirmText || 'Confirm', variant: o.danger ? 'danger' : 'primary', icon: o.icon || '', onClick: function () { finish(true); } }
        ]
      });
    });
  }

  /* ---------- Reusable question renderers ---------- */
  function figureHtml(fig, extraClass) {
    if (!fig || !fig.src) return '';
    return '<figure class="question-figure ' + (extraClass || '') + '">' +
      '<img src="' + escapeHtml(fig.src) + '" alt="' + escapeHtml(fig.alt || 'Source diagram') + '" loading="lazy">' +
      (fig.caption ? '<figcaption>' + fig.caption + '</figcaption>' : '') +
    '</figure>';
  }

  function choicesStaticHtml(q, opts) {
    const options = opts || {};
    return '<ol class="choice-list static-choices" start="1">' + q.choices.map(function (c) {
      let cls = '';
      let mark = '';
      if (options.highlightCorrect && c.id === q.correctAnswer) { cls = ' is-correct'; mark = '<span class="choice-mark correct">' + icon('check') + 'Correct</span>'; }
      if (options.markSelected === c.id && c.id !== q.correctAnswer) { cls = ' is-incorrect'; mark = '<span class="choice-mark incorrect">' + icon('x') + 'Your answer</span>'; }
      if (options.markSelected === c.id && c.id === q.correctAnswer) { mark = '<span class="choice-mark correct">' + icon('check') + 'Your answer · Correct</span>'; }
      return '<li class="choice-static' + cls + '"><span class="choice-letter">' + escapeHtml(c.id) + '</span><span class="choice-text">' + c.text + '</span>' + mark + '</li>';
    }).join('') + '</ol>';
  }

  function solCell(label, html, iconName) {
    return '<div class="sol-cell"><div class="sol-label">' + (iconName ? icon(iconName) : '') + '<span>' + label + '</span></div><div class="sol-value">' + html + '</div></div>';
  }

  function solutionInner(q) {
    const s = q.solution || {};
    const steps = Array.isArray(s.steps) ? s.steps : [];
    return '' +
      '<div class="sol-grid">' +
        solCell('What the question asks', s.ask || '') +
        solCell('What information is given', s.given || '') +
        solCell('Chemistry concept tested', s.concept || '') +
        solCell('Formula or rule required', s.rule || '') +
        solCell('Why this rule applies', s.why || '') +
      '</div>' +
      '<div class="sol-steps-block">' +
        '<div class="sol-label">' + icon('list') + '<span>Step-by-step working</span></div>' +
        '<ol class="solution-steps">' + steps.map(function (st, i) {
          return '<li><span class="step-num">' + (i + 1) + '</span><div class="step-text">' + st + '</div></li>';
        }).join('') + '</ol>' +
      '</div>' +
      '<div class="answer-callout"><span class="answer-icon">' + icon('checkCircle') + '</span><div><span class="answer-label">Final answer</span><div class="answer-text">' + (s.final || '') + '</div></div></div>' +
      (s.others ? '<div class="sol-others"><div class="sol-label">' + icon('info') + '<span>Why the other choices don’t fit</span></div><p>' + s.others + '</p></div>' : '') +
      (q.sourceNote ? '<div class="source-note"><div class="sol-label">' + icon('flag') + '<span>Source / accuracy note</span></div><p>' + q.sourceNote + '</p></div>' : '');
  }

  function labelForQuestion(q) {
    return q ? q.longLabel : '';
  }

  function partBadge(part, small) {
    return '<span class="part-chip part-' + part + (small ? ' part-chip-sm' : '') + '"><span class="part-dot"></span>Part ' + part + '</span>';
  }

  function progressBar(value, opts) {
    const o = opts || {};
    const v = clamp(Number(value) || 0, 0, 100);
    return '<div class="progress ' + (o.className || '') + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(v) + '" aria-label="' + escapeHtml(o.label || 'Progress') + '">' +
      '<span class="progress-fill" style="width:' + v.toFixed(1) + '%"></span></div>';
  }

  window.CS = window.CS || {};
  window.CS.UI = {
    icon: icon,
    escapeHtml: escapeHtml,
    clamp: clamp,
    percent: percent,
    round1: round1,
    fmtPct: fmtPct,
    formatClock: formatClock,
    formatDuration: formatDuration,
    formatDate: formatDate,
    formatDateShort: formatDateShort,
    uid: uid,
    shuffle: shuffle,
    plural: plural,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    confirm: confirmDialog,
    figureHtml: figureHtml,
    choicesStaticHtml: choicesStaticHtml,
    solutionInner: solutionInner,
    labelForQuestion: labelForQuestion,
    partBadge: partBadge,
    progressBar: progressBar
  };
})();
