/* ==========================================================================
   utils.js — icons, formatting helpers, toasts, accessible dialogs.
   ========================================================================== */
(function () {
  "use strict";

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    dna: '<path d="M4 3c0 5 16 6 16 11 0 2-1.3 3.4-2.5 4.5"/><path d="M20 3c0 5-16 6-16 11 0 2 1.3 3.4 2.5 4.5"/><path d="M7 6.5h10"/><path d="M8 10.5h8"/><path d="M8 14.5h8"/><path d="M7 18.5h10"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    bookOpen: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 10h6"/><path d="M9 14h6"/><path d="M9 18h4"/>',
    clipboardCheck: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/>',
    alert: '<path d="M10.3 3.6 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    alertTriangle: '<path d="M10.3 3.6 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    barChart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="5" rx=".5"/><rect x="12" y="8" width="3" height="9" rx=".5"/><rect x="17" y="5" width="3" height="12" rx=".5"/>',
    download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m17.7 6.3 1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>',
    bookmarkCheck: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/><path d="m9 9.5 2 2 4-4"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    filter: '<path d="M4 5h16l-6 7v5l-4 2v-7z"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
    flag: '<path d="M5 22V4"/><path d="M5 4h12l-2 5 2 5H5"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 14h10l1-14"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    printer: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/>',
    external: '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.5 1 1.3 1 2.3h6c0-1 .3-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
    listChecks: '<path d="m3 7 2 2 4-4"/><path d="m3 17 2 2 4-4"/><path d="M13 7h8"/><path d="M13 17h8"/><path d="M13 12h8"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M8 9h2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c3.2 2.5 8.8 2.5 12 0v-4.5"/><path d="M22 9v6"/>',
    shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 3v6h8V3"/><path d="M7 21v-7h10v7"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3"/><path d="M15 2v3"/><path d="M9 19v3"/><path d="M15 19v3"/><path d="M2 9h3"/><path d="M2 15h3"/><path d="M19 9h3"/><path d="M19 15h3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>'
  };

  function icon(name, size = 20, cls = "") {
    const body = ICONS[name] || ICONS.info;
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function escapeRegex(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function sample(arr, n) { return shuffle(arr).slice(0, Math.max(0, n)); }
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function pct(part, whole) { return whole > 0 ? Math.round((part / whole) * 100) : 0; }
  function pct1(part, whole) { return whole > 0 ? (part / whole) * 100 : 0; }
  function plural(n, one, many) { return `${n} ${n === 1 ? one : (many || one + "s")}`; }

  function formatDate(ts, withTime = false) {
    if (!ts) return "—";
    const d = new Date(ts);
    const opts = { day: "numeric", month: "short", year: "numeric" };
    if (withTime) { opts.hour = "2-digit"; opts.minute = "2-digit"; }
    return d.toLocaleDateString("en-GB", opts);
  }
  function formatDateTime(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + " · " +
      d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function timeAgo(ts) {
    if (!ts) return "";
    const diff = Math.max(0, Date.now() - ts);
    const m = Math.floor(diff / 60000);
    if (m < 1) return "just now";
    if (m < 60) return m + " min ago";
    const h = Math.floor(m / 60);
    if (h < 24) return h + " h ago";
    const d = Math.floor(h / 24);
    if (d < 7) return d + " d ago";
    return formatDate(ts);
  }
  function dayKey(ts = Date.now()) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function fmtDuration(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  function uid(prefix = "id") {
    return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }
  function debounce(fn, wait = 200) {
    let t; return function (...args) { clearTimeout(t); t = setTimeout(() => fn.apply(this, args), wait); };
  }
  function highlight(text, query) {
    const safe = esc(text);
    const q = String(query || "").trim();
    if (!q) return safe;
    try { return safe.replace(new RegExp("(" + escapeRegex(esc(q)) + ")", "ig"), "<mark>$1</mark>"); }
    catch (e) { return safe; }
  }
  function normalizeAnswer(s) {
    return String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[.]/g, "").trim();
  }
  function evaluateTextAnswer(given, accepted) {
    const g = normalizeAnswer(given);
    if (!g) return false;
    return (Array.isArray(accepted) ? accepted : [accepted]).some(a => normalizeAnswer(a) === g);
  }
  function getGreeting() {
    const h = new Date().getHours();
    if (h < 5) return "Still studying";
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }
  function scrollTop() { window.scrollTo({ top: 0, behavior: "auto" }); }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file);
    });
  }

  window.Utils = {
    esc, icon, shuffle, sample, clamp, pct, pct1, plural, formatDate, formatDateTime, timeAgo, dayKey,
    fmtDuration, uid, debounce, highlight, normalizeAnswer, evaluateTextAnswer, getGreeting, scrollTop, escapeRegex
  };
  window.Icons = { get: icon, list: ICONS };

  /* ------------------------------------------------------------------------
     UI: toasts + accessible modal/dialog system
     ------------------------------------------------------------------------ */
  let activeModal = null;
  let lastFocus = null;

  function toast(message, type = "success", duration = 3400) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const iconName = type === "success" ? "checkCircle" : type === "error" ? "xCircle" : type === "warning" ? "alertTriangle" : "info";
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.setAttribute("role", type === "error" ? "alert" : "status");
    el.innerHTML = `<span class="toast-icon">${icon(iconName, 20)}</span><span class="toast-msg">${esc(message)}</span><button class="toast-close" type="button" aria-label="Dismiss notification">${icon("x", 14)}</button>`;
    const remove = () => {
      if (el.classList.contains("leaving")) return;
      el.classList.add("leaving");
      setTimeout(() => el.remove(), 230);
    };
    el.querySelector(".toast-close").addEventListener("click", remove);
    stack.appendChild(el);
    while (stack.children.length > 4) stack.firstElementChild.remove();
    if (duration > 0) setTimeout(remove, duration);
  }

  function onModalKeydown(e) {
    if (!activeModal) return;
    if (e.key === "Escape") { e.preventDefault(); activeModal.dismiss(); return; }
    if (e.key === "Tab") {
      const focusables = Array.from(activeModal.el.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(el => el.offsetParent !== null);
      if (!focusables.length) { e.preventDefault(); return; }
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function closeModal() {
    if (!activeModal) return;
    const m = activeModal;
    activeModal = null;
    document.removeEventListener("keydown", onModalKeydown, true);
    m.backdrop.remove();
    document.body.classList.remove("modal-open");
    if (m.onClose) { try { m.onClose(); } catch (e) { console.error(e); } }
    if (lastFocus && document.contains(lastFocus)) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
    lastFocus = null;
  }

  /**
   * Open an accessible modal.
   * @param {{title:string, subtitle?:string, body?:string, footer?:string, size?:string, className?:string, dismissible?:boolean, onMount?:(modalEl:HTMLElement, close:Function)=>void, onClose?:Function}} opts
   * @returns {{el:HTMLElement, close:Function}}
   */
  function openModal(opts = {}) {
    if (activeModal) closeModal();
    lastFocus = document.activeElement;
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    const sizeClass = opts.size ? ` modal-${opts.size}` : "";
    backdrop.innerHTML = `
      <div class="modal${sizeClass}${opts.className ? " " + opts.className : ""}" role="dialog" aria-modal="true" aria-labelledby="modal-title-${Date.now()}" tabindex="-1">
        <div class="modal-head">
          <div><h3 id="modal-title-${Date.now()}">${esc(opts.title || "")}</h3>${opts.subtitle ? `<p>${esc(opts.subtitle)}</p>` : ""}</div>
          <button type="button" class="icon-btn ghost sm modal-close" aria-label="Close dialog">${icon("x", 17)}</button>
        </div>
        <div class="modal-body">${opts.body || ""}</div>
        ${opts.footer ? `<div class="modal-foot">${opts.footer}</div>` : ""}
      </div>`;
    const modalEl = backdrop.querySelector(".modal");
    const api = {
      el: modalEl,
      backdrop,
      close: closeModal,
      onClose: opts.onClose || null,
      dismiss: () => { if (opts.dismissible === false) return; closeModal(); }
    };
    activeModal = api;
    backdrop.querySelector(".modal-close").addEventListener("click", api.dismiss);
    backdrop.addEventListener("mousedown", (e) => { if (e.target === backdrop) api.dismiss(); });
    document.addEventListener("keydown", onModalKeydown, true);
    const root = document.getElementById("modal-root") || document.body;
    root.appendChild(backdrop);
    document.body.classList.add("modal-open");
    if (typeof opts.onMount === "function") opts.onMount(modalEl, closeModal);
    setTimeout(() => {
      const auto = modalEl.querySelector("[data-autofocus]");
      const target = auto || modalEl.querySelector(".modal-body input, .modal-body button, .modal-foot .btn-primary, .modal-foot .btn-danger, .modal-close");
      if (target) { try { target.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
    }, 30);
    return api;
  }

  function confirmDialog(opts = {}) {
    return new Promise(resolve => {
      let settled = false;
      const finish = (val) => { if (settled) return; settled = true; resolve(val); };
      const iconName = opts.icon || (opts.danger ? "alertTriangle" : "info");
      const api = openModal({
        title: opts.title || "Are you sure?",
        size: "sm",
        dismissible: true,
        onClose: () => finish(false),
        body: `<div class="confirm-icon${opts.danger ? " danger" : ""}">${icon(iconName, 23)}</div>
               <p class="muted" style="font-size:.88rem;line-height:1.6;margin:0">${opts.message || ""}</p>`,
        footer: `<button type="button" class="btn btn-secondary" data-act="cancel">${esc(opts.cancelText || "Cancel")}</button>
                 <button type="button" class="btn ${opts.danger ? "btn-danger" : "btn-primary"}" data-act="ok" data-autofocus>${esc(opts.confirmText || "Confirm")}</button>`,
        onMount: (modalEl) => {
          modalEl.querySelector('[data-act="cancel"]').addEventListener("click", () => { finish(false); closeModal(); });
          modalEl.querySelector('[data-act="ok"]').addEventListener("click", () => { finish(true); closeModal(); });
        }
      });
      return api;
    });
  }

  window.UI = { toast, openModal, closeModal, confirm: confirmDialog };
})();
