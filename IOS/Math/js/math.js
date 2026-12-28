/* Mathematical answer equivalences: safe expression evaluator, unit stripping,
   LaTeX/plain-text normalisation, and field/question grading helpers. */
(function () {
  var App = window.App;
  var M = {};

  function prepare(raw) {
    var s = String(raw == null ? '' : raw).trim();
    s = s.replace(/\$/g, '');
    s = s.replace(/\\left|\\right/g, '');
    s = s.replace(/\\,|\\;|\\!|\\quad|\\qquad|\\ /g, ' ');
    s = s.replace(/\\cdot|\\times/g, '*').replace(/\\div/g, '/');
    for (var k = 0; k < 5; k++) {
      s = s.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, 'sqrt($1)');
      s = s.replace(/\\text\s*\{([^{}]*)\}/g, ' $1 ');
      s = s.replace(/\\mathrm\s*\{([^{}]*)\}/g, '$1');
    }
    s = s.replace(/\\sqrt\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)');
    s = s.replace(/\\sqrt/g, 'sqrt');
    s = s.replace(/\\(pi|theta|alpha|beta|sin|cos|tan|deg|ln|log)/g, '$1');
    s = s.replace(/[−–—]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/');
    s = s.replace(/π/g, 'pi').replace(/θ/g, 'theta').replace(/α/g, 'alpha').replace(/β/g, 'beta');
    s = s.replace(/²/g, '^2').replace(/³/g, '^3').replace(/∞/g, 'Infinity');
    s = s.replace(/\^\{([^{}]+)\}/g, '^($1)');
    s = s.replace(/[{}]/g, '');
    // radicals: √3 -> sqrt(3), √(x) -> sqrt(x), √pi -> sqrt(pi)
    s = s.replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)');
    s = s.replace(/√\s*(pi|e)\b/gi, 'sqrt($1)');
    s = s.replace(/√/g, 'sqrt');
    s = s.replace(/\bsqrt\s*(\d+(?:\.\d+)?)/gi, 'sqrt($1)');
    s = s.replace(/\bsqrt\s*(pi)\b/gi, 'sqrt($1)');
    return s;
  }

  function stripUnits(s) {
    s = String(s).replace(/°/g, '').replace(/\u00b0/g, '');
    var re = /\s*\b(cm\^?3|cm\^?2|cm|ft\^?2|ft|in\^?3|in\^?2|in|units?|unit|degrees?|degree|deg|radians?|rad|mm|km|m\^?2|m)\s*$/i;
    var guard = 0;
    while (re.test(s) && guard++ < 4) s = s.replace(re, '');
    return s.trim();
  }

  function stripAssignPrefix(s) {
    return String(s).replace(/^\s*(?:[a-zA-Zθ][a-zA-Z0-9_]*)\s*=\s*/, '');
  }

  /* Top-level split on commas/semicolons/the words 'or' and 'and'. */
  function splitValues(raw) {
    var s = String(raw == null ? '' : raw).trim();
    if (!s) return [];
    var parts = [];
    var depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '(' || c === '[') depth++;
      if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
      if (depth === 0 && (c === ',' || c === ';')) { parts.push(cur); cur = ''; continue; }
      cur += c;
    }
    parts.push(cur);
    var out = [];
    parts.forEach(function (p) {
      // split on whole-word 'or' / 'and' outside parentheses
      var seg = '', d = 0;
      for (var j = 0; j < p.length; j++) {
        var ch = p.charAt(j);
        if (ch === '(') d++;
        if (ch === ')') d = Math.max(0, d - 1);
        var rest = p.slice(j);
        if (d === 0) {
          var m = rest.match(/^(?:\s+)(or|and)(?:\s+)/i);
          if (m) { out.push(seg); seg = ''; j += m[0].length - 1; continue; }
        }
        seg += ch;
      }
      out.push(seg);
    });
    return out.map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 0; });
  }

  function tokenize(src) {
    var tokens = [], i = 0;
    while (i < src.length) {
      var c = src.charAt(i);
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        var m = src.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
        if (!m) throw new Error('Bad number');
        tokens.push({ t: 'num', v: parseFloat(m[0]) });
        i += m[0].length;
        continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var w = src.slice(i).match(/^[a-zA-Z]+/)[0];
        tokens.push({ t: 'ident', v: w.toLowerCase() });
        i += w.length;
        continue;
      }
      if ('+-*/^()'.indexOf(c) !== -1) { tokens.push({ t: 'op', v: c }); i++; continue; }
      throw new Error('Unexpected character: ' + c);
    }
    tokens.push({ t: 'eof', v: '' });
    return tokens;
  }

  var FUNCS = {
    sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan,
    asin: Math.asin, acos: Math.acos, atan: Math.atan,
    abs: Math.abs, ln: Math.log, log: function (x) { return Math.log(x) / Math.LN10; },
    exp: Math.exp, floor: Math.floor, round: Math.round
  };
  var CONSTS = { pi: Math.PI, e: Math.E };
  var STARTS_PRIMARY = { num: true, ident: true, lparen: true };

  function evaluate(src) {
    var tokens = tokenize(src);
    var pos = 0;
    function peek() { return tokens[pos]; }
    function take() { return tokens[pos++]; }
    function expect(v) {
      var t = peek();
      if (t.v !== v) throw new Error('Expected ' + v);
      return take();
    }
    function isPrimaryStart(t) {
      return t.t === 'num' || t.t === 'ident' || (t.t === 'op' && t.v === '(');
    }
    function parseExpr() {
      var val = parseTerm();
      while (peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        var op = take().v;
        var rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    }
    function parseTerm() {
      var val = parseUnary();
      while (true) {
        var t = peek();
        if (t.t === 'op' && (t.v === '*' || t.v === '/')) {
          var op = take().v;
          var rhs = parseUnary();
          val = op === '*' ? val * rhs : val / rhs;
        } else if (isPrimaryStart(t)) {
          // implicit multiplication: 2pi, 2sqrt(3), 3(4)
          var rhs2 = parseUnary();
          val = val * rhs2;
        } else break;
      }
      return val;
    }
    function parseUnary() {
      var t = peek();
      if (t.t === 'op' && (t.v === '+' || t.v === '-')) {
        take();
        var v = parseUnary();
        return t.v === '-' ? -v : v;
      }
      return parsePower();
    }
    function parsePower() {
      var base = parsePrimary();
      if (peek().t === 'op' && peek().v === '^') {
        take();
        var exp = parseUnary(); // right associative and allows negative exponents
        return Math.pow(base, exp);
      }
      return base;
    }
    function parsePrimary() {
      var t = take();
      if (t.t === 'num') return t.v;
      if (t.t === 'ident') {
        var name = t.v;
        if (Object.prototype.hasOwnProperty.call(FUNCS, name)) {
          var arg;
          if (peek().t === 'op' && peek().v === '(') {
            take();
            arg = parseExpr();
            expect(')');
          } else {
            arg = parseUnary();
          }
          return FUNCS[name](arg);
        }
        if (Object.prototype.hasOwnProperty.call(CONSTS, name)) return CONSTS[name];
        throw new Error('Unknown identifier: ' + name);
      }
      if (t.t === 'op' && t.v === '(') {
        var val = parseExpr();
        expect(')');
        return val;
      }
      throw new Error('Unexpected token: ' + t.v);
    }
    var result = parseExpr();
    if (peek().t !== 'eof') throw new Error('Unexpected trailing input');
    if (typeof result !== 'number' || !isFinite(result)) throw new Error('Non-finite result');
    return result;
  }
  M.evalRaw = evaluate;
  M.evaluate = function (raw) { return parseOneNumeric(raw); };

  function parseOneNumeric(raw) {
    var s = stripUnits(prepare(raw));
    s = stripAssignPrefix(s);
    if (!s) throw new Error('Empty');
    return evaluate(s);
  }

  function numericList(raw) {
    var prepared = stripUnits(prepare(raw));
    var parts = splitValues(prepared);
    return parts.map(function (part) { return parseOneNumeric(part); });
  }

  function closeEnough(a, b) {
    if (!isFinite(a) || !isFinite(b)) return false;
    var tol = Math.max(0.004, 0.001 * Math.max(Math.abs(a), Math.abs(b), 1));
    return Math.abs(a - b) <= tol;
  }
  M.closeEnough = closeEnough;

  function uniqueNumeric(arr) {
    var out = [];
    arr.forEach(function (v) {
      if (!out.some(function (u) { return closeEnough(u, v); })) out.push(v);
    });
    return out.sort(function (a, b) { return a - b; });
  }

  function numericSetsMatch(given, accepted) {
    var g = uniqueNumeric(given), a = uniqueNumeric(accepted);
    if (g.length !== a.length) return false;
    for (var i = 0; i < g.length; i++) if (!closeEnough(g[i], a[i])) return false;
    return true;
  }

  function normText(s) {
    return prepare(s).toLowerCase().replace(/\s+/g, ' ').trim()
      .replace(/^the\s+/, '').replace(/[.!]+$/g, '').trim();
  }
  function normExpression(s) {
    return prepare(s).toLowerCase().replace(/\s+/g, '').replace(/[()]/g, '');
  }
  function normEquation(s) {
    return prepare(s).toLowerCase().replace(/\s+/g, '').replace(/\*/g, '');
  }
  function parsePoint(raw) {
    var s = String(raw == null ? '' : raw).trim();
    s = s.replace(/^[\[(]\s*/, '').replace(/\s*[\])]$/, '');
    // allow (x, y) = (2, -1) style
    var eq = s.indexOf('=');
    if (eq !== -1) s = s.slice(eq + 1).trim().replace(/^[\[(]\s*/, '').replace(/\s*[\])]$/, '');
    var parts = [];
    var depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === ',' && depth === 0) { parts.push(cur); cur = ''; }
      else cur += c;
    }
    parts.push(cur);
    if (parts.length !== 2) return null;
    try {
      return [parseOneNumeric(parts[0].replace(/^\s*x\s*=\s*/i, '')), parseOneNumeric(parts[1].replace(/^\s*y\s*=\s*/i, ''))];
    } catch (err) { return null; }
  }

  M.gradeField = function (field, raw) {
    var kind = field.kind || 'numeric';
    var givenRaw = raw == null ? '' : String(raw).trim();
    var accepted = field.accepted || [];
    var expectedDisplay = field.answerDisplay || accepted[0] || '';
    var blank = givenRaw.length === 0;
    var result = { correct: false, blank: blank, given: givenRaw, expectedDisplay: expectedDisplay };
    if (blank) return result;

    if (kind === 'select') {
      var gn = givenRaw.toLowerCase().replace(/\s+/g, ' ').trim();
      result.correct = accepted.some(function (a) { return a.toLowerCase().replace(/\s+/g, ' ').trim() === gn; });
      return result;
    }
    if (kind === 'word') {
      var w = normText(givenRaw);
      result.correct = accepted.some(function (a) { return normText(a) === w; });
      return result;
    }
    if (kind === 'expression') {
      var e = normExpression(givenRaw);
      result.correct = accepted.some(function (a) { return normExpression(a) === e; });
      return result;
    }
    if (kind === 'equation') {
      var q = normEquation(givenRaw);
      result.correct = accepted.some(function (a) { return normEquation(a) === q; });
      return result;
    }
    if (kind === 'point') {
      var p = parsePoint(givenRaw);
      if (!p) return result;
      result.correct = accepted.some(function (a) {
        var ap = parsePoint(a);
        return ap && closeEnough(p[0], ap[0]) && closeEnough(p[1], ap[1]);
      });
      return result;
    }
    // numeric (default)
    var gvals, avals = [];
    try {
      gvals = numericList(givenRaw);
      accepted.forEach(function (a) { numericList(a).forEach(function (v) { avals.push(v); }); });
    } catch (err) { return result; }
    if (!gvals.length || !avals.length) return result;
    result.correct = numericSetsMatch(gvals, avals);
    return result;
  };

  M.getResponseValue = function (q, response) {
    if (q.type === 'short') {
      if (response && typeof response === 'object') return response.value == null ? '' : String(response.value);
      return response == null ? '' : String(response);
    }
    if (q.type === 'multi') {
      if (response && typeof response === 'object' && response.fields) return response.fields;
      return {};
    }
    if (q.type === 'work') {
      if (response && typeof response === 'object') return response.text == null ? '' : String(response.text);
      return response == null ? '' : String(response);
    }
    return response == null ? '' : String(response);
  };

  M.getWork = function (q, response) {
    if (!response || typeof response !== 'object') return '';
    return response.work == null ? '' : String(response.work);
  };

  M.isAnyResponse = function (q, response) {
    if (!response) return false;
    if (q.type === 'mcq' || q.type === 'tf') return typeof response === 'string' && response.length > 0;
    if (q.type === 'work') return M.getResponseValue(q, response).trim().length > 0;
    if (q.type === 'short') return M.getResponseValue(q, response).trim().length > 0 || M.getWork(q, response).trim().length > 0;
    if (q.type === 'multi') {
      var vals = M.getResponseValue(q, response);
      return (q.fields || []).some(function (f) { return vals[f.id] != null && String(vals[f.id]).trim().length > 0; }) || M.getWork(q, response).trim().length > 0;
    }
    return false;
  };

  M.isObjectiveAnswered = function (q, response) {
    if (!response) return false;
    if (q.type === 'mcq' || q.type === 'tf') return typeof response === 'string' && response.length > 0;
    if (q.type === 'work') return M.getResponseValue(q, response).trim().length > 0;
    if (q.type === 'short') return M.getResponseValue(q, response).trim().length > 0;
    if (q.type === 'multi') {
      var vals = M.getResponseValue(q, response);
      return (q.fields || []).every(function (f) { return vals[f.id] != null && String(vals[f.id]).trim().length > 0; });
    }
    return false;
  };

  /* Grade one question from a stored response. Work-type questions are manual. */
  M.gradeQuestion = function (q, response) {
    if (q.type === 'mcq' || q.type === 'tf') {
      var selected = typeof response === 'string' ? response : '';
      return { gradable: true, answered: selected.length > 0, correct: selected === q.answer, selected: selected, fieldResults: [] };
    }
    if (q.type === 'work') {
      var text = M.getResponseValue(q, response).trim();
      return { gradable: false, manual: true, answered: text.length > 0, correct: null, fieldResults: [] };
    }
    if (q.type === 'short') {
      var fieldSpec = { kind: q.kind || 'numeric', accepted: q.accepted || [], answerDisplay: q.answerDisplay };
      var fr = M.gradeField(fieldSpec, M.getResponseValue(q, response));
      return {
        gradable: true, answered: !fr.blank, correct: fr.correct,
        fieldResults: [{ id: 'answer', label: 'Answer', result: fr }]
      };
    }
    if (q.type === 'multi') {
      var vals = M.getResponseValue(q, response);
      var frs = (q.fields || []).map(function (f) {
        return { id: f.id, label: f.label, result: M.gradeField(f, vals[f.id]) };
      });
      var allCorrect = frs.every(function (x) { return x.result.correct; });
      var anyNonBlank = frs.some(function (x) { return !x.result.blank; });
      return { gradable: true, answered: anyNonBlank, correct: anyNonBlank && allCorrect, fieldResults: frs };
    }
    return { gradable: false, answered: false, correct: null, fieldResults: [] };
  };

  M.fieldDisplay = function (q, field, raw) {
    if (raw == null || String(raw).trim() === '') return '<span class="answer-blank">No answer</span>';
    return App.rich(String(raw));
  };

  App.math = M;
})();
