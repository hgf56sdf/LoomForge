/* ==========================================================================
   app.js — shared helpers, router, shell, dashboard, My Progress
   ========================================================================== */

var Views = window.Views || (window.Views = {});

const App = (function () {
  const ICONS = {
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8.5 7h7M8.5 11h5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="m15 5 3 3"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><path d="m14 4-4 16"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
    clipboard: '<path d="M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1z"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><path d="m9 14 2 2 4-4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-8"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    play: '<polygon points="7 4 20 12 7 20 7 4" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8.3 12.4 2.6 2.6 4.8-5.2"/>',
    circle: '<circle cx="12" cy="12" r="9"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    "arrow-left": '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    "arrow-right": '<path d="M5 12h14M12 5l7 7-7 7"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.9Z"/>',
    flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    "rotate-ccw": '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="M3 3l18 18"/><path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-3.2 4.2M6.6 6.8C3.6 8.6 2 12 2 12s3.5 7 10 7c1.5 0 2.8-.3 4-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
    lightbulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M7 3v6h9V3M7 21v-7h10v7"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    zap: '<path d="M13 2 3 14h8l-1 8 11-13h-8l1-7Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    "rotate": '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>'
  };

  function icon(name, size) {
    const s = size || 18;
    const path = ICONS[name] || ICONS.info;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function clampPct(v) {
    const n = Number(v);
    if (!isFinite(n)) return 0;
    return Math.max(0, Math.min(100, n));
  }

  function fmtDateTime(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return "—";
      return d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return "—"; }
  }

  function fmtDate(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return "—";
      return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return "—"; }
  }

  /* ---------------------------- Answer checking ---------------------------- */
  function canonAnswer(value) {
    return String(value == null ? "" : value)
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ")
      .replace(/\s*\(\s*/g, "(")
      .replace(/\s*\)\s*/g, ")")
      .replace(/[.;]+$/g, "")
      .trim();
  }

  function checkTextAnswer(input, accepted) {
    const u = canonAnswer(input);
    if (!u) return false;
    return (accepted || []).some(function (a) { return canonAnswer(a) === u; });
  }

  /* ------------------------- Python syntax highlighting -------------------- */
  const PY_KEYWORDS = new Set(["False", "None", "True", "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"]);
  const PY_BUILTINS = new Set(["print", "input", "int", "float", "str", "list", "range", "max", "min", "len", "abs", "sum", "open", "Tk", "Image", "forward", "left", "right", "penup", "pendown", "show", "append", "remove", "sort", "title", "geometry", "mainloop", "fd", "rt", "lt", "bk"]);

  function highlightLine(line) {
    let out = "";
    let i = 0;
    const len = line.length;
    while (i < len) {
      const ch = line[i];
      if (ch === "#") {
        out += '<span class="tok-com">' + esc(line.slice(i)) + '</span>';
        break;
      }
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < len) {
          if (line[j] === "\\") { j += 2; continue; }
          if (line[j] === ch) { j++; break; }
          j++;
        }
        out += '<span class="tok-str">' + esc(line.slice(i, Math.min(j, len))) + '</span>';
        i = j;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < len && /[0-9._]/.test(line[j])) j++;
        out += '<span class="tok-num">' + esc(line.slice(i, j)) + '</span>';
        i = j;
        continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        let j = i;
        while (j < len && /[A-Za-z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);
        if (PY_KEYWORDS.has(word)) out += '<span class="tok-kw">' + esc(word) + '</span>';
        else if (PY_BUILTINS.has(word)) out += '<span class="tok-fn">' + esc(word) + '</span>';
        else out += '<span class="tok-name">' + esc(word) + '</span>';
        i = j;
        continue;
      }
      if (ch === " " || ch === "\t") {
        out += ch === "\t" ? "    " : " ";
        i++;
        continue;
      }
      const two = line.slice(i, i + 2);
      if (["==", "!=", "<=", ">=", "+=", "-=", "*=", "/=", "%=", "**", "//", "->"].indexOf(two) >= 0) {
        out += '<span class="tok-op">' + esc(two) + '</span>';
        i += 2;
        continue;
      }
      if ("+-*/%=<>!&|^~@".indexOf(ch) >= 0) {
        out += '<span class="tok-op">' + esc(ch) + '</span>';
        i++;
        continue;
      }
      if ("()[]{},:.".indexOf(ch) >= 0) {
        out += '<span class="tok-punct">' + esc(ch) + '</span>';
        i++;
        continue;
      }
      out += esc(ch);
      i++;
    }
    return out;
  }

  /* Render a read-only code block with line numbers and a copy button.
     The exact code is stored in a hidden <pre class="raw-code"> for copying. */
  function codeBlock(code, opts) {
    opts = opts || {};
    const raw = String(code == null ? "" : code);
    const lines = raw.replace(/\r\n?/g, "\n").split("\n");
    const lineHtml = lines.map(function (line, idx) {
      return '<div class="code-line"><span class="ln">' + (idx + 1) + '</span><span class="lc">' + (highlightLine(line) || " ") + "</span></div>";
    }).join("");
    const title = opts.title || "python";
    const showCopy = opts.copy !== false;
    return '<div class="code-block">' +
      '<div class="code-head"><div class="code-head-left"><span class="code-dots" aria-hidden="true"><span></span><span></span><span></span></span><span class="code-title">' + esc(title) + "</span></div>" +
      (showCopy ? '<button type="button" class="copy-btn" data-copy-code aria-label="Copy code">' + icon("copy", 13) + "<span>Copy</span></button>" : "") +
      '</div><div class="code-body" role="group" aria-label="' + esc(opts.ariaLabel || "Code") + '">' + lineHtml + "</div>" +
      '<pre class="raw-code" aria-hidden="true">' + esc(raw) + "</pre></div>";
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fall through to legacy copy */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function ring(pct, opts) {
    opts = opts || {};
    const size = opts.size || 132;
    const stroke = opts.stroke || 11;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const v = clampPct(pct);
    const dash = c * (1 - v / 100);
    const fs = opts.fontSize || Math.round(size * 0.215);
    const display = opts.display != null ? opts.display : Math.round(v) + "%";
    return '<div class="ring ' + (opts.className || "") + '" style="width:' + size + "px;height:" + size + "px;font-size:" + fs + 'px" role="img" aria-label="' + esc(opts.ariaLabel || (Math.round(v) + "%")) + '">' +
      '<svg viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<circle class="ring-track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
      '<circle class="ring-fill" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + dash.toFixed(2) + '" transform="rotate(-90 ' + size / 2 + " " + size / 2 + ')"/>' +
      '</svg><div class="ring-center"><strong>' + esc(display) + "</strong>" + (opts.label ? "<span>" + esc(opts.label) + "</span>" : "") + "</div></div>";
  }

  function meterRow(label, valueText, pct, colorClass) {
    const v = clampPct(pct);
    return '<div class="meter-row"><div class="meter-head"><span>' + esc(label) + "</span><strong>" + esc(valueText) + '</strong></div><div class="progress progress-sm ' + (colorClass || "") + '"><div class="progress-bar" style="width:' + v + '%"></div></div></div>';
  }

  function issueLabel(type) {
    return {
      "missing-line": "Missing line", "extra-line": "Extra line", "indent": "Indentation", "order": "Line order",
      "value": "Wrong value", "word": "Wrong word", "command": "Wrong command", "name": "Wrong name",
      "string": "Text / quotes", "case": "Capitalization", "symbol": "Punctuation", "syntax": "Syntax", "empty": "Empty"
    }[type] || "Check";
  }

  function issueList(issues) {
    if (!issues || !issues.length) return "";
    return '<div class="issue-list">' + issues.map(function (it) {
      return '<div class="issue-item type-' + esc(it.type || "syntax") + '"><span class="issue-tag">' + esc(issueLabel(it.type)) + "</span><span>" + esc(it.message) + "</span></div>";
    }).join("") + "</div>";
  }

  /* ------------------------------ Code editor ------------------------------ */
  function gutterText(count) {
    const arr = [];
    for (let i = 1; i <= Math.max(1, count); i++) arr.push(i);
    return arr.join("\n");
  }

  function editorHTML(id, opts) {
    opts = opts || {};
    const value = opts.value || "";
    const lines = value ? value.split("\n").length : 1;
    return '<div class="code-editor ' + (opts.className || "") + '" data-editor="' + esc(id) + '">' +
      '<div class="code-editor-bar"><span class="live-dot">' + esc(opts.title || "main.py") + '</span><span>Tab = 4 spaces</span></div>' +
      '<div class="code-editor-inner"><pre class="editor-gutter" aria-hidden="true">' + gutterText(lines) + "</pre>" +
      '<textarea class="editor-textarea" id="' + esc(id) + '" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="' + esc(opts.ariaLabel || "Code editor") + '" placeholder="' + esc(opts.placeholder || "Write your Python code here...") + '">' + esc(value) + "</textarea></div></div>";
  }

  function bindEditor(root, id, opts) {
    opts = opts || {};
    const ta = typeof id === "string" ? root.querySelector("#" + id) : id;
    if (!ta) return null;
    const editorEl = ta.closest(".code-editor");
    const gutter = editorEl ? editorEl.querySelector(".editor-gutter") : null;

    function updateGutter() {
      if (!gutter) return;
      gutter.textContent = gutterText(ta.value.split("\n").length);
    }
    function notify() {
      updateGutter();
      if (opts.onInput) opts.onInput(ta.value);
    }
    function insertText(text) {
      const start = ta.selectionStart, end = ta.selectionEnd;
      ta.value = ta.value.slice(0, start) + text + ta.value.slice(end);
      ta.selectionStart = ta.selectionEnd = start + text.length;
      notify();
    }

    ta.addEventListener("input", notify);
    ta.addEventListener("keydown", function (e) {
      if (opts.onKeydown) {
        const handled = opts.onKeydown(e, ta);
        if (handled) return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        if (e.shiftKey) {
          /* Outdent current line by up to 4 spaces */
          const start = ta.selectionStart;
          const before = ta.value.slice(0, start);
          const lineStart = before.lastIndexOf("\n") + 1;
          const line = ta.value.slice(lineStart, ta.value.indexOf("\n", lineStart) === -1 ? ta.value.length : ta.value.indexOf("\n", lineStart));
          const lead = line.match(/^ */)[0].length;
          const remove = Math.min(4, lead);
          if (remove > 0) {
            ta.value = ta.value.slice(0, lineStart) + ta.value.slice(lineStart + remove);
            ta.selectionStart = ta.selectionEnd = Math.max(lineStart, start - remove);
            notify();
          }
        } else {
          insertText("    ");
        }
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const start = ta.selectionStart, end = ta.selectionEnd;
        const before = ta.value.slice(0, start);
        const lineStart = before.lastIndexOf("\n") + 1;
        const currentLine = before.slice(lineStart);
        const indentMatch = currentLine.match(/^[ \t]*/);
        let indent = indentMatch ? indentMatch[0] : "";
        if (/:\s*$/.test(currentLine)) indent += "    ";
        const insertion = "\n" + indent;
        ta.value = ta.value.slice(0, start) + insertion + ta.value.slice(end);
        ta.selectionStart = ta.selectionEnd = start + insertion.length;
        notify();
      }
    });
    updateGutter();
    return {
      textarea: ta,
      getValue: function () { return ta.value; },
      setValue: function (v) { ta.value = v; notify(); },
      focus: function () { ta.focus(); },
      refresh: updateGutter
    };
  }

  /* ------------------------------- Modal / toast --------------------------- */
  const modalRoot = document.getElementById("modal-root");
  let activeModal = null;

  function openModal(opts) {
    opts = opts || {};
    let html = '<div class="modal ' + (opts.wide ? "modal-wide " : "") + (opts.modalClass || "") + '" role="dialog" aria-modal="true" aria-labelledby="modal-title">';
    html += '<div class="modal-head">';
    if (opts.icon) html += '<div class="modal-icon ' + (opts.iconTone || "") + '">' + icon(opts.icon, 22) + "</div>";
    html += '<div class="modal-head-text"><h3 class="modal-title" id="modal-title">' + esc(opts.title || "") + "</h3>" + (opts.subtitle ? '<p class="modal-sub">' + esc(opts.subtitle) + "</p>" : "") + "</div>";
    if (opts.dismissible !== false) html += '<button type="button" class="icon-btn modal-close" data-close-modal aria-label="Close dialog">' + icon("x", 18) + "</button>";
    html += "</div>";
    if (opts.bodyHtml) html += '<div class="modal-body">' + opts.bodyHtml + "</div>";
    if (opts.footerHtml) html += '<div class="modal-actions">' + opts.footerHtml + "</div>";
    html += "</div>";
    modalRoot.innerHTML = html;
    modalRoot.classList.add("open");
    modalRoot.setAttribute("aria-hidden", "false");
    activeModal = { opts: opts, el: modalRoot.firstElementChild };
    const modalEl = modalRoot.firstElementChild;
    const autofocus = modalEl.querySelector("[data-autofocus]");
    if (autofocus) setTimeout(function () { try { autofocus.focus(); } catch (e) {} }, 40);
    else {
      const firstFocusable = modalEl.querySelector("button, input, textarea, select, a");
      if (firstFocusable) setTimeout(function () { try { firstFocusable.focus(); } catch (e) {} }, 40);
    }
    if (opts.onMount) opts.onMount(modalEl);
  }

  function closeModal() {
    if (!activeModal && !modalRoot.classList.contains("open")) return;
    const prev = activeModal;
    activeModal = null;
    modalRoot.classList.remove("open");
    modalRoot.setAttribute("aria-hidden", "true");
    modalRoot.innerHTML = "";
    if (prev && prev.opts && prev.opts.onClose) {
      try { prev.opts.onClose(); } catch (e) { console.error(e); }
    }
  }

  function confirmDialog(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      let settled = false;
      function done(val) {
        if (settled) return;
        settled = true;
        closeModal();
        resolve(val);
      }
      openModal({
        title: opts.title || "Are you sure?",
        subtitle: opts.subtitle || "",
        icon: opts.icon || "alert",
        iconTone: opts.danger ? "danger" : "warning",
        bodyHtml: "<p>" + (opts.messageHtml || esc(opts.message || "")) + "</p>",
        footerHtml: '<button type="button" class="btn btn-secondary" data-confirm-no>' + esc(opts.cancelLabel || "Cancel") + '</button><button type="button" class="btn ' + (opts.danger ? "btn-danger-solid" : "btn-primary") + '" data-confirm-yes data-autofocus>' + esc(opts.confirmLabel || "Confirm") + "</button>",
        onMount: function (modalEl) {
          modalEl.querySelector("[data-confirm-no]").addEventListener("click", function () { done(false); });
          modalEl.querySelector("[data-confirm-yes]").addEventListener("click", function () { done(true); });
        },
        onClose: function () { if (!settled) { settled = true; resolve(false); } }
      });
    });
  }

  function toast(message, type, timeout) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    while (root.children.length >= 3) root.removeChild(root.firstElementChild);
    const el = document.createElement("div");
    el.className = "toast " + (type || "info");
    const ic = type === "success" ? "check-circle" : type === "error" ? "alert" : "info";
    el.innerHTML = icon(ic, 17) + "<span>" + esc(message) + "</span>";
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add("leaving");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
    }, timeout || 3000);
  }

  /* ------------------------- Readiness / DOM helpers ----------------------- */
  function readinessChipClass(readiness) {
    if (readiness === "Exam Ready") return "chip-success";
    if (readiness === "Strong Preparation") return "chip-primary";
    if (readiness === "Getting Exam-Ready") return "chip-info";
    if (readiness === "Building Foundations") return "chip-warning";
    return "chip-muted";
  }

  function topicName(key) {
    return { tf: "True / False", complete: "Complete the sentence", match: "Matching", code: "Worksheet code lines" }[key] || key;
  }

  function statCard(opts) {
    return '<div class="stat-card"><div class="stat-top"><div class="stat-icon ' + (opts.tone || "") + '">' + icon(opts.icon || "chart", 19) + "</div>" + (opts.chip || "") + '</div><div class="stat-value">' + opts.value + '</div><div class="stat-label">' + esc(opts.label) + '</div>' + (opts.foot ? '<div class="stat-foot">' + opts.foot + "</div>" : "") + "</div>";
  }

  /* --------------------------- Sidebar / shell ----------------------------- */
  function updateSideMeta(state, metrics) {
    const pctEl = document.getElementById("side-overall-pct");
    const barEl = document.getElementById("side-overall-bar");
    const noteEl = document.getElementById("side-overall-note");
    if (pctEl) pctEl.textContent = metrics.overall + "%";
    if (barEl) barEl.style.width = metrics.overall + "%";
    if (noteEl) noteEl.textContent = metrics.recommendation ? metrics.recommendation.cta + " · " + metrics.readiness : metrics.readiness;
    const storageNote = document.getElementById("storage-note-text");
    if (storageNote && !Progress.storageAvailable) {
      storageNote.textContent = "Local storage unavailable — progress will not persist after closing.";
    }
  }

  function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("show");
    document.getElementById("menu-btn").setAttribute("aria-expanded", "true");
  }
  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("show");
    document.getElementById("menu-btn").setAttribute("aria-expanded", "false");
  }

  /* ------------------------------- Routing --------------------------------- */
  let lastHash = null;
  let ignoreNextHash = false;
  let currentRoute = null;

  function parseHash() {
    let h = location.hash || "";
    if (h.charAt(0) === "#") h = h.slice(1);
    if (h.charAt(0) === "/") h = h.slice(1);
    const qIndex = h.indexOf("?");
    const routeName = (qIndex >= 0 ? h.slice(0, qIndex) : h).trim() || "dashboard";
    const params = {};
    if (qIndex >= 0) {
      try {
        new URLSearchParams(h.slice(qIndex + 1)).forEach(function (v, k) { params[k] = v; });
      } catch (e) { /* ignore */ }
    }
    return { route: routeName, params: params };
  }

  function buildHash(route, params) {
    const qs = [];
    if (params) {
      Object.keys(params).forEach(function (k) {
        const v = params[k];
        if (v !== undefined && v !== null && v !== "") qs.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(v)));
      });
    }
    return "#/" + route + (qs.length ? "?" + qs.join("&") : "");
  }

  const ROUTE_META = {
    "dashboard": { title: "Dashboard" },
    "worksheet-study": { title: "Worksheet Study" },
    "worksheet-solve": { title: "Worksheet Solve" },
    "practical-learning": { title: "Practical Code Learning" },
    "practical-practice": { title: "Practical Code Practice" },
    "final-exam": { title: "Final Exam Simulator" },
    "progress": { title: "My Progress" }
  };

  function renderRoute(route, params) {
    const view = document.getElementById("view");
    const heading = document.getElementById("topbar-heading");
    if (!ROUTE_META[route]) { route = "dashboard"; params = {}; }
    if (currentRoute && currentRoute !== route && Views[currentRoute] && typeof Views[currentRoute].onLeave === "function") {
      try { Views[currentRoute].onLeave(); } catch (e) { console.error(e); }
    }
    currentRoute = route;
    heading.textContent = ROUTE_META[route].title;
    document.title = ROUTE_META[route].title + " — G12 CS Final Prep";
    document.querySelectorAll(".nav-link").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-route") === route);
    });
    view.innerHTML = "";
    window.scrollTo(0, 0);
    try {
      if (route === "dashboard") renderDashboard(view, params);
      else if (route === "progress") renderProgress(view, params);
      else if (route === "worksheet-study") Views.worksheetStudy.render(view, params);
      else if (route === "worksheet-solve") Views.worksheetSolve.render(view, params);
      else if (route === "practical-learning") Views.practicalLearning.render(view, params);
      else if (route === "practical-practice") Views.codeChallenge.render(view, params);
      else if (route === "final-exam") Views.exam.render(view, params);
    } catch (err) {
      console.error("Render error on route " + route + ":", err);
      view.innerHTML = '<div class="empty-state"><div class="empty-icon">' + icon("alert", 26) + "</div><h3>Something went wrong while opening this section</h3><p>" + esc(err.message || String(err)) + '</p><button class="btn btn-primary" data-goto="dashboard">Back to Dashboard</button></div>';
    }
    view.focus({ preventScroll: true });
  }

  function handleHashChange() {
    if (ignoreNextHash) { ignoreNextHash = false; return; }
    const parsed = parseHash();
    const examActive = Views.exam && typeof Views.exam.isActive === "function" && Views.exam.isActive();
    if (examActive && parsed.route !== "final-exam") {
      confirmDialog({
        title: "Leave the exam?",
        message: "An exam attempt is in progress. If you leave now, your answers and the timer for this attempt will be lost.",
        confirmLabel: "Leave exam",
        cancelLabel: "Stay in exam",
        icon: "alert",
        danger: true
      }).then(function (ok) {
        if (!ok) {
          ignoreNextHash = true;
          location.hash = lastHash || "#/final-exam";
          return;
        }
        Views.exam.abortActive();
        lastHash = location.hash;
        const p = parseHash();
        renderRoute(ROUTE_META[p.route] ? p.route : "dashboard", p.params);
      });
      return;
    }
    lastHash = location.hash;
    renderRoute(ROUTE_META[parsed.route] ? parsed.route : "dashboard", parsed.params);
    closeSidebar();
  }

  async function navigate(route, params) {
    params = params || {};
    const hash = buildHash(route, params);
    const examActive = Views.exam && typeof Views.exam.isActive === "function" && Views.exam.isActive();
    if (examActive) {
      const targetIsExam = route === "final-exam" && currentRoute === "final-exam";
      if (!targetIsExam) {
        const ok = await confirmDialog({
          title: "Leave the exam?",
          message: "An exam attempt is in progress. If you leave now, your answers and the timer for this attempt will be lost.",
          confirmLabel: "Leave exam",
          cancelLabel: "Stay in exam",
          icon: "alert",
          danger: true
        });
        if (!ok) return;
        Views.exam.abortActive();
      }
    }
    closeSidebar();
    if (location.hash === hash) {
      handleHashChange();
    } else if (location.hash === "" && hash === "#/dashboard") {
      lastHash = "#/dashboard";
      renderRoute("dashboard", params);
    } else {
      location.hash = hash;
    }
  }

  /* ------------------------------- Dashboard ------------------------------- */
  function renderDashboard(container) {
    const state = Progress.getState();
    const m = Progress.getMetrics();
    const rec = m.recommendation;

    const checks = [
      { ok: m.learnedCount === m.totalWorksheet, text: "Worksheet studied (" + m.learnedCount + "/" + m.totalWorksheet + ")" },
      { ok: m.masteredCount === m.totalWorksheet, text: "Worksheet mastered in solve mode (" + m.masteredCount + "/" + m.totalWorksheet + ")" },
      { ok: m.stage1.complete, text: "Codes 1–4 studied & reproduced (" + m.stage1.learned + "/4, " + m.stage1.passed + "/4)" },
      { ok: m.stage2.complete, text: "Codes 5–9 studied & reproduced (" + m.stage2.learned + "/5, " + m.stage2.passed + "/5)" },
      { ok: m.examsAttempted === 3, text: "All 3 exam models attempted (" + m.examsAttempted + "/3)" }
    ];

    const examMini = questionBank.examModels.map(function (model) {
      const ex = state.exams[model.id];
      const attempted = ex && ex.attempts > 0;
      return '<a href="#/final-exam" class="flex items-center justify-between gap-10" style="padding:10px 0;border-bottom:1px solid rgba(148,163,184,.08)">' +
        '<span class="flex items-center gap-8" style="min-width:0"><span class="chip chip-muted" style="padding:3px 7px;font-size:10px">M' + model.modelNumber + '</span><span style="font-size:13px;font-weight:700;color:var(--text-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(model.name) + "</span></span>" +
        '<span class="chip ' + (attempted ? (ex.bestPct >= 75 ? "chip-success" : "chip-warning") : "chip-muted") + '">' + (attempted ? Math.round(ex.bestPct) + "%" : "Not tried") + "</span></a>";
    }).join("");

    const quick = [
      { route: "worksheet-study", icon: "book", cls: "", title: "Worksheet Study", text: "Learn every Worksheet 2 question with the original answer, a simple explanation and a memory tip.", pct: m.studyPct, meta: Math.round(m.studyPct) + "% learned" },
      { route: "worksheet-solve", icon: "edit", cls: "p1", title: "Worksheet Solve", text: "Answer the same worksheet independently: True/False, complete, write code and matching.", pct: m.solvePct, meta: m.masteredCount + "/" + m.totalWorksheet + " mastered" },
      { route: "practical-learning", icon: "code", cls: "p2", title: "Practical Code Learning", text: "Understand all 9 practical codes line by line, with the exact code from the revision PDF.", pct: m.practicalLearnPct, meta: m.codesLearned + "/9 codes studied" },
      { route: "practical-practice", icon: "keyboard", cls: "p3", title: "Practical Code Practice", text: "Reproduce each of the 9 codes from memory and get detailed corrections for every mistake.", pct: m.practicalPassPct, meta: m.codesPassed + "/9 reproduced" },
      { route: "final-exam", icon: "clipboard", cls: "p4", title: "Final Exam Simulator", text: "Three full exam models in your teacher's format, with a 60-minute timer, navigator and full review.", pct: m.examAvgPct, meta: m.examsAttempted + "/3 models attempted" },
      { route: "progress", icon: "chart", cls: "p5", title: "My Progress", text: "See your strongest and weakest areas, exam history and exactly what to revise next.", pct: m.overall, meta: m.overall + "% overall" }
    ].map(function (q) {
      return '<a href="#/' + q.route + '" class="quick-card card card-hover"><span class="quick-icon ' + q.cls + '">' + icon(q.icon, 21) + '</span><h4>' + esc(q.title) + '</h4><p>' + esc(q.text) + '</p><div class="quick-meta"><span>' + esc(q.meta) + '</span><span class="meta-bar"><span style="width:' + clampPct(q.pct) + '%"></span></span>' + icon("chevron-right", 15) + "</div></a>";
    }).join("");

    container.innerHTML =
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<span class="eyebrow">' + icon("sparkles", 14) + " G12 Computer Science · Final Exam Prep</span>" +
          '<h2>Welcome back, <span class="gradient-text">future graduate.</span></h2>' +
          "<p>Everything here is built from your teacher's actual materials: Worksheet 2 with answers, the G 12 Practical Revision (all 9 codes), and the exam style of your old chapter test. Study, practise, then sit three realistic exam models.</p>" +
          '<div class="hero-actions"><button type="button" class="btn btn-primary btn-lg" data-continue>' + icon("play", 17) + " " + esc(rec.cta) + '</button><button type="button" class="btn btn-secondary btn-lg" data-goto="final-exam">' + icon("clipboard", 17) + " Open Exam Simulator</button></div>" +
        "</div>" +
        '<div class="hero-side">' + ring(m.overall, { size: 164, stroke: 13, label: "Prepared", ariaLabel: "Overall preparation " + m.overall + "%" }) +
          '<span class="chip chip-lg ' + readinessChipClass(m.readiness) + '">' + icon("target", 14) + " " + esc(m.readiness) + "</span>" +
          '<div class="hero-ring-caption">' + m.examsAttempted + " of 3 exam models attempted<br>" + m.codesPassed + " of 9 practical codes mastered</div>" +
        "</div>" +
      "</section>" +
      '<div class="stat-grid">' +
        statCard({ icon: "target", value: m.overall + "<small>%</small>", label: "Overall preparation", chip: '<span class="chip ' + readinessChipClass(m.readiness) + '">' + esc(m.readiness) + "</span>", foot: '<div class="progress progress-sm"><div class="progress-bar" style="width:' + m.overall + '%"></div></div>' }) +
        statCard({ icon: "book", tone: "green", value: m.masteredCount + "<small> / " + m.totalWorksheet + "</small>", label: "Correct worksheet answers", chip: '<span class="chip chip-muted">' + m.answeredCount + " answered</span>", foot: '<div class="progress progress-sm progress-green"><div class="progress-bar" style="width:' + m.solvePct + '%"></div></div>' }) +
        statCard({ icon: "code", tone: "sky", value: m.codesPassed + "<small> / " + m.totalCodes + "</small>", label: "Practical codes mastered", chip: '<span class="chip ' + (m.stage2Unlocked ? "chip-success" : "chip-warning") + '">' + (m.stage2Unlocked ? "Stage 2 unlocked" : "Stage 2 locked") + "</span>", foot: '<div class="progress progress-sm progress-sky"><div class="progress-bar" style="width:' + m.practicalPassPct + '%"></div></div>' }) +
        statCard({ icon: "clipboard", tone: "amber", value: Math.round(m.examAvgPct) + "<small>%</small>", label: "Exam average (best per model)", chip: '<span class="chip chip-muted">' + m.examsAttempted + "/3 tried</span>", foot: '<div class="progress progress-sm progress-amber"><div class="progress-bar" style="width:' + m.examAvgPct + '%"></div></div>' }) +
      "</div>" +
      '<div class="section-head"><div><h2 class="section-title">' + icon("layers", 18) + ' Your preparation</h2><p class="section-sub">Five parts make up your overall preparation score.</p></div></div>' +
      '<div class="dash-grid">' +
        '<div class="dash-col">' +
          '<div class="next-step-card"><span class="eyebrow">' + icon("compass", 14) + ' Recommended next step</span><h3 class="next-step-title">' + esc(rec.title) + "</h3><p>" + esc(rec.reason) + '</p><div class="flex flex-wrap gap-8"><button type="button" class="btn btn-primary" data-continue>' + icon("arrow-right", 16) + " " + esc(rec.cta) + '</button><button type="button" class="btn btn-ghost" data-goto="progress">View My Progress</button></div></div>' +
          '<div class="card card-pad"><h3 class="section-title" style="margin-bottom:16px">' + icon("chart", 18) + ' Preparation breakdown</h3><div class="meter-list">' +
            meterRow("Worksheet Study · 15%", m.learnedCount + "/" + m.totalWorksheet + " learned · " + Math.round(m.studyPct) + "%", m.studyPct, "") +
            meterRow("Worksheet Solve · 20%", m.masteredCount + "/" + m.totalWorksheet + " mastered · " + Math.round(m.solvePct) + "%", m.solvePct, "progress-green") +
            meterRow("Practical Learning · 15%", m.codesLearned + "/9 codes studied · " + Math.round(m.practicalLearnPct) + "%", m.practicalLearnPct, "progress-sky") +
            meterRow("Practical Code Writing · 25%", m.codesPassed + "/9 codes reproduced · " + Math.round(m.practicalPassPct) + "%", m.practicalPassPct, "") +
            meterRow("Exam Performance · 25%", Math.round(m.examAvgPct) + "% average of best scores", m.examAvgPct, "progress-amber") +
          "</div></div>" +
        "</div>" +
        '<div class="dash-col">' +
          '<div class="card card-pad"><h3 class="section-title" style="margin-bottom:12px">' + icon("shield", 18) + ' Readiness checklist</h3><ul class="check-list ' + (m.overall >= 90 ? "green" : "") + '">' +
            checks.map(function (c) { return "<li>" + icon(c.ok ? "check-circle" : "circle", 17) + "<span>" + esc(c.text) + "</span></li>"; }).join("") +
          "</ul></div>" +
          '<div class="card card-pad"><div class="flex items-center justify-between gap-10 mb-8"><h3 class="section-title" style="margin:0">' + icon("clipboard", 18) + ' Exam models</h3><span class="chip chip-muted">' + m.examsAttempted + "/3 attempted</span></div>" + examMini +
          '<button type="button" class="btn btn-secondary btn-sm w-full mt-12" data-goto="final-exam">' + icon("arrow-right", 15) + " Open Final Exam Simulator</button></div>" +
          '<div class="card card-pad"><h3 class="section-title" style="margin-bottom:8px">' + icon("rotate-ccw", 18) + ' Reset progress</h3><p class="small muted" style="margin-bottom:12px">Want to start fresh? This clears all study, solve, practical and exam progress saved on this device.</p><button type="button" class="btn btn-danger btn-sm" data-reset-progress>' + icon("trash", 15) + " Reset all progress</button></div>" +
        "</div>" +
      "</div>" +
      '<div class="section-head"><div><h2 class="section-title">' + icon("grid", 18) + ' Quick access</h2><p class="section-sub">Jump straight to any section of your preparation.</p></div></div>' +
      '<div class="quick-grid">' + quick + "</div>";

    const continueBtn = container.querySelectorAll("[data-continue]");
    continueBtn.forEach(function (btn) {
      btn.addEventListener("click", function () { navigate(rec.route, rec.params || {}); });
    });
    container.querySelectorAll("[data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () { navigate(btn.getAttribute("data-goto")); });
    });
    container.querySelectorAll("[data-reset-progress]").forEach(function (btn) {
      btn.addEventListener("click", confirmResetProgress);
    });
  }

  async function confirmResetProgress() {
    const ok = await confirmDialog({
      title: "Reset all progress?",
      message: "This will erase every studied question, solved answer, practical code result, exam score and all saved progress on this device. This action cannot be undone.",
      confirmLabel: "Reset everything",
      cancelLabel: "Keep my progress",
      icon: "trash",
      danger: true
    });
    if (!ok) return;
    Progress.reset();
    ["exam", "worksheetSolve", "worksheetStudy", "codeChallenge", "practicalLearning"].forEach(function (key) {
      if (Views[key] && typeof Views[key].resetLocalState === "function") {
        try { Views[key].resetLocalState(); } catch (e) { console.error(e); }
      }
    });
    toast("All progress has been reset. You are starting fresh.", "success");
    handleHashChange();
  }

  /* ------------------------------ My Progress ------------------------------ */
  function renderProgress(container) {
    const state = Progress.getState();
    const m = Progress.getMetrics();
    const rec = m.recommendation;

    /* Category breakdown for study */
    const catMeta = [
      { key: "tf", label: "True / False", total: 10 },
      { key: "complete", label: "Complete the sentence", total: 7 },
      { key: "code", label: "Write a line of code", total: 4 },
      { key: "match", label: "Matching pairs", total: 5 }
    ];
    const catRows = catMeta.map(function (c) {
      const items = questionBank.worksheet.filter(function (q) { return q.category === c.key; });
      const learned = items.filter(function (q) { return Progress.isLearned(q.id); }).length;
      return meterRow(c.label, learned + " / " + items.length + " learned", (learned / items.length) * 100, "");
    }).join("");

    /* Incorrect worksheet items (latest attempt wrong) */
    const wrongWs = questionBank.worksheet.filter(function (q) {
      const it = state.solve.items[q.id];
      return it && it.lastCorrect === false;
    });
    const wrongList = wrongWs.length
      ? '<div class="mt-12"><div class="tiny muted strong" style="letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px">Needs another try (' + wrongWs.length + ")</div>" + wrongWs.slice(0, 5).map(function (q) {
          return '<div class="flex items-start gap-8" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,.07);font-size:12.5px;color:var(--text-2)">' + icon("alert", 14) + '<span style="flex:1;min-width:0">' + esc(q.prompt.length > 90 ? q.prompt.slice(0, 90) + "…" : q.prompt) + "</span></div>";
        }).join("") + (wrongWs.length > 5 ? '<div class="tiny muted mt-8">+ ' + (wrongWs.length - 5) + " more</div>" : "") + "</div>"
      : '<p class="small muted mt-12 mb-0">No incorrect worksheet answers waiting for review.</p>';

    const lastSession = state.solve.sessions.length ? state.solve.sessions[state.solve.sessions.length - 1] : null;

    /* Practical code rows */
    function codeRows(stage) {
      return m.codeStats.filter(function (c) { return c.stage === stage; }).map(function (c) {
        const code = questionBank.practicalCodes.find(function (x) { return x.id === c.id; });
        let statusChip;
        if (c.passed) statusChip = '<span class="chip chip-success">' + icon("check", 12) + " Mastered</span>";
        else if (c.attempts > 0) statusChip = '<span class="chip chip-warning">Needs practice · ' + c.attempts + " attempt" + (c.attempts === 1 ? "" : "s") + "</span>";
        else statusChip = '<span class="chip chip-muted">Not attempted</span>';
        return '<div class="code-progress-row"><span class="idx">' + c.index + '</span><div class="title">' + esc(code.title) + "<small>" + esc(code.programLabel) + (c.examWrong ? " · missed in an exam" : "") + '</small></div><span class="chip ' + (c.learned ? "chip-info" : "chip-muted") + '">' + (c.learned ? "Studied" : "Not studied") + "</span>" + statusChip + "</div>";
      }).join("");
    }

    /* Exam rows */
    const examRows = questionBank.examModels.map(function (model) {
      const ex = state.exams[model.id] || {};
      const attempted = ex.attempts > 0;
      const mix = questionBank.getSourceMix(model);
      const bestPct = attempted && typeof ex.bestPct === "number" ? Math.round(ex.bestPct) : null;
      return "<tr><td><strong>Model " + model.modelNumber + " — " + esc(model.name) + '</strong><div class="tiny muted">' + esc(model.focus.join(" · ")) + "</div></td>" +
        '<td class="num">' + (ex.attempts || 0) + "</td>" +
        '<td class="num">' + (attempted ? ex.bestScore + " / " + model.totalMarks : "—") + "</td>" +
        '<td class="num">' + (bestPct != null ? '<span class="chip ' + (bestPct >= 75 ? "chip-success" : bestPct >= 50 ? "chip-warning" : "chip-danger") + '">' + bestPct + "%</span>" : '<span class="chip chip-muted">—</span>') + "</td>" +
        '<td class="num tiny">' + (attempted ? fmtDate(ex.bestAt) : "—") + "</td>" +
        '<td><div class="flex flex-wrap gap-6">' +
          '<button type="button" class="btn btn-primary btn-sm" data-exam-start="' + model.id + '">' + icon("play", 13) + " " + (attempted ? "Retake" : "Start") + "</button>" +
          (attempted ? '<button type="button" class="btn btn-secondary btn-sm" data-exam-review="' + model.id + '">Review</button>' : "") +
        "</div></td></tr>";
    }).join("");

    /* Theory topics */
    const topicRows = m.topics.map(function (t) {
      if (!t.total) return meterRow(t.label, "Not attempted yet", 0, "");
      const col = t.pct >= 80 ? "progress-green" : t.pct >= 50 ? "progress-amber" : "progress-rose";
      return meterRow(t.label, t.correct + "/" + t.total + " · " + t.pct + "%", t.pct, col);
    }).join("");

    /* Weak practical codes */
    const weakCodes = m.weakCodes;
    const weakCodeHtml = weakCodes.length
      ? weakCodes.slice(0, 4).map(function (c) {
          const reason = c.status === "weak"
            ? "Writing challenge attempts: " + c.attempts + (c.examWrong ? " · missed in " + c.examWrong + " exam question" + (c.examWrong === 1 ? "" : "s") : "")
            : (c.learned ? "Studied, but not reproduced yet" : "Not studied yet");
          return '<div class="flex items-center justify-between gap-10" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,.07)"><div style="min-width:0"><div style="font-size:13px;font-weight:700;color:var(--text-2)">Code ' + c.index + " · " + esc(c.title) + '</div><div class="tiny muted">' + esc(reason) + '</div></div><span class="chip ' + (c.status === "weak" ? "chip-warning" : "chip-muted") + '">' + (c.status === "weak" ? "Weak" : "Not started") + "</span></div>";
        }).join("")
      : '<p class="small muted mb-0">All 9 practical codes are reproduced correctly. Nothing weak here!</p>';

    const weakTheoryText = m.weakestTheory
      ? esc(m.weakestTheory.label) + " (" + m.weakestTheory.pct + "% accuracy)"
      : "Not enough attempts yet";

    const html = `
      <div class="page-head">
        <div><span class="eyebrow">${icon("chart", 14)} Performance dashboard</span><h2 class="page-title">My Progress</h2><p class="page-sub">Every result is saved on this device with localStorage. See what is strong, what is weak, and what to revise next.</p></div>
        <button type="button" class="btn btn-danger" data-reset-progress>${icon("trash", 16)} Reset progress</button>
      </div>

      <div class="card card-pad mb-16" style="display:flex;flex-wrap:wrap;gap:24px;align-items:center">
        ${ring(m.overall, { size: 132, stroke: 11, label: "Overall", ariaLabel: "Overall preparation " + m.overall + "%" })}
        <div class="flex-1" style="min-width:230px">
          <div class="flex flex-wrap items-center gap-8 mb-8">
            <span class="chip chip-lg ${readinessChipClass(m.readiness)}">${icon("target", 14)} ${esc(m.readiness)}</span>
            <span class="chip chip-muted">${m.learnedCount}/${m.totalWorksheet} studied</span>
            <span class="chip chip-muted">${m.codesPassed}/9 codes mastered</span>
          </div>
          <h3 style="margin:0 0 5px;font-size:18px;font-weight:850">${esc(rec.title)}</h3>
          <p class="small muted" style="margin:0 0 12px">${esc(rec.reason)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-continue>${icon("arrow-right", 15)} ${esc(rec.cta)}</button>
        </div>
        <div class="summary-grid" style="margin:0;grid-template-columns:repeat(2,minmax(120px,1fr));min-width:250px;flex:1">
          <div class="summary-cell"><span>Worksheet study</span><strong>${Math.round(m.studyPct)}%</strong></div>
          <div class="summary-cell"><span>Worksheet solve</span><strong>${Math.round(m.solvePct)}%</strong></div>
          <div class="summary-cell"><span>Practical mastery</span><strong>${Math.round((m.practicalLearnPct + m.practicalPassPct) / 2)}%</strong></div>
          <div class="summary-cell"><span>Exam average</span><strong>${Math.round(m.examAvgPct)}%</strong></div>
        </div>
      </div>

      <div class="progress-grid">
        <div class="card card-pad">
          <div class="flex items-center justify-between gap-10 mb-12"><h3 class="section-title">${icon("book", 18)} Worksheet Study</h3><span class="chip chip-primary">${m.learnedCount}/${m.totalWorksheet} learned</span></div>
          <div class="meter-list mb-16">${catRows}</div>
          <div class="flex flex-wrap gap-8"><button type="button" class="btn btn-secondary btn-sm" data-goto="worksheet-study">Open Study Mode</button><span class="chip chip-warning">${icon("star", 12)} ${m.difficultCount} marked difficult</span></div>
        </div>

        <div class="card card-pad">
          <div class="flex items-center justify-between gap-10 mb-12"><h3 class="section-title">${icon("edit", 18)} Worksheet Solve</h3><span class="chip chip-success">${m.masteredCount}/${m.totalWorksheet} mastered</span></div>
          <div class="meter-list mb-12">
            ${meterRow("Mastered answers", m.masteredCount + "/" + m.totalWorksheet, m.solvePct, "progress-green")}
            ${meterRow("Last solve session", lastSession ? lastSession.score + "/" + lastSession.total + " · " + Math.round(lastSession.pct) + "% · " + fmtDate(lastSession.date) : "Not completed yet", lastSession ? lastSession.pct : 0, "progress-amber")}
          </div>
          <div class="flex flex-wrap gap-8 items-center">
            <span class="chip ${m.incorrectNow ? "chip-danger" : "chip-muted"}">${m.incorrectNow} incorrect on latest try</span>
            <span class="chip chip-muted">${m.answeredCount} answered at least once</span>
          </div>
          ${wrongList}
          <button type="button" class="btn btn-secondary btn-sm mt-12" data-goto="worksheet-solve">${icon("edit", 14)} Practice in Solve Mode</button>
        </div>

        <div class="card card-pad span-2">
          <div class="flex flex-wrap items-center justify-between gap-10 mb-12">
            <h3 class="section-title">${icon("code", 18)} Practical Codes — all 9</h3>
            <div class="flex flex-wrap gap-6">
              <span class="chip ${m.stage1.complete ? "chip-success" : "chip-warning"}">Stage 1: ${m.stage1.learned}/4 studied · ${m.stage1.passed}/4 reproduced</span>
              <span class="chip ${m.stage2.complete ? "chip-success" : m.stage2Unlocked ? "chip-info" : "chip-muted"}">${m.stage2Unlocked ? "Stage 2: " + m.stage2.learned + "/5 studied · " + m.stage2.passed + "/5 reproduced" : "Stage 2: locked"}</span>
            </div>
          </div>
          <div class="grid-2">
            <div><div class="code-list-group-label" style="padding-left:0">Stage One · Codes 1–4</div>${codeRows(1)}</div>
            <div><div class="code-list-group-label" style="padding-left:0">Stage Two · Codes 5–9 ${m.stage2Unlocked ? "" : '<span class="chip chip-warning" style="padding:2px 7px;font-size:9.5px">Locked</span>'}</div>${codeRows(2)}</div>
          </div>
          <div class="flex flex-wrap gap-8 mt-16">
            <button type="button" class="btn btn-secondary btn-sm" data-goto="practical-learning">${icon("code", 14)} Open Practical Learning</button>
            <button type="button" class="btn btn-primary btn-sm" data-goto="practical-practice">${icon("keyboard", 14)} Open Code Writing Practice</button>
          </div>
        </div>

        <div class="card card-pad span-2">
          <div class="flex flex-wrap items-center justify-between gap-10 mb-12"><h3 class="section-title">${icon("clipboard", 18)} Exam performance</h3><span class="chip chip-primary">Average of best scores: ${Math.round(m.examAvgPct)}%</span></div>
          <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Exam model</th><th>Attempts</th><th>Best score</th><th>Best %</th><th>Best date</th><th>Action</th></tr></thead><tbody>${examRows}</tbody></table></div>
          <p class="tiny muted mt-12 mb-0">Each model is out of 50 marks (True/False 5 + Complete 10 + Matching 5 + Coding 30). Best score is kept when you retake a model.</p>
        </div>

        <div class="card card-pad">
          <h3 class="section-title mb-12">${icon("target", 18)} Theory accuracy by topic</h3>
          <div class="meter-list">${topicRows}</div>
          <p class="tiny muted mt-12 mb-0">Combines your latest worksheet solve answers with the latest official attempt of each exam model.</p>
        </div>

        <div class="card card-pad">
          <h3 class="section-title mb-12">${icon("alert", 18)} Weak areas &amp; next revision</h3>
          <div class="flex flex-wrap gap-8 mb-12"><span class="chip chip-warning">Weakest theory: ${esc(weakTheoryText)}</span></div>
          <div class="tiny muted strong" style="letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px">Weakest practical codes</div>
          ${weakCodeHtml}
          <div class="callout callout-info mt-12">${icon("compass", 17)}<div><p class="callout-title">${esc(rec.title)}</p><p>${esc(rec.reason)}</p><button type="button" class="btn btn-primary btn-sm mt-8" data-continue>${icon("arrow-right", 14)} ${esc(rec.cta)}</button></div></div>
        </div>
      </div>`;
    container.innerHTML = html;

    container.querySelectorAll("[data-continue]").forEach(function (btn) {
      btn.addEventListener("click", function () { navigate(rec.route, rec.params || {}); });
    });
    container.querySelectorAll("[data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () { navigate(btn.getAttribute("data-goto")); });
    });
    container.querySelectorAll("[data-reset-progress]").forEach(function (btn) {
      btn.addEventListener("click", confirmResetProgress);
    });
    container.querySelectorAll("[data-exam-start]").forEach(function (btn) {
      btn.addEventListener("click", function () { navigate("final-exam", { model: btn.getAttribute("data-exam-start"), action: "start" }); });
    });
    container.querySelectorAll("[data-exam-review]").forEach(function (btn) {
      btn.addEventListener("click", function () { navigate("final-exam", { model: btn.getAttribute("data-exam-review"), action: "review" }); });
    });
  }

  /* ------------------------------ Global events ---------------------------- */
  function bindGlobalEvents() {
    document.getElementById("menu-btn").addEventListener("click", openSidebar);
    document.getElementById("sidebar-close").addEventListener("click", closeSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);

    /* All internal hash links go through navigate() so the exam guard works. */
    document.addEventListener("click", function (e) {
      const link = e.target.closest ? e.target.closest('a[href^="#/"]') : null;
      if (link) {
        e.preventDefault();
        let raw = link.getAttribute("href").slice(2);
        const qIndex = raw.indexOf("?");
        const route = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
        const params = {};
        if (qIndex >= 0) {
          try { new URLSearchParams(raw.slice(qIndex + 1)).forEach(function (v, k) { params[k] = v; }); } catch (err) {}
        }
        navigate(route, params);
        return;
      }
      const copyBtn = e.target.closest ? e.target.closest("[data-copy-code]") : null;
      if (copyBtn) {
        const block = copyBtn.closest(".code-block");
        const rawEl = block ? block.querySelector(".raw-code") : null;
        if (rawEl) {
          copyText(rawEl.textContent).then(function (ok) {
            if (ok) {
              copyBtn.classList.add("copied");
              const span = copyBtn.querySelector("span");
              const old = span ? span.textContent : "Copy";
              if (span) span.textContent = "Copied!";
              toast("Code copied to clipboard.", "success", 1800);
              setTimeout(function () { copyBtn.classList.remove("copied"); if (span) span.textContent = old; }, 1600);
            } else toast("Could not copy automatically. Select the code and copy it manually.", "error");
          });
        }
        return;
      }
      const gotoBtn = e.target.closest ? e.target.closest("[data-goto]") : null;
      if (gotoBtn) {
        navigate(gotoBtn.getAttribute("data-goto"));
        return;
      }
      if (e.target.closest && e.target.closest("[data-close-modal]")) closeModal();
      if (e.target === modalRoot) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (modalRoot.classList.contains("open")) { closeModal(); return; }
        if (document.getElementById("sidebar").classList.contains("open")) closeSidebar();
      }
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea" && !modalRoot.classList.contains("open")) {
        /* Quick focus on sidebar? reserved */
      }
    });

    window.addEventListener("hashchange", handleHashChange);
  }

  function init() {
    if (typeof Progress !== "undefined") {
      Progress.subscribe(function (state, metrics) { updateSideMeta(state, metrics); });
      updateSideMeta(Progress.getState(), Progress.getMetrics());
    }
    bindGlobalEvents();
    const parsed = parseHash();
    if (!location.hash) {
      history.replaceState(null, "", "#/dashboard");
      lastHash = "#/dashboard";
      renderRoute("dashboard", {});
    } else {
      lastHash = location.hash;
      renderRoute(ROUTE_META[parsed.route] ? parsed.route : "dashboard", parsed.params);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  return {
    icon: icon,
    esc: esc,
    shuffle: shuffle,
    clampPct: clampPct,
    fmtDate: fmtDate,
    fmtDateTime: fmtDateTime,
    canonAnswer: canonAnswer,
    checkTextAnswer: checkTextAnswer,
    highlightLine: highlightLine,
    codeBlock: codeBlock,
    copyText: copyText,
    ring: ring,
    meterRow: meterRow,
    issueLabel: issueLabel,
    issueList: issueList,
    editorHTML: editorHTML,
    bindEditor: bindEditor,
    openModal: openModal,
    closeModal: closeModal,
    confirmDialog: confirmDialog,
    toast: toast,
    navigate: navigate,
    readinessChipClass: readinessChipClass,
    topicName: topicName,
    confirmResetProgress: confirmResetProgress,
    updateSideMeta: updateSideMeta
  };
})();

window.App = App;
