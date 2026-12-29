/* Folio — shared interface helpers, icons, and accessible components */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;

  var ICON_PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/><path d="M8 7.5h8M8 11.5h6"/>',
    practice: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    exam: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h2"/>',
    mistakes: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    alert: '<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
    quote: '<path d="M9 11H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v4c0 3-2 5-4 6"/><path d="M19 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v4c0 3-2 5-4 6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>'
  };

  function esc(value) {
    var str = value === null || value === undefined ? '' : String(value);
    return str.replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function icon(name, size) {
    var paths = ICON_PATHS[name] || '';
    var s = size || 18;
    return '<svg class="icon icon-' + esc(name) + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }

  function pct(value) {
    var n = Number(value);
    if (!isFinite(n)) return '0%';
    return Math.round(n) + '%';
  }

  function clampPct(value) {
    var n = Number(value);
    if (!isFinite(n)) return 0;
    return Math.max(0, Math.min(100, n));
  }

  function formatScore(n) {
    var value = Math.round((Number(n) || 0) * 100) / 100;
    if (Number.isInteger(value)) return String(value);
    return value.toFixed(1).replace(/\.0$/, '');
  }

  function formatMarks(n) {
    if (n === 0.5) return '½';
    if (n === 1) return '1';
    if (Number.isInteger(n)) return String(n);
    if (n === 1.5) return '1½';
    if (n === 2.5) return '2½';
    return formatScore(n);
  }

  function marksLabel(n) {
    if (n === 0.5) return '½ mark';
    if (n === 1) return '1 mark';
    if (n === 0) return '0 marks';
    return formatScore(n) + ' marks';
  }

  function plural(n, one, many) {
    return n + ' ' + (Math.abs(n) === 1 ? one : (many || one + 's'));
  }

  function letterFor(index) {
    return String.fromCharCode(65 + index);
  }

  function formatDate(iso, withTime) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) return '';
    var opts = { day: 'numeric', month: 'short', year: 'numeric' };
    if (withTime) {
      opts.hour = '2-digit';
      opts.minute = '2-digit';
    }
    try {
      return new Intl.DateTimeFormat(undefined, opts).format(d);
    } catch (err) {
      return withTime ? d.toLocaleString() : d.toLocaleDateString();
    }
  }

  function wordCount(text) {
    var trimmed = String(text || '').trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function shuffle(list) {
    var arr = Array.isArray(list) ? list.slice() : [];
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function progressBar(value, max, label, variant) {
    var safeMax = max > 0 ? max : 1;
    var clamped = Math.max(0, Math.min(safeMax, value));
    var percentage = (clamped / safeMax) * 100;
    return '<div class="progress' + (variant ? ' progress-' + variant : '') + '" role="progressbar" aria-valuemin="0" aria-valuemax="' + safeMax + '" aria-valuenow="' + clamped + '" aria-label="' + esc(label || 'Progress') + '"><span style="width:' + percentage.toFixed(2) + '%"></span></div>';
  }

  /**
   * Render an accessible multiple-choice option list as radio inputs.
   * On exam screens pass reveal:false; after submission/review pass reveal:true.
   */
  function renderOptions(opts) {
    var options = Array.isArray(opts.options) ? opts.options : [];
    var name = opts.name || 'option';
    var selected = Number.isInteger(opts.selected) ? opts.selected : null;
    var disabled = !!opts.disabled;
    var reveal = !!opts.reveal;
    var correctIndex = Number.isInteger(opts.correctIndex) ? opts.correctIndex : -1;
    var wrongIndex = Number.isInteger(opts.wrongSelectedIndex) ? opts.wrongSelectedIndex : (selected !== null && reveal && selected !== correctIndex ? selected : -1);

    return options.map(function (option, i) {
      var classes = ['option'];
      var statusIcon = '';
      var srStatus = '';
      if (selected === i) classes.push('is-selected');
      if (reveal) {
        if (i === correctIndex) {
          classes.push('is-correct');
          statusIcon = '<span class="option-status" aria-hidden="true">' + icon('check', 18) + '</span>';
          srStatus = '<span class="sr-only"> — correct answer</span>';
        } else if (i === wrongIndex) {
          classes.push('is-wrong');
          statusIcon = '<span class="option-status" aria-hidden="true">' + icon('x', 18) + '</span>';
          srStatus = '<span class="sr-only"> — incorrect selection</span>';
        }
      }
      return '<label class="' + classes.join(' ') + '">' +
        '<input type="radio" name="' + esc(name) + '" value="' + i + '"' + (selected === i ? ' checked' : '') + (disabled ? ' disabled' : '') + '>' +
        '<span class="option-key" aria-hidden="true">' + letterFor(i) + '</span>' +
        '<span class="option-text">' + esc(option) + srStatus + '</span>' +
        statusIcon +
        '</label>';
    }).join('');
  }

  function renderProse(paragraphs) {
    return (paragraphs || []).map(function (text, i) {
      return '<p class="passage-paragraph"><span class="para-marker" aria-hidden="true">[' + (i + 1) + ']</span> ' + esc(text) + '</p>';
    }).join('');
  }

  function renderDrama(blocks) {
    return (blocks || []).map(function (block) {
      if (block.type === 'stage') {
        return '<p class="drama-stage">' + esc(block.text) + '</p>';
      }
      if (block.type === 'glossary') {
        return '<p class="drama-glossary">' + esc(block.text) + '</p>';
      }
      var speaker = '<span class="drama-speaker">' + esc(block.speaker) + '.</span> ';
      var stage = block.stage ? ' <span class="drama-inline-stage">' + esc(block.stage) + '</span> ' : ' ';
      return '<p class="drama-line">' + speaker + stage + '<span class="drama-speech">' + esc(block.text) + '</span></p>';
    }).join('');
  }

  function renderContextContent(context) {
    if (!context) return '';
    if (context.type === 'prose') return '<div class="prose-passage">' + renderProse(context.paragraphs) + '</div>';
    if (context.type === 'drama') return '<div class="drama-passage">' + renderDrama(context.blocks) + '</div>';
    return '';
  }

  /**
   * Render the printed instructions and reading passage belonging to an exam question.
   * Uses <details> so the passage is visible during the exam but can be collapsed.
   */
  function renderExamContext(question, opts) {
    var options = opts || {};
    var open = options.open !== false;
    var ctx = Data.getExamContext(question);
    var section = ctx.section;
    var part = ctx.part;
    if (!section || !part) return '';

    if (part.context) {
      var instruction = section.instructions ? '<p class="context-instruction">' + esc(section.instructions) + '</p>' : '';
      return '<details class="exam-context"' + (open ? ' open' : '') + '>' +
        '<summary class="exam-context-summary">' +
          '<span class="context-summary-text"><span class="context-eyebrow">' + esc(section.label) + '</span><span class="context-title">' + esc(part.label) + '</span></span>' +
          '<span class="context-toggle-label" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="exam-context-body">' + instruction + renderContextContent(part.context) + '</div>' +
      '</details>';
    }

    if (section.instructions) {
      return '<div class="exam-context exam-context-static"><p class="context-instruction">' + esc(section.instructions) + '</p></div>';
    }

    if (section.id === 'section-2') {
      return '<div class="exam-context exam-context-static"><p class="context-instruction context-instruction-strong">' + esc(part.label) + '</p></div>';
    }

    return '<div class="exam-context exam-context-static exam-context-heading"><span class="context-eyebrow">' + esc(section.label) + '</span><span class="context-title">' + esc(part.label) + '</span></div>';
  }

  /* ------------------------------- Toasts ------------------------------- */
  function toast(message, variant, duration) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast' + (variant ? ' toast-' + variant : '');
    el.setAttribute('role', 'status');
    el.innerHTML = (variant === 'success' ? icon('check', 17) : variant === 'warning' ? icon('alert', 17) : icon('info', 17)) + '<span>' + esc(message) + '</span>';
    root.appendChild(el);
    while (root.children.length > 3) root.removeChild(root.firstElementChild);
    window.setTimeout(function () {
      el.classList.add('is-leaving');
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, duration || 3200);
  }

  /* --------------------------- Accessible modal -------------------------- */
  var activeModal = null;

  function closeModal(result) {
    if (!activeModal) return;
    var modal = activeModal;
    activeModal = null;
    document.removeEventListener('keydown', modal.onKeydown, true);
    if (modal.overlay && modal.overlay.parentNode) modal.overlay.parentNode.removeChild(modal.overlay);
    document.body.classList.remove('modal-open');
    if (modal.previousFocus && typeof modal.previousFocus.focus === 'function') {
      try { modal.previousFocus.focus({ preventScroll: true }); } catch (err) { modal.previousFocus.focus(); }
    }
    modal.resolve(!!result);
  }

  function confirmDialog(opts) {
    var options = opts || {};
    if (activeModal) closeModal(false);

    return new Promise(function (resolve) {
      var overlay = document.createElement('div');
      overlay.className = 'modal-backdrop';
      overlay.innerHTML =
        '<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-body" tabindex="-1">' +
          '<div class="modal-head">' +
            '<h2 id="modal-title">' + esc(options.title || 'Are you sure?') + '</h2>' +
            '<button type="button" class="icon-btn" data-modal-cancel aria-label="Close dialog">' + icon('close', 18) + '</button>' +
          '</div>' +
          '<div class="modal-body" id="modal-body">' + (options.html || '<p>' + esc(options.message || '') + '</p>') + '</div>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-secondary" data-modal-cancel>' + esc(options.cancelLabel || 'Cancel') + '</button>' +
            '<button type="button" class="btn ' + (options.variant === 'danger' ? 'btn-danger' : 'btn-primary') + '" data-modal-confirm>' + esc(options.confirmLabel || 'Confirm') + '</button>' +
          '</div>' +
        '</div>';

      var modalEl = overlay.querySelector('.modal');
      var confirmBtn = overlay.querySelector('[data-modal-confirm]');
      var cancelBtn = overlay.querySelector('.modal-actions [data-modal-cancel]');

      function onKeydown(e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(false);
          return;
        }
        if (e.key !== 'Tab') return;
        var focusable = Array.prototype.slice.call(modalEl.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
          .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
        if (!focusable.length) {
          e.preventDefault();
          modalEl.focus();
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === modalEl)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }

      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal(false);
      });
      overlay.querySelectorAll('[data-modal-cancel]').forEach(function (btn) {
        btn.addEventListener('click', function () { closeModal(false); });
      });
      confirmBtn.addEventListener('click', function () { closeModal(true); });

      var root = document.getElementById('modal-root') || document.body;
      root.appendChild(overlay);
      document.body.classList.add('modal-open');

      activeModal = {
        overlay: overlay,
        onKeydown: onKeydown,
        previousFocus: document.activeElement,
        resolve: resolve
      };
      document.addEventListener('keydown', onKeydown, true);

      var focusTarget = options.focus === 'confirm' ? confirmBtn : (cancelBtn || confirmBtn);
      window.setTimeout(function () {
        if (focusTarget) focusTarget.focus();
      }, 0);
    });
  }

  function setFocusMode(active) {
    document.body.classList.toggle('exam-focus', !!active);
  }

  function setTitle(title) {
    document.title = title ? title + ' · Folio — Grade 12 English' : 'Folio — Grade 12 English Language Arts';
  }

  function scrollToElement(el, opts) {
    if (!el) return;
    try {
      el.scrollIntoView(Object.assign({ behavior: 'smooth', block: 'start' }, opts || {}));
    } catch (err) {
      el.scrollIntoView();
    }
  }

  App.UI = {
    esc: esc,
    icon: icon,
    pct: pct,
    clampPct: clampPct,
    formatScore: formatScore,
    formatMarks: formatMarks,
    marksLabel: marksLabel,
    plural: plural,
    letterFor: letterFor,
    formatDate: formatDate,
    wordCount: wordCount,
    shuffle: shuffle,
    progressBar: progressBar,
    renderOptions: renderOptions,
    renderProse: renderProse,
    renderDrama: renderDrama,
    renderContextContent: renderContextContent,
    renderExamContext: renderExamContext,
    toast: toast,
    confirm: confirmDialog,
    closeModal: function () { closeModal(false); },
    setFocusMode: setFocusMode,
    setTitle: setTitle,
    scrollToElement: scrollToElement
  };
})();
