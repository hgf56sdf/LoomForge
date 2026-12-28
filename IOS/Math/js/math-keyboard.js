/* ─────────────────────────────────────────────────────────────────────────
   Structured mathematical input + custom on-screen math keyboard.

   • MathLive (<math-field>) provides a real structured math editor: fractions,
     roots, powers, subscripts, trigonometric functions and nested structures.
   • The keyboard inserts templates/symbols at the current cursor position.
   • The existing grading/rendering field pipeline is preserved. MathLive
     LaTeX is stored as "$...$" so the platform's KaTeX renderer shows the
     student's answers beautifully everywhere (reviews, mistakes, results).
   • If the MathLive CDN is unavailable, the keyboard falls back to plain
     inputs with plain-text template insertion so the app remains usable.
   • Auto-graded math fields use this system. Word fields, multiple-choice
     items and select menus stay in their original accessible formats.
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  var App = window.App;
  if (!App || !App.render || !App.math) return;
  var R = App.render;
  var esc = App.escapeHTML;

  var COLLAPSE_KEY = 'g12-math-keyboard-collapsed-v2';
  var activeTab = 'basic';
  var activeField = null;
  var fallbackStacks = new WeakMap();
  var mathLiveStacks = new WeakMap();

  function disableMathLiveSounds() {
    [window.MathfieldElement, window.MathLive && window.MathLive.MathfieldElement].forEach(function (Ctor) {
      if (!Ctor) return;
      try { Ctor.soundsDirectory = null; } catch (e) {}
      try { Ctor.keypressSound = null; } catch (e) {}
    });
  }
  disableMathLiveSounds();

  function mlAvailable() {
    return !!(window.customElements && window.customElements.get('math-field'));
  }
  function isCollapsed() {
    try { return window.localStorage.getItem(COLLAPSE_KEY) === '1'; } catch (e) { return false; }
  }
  function setCollapsedPref(value) {
    try { window.localStorage.setItem(COLLAPSE_KEY, value ? '1' : '0'); } catch (e) {}
  }

  /* ───────── Label helpers ───────── */
  function varSpan(name) { return '<span class="mk-var">' + name + '</span>'; }
  function powLabel(base, exp) { return varSpan(base) + '<sup>' + exp + '</sup>'; }
  function fracLabel(top, bottom) {
    return '<span class="mk-frac"><span>' + top + '</span><span>' + bottom + '</span></span>';
  }
  function fnLabel(name, sup) {
    return '<span class="mk-fn">' + name + '</span>' + (sup ? '<sup>' + sup + '</sup>' : '');
  }
  function stripTags(html) {
    return String(html).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  }

  /* ───────── Keyboard definition ───────── */
  var digitKeys = [];
  for (var d = 0; d <= 9; d++) {
    digitKeys.push({ key: String(d), label: String(d), title: 'Number ' + d, insert: String(d) });
  }

  var TABS = [
    {
      id: 'basic', label: 'Basic', keys: digitKeys.concat([
        { key: 'decimal', label: '.', title: 'Decimal point', insert: '.' },
        { key: 'add', label: '+', title: 'Add', insert: '+' },
        { key: 'sub', label: '−', title: 'Subtract / negative sign', insert: '-' },
        { key: 'mul', label: '×', title: 'Multiply', insert: '\\times ' },
        { key: 'div', label: '÷', title: 'Divide', insert: '\\div ' },
        { key: 'eq', label: '=', title: 'Equals', insert: '=' },
        { key: 'neq', label: '≠', title: 'Not equal to', insert: '\\ne ' },
        { key: 'lt', label: '<', title: 'Less than', insert: '<' },
        { key: 'gt', label: '>', title: 'Greater than', insert: '>' },
        { key: 'le', label: '≤', title: 'Less than or equal to', insert: '\\le ' },
        { key: 'ge', label: '≥', title: 'Greater than or equal to', insert: '\\ge ' },
        { key: 'pm', label: '±', title: 'Plus or minus', insert: '\\pm ' },
        { key: 'percent', label: '%', title: 'Percent', insert: '\\%' },
        { key: 'comma', label: ',', title: 'Comma (separate multiple answers or coordinates)', insert: ',' },
        { key: 'parens', label: '( )', title: 'Parentheses template — use Next box to leave the group', insert: '\\left(#?\\right)#?', aria: 'Insert parentheses template', cls: 'is-wide' },
        { key: 'brackets', label: '[ ]', title: 'Brackets template — use Next box to leave the group', insert: '\\left[#?\\right]#?', aria: 'Insert brackets template', cls: 'is-wide' }
      ])
    },
    {
      id: 'powers', label: 'Powers & roots', keys: [
        { key: 'x2', label: powLabel('x', '2'), title: 'x squared', insert: 'x^2' },
        { key: 'x3', label: powLabel('x', '3'), title: 'x cubed', insert: 'x^3' },
        { key: 'xpow', label: varSpan('x') + '<sup>n</sup>', title: 'x to the n — editable exponent', insert: 'x^{#?}#?' },
        { key: 'sqrt', label: '√□', title: 'Square root template', insert: '\\sqrt{#?}#?', aria: 'Insert square root template' },
        { key: 'nthroot', label: 'ⁿ√□', title: 'nth root template (index and radicand)', insert: '\\sqrt[#?]{#?}#?', aria: 'Insert nth root template' },
        { key: 'frac', label: fracLabel('a', 'b'), title: 'Fraction template', insert: '\\frac{#?}{#?}#?', aria: 'Insert fraction template' },
        { key: 'abs', label: '|x|', title: 'Absolute value template', insert: '\\left|#?\\right|#?', aria: 'Insert absolute value template' },
        { key: 'reciprocal', label: fracLabel('1', '□'), title: 'Reciprocal template 1/(…)', insert: '\\frac{1}{#?}#?', aria: 'Insert reciprocal template' }
      ]
    },
    {
      id: 'fractions', label: 'Fractions', keys: [
        { key: 'frac-template', label: fracLabel('a', 'b') + '<span class="mk-label-text">Fraction</span>', title: 'Fraction template — numerator and denominator', insert: '\\frac{#?}{#?}#?', aria: 'Insert fraction template with numerator and denominator', cls: 'is-wide' },
        { key: 'next-box-f', label: '⇥ Next box', title: 'Move from numerator to denominator (next box)', action: 'next-placeholder', aria: 'Move to next box', cls: 'is-text' },
        { key: 'prev-box-f', label: '⇤ Opposite box', title: 'Switch between numerator and denominator (or index and radicand)', action: 'previous-placeholder', aria: 'Move to previous or opposite box', cls: 'is-text' },
        { key: 'div-frac', label: '÷ Division', title: 'Insert division sign', insert: '\\div ', cls: 'is-text' },
        { key: 'reciprocal-f', label: fracLabel('1', '□') + '<span class="mk-label-text">Reciprocal</span>', title: 'Reciprocal template 1/(…)', insert: '\\frac{1}{#?}#?', aria: 'Insert reciprocal template', cls: 'is-wide' }
      ]
    },
    {
      id: 'trig', label: 'Trig', keys: [
        { key: 'sin', label: fnLabel('sin'), title: 'sin(…)', insert: '\\sin\\left(#?\\right)#?', aria: 'Insert sine function' },
        { key: 'cos', label: fnLabel('cos'), title: 'cos(…)', insert: '\\cos\\left(#?\\right)#?', aria: 'Insert cosine function' },
        { key: 'tan', label: fnLabel('tan'), title: 'tan(…)', insert: '\\tan\\left(#?\\right)#?', aria: 'Insert tangent function' },
        { key: 'cot', label: fnLabel('cot'), title: 'cot(…)', insert: '\\cot\\left(#?\\right)#?', aria: 'Insert cotangent function' },
        { key: 'sec', label: fnLabel('sec'), title: 'sec(…)', insert: '\\sec\\left(#?\\right)#?', aria: 'Insert secant function' },
        { key: 'csc', label: fnLabel('csc'), title: 'csc(…)', insert: '\\csc\\left(#?\\right)#?', aria: 'Insert cosecant function' },
        { key: 'asin', label: fnLabel('sin', '−1'), title: 'sin⁻¹(…)', insert: '\\sin^{-1}\\left(#?\\right)#?', aria: 'Insert inverse sine function' },
        { key: 'acos', label: fnLabel('cos', '−1'), title: 'cos⁻¹(…)', insert: '\\cos^{-1}\\left(#?\\right)#?', aria: 'Insert inverse cosine function' },
        { key: 'atan', label: fnLabel('tan', '−1'), title: 'tan⁻¹(…)', insert: '\\tan^{-1}\\left(#?\\right)#?', aria: 'Insert inverse tangent function' },
        { key: 'theta', label: varSpan('θ'), title: 'theta θ', insert: '\\theta' },
        { key: 'alpha', label: varSpan('α'), title: 'alpha α', insert: '\\alpha' },
        { key: 'beta', label: varSpan('β'), title: 'beta β', insert: '\\beta' },
        { key: 'pi-trig', label: varSpan('π'), title: 'pi π', insert: '\\pi' },
        { key: 'deg', label: '°', title: 'Degree symbol', insert: '^{\\circ}' },
        { key: 'rad', label: 'rad', title: 'Radians notation', insert: '\\mathrm{rad}', cls: 'is-text' }
      ]
    },
    {
      id: 'conic', label: 'Conic', keys: [
        { key: 'var-x', label: varSpan('x'), title: 'Variable x', insert: 'x' },
        { key: 'var-y', label: varSpan('y'), title: 'Variable y', insert: 'y' },
        { key: 'var-h', label: varSpan('h'), title: 'Variable h', insert: 'h' },
        { key: 'var-k', label: varSpan('k'), title: 'Variable k', insert: 'k' },
        { key: 'var-r', label: varSpan('r'), title: 'Variable r', insert: 'r' },
        { key: 'var-a', label: varSpan('a'), title: 'Variable a', insert: 'a' },
        { key: 'var-b', label: varSpan('b'), title: 'Variable b', insert: 'b' },
        { key: 'var-c', label: varSpan('c'), title: 'Variable c', insert: 'c' },
        { key: 'xsquared', label: powLabel('x', '2'), title: 'x squared', insert: 'x^2' },
        { key: 'ysquared', label: powLabel('y', '2'), title: 'y squared', insert: 'y^2' },
        { key: 'xh-squared', label: '(x−h)<sup>2</sup>', title: '(x − h)² template — type h, then Next box to leave the squared group', insert: '\\left(x-#?\\right)^2#?', aria: 'Insert (x minus h) squared template', cls: 'is-text' },
        { key: 'yk-squared', label: '(y−k)<sup>2</sup>', title: '(y − k)² template — type k, then Next box to leave the squared group', insert: '\\left(y-#?\\right)^2#?', aria: 'Insert (y minus k) squared template', cls: 'is-text' },
        { key: 'coords', label: '(x, y)', title: 'Coordinate pair (x, y) template', insert: '\\left(#?,#?\\right)', aria: 'Insert coordinate pair template', cls: 'is-text' },
        { key: 'focus', label: varSpan('F') + '( )', title: 'Focus notation F(…)', insert: '\\mathrm{F}\\left(#?\\right)', aria: 'Insert focus notation F(...)' },
        { key: 'vertex', label: varSpan('V') + '( )', title: 'Vertex notation V(…)', insert: '\\mathrm{V}\\left(#?\\right)', aria: 'Insert vertex notation V(...)' }
      ]
    },
    {
      id: 'symbols', label: 'Symbols', keys: [
        { key: 'pi-sym', label: varSpan('π'), title: 'pi π', insert: '\\pi' },
        { key: 'infty', label: '∞', title: 'Infinity ∞', insert: '\\infty' },
        { key: 'delta', label: 'Δ', title: 'Delta Δ', insert: '\\Delta' },
        { key: 'pm-sym', label: '±', title: 'Plus or minus ±', insert: '\\pm' },
        { key: 'approx', label: '≈', title: 'Approximately equal ≈', insert: '\\approx' },
        { key: 'propto', label: '∝', title: 'Proportional to ∝', insert: '\\propto' },
        { key: 'sum', label: '∑', title: 'Summation ∑', insert: '\\sum' },
        { key: 'angle', label: '∠', title: 'Angle ∠', insert: '\\angle' },
        { key: 'abs-sym', label: '|x|', title: 'Absolute value |x|', insert: '\\left|#?\\right|#?', aria: 'Insert absolute value template' },
        { key: 'subscript', label: varSpan('x') + '<sub>n</sub>', title: 'Subscript template xₙ', insert: 'x_{#?}#?' },
        { key: 'superscript', label: powLabel('x', 'n'), title: 'Superscript template xⁿ', insert: 'x^{#?}#?' }
      ]
    }
  ];

  var EDIT_KEYS = [
    { key: 'space', label: 'Space', title: 'Insert a space', action: 'space', cls: 'is-strong' },
    { key: 'left', label: '← Left', title: 'Move cursor left', action: 'left', cls: 'is-strong' },
    { key: 'right', label: 'Right →', title: 'Move cursor right', action: 'right', cls: 'is-strong' },
    { key: 'backspace', label: '⌫ Backspace', title: 'Delete backward', action: 'backspace', cls: 'is-strong' },
    { key: 'clear', label: 'Clear', title: 'Clear this math field', action: 'clear', cls: 'mk-danger' },
    { key: 'undo', label: '↶ Undo', title: 'Undo', action: 'undo' },
    { key: 'redo', label: '↷ Redo', title: 'Redo', action: 'redo' },
    { key: 'prev-box', label: '⇤ Prev box', title: 'Switch to numerator / opposite box', action: 'previous-placeholder' },
    { key: 'next-box', label: 'Next box ⇥', title: 'Move to denominator / next box', action: 'next-placeholder' }
  ];

  var KEY_MAP = {};
  TABS.forEach(function (tab) {
    tab.keys.forEach(function (k) { KEY_MAP[k.key] = k; });
  });
  EDIT_KEYS.forEach(function (k) { KEY_MAP[k.key] = k; });

  function keyButtonHTML(k) {
    var attrs = ' type="button" class="mk-key' + (k.cls ? ' ' + k.cls : '') + '" data-mk-key="' + esc(k.key) + '"';
    if (k.insert != null) attrs += ' data-mk-insert="' + esc(k.insert) + '"';
    if (k.action != null) attrs += ' data-mk-action="' + esc(k.action) + '"';
    var title = k.title || k.key;
    var aria = k.aria || title;
    return '<button' + attrs + ' title="' + esc(title) + '" aria-label="' + esc(aria) + '">' + k.label + '</button>';
  }

  function keyboardHTML() {
    var collapsed = isCollapsed();
    var tabs = TABS.map(function (tab) {
      var on = tab.id === activeTab;
      return '<button type="button" role="tab" class="mk-tab' + (on ? ' is-active' : '') + '" id="mk-tab-' + tab.id + '" aria-controls="mk-panel-' + tab.id + '" aria-selected="' + (on ? 'true' : 'false') + '" data-mk-tab="' + tab.id + '" tabindex="' + (on ? '0' : '-1') + '">' + esc(tab.label) + '</button>';
    }).join('');
    var panels = TABS.map(function (tab) {
      var on = tab.id === activeTab;
      var hint = tab.id === 'fractions'
        ? '<p class="mk-panel-hint">Choose <strong>Fraction</strong> to create a numerator and denominator. Enter the numerator, then press <strong>Next box ⇥</strong> (or Tab) to move into the denominator. <strong>⇤ Opposite box</strong> switches back.</p>'
        : '';
      return '<div class="mk-panel" role="tabpanel" id="mk-panel-' + tab.id + '" aria-labelledby="mk-tab-' + tab.id + '" data-mk-panel="' + tab.id + '"' + (on ? '' : ' hidden') + '>' +
        '<div class="mk-grid">' + tab.keys.map(keyButtonHTML).join('') + '</div>' + hint + '</div>';
    }).join('');
    var edit = EDIT_KEYS.map(keyButtonHTML).join('');
    return '<section class="math-keyboard' + (collapsed ? ' is-collapsed' : '') + '" data-math-keyboard aria-label="On-screen math keyboard">' +
      '<div class="mk-head">' +
        '<div class="mk-title"><span class="mk-badge" aria-hidden="true">ƒx</span><span>Math keyboard</span><span class="mk-target" data-mk-target></span></div>' +
        '<button type="button" class="mk-toggle" data-mk-toggle aria-expanded="' + (collapsed ? 'false' : 'true') + '">' + (collapsed ? 'Show keyboard' : 'Hide keyboard') + '</button>' +
      '</div>' +
      '<div class="mk-preview-wrap" data-mk-preview-wrap hidden><span class="mk-preview-label">Answer preview</span><span class="mk-preview" data-mk-preview></span></div>' +
      '<div class="mk-body"' + (collapsed ? ' hidden' : '') + '>' +
        '<div class="mk-tabs" role="tablist" aria-label="Math keyboard categories">' + tabs + '</div>' +
        '<div class="mk-panels">' + panels + '</div>' +
        '<div class="mk-edit" role="group" aria-label="Cursor and editing controls">' + edit + '</div>' +
      '</div>' +
    '</section>';
  }

  /* ───────── Field classification & stored-value conversion ───────── */
  function isMathFieldSpec(field) {
    if (!field) return false;
    var kind = field.kind || 'numeric';
    return kind !== 'select' && kind !== 'word' && kind !== 'text';
  }

  function isWrapped(s) {
    return s.length >= 2 && s.charAt(0) === '$' && s.charAt(s.length - 1) === '$';
  }
  function unwrapStored(value) {
    var s = value == null ? '' : String(value);
    if (isWrapped(s)) return s.slice(1, -1);
    return s;
  }

  /* Convert old plain active drafts (e.g. "-2/sqrt(13)") into readable LaTeX. */
  function legacyToLatex(value) {
    var s = unwrapStored(value).trim();
    if (!s) return '';
    if (s.indexOf('\\') !== -1) return s;
    s = s.replace(/sqrt\(([^()]*)\)/gi, '\\sqrt{$1}');
    s = s.replace(/√\s*\(([^()]*)\)/g, '\\sqrt{$1}');
    s = s.replace(/√\s*(\d+(?:\.\d+)?)/g, '\\sqrt{$1}');
    s = s.replace(/√\s*([a-zA-Z]+)/g, '\\sqrt{$1}');
    s = s.replace(/π/g, '\\pi ').replace(/\bpi\b/gi, '\\pi ');
    s = s.replace(/θ/g, '\\theta ').replace(/\btheta\b/gi, '\\theta ');
    s = s.replace(/²/g, '^2').replace(/³/g, '^3');
    return s;
  }

  function initialLatex(value) {
    if (value == null || value === '') return '';
    return isWrapped(String(value)) ? unwrapStored(value) : legacyToLatex(value);
  }

  function hasMeaningfulLatex(latex) {
    var s = String(latex == null ? '' : latex);
    s = s.replace(/\\placeholder\s*\{\s*\}/g, '');
    s = s.replace(/\\(frac|sqrt|left|right|mathrm|text|operatorname|displaystyle|begin|end|cdot|times|div|quad|qquad)\b/g, '');
    s = s.replace(/\\[,;! ]/g, '');
    s = s.replace(/[^A-Za-z0-9\u0370-\u03ff]/g, '');
    return s.length > 0;
  }

  function cleanMathLatex(raw) {
    var s = String(raw == null ? '' : raw).replace(/\$/g, '');
    s = s.replace(/\\placeholder\s*\{\s*\}/g, '');
    return s;
  }

  /* Read a field for storage. MathLive LaTeX is wrapped in $…$ so the existing
     KaTeX renderer displays it everywhere; fallback inputs store plain text. */
  function readFieldForStore(el) {
    if (!el) return '';
    var raw = el.value == null ? '' : String(el.value);
    if (el.tagName === 'MATH-FIELD') {
      raw = cleanMathLatex(raw);
      if (!hasMeaningfulLatex(raw)) return '';
      return '$' + raw + '$';
    }
    return raw;
  }

  /* Convert LaTeX/structured text into readable plain text for the fallback. */
  function fallbackLatexToPlain(latex) {
    var s = String(latex == null ? '' : latex);
    for (var pass = 0; pass < 4; pass++) {
      s = s.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
      s = s.replace(/\\sqrt\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, '√[$1]($2)');
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)');
    }
    var map = {
      '\\left': '', '\\right': '', '\\,': ' ', '\\;': ' ', '\\!': '', '\\quad': ' ', '\\qquad': ' ',
      '\\times': '×', '\\div': '÷', '\\cdot': '·', '\\pm': '±', '\\mp': '∓', '\\ne': '≠', '\\neq': '≠',
      '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥', '\\approx': '≈', '\\propto': '∝', '\\infty': '∞',
      '\\Delta': 'Δ', '\\delta': 'δ', '\\angle': '∠', '\\sum': '∑', '\\pi': 'π', '\\theta': 'θ',
      '\\alpha': 'α', '\\beta': 'β', '\\circ': '°', '\\sin': 'sin', '\\cos': 'cos', '\\tan': 'tan',
      '\\cot': 'cot', '\\sec': 'sec', '\\csc': 'csc', '\\mathrm': '', '\\text': '', '\\operatorname': ''
    };
    Object.keys(map).forEach(function (cmd) {
      s = s.split(cmd).join(map[cmd]);
    });
    s = s.replace(/\\placeholder\s*\{\s*\}/g, '');
    s = s.replace(/\^\{2\}/g, '²').replace(/\^\{3\}/g, '³').replace(/\^2/g, '²').replace(/\^3/g, '³');
    s = s.replace(/\\%/g, '%').replace(/\\/g, '');
    s = s.replace(/[{}]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  }

  function initialPlain(value) {
    if (value == null || value === '') return '';
    var s = String(value);
    if (isWrapped(s)) return fallbackLatexToPlain(unwrapStored(s));
    return s;
  }

  function renderSavedValue(value) {
    var s = value == null ? '' : String(value);
    if (!s.trim()) return '<span class="answer-blank">No answer</span>';
    return App.rich(s);
  }

  /* ───────── MathLive attributes and initialization ───────── */
  function fieldControlHTML(q, fieldKey, domId, storedValue, placeholder, ariaLabel) {
    var useML = mlAvailable();
    if (useML) {
      var initial = initialLatex(storedValue);
      return '<math-field class="math-field" id="' + esc(domId) + '" data-math-input data-field-id="' + esc(fieldKey) + '" data-mk-initial="' + esc(initial) + '" math-virtual-keyboard-policy="manual" smart-superscript placeholder="' + esc(placeholder || 'Enter your answer') + '" aria-label="' + esc(ariaLabel || 'Mathematical answer') + '"></math-field>';
    }
    return '<input class="answer-input math-fallback-input" id="' + esc(domId) + '" type="text" data-math-input data-math-fallback="1" data-field-id="' + esc(fieldKey) + '" value="' + esc(initialPlain(storedValue)) + '" placeholder="' + esc(placeholder || 'Enter your answer') + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + esc(ariaLabel || 'Mathematical answer') + '">';
  }

  /* MathLive undo/redo snapshot history. MathLive's own undo works, but its
     redo command proved unreliable across versions; the keyboard's Undo/Redo
     buttons therefore use deterministic snapshots for every math field. */
  function mlStack(mf) {
    var st = mathLiveStacks.get(mf);
    if (!st) { st = { undo: [], redo: [], val: mf.value || '' }; mathLiveStacks.set(mf, st); }
    return st;
  }
  function mlRecord(mf) {
    var st = mlStack(mf);
    var value = mf.value || '';
    if (value !== st.val) {
      st.undo.push(st.val);
      if (st.undo.length > 150) st.undo.shift();
      st.redo = [];
      st.val = value;
    }
  }
  function mlSetValue(mf, value) {
    mf.value = value;
    focusMathField(mf);
    try { mf.executeCommand('moveToMathfieldEnd'); } catch (e) {}
    focusMathField(mf);
  }
  function mlUndo(mf) {
    var st = mlStack(mf);
    var cur = mf.value || '';
    if (cur !== st.val) mlRecord(mf);
    if (!st.undo.length) return;
    st.redo.push(st.val);
    var prev = st.undo.pop();
    st.val = prev;
    mlSetValue(mf, prev);
  }
  function mlRedo(mf) {
    var st = mlStack(mf);
    var cur = mf.value || '';
    if (cur !== st.val) mlRecord(mf);
    if (!st.redo.length) return;
    st.undo.push(st.val);
    var next = st.redo.pop();
    st.val = next;
    mlSetValue(mf, next);
  }

  function initMathFields(root) {
    disableMathLiveSounds();
    if (!mlAvailable()) return;
    var scope = root && root.querySelectorAll ? root : document;
    var list = [];
    if (scope.nodeType === 1 && scope.matches && scope.matches('math-field[data-math-input]:not([data-mk-ready])')) list.push(scope);
    if (scope.querySelectorAll) {
      scope.querySelectorAll('math-field[data-math-input]:not([data-mk-ready])').forEach(function (mf) { list.push(mf); });
    }
    list.forEach(function (mf) {
      mf.setAttribute('data-mk-ready', '1');
      try {
        mf.mathVirtualKeyboardPolicy = 'manual';
        mf.smartSuperscript = true;
      } catch (e) {}
      var initial = mf.getAttribute('data-mk-initial') || '';
      if (initial) {
        try { mf.value = initial; } catch (e) {}
      }
      mf.removeAttribute('data-mk-initial');
      mathLiveStacks.set(mf, { undo: [], redo: [], val: mf.value || '' });
    });
  }

  /* ───────── Answer-area rendering (overrides App.render.answerArea) ───────── */
  function gradeClassFor(grade, fieldId) {
    if (!grade || !grade.fieldResults) return '';
    for (var i = 0; i < grade.fieldResults.length; i++) {
      var fr = grade.fieldResults[i];
      if (fr.id === fieldId && fr.result && !fr.result.blank) {
        return fr.result.correct ? ' is-correct' : ' is-wrong';
      }
    }
    return '';
  }

  function staticAnswerHTML(value, cls) {
    return '<div class="answer-input math-static-answer' + (cls || '') + '">' + renderSavedValue(value) + '</div>';
  }

  function renderWorkArea(q, response, disabled) {
    if (!q.showWork) return '';
    var w = App.math.getWork(q, response);
    var id = 'work-' + q.id;
    return '<div class="answer-field work-field"><label class="field-label" for="' + esc(id) + '">' + esc(q.workLabel || 'Show your reasoning (saved for review; not auto-graded)') + '</label>' +
      '<textarea id="' + esc(id) + '" data-work-input rows="6" placeholder="Write your steps here…"' + (disabled ? ' disabled' : '') + '>' + esc(w) + '</textarea></div>';
  }

  function renderShortMath(q, response, opts) {
    var disabled = !!opts.disabled;
    var grade = opts.grade || null;
    var value = App.math.getResponseValue(q, response);
    var domId = 'ans-' + q.id;
    var placeholder = q.placeholder || 'Enter your answer';
    var html = '<div class="answer-field math-answer-field">';
    if (disabled) {
      var fc = grade && grade.fieldResults && grade.fieldResults[0] ? grade.fieldResults[0].result : null;
      var cls = fc && !fc.blank ? (fc.correct ? ' is-correct' : ' is-wrong') : '';
      html += '<span class="field-label">Your answer</span>' + staticAnswerHTML(value, cls);
    } else {
      html += '<label class="field-label" for="' + esc(domId) + '">Your answer</label>' +
        '<div class="math-input-wrap">' + fieldControlHTML(q, 'answer', domId, value, placeholder, 'Your mathematical answer') + '</div>';
      html += '<p class="math-input-note"><span class="mk-inline-icon">ƒx</span>Type directly or use the math keyboard. Fractions, roots, powers and symbols are inserted at the cursor.</p>';
      html += keyboardHTML();
    }
    html += renderWorkArea(q, response, disabled);
    html += '</div>';
    return html;
  }

  function renderMultiMath(q, response, opts) {
    var disabled = !!opts.disabled;
    var grade = opts.grade || null;
    var vals = App.math.getResponseValue(q, response) || {};
    var fields = q.fields || [];
    var html = '<div class="field-grid">';
    fields.forEach(function (f) {
      var val = vals[f.id] == null ? '' : String(vals[f.id]);
      var domId = 'ans-' + q.id + '-' + f.id;
      var cls = disabled ? gradeClassFor(grade, f.id) : '';
      html += '<div class="answer-field">';
      if (disabled) {
        html += '<span class="field-label">' + App.rich(f.label) + '</span>';
        if (f.kind === 'select') {
          html += '<div class="answer-input math-static-answer' + cls + '">' + (val && val.trim() ? esc(val) : '<span class="answer-blank">No answer</span>') + '</div>';
        } else if (!isMathFieldSpec(f)) {
          html += '<div class="answer-input math-static-answer' + cls + '">' + (val && val.trim() ? esc(val) : '<span class="answer-blank">No answer</span>') + '</div>';
        } else {
          html += staticAnswerHTML(val, cls);
        }
      } else if (f.kind === 'select') {
        html += '<label class="field-label" for="' + esc(domId) + '">' + App.rich(f.label) + '</label>' +
          '<select class="answer-input answer-select" id="' + esc(domId) + '" data-field-id="' + esc(f.id) + '">' +
            '<option value="">Choose…</option>' +
            (f.options || []).map(function (o) { return '<option value="' + esc(o) + '"' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
          '</select>';
      } else if (!isMathFieldSpec(f)) {
        html += '<label class="field-label" for="' + esc(domId) + '">' + App.rich(f.label) + '</label>' +
          '<input class="answer-input" id="' + esc(domId) + '" type="text" data-field-id="' + esc(f.id) + '" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(val) + '" placeholder="' + esc(f.placeholder || 'Enter your answer') + '">';
      } else {
        html += '<label class="field-label" for="' + esc(domId) + '">' + App.rich(f.label) + '</label>' +
          '<div class="math-input-wrap">' + fieldControlHTML(q, f.id, domId, val, f.placeholder || 'Enter your answer', stripTags(f.label) + ' answer') + '</div>';
      }
      html += '</div>';
    });
    html += '</div>';
    if (!disabled) {
      html += '<p class="math-input-note"><span class="mk-inline-icon">ƒx</span>Click a math box above, then type directly or use the math keyboard. Symbols and templates are inserted at the cursor.</p>';
      html += keyboardHTML();
    }
    html += renderWorkArea(q, response, disabled);
    return html;
  }

  var origAnswerArea = R.answerArea;
  R.answerArea = function (q, response, opts) {
    opts = opts || {};
    if (q.type === 'short' && isMathFieldSpec({ kind: q.kind })) {
      return renderShortMath(q, response, opts);
    }
    if (q.type === 'multi' && (q.fields || []).some(isMathFieldSpec)) {
      return renderMultiMath(q, response, opts);
    }
    return origAnswerArea.call(R, q, response, opts);
  };

  /* ───────── MathLive shorthand → standard LaTeX for the grader ─────────
     MathLive serializes simple fractions in shorthand, e.g. -\frac23 instead
     of -\frac{2}{3}. KaTeX renders both, but the grader's fraction preprocessor
     needs braces. Expanding these shorthands keeps grading exact. */
  function expandMathLiveShorthand(raw) {
    var s = String(raw);
    s = s.replace(/\$/g, '');
    s = s.replace(/\\dfrac|\\tfrac/g, '\\frac');
    s = s.replace(/\\left|\\right/g, '');
    s = s.replace(/\^\{([0-9A-Za-z]+)\}/g, '^$1');
    for (var i = 0; i < 5; i++) {
      s = s.replace(/\\frac\s*\{([^{}]*)\}\s*([0-9A-Za-z])/g, '\\frac{$1}{$2}');
      s = s.replace(/\\frac\s*([0-9A-Za-z])\s*\{([^{}]*)\}/g, '\\frac{$1}{$2}');
      s = s.replace(/\\frac\s*([0-9A-Za-z])\s*([0-9A-Za-z])/g, '\\frac{$1}{$2}');
    }
    return s;
  }
  var origGradeField = App.math.gradeField;
  if (typeof origGradeField === 'function') {
    App.math.gradeField = function (field, raw) {
      var normalized = typeof raw === 'string' ? expandMathLiveShorthand(raw) : raw;
      return origGradeField.call(App.math, field, normalized);
    };
  }

  /* ───────── Response collection override ───────── */
  var origCollectResponse = R.collectResponse;
  R.collectResponse = function (q, root) {
    if (!root) return null;
    if (q.type === 'short') {
      var mf = root.querySelector('[data-math-input]');
      if (!mf) return origCollectResponse.call(R, q, root);
      var work = root.querySelector('[data-work-input]');
      return { value: readFieldForStore(mf), work: work ? work.value : '' };
    }
    if (q.type === 'multi') {
      if (!root.querySelector('[data-math-input]')) return origCollectResponse.call(R, q, root);
      var fields = {};
      root.querySelectorAll('[data-field-id]').forEach(function (el) {
        var fid = el.getAttribute('data-field-id');
        if (el.hasAttribute('data-math-input')) fields[fid] = readFieldForStore(el);
        else fields[fid] = el.value;
      });
      var w = root.querySelector('[data-work-input]');
      return { fields: fields, work: w ? w.value : '' };
    }
    return origCollectResponse.call(R, q, root);
  };

  /* ───────── Active field & target resolution ───────── */
  function labelForField(field) {
    var wrap = field.closest ? field.closest('.answer-field') : null;
    var lab = wrap ? wrap.querySelector('.field-label') : null;
    if (!lab) return 'answer';
    var clone = lab.cloneNode(true);
    clone.querySelectorAll('.katex-mathml').forEach(function (n) { n.remove(); });
    var txt = clone.textContent.replace(/\s+/g, ' ').trim();
    return txt || 'answer';
  }

  function updatePreviews() {
    document.querySelectorAll('.math-keyboard').forEach(function (kb) {
      var wrap = kb.querySelector('[data-mk-preview-wrap]');
      var out = kb.querySelector('[data-mk-preview]');
      if (!wrap || !out) return;
      var scope = kb.closest('.answer-area');
      var field = (activeField && scope && scope.contains(activeField) && !activeField.disabled) ? activeField : null;
      var html = '';
      if (field) {
        if (field.tagName === 'MATH-FIELD') {
          var raw = cleanMathLatex(field.value);
          if (hasMeaningfulLatex(raw)) {
            html = App.rich('$' + raw + '$');
            if (html.indexOf('katex-error') !== -1) html = '<span class="mk-preview-raw">' + esc(raw) + '</span>';
          }
        } else {
          var plain = field.value || '';
          if (plain.trim()) html = esc(plain);
        }
      }
      if (html) {
        out.innerHTML = html;
        wrap.hidden = false;
      } else {
        out.innerHTML = '';
        wrap.hidden = true;
      }
    });
  }

  function refreshKeyboardTargets() {
    document.querySelectorAll('.math-keyboard').forEach(function (kb) {
      var scope = kb.closest('.answer-area') || kb.parentElement;
      var el = kb.querySelector('[data-mk-target]');
      if (!el) return;
      if (activeField && scope && scope.contains(activeField)) {
        el.textContent = '· ' + labelForField(activeField);
      } else {
        el.textContent = '';
      }
    });
    updatePreviews();
  }

  function resolveTarget(scope) {
    if (activeField && scope.contains(activeField) && !activeField.disabled) return activeField;
    var list = scope.querySelectorAll('[data-math-input]:not([disabled])');
    if (!list.length) return null;
    var field = list[0];
    activeField = field;
    try { field.focus({ preventScroll: true }); } catch (e) { try { field.focus(); } catch (e2) {} }
    refreshKeyboardTargets();
    return field;
  }

  /* ───────── Cursor helpers for MathLive ───────── */
  function focusMathField(mf) {
    try { mf.focus({ preventScroll: true }); } catch (e) { try { mf.focus(); } catch (e2) {} }
  }

  function notifyArea(field) {
    var area = field.closest ? field.closest('.answer-area') : null;
    if (!area) return;
    var wrap = field.closest('.math-input-wrap') || field;
    try { wrap.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
  }

  function executeMathLiveKey(mf, def) {
    focusMathField(mf);
    if (def.action) {
      switch (def.action) {
        case 'space':
          mf.executeCommand(['insert', '\\;']);
          break;
        case 'left':
          mf.executeCommand('moveToPreviousChar');
          focusMathField(mf);
          break;
        case 'right':
          mf.executeCommand('moveToNextChar');
          focusMathField(mf);
          break;
        case 'backspace':
          mf.executeCommand('deleteBackward');
          focusMathField(mf);
          break;
        case 'clear':
          mf.executeCommand('selectAll');
          mf.executeCommand('deleteBackward');
          focusMathField(mf);
          break;
        case 'undo':
          mlUndo(mf);
          activeField = mf;
          refreshKeyboardTargets();
          notifyArea(mf);
          return;
        case 'redo':
          mlRedo(mf);
          activeField = mf;
          refreshKeyboardTargets();
          notifyArea(mf);
          return;
        case 'next-placeholder':
          mf.executeCommand('moveToNextPlaceholder');
          focusMathField(mf);
          break;
        case 'previous-placeholder':
          // From a denominator this jumps back up into the numerator; inside
          // an nth-root radicand it moves back toward the index.
          mf.executeCommand('moveUp');
          focusMathField(mf);
          break;
      }
    } else if (def.insert != null) {
      mf.executeCommand(['insert', def.insert]);
      focusMathField(mf);
    }
    mlRecord(mf);
    activeField = mf;
    refreshKeyboardTargets();
    notifyArea(mf);
  }

  /* ───────── Fallback (CDN unavailable) helpers ───────── */
  var FALLBACK_TEMPLATES = {
    'frac': { text: '()/()', cursor: 1 },
    'frac-template': { text: '()/()', cursor: 1 },
    'reciprocal': { text: '1/()', cursor: 3 },
    'reciprocal-f': { text: '1/()', cursor: 3 },
    'sqrt': { text: '√()', cursor: 2 },
    'nthroot': { text: '√[]()', cursor: 2 },
    'abs': { text: '||', cursor: 1 },
    'abs-sym': { text: '||', cursor: 1 },
    'parens': { text: '()', cursor: 1 },
    'brackets': { text: '[]', cursor: 1 },
    'x2': { text: 'x²', cursor: 2 },
    'x3': { text: 'x³', cursor: 2 },
    'xpow': { text: 'x^()', cursor: 3 },
    'xsquared': { text: 'x²', cursor: 2 },
    'ysquared': { text: 'y²', cursor: 2 },
    'superscript': { text: 'x^()', cursor: 3 },
    'subscript': { text: 'x_()', cursor: 3 },
    'xh-squared': { text: '(x-)²', cursor: 3 },
    'yk-squared': { text: '(y-)²', cursor: 3 },
    'coords': { text: '(,)', cursor: 1 },
    'focus': { text: 'F()', cursor: 2 },
    'vertex': { text: 'V()', cursor: 2 },
    'sin': { text: 'sin()', cursor: 4 },
    'cos': { text: 'cos()', cursor: 4 },
    'tan': { text: 'tan()', cursor: 4 },
    'cot': { text: 'cot()', cursor: 4 },
    'sec': { text: 'sec()', cursor: 4 },
    'csc': { text: 'csc()', cursor: 4 },
    'asin': { text: 'sin⁻¹()', cursor: 6 },
    'acos': { text: 'cos⁻¹()', cursor: 6 },
    'atan': { text: 'tan⁻¹()', cursor: 6 }
  };

  function fbStack(input) {
    var st = fallbackStacks.get(input);
    if (!st) { st = { undo: [], redo: [], val: input.value || '' }; fallbackStacks.set(input, st); }
    return st;
  }
  function fbRecord(input) {
    var st = fbStack(input);
    if (input.value !== st.val) {
      st.undo.push(st.val);
      if (st.undo.length > 150) st.undo.shift();
      st.redo = [];
      st.val = input.value;
    }
  }
  function fbDispatch(input) {
    try { input.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
  }
  function fbSetValue(input, value, caret) {
    input.value = value;
    var st = fallbackStacks.get(input);
    if (st) st.val = value;
    try { input.setSelectionRange(caret, caret); } catch (e) {}
    fbDispatch(input);
  }
  function fbInsert(input, text, cursorFromStart) {
    fbRecord(input);
    var start = input.selectionStart == null ? input.value.length : input.selectionStart;
    var end = input.selectionEnd == null ? start : input.selectionEnd;
    var before = input.value.slice(0, start), after = input.value.slice(end);
    var next = before + text + after;
    var caret = cursorFromStart == null ? before.length + text.length : before.length + cursorFromStart;
    fbSetValue(input, next, caret);
  }
  function fbNextBox(input, direction) {
    var s = input.value, pos = input.selectionStart == null ? s.length : input.selectionStart;
    var nextPos = pos;
    if (direction === 'next') {
      var after = s.slice(pos);
      var m = after.match(/[(\[,]/);
      if (m) nextPos = pos + m.index + 1;
      else {
        var close = s.slice(pos).match(/[)\]]/);
        nextPos = close ? pos + close.index + 1 : s.length;
      }
    } else {
      var before = s.slice(0, pos);
      var open = before.lastIndexOf('(');
      var bracket = before.lastIndexOf('[');
      var comma = before.lastIndexOf(',');
      // If we're just after an opening bracket, jump to the previous group;
      // otherwise toggle back to the opening bracket of the current group.
      if (pos > 0 && (s.charAt(pos - 1) === '(' || s.charAt(pos - 1) === '[' || s.charAt(pos - 1) === ',')) {
        var prev = before.slice(0, Math.max(0, pos - 1));
        var pOpen = Math.max(prev.lastIndexOf('('), prev.lastIndexOf('['));
        nextPos = pOpen >= 0 ? pOpen + 1 : 0;
      } else {
        nextPos = open >= 0 ? open + 1 : (bracket >= 0 ? bracket + 1 : (comma >= 0 ? comma + 1 : 0));
      }
    }
    try { input.setSelectionRange(nextPos, nextPos); } catch (e) {}
  }
  function executeFallbackKey(input, def) {
    try { input.focus({ preventScroll: true }); } catch (e) { try { input.focus(); } catch (e2) {} }
    if (def.action) {
      switch (def.action) {
        case 'space': fbInsert(input, ' '); break;
        case 'left':
        case 'right': {
          var p = input.selectionStart == null ? input.value.length : input.selectionStart;
          p = def.action === 'left' ? Math.max(0, p - 1) : Math.min(input.value.length, p + 1);
          try { input.setSelectionRange(p, p); } catch (e) {}
          break;
        }
        case 'backspace': {
          var st = input.selectionStart == null ? input.value.length : input.selectionStart;
          var en = input.selectionEnd == null ? st : input.selectionEnd;
          if (st === en && st > 0) st -= 1;
          if (st !== en) { fbRecord(input); fbSetValue(input, input.value.slice(0, st) + input.value.slice(en), st); }
          break;
        }
        case 'clear':
          fbRecord(input); fbSetValue(input, '', 0); break;
        case 'undo': {
          var stack = fbStack(input);
          if (stack.undo.length) {
            stack.redo.push(input.value);
            var prev = stack.undo.pop();
            fbSetValue(input, prev, prev.length);
          }
          break;
        }
        case 'redo': {
          var stackR = fbStack(input);
          if (stackR.redo.length) {
            stackR.undo.push(input.value);
            var nv = stackR.redo.pop();
            fbSetValue(input, nv, nv.length);
          }
          break;
        }
        case 'next-placeholder': fbNextBox(input, 'next'); break;
        case 'previous-placeholder': fbNextBox(input, 'prev'); break;
      }
    } else if (def.insert != null) {
      var tmpl = FALLBACK_TEMPLATES[def.key];
      if (tmpl) fbInsert(input, tmpl.text, tmpl.cursor);
      else {
        var plain = fallbackLatexToPlain(def.insert);
        fbInsert(input, plain);
      }
    }
    activeField = input;
    refreshKeyboardTargets();
  }

  /* ───────── Delegated events ───────── */
  function handleToolbarClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var tabBtn = t.closest('[data-mk-tab]');
    if (tabBtn) {
      activeTab = tabBtn.getAttribute('data-mk-tab');
      document.querySelectorAll('[data-mk-tab]').forEach(function (b) {
        var on = b.getAttribute('data-mk-tab') === activeTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.setAttribute('tabindex', on ? '0' : '-1');
      });
      document.querySelectorAll('[data-mk-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-mk-panel') !== activeTab;
      });
      return;
    }
    var toggleBtn = t.closest('[data-mk-toggle]');
    if (toggleBtn) {
      var kb = toggleBtn.closest('.math-keyboard');
      var nextCollapsed = kb ? !kb.classList.contains('is-collapsed') : !isCollapsed();
      setCollapsedPref(nextCollapsed);
      document.querySelectorAll('.math-keyboard').forEach(function (panel) {
        panel.classList.toggle('is-collapsed', nextCollapsed);
        var body = panel.querySelector('.mk-body');
        if (body) body.hidden = nextCollapsed;
        var btn = panel.querySelector('[data-mk-toggle]');
        if (btn) {
          btn.setAttribute('aria-expanded', nextCollapsed ? 'false' : 'true');
          btn.textContent = nextCollapsed ? 'Show keyboard' : 'Hide keyboard';
        }
      });
      return;
    }
    var keyBtn = t.closest('[data-mk-key]');
    if (keyBtn) {
      var panel2 = keyBtn.closest('.math-keyboard');
      var scope = panel2 ? panel2.closest('.answer-area') : keyBtn.closest('.answer-area');
      if (!scope) return;
      var def = KEY_MAP[keyBtn.getAttribute('data-mk-key')];
      if (!def) return;
      var target = resolveTarget(scope);
      if (!target) return;
      if (target.tagName === 'MATH-FIELD') executeMathLiveKey(target, def);
      else executeFallbackKey(target, def);
    }
  }

  function onFocusIn(e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('math-field[data-math-input], [data-math-input][data-math-fallback]')) {
      activeField = t;
      refreshKeyboardTargets();
    }
  }

  function onDocumentInput(e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('math-field[data-math-input]')) {
      mlRecord(t);
      if (t === activeField) updatePreviews();
    } else if (t.matches('[data-math-input][data-math-fallback]')) {
      fbRecord(t);
      if (t === activeField) updatePreviews();
    }
  }

  function startObserver() {
    initMathFields(document);
    var view = document.getElementById('view');
    if (!view || !window.MutationObserver) return;
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (node.nodeType === 1) initMathFields(node);
        }
      }
    });
    observer.observe(view, { childList: true, subtree: true });
  }

  document.addEventListener('click', handleToolbarClick);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('input', onDocumentInput, true);
  // Keep focus and the cursor inside the active math field when clicking keys.
  document.addEventListener('mousedown', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('.math-keyboard button')) e.preventDefault();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObserver);
  else startObserver();

  App.mathKeyboard = {
    available: mlAvailable,
    keyboardHTML: keyboardHTML,
    initMathFields: initMathFields,
    readFieldForStore: readFieldForStore,
    fallbackPlain: fallbackLatexToPlain,
    keys: KEY_MAP,
    tabs: TABS,
    editKeys: EDIT_KEYS
  };
})();
