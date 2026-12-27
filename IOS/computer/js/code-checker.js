/* ==========================================================================
   code-checker.js — Python token comparison & feedback (vanilla JS)
   Used by: practical code writing challenges, worksheet solve (code items),
            exam simulator coding questions.
   Compares tokens, strings, numbers, symbols, line order and indentation.
   Ignores blank lines and cosmetic spaces between tokens.
   ========================================================================== */

const CodeChecker = (function () {
  const PY_KEYWORDS = new Set([
    "False", "None", "True", "and", "as", "assert", "async", "await", "break", "class",
    "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global",
    "if", "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise",
    "return", "try", "while", "with", "yield"
  ]);

  const MULTI_OPS = ["**=", "//=", "<<=", ">>=", "==", "!=", "<=", ">=", "**", "//", "+=", "-=", "*=", "/=", "%=", "->", ":=", "<<", ">>"];
  const SINGLE_OPS = "+-*/%=<>!&|^~@";
  const PUNCT = "()[]{},:.";

  /* Convert CRLF to LF, expand leading tabs, trim trailing spaces, drop blank lines. */
  function prepareLines(code) {
    const raw = String(code == null ? "" : code).replace(/\r\n?/g, "\n").split("\n");
    const out = [];
    raw.forEach((line, idx) => {
      let l = line.replace(/^\t+/, (m) => "    ".repeat(m.length));
      l = l.replace(/[ \t]+$/, "");
      if (l.trim() === "") return;
      out.push({ text: l, submittedLine: idx + 1 });
    });
    return out;
  }

  function getIndent(text) {
    const m = text.match(/^ */);
    return m ? m[0].length : 0;
  }

  function tokenizeLine(line) {
    const tokens = [];
    let i = 0;
    while (i < line.length) {
      const ch = line[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === "#") {
        tokens.push({ type: "comment", value: line.slice(i).replace(/\s+$/, ""), raw: line.slice(i).replace(/\s+$/, "") });
        break;
      }
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        let closed = false;
        while (j < line.length) {
          if (line[j] === "\\") { j += 2; continue; }
          if (line[j] === ch) { j++; closed = true; break; }
          j++;
        }
        const raw = line.slice(i, Math.min(j, line.length));
        tokens.push({ type: "string", value: raw, raw, closed });
        i = j;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < line.length && /[0-9._]/.test(line[j])) j++;
        const raw = line.slice(i, j);
        tokens.push({ type: "number", value: raw, raw });
        i = j;
        continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        let j = i;
        while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
        const raw = line.slice(i, j);
        tokens.push({ type: "name", value: raw, raw });
        i = j;
        continue;
      }
      const three = line.slice(i, i + 3);
      const two = line.slice(i, i + 2);
      if (["//=", "**=", "<<=", ">>="].includes(three)) {
        tokens.push({ type: "op", value: three, raw: three }); i += 3; continue;
      }
      if (MULTI_OPS.includes(two)) {
        tokens.push({ type: "op", value: two, raw: two }); i += 2; continue;
      }
      if (SINGLE_OPS.includes(ch) || PUNCT.includes(ch)) {
        tokens.push({ type: "op", value: ch, raw: ch }); i += 1; continue;
      }
      tokens.push({ type: "op", value: ch, raw: ch }); i += 1;
    }
    return tokens;
  }

  function tokenSig(tokens) {
    return tokens.map((t) => t.raw).join("\u0001");
  }

  function lineInfo(entry) {
    const tokens = tokenizeLine(entry.text);
    return {
      text: entry.text,
      trimmed: entry.text.trim(),
      indent: getIndent(entry.text),
      tokens: tokens,
      tokenSig: tokenSig(tokens),
      submittedLine: entry.submittedLine
    };
  }

  function sameTokens(a, b) {
    return a.tokenSig === b.tokenSig;
  }
  function sameLine(a, b) {
    return a.indent === b.indent && a.tokenSig === b.tokenSig;
  }

  /* ----------------------------- Token LCS diff ---------------------------- */
  function tokenDiff(expTokens, actTokens) {
    const n = expTokens.length, m = actTokens.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (expTokens[i].raw === actTokens[j].raw && expTokens[i].type === actTokens[j].type) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }
    const ops = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (expTokens[i].raw === actTokens[j].raw && expTokens[i].type === actTokens[j].type) {
        ops.push({ op: "same", exp: expTokens[i], act: actTokens[j] });
        i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        ops.push({ op: "del", exp: expTokens[i] });
        i++;
      } else {
        ops.push({ op: "ins", act: actTokens[j] });
        j++;
      }
    }
    while (i < n) { ops.push({ op: "del", exp: expTokens[i] }); i++; }
    while (j < m) { ops.push({ op: "ins", act: actTokens[j] }); j++; }

    /* Group consecutive del/ins into paired mismatches */
    const changes = [];
    let k = 0;
    while (k < ops.length) {
      if (ops[k].op === "same") { k++; continue; }
      const dels = [], inss = [];
      while (k < ops.length && ops[k].op !== "same") {
        if (ops[k].op === "del") dels.push(ops[k].exp);
        else inss.push(ops[k].act);
        k++;
      }
      const pairs = Math.min(dels.length, inss.length);
      for (let p = 0; p < pairs; p++) changes.push({ kind: "mismatch", exp: dels[p], act: inss[p] });
      for (let p = pairs; p < dels.length; p++) changes.push({ kind: "missing", exp: dels[p] });
      for (let p = pairs; p < inss.length; p++) changes.push({ kind: "extra", act: inss[p] });
    }
    return changes;
  }

  function isLastToken(tokens, token) {
    return tokens.length > 0 && tokens[tokens.length - 1] === token;
  }

  function nextTokenIsCall(tokens, index) {
    return index + 1 < tokens.length && tokens[index + 1].type === "op" && tokens[index + 1].raw === "(";
  }

  function stripQuotes(raw) {
    if (raw.length >= 2 && (raw[0] === '"' || raw[0] === "'") && raw[raw.length - 1] === raw[0]) {
      return { quote: raw[0], inner: raw.slice(1, -1), closed: true };
    }
    return { quote: raw[0], inner: raw.slice(1), closed: false };
  }

  function describeToken(t) {
    return "`" + t.raw + "`";
  }

  /* Build human-friendly issues for one mismatching line (tokens differ). */
  function tokenIssuesForLine(exp, act, lineLabel) {
    const issues = [];
    const changes = tokenDiff(exp.tokens, act.tokens);
    let lineSpecificCount = 0;

    changes.forEach((c) => {
      if (c.kind === "mismatch") {
        const e = c.exp, a = c.act;
        if (e.type === "number" && a.type === "number") {
          issues.push({ type: "value", message: `Line ${lineLabel}: wrong value — expected ${e.raw}, but found ${a.raw}.` });
        } else if (e.type === "string" && a.type === "string") {
          const es = stripQuotes(e.raw), as = stripQuotes(a.raw);
          if (es.inner === as.inner) {
            issues.push({ type: "string", message: `Line ${lineLabel}: check the quotes — expected ${e.raw}, but found ${a.raw}.` });
          } else {
            issues.push({ type: "string", message: `Line ${lineLabel}: wrong text inside quotes — expected ${e.raw}, but found ${a.raw}. Check spelling and spaces inside the quotes.` });
          }
        } else if (e.type === "name" && a.type === "name") {
          if (e.raw.toLowerCase() === a.raw.toLowerCase()) {
            issues.push({ type: "case", message: `Line ${lineLabel}: check capitalization — expected \`${e.raw}\`, but found \`${a.raw}\`. Python is case-sensitive.` });
          } else if (PY_KEYWORDS.has(e.raw) || PY_KEYWORDS.has(a.raw)) {
            issues.push({ type: "word", message: `Line ${lineLabel}: wrong keyword — expected \`${e.raw}\`, but found \`${a.raw}\`.` });
          } else {
            const expIdx = exp.tokens.indexOf(e);
            const role = nextTokenIsCall(exp.tokens, expIdx) ? "command/function" : "name";
            if (role === "command/function") {
              issues.push({ type: "command", message: `Line ${lineLabel}: wrong command — expected \`${e.raw}\`, but found \`${a.raw}\`.` });
            } else {
              issues.push({ type: "name", message: `Line ${lineLabel}: wrong name — expected \`${e.raw}\`, but found \`${a.raw}\`.` });
            }
          }
        } else {
          issues.push({ type: "symbol", message: `Line ${lineLabel}: expected \`${e.raw}\`, but found \`${a.raw}\`.` });
        }
      } else if (c.kind === "missing") {
        const e = c.exp;
        if (e.type === "op") {
          if (e.raw === ":" && isLastToken(exp.tokens, e)) {
            issues.push({ type: "symbol", message: `Line ${lineLabel}: missing colon (:) at the end of the line.` });
          } else if (e.raw === ":") {
            issues.push({ type: "symbol", message: `Line ${lineLabel}: missing colon (:).` });
          } else {
            issues.push({ type: "symbol", message: `Line ${lineLabel}: missing symbol ${describeToken(e)}.` });
          }
        } else if (e.type === "string") {
          issues.push({ type: "string", message: `Line ${lineLabel}: missing the text ${describeToken(e)}.` });
        } else if (e.type === "number") {
          issues.push({ type: "value", message: `Line ${lineLabel}: missing the value ${e.raw}.` });
        } else {
          const expIdx = exp.tokens.indexOf(e);
          const role = nextTokenIsCall(exp.tokens, expIdx) ? "command" : "word";
          issues.push({ type: role === "command" ? "command" : "word", message: `Line ${lineLabel}: missing the ${role} \`${e.raw}\`.` });
        }
      } else if (c.kind === "extra") {
        const a = c.act;
        if (a.type === "op") {
          if (a.raw === ":" && isLastToken(act.tokens, a) && !isLastToken(exp.tokens, { raw: ":", type: "op" })) {
            const expectedLast = exp.tokens[exp.tokens.length - 1];
            issues.push({ type: "symbol", message: `Line ${lineLabel}: unexpected colon (:) at the end — expected ${expectedLast ? "`" + expectedLast.raw + "`" : "a different ending"} instead.` });
          } else {
            issues.push({ type: "symbol", message: `Line ${lineLabel}: unexpected extra symbol ${describeToken(a)}.` });
          }
        } else if (a.type === "string") {
          issues.push({ type: "string", message: `Line ${lineLabel}: unexpected extra text ${describeToken(a)}.` });
        } else if (a.type === "number") {
          issues.push({ type: "value", message: `Line ${lineLabel}: unexpected extra value ${a.raw}.` });
        } else {
          issues.push({ type: "word", message: `Line ${lineLabel}: unexpected extra word \`${a.raw}\`.` });
        }
      }
      lineSpecificCount++;
    });

    /* If the line is very different, compress the flood of token messages. */
    if (issues.length > 6) {
      const shown = issues.slice(0, 4);
      shown.push({ type: "syntax", message: `Line ${lineLabel}: ${issues.length - 4} more difference(s) on this line — compare it carefully with the expected statement.` });
      return shown;
    }
    return issues;
  }

  function hintForLine(expectedInfo) {
    const toks = expectedInfo.tokens.filter((t) => t.type !== "comment");
    if (!toks.length) return "(blank line)";
    const isName = (t) => t && t.type === "name";
    const isDot = (t) => t && t.type === "op" && t.raw === ".";
    const isParen = (t) => t && t.type === "op" && t.raw === "(";
    if (isName(toks[0]) && isDot(toks[1]) && isName(toks[2]) && isParen(toks[3])) {
      return `${toks[0].raw}.${toks[2].raw}(...)`;
    }
    if (isDot(toks[0]) && isName(toks[1]) && isParen(toks[2])) {
      return `.${toks[1].raw}(...)`;
    }
    if (isName(toks[0]) && isParen(toks[1])) {
      return `${toks[0].raw}(...)`;
    }
    if (isName(toks[0])) {
      if (PY_KEYWORDS.has(toks[0].raw)) return `${toks[0].raw} ...`;
      if (toks.length === 1) return toks[0].raw;
      return `${toks[0].raw} ...`;
    }
    return "(a line with different symbols)";
  }

  function compareLines(expectedCode, submittedCode) {
    const expEntries = prepareLines(expectedCode);
    const actEntries = prepareLines(submittedCode);
    const exp = expEntries.map(lineInfo);
    const act = actEntries.map(lineInfo);

    const exact = exp.length === act.length && exp.every((l, i) => sameLine(l, act[i]));
    if (exact) {
      return {
        passed: true, empty: false, cost: 0, similarity: 1, expectedLineCount: exp.length,
        submittedLineCount: act.length, issues: [], summary: "Perfect! Your code matches the original line for line."
      };
    }

    const n = exp.length, m = act.length;
    /* Levenshtein alignment over lines: match (0), substitute / delete / insert (1) */
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n; i >= 0; i--) dp[i][m] = n - i;
    for (let j = m; j >= 0; j--) dp[n][j] = m - j;
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (sameLine(exp[i], act[j])) {
          dp[i][j] = dp[i + 1][j + 1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i + 1][j + 1], dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }
    const rawOps = [];
    let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && sameLine(exp[i], act[j])) {
        rawOps.push({ op: "match", exp: i, act: j }); i++; j++;
      } else if (i < n && j < m && 1 + dp[i + 1][j + 1] === dp[i][j]) {
        rawOps.push({ op: "sub", exp: i, act: j }); i++; j++;
      } else if (i < n && 1 + dp[i + 1][j] === dp[i][j]) {
        rawOps.push({ op: "del", exp: i }); i++;
      } else {
        rawOps.push({ op: "ins", act: j }); j++;
      }
    }

    const indentOps = [];      /* tokens equal, indentation differs */
    const subPairsAll = [];    /* raw substitutions (tokens differ) */
    const unmatchedExp = [];   /* entries: { eIdx, sub? } */
    const unmatchedAct = [];   /* entries: { aIdx, sub? } */
    let matchedCount = 0;

    rawOps.forEach((op) => {
      if (op.op === "match") { matchedCount++; return; }
      if (op.op === "sub") {
        const e = exp[op.exp], a = act[op.act];
        if (sameTokens(e, a)) {
          indentOps.push({ eIdx: op.exp, aIdx: op.act });
        } else {
          const sp = { eIdx: op.exp, aIdx: op.act };
          subPairsAll.push(sp);
          unmatchedExp.push({ eIdx: op.exp, sub: sp });
          unmatchedAct.push({ aIdx: op.act, sub: sp });
        }
      } else if (op.op === "del") {
        unmatchedExp.push({ eIdx: op.exp, sub: null });
      } else if (op.op === "ins") {
        unmatchedAct.push({ aIdx: op.act, sub: null });
      }
    });

    /* Lines whose tokens exist in the other list but at another position are out of order. */
    const usedAct = new Set();
    const usedExp = new Set();
    const usedSub = new Set();
    const orderOps = [];
    unmatchedExp.forEach((ce) => {
      if (usedExp.has(ce.eIdx)) return;
      const e = exp[ce.eIdx];
      const match = unmatchedAct.find((ca) => !usedAct.has(ca.aIdx) && sameTokens(e, act[ca.aIdx]));
      if (match) {
        usedExp.add(ce.eIdx);
        usedAct.add(match.aIdx);
        if (ce.sub) usedSub.add(ce.sub);
        if (match.sub) usedSub.add(match.sub);
        orderOps.push({ eIdx: ce.eIdx, aIdx: match.aIdx });
      }
    });

    const issues = [];

    /* 1) Out-of-order lines */
    orderOps.forEach((o) => {
      const e = exp[o.eIdx], a = act[o.aIdx];
      issues.push({
        type: "order",
        message: `Out of order: line ${o.aIdx + 1} of your code (\`${a.trimmed}\`) belongs at position ${o.eIdx + 1}. Move it to the correct place.`
      });
    });

    /* 2) Indentation-only differences */
    indentOps.forEach((o) => {
      const e = exp[o.eIdx], a = act[o.aIdx];
      const lineLabel = `${o.eIdx + 1}`;
      if (e.indent === 0) {
        issues.push({ type: "indent", message: `Indentation on line ${lineLabel}: expected 0 spaces (start at the left edge), but found ${a.indent}. Remove the extra indentation.` });
      } else {
        const extra = e.indent === 4 ? " Loop bodies use 4 spaces." : e.indent === 8 ? " Nested loop bodies use 8 spaces." : "";
        issues.push({ type: "indent", message: `Indentation on line ${lineLabel}: expected ${e.indent} spaces, but found ${a.indent}.${extra}` });
      }
    });

    /* 3) Substitutions (same position, different tokens) */
    const remainingSubs = subPairsAll.filter((sp) => !usedSub.has(sp));
    remainingSubs.sort((x, y) => x.eIdx - y.eIdx);
    remainingSubs.forEach((sp) => {
      const e = exp[sp.eIdx], a = act[sp.aIdx];
      tokenIssuesForLine(e, a, String(sp.eIdx + 1)).forEach((it) => issues.push(it));
    });

    /* 4) Missing expected lines (those not used by order or substitution) */
    const missingExps = [];
    unmatchedExp.forEach((ce) => {
      if (ce.sub && !usedSub.has(ce.sub)) return;          /* handled as substitution */
      if (usedExp.has(ce.eIdx)) return;                    /* handled as out of order */
      missingExps.push(ce.eIdx);
    });
    missingExps.sort((x, y) => x - y);
    missingExps.forEach((eIdx) => {
      const e = exp[eIdx];
      const between = (eIdx > 0 && eIdx + 1 < exp.length)
        ? ` It belongs between \`${exp[eIdx - 1].trimmed}\` and \`${exp[eIdx + 1].trimmed}\`.`
        : (eIdx === 0 && exp.length > 1 ? ` It belongs before \`${exp[1].trimmed}\`.` : (eIdx > 0 ? ` It belongs after \`${exp[eIdx - 1].trimmed}\`.` : ""));
      issues.push({
        type: "missing-line",
        message: `Missing line ${eIdx + 1}: your code skips a line that starts with \`${hintForLine(e)}\`.${between}`
      });
    });

    /* 5) Extra submitted lines */
    const extraActs = [];
    unmatchedAct.forEach((ca) => {
      if (ca.sub && !usedSub.has(ca.sub)) return;          /* handled as substitution */
      if (usedAct.has(ca.aIdx)) return;                    /* handled as out of order */
      extraActs.push(ca.aIdx);
    });
    extraActs.sort((x, y) => x - y);
    extraActs.forEach((aIdx) => {
      const a = act[aIdx];
      issues.push({
        type: "extra-line",
        message: `Extra line at line ${aIdx + 1} of your code: \`${a.trimmed}\` does not belong in the original code.`
      });
    });

    /* Fallback safety: never report "not passed" with zero issues */
    if (issues.length === 0) {
      issues.push({ type: "syntax", message: "Your code does not match the original yet. Check the order of lines, indentation, and punctuation." });
    }

    const cost = dp[0][0];
    const similarity = Math.max(0, 1 - cost / Math.max(n, m, 1));
    let summary;
    if (issues.length === 1) summary = "Almost there — 1 difference remains.";
    else summary = `Not yet — ${issues.length} differences found. Fix them and try again.`;

    return {
      passed: false, empty: false, cost, similarity,
      expectedLineCount: exp.length, submittedLineCount: act.length,
      issues, summary
    };
  }

  /* Public: strict comparison (used by the code-writing challenges). */
  function compareCode(expectedCode, submittedCode) {
    if (!String(submittedCode == null ? "" : submittedCode).trim()) {
      return {
        passed: false, empty: true, cost: 999, similarity: 0,
        expectedLineCount: prepareLines(expectedCode).length, submittedLineCount: 0,
        issues: [{ type: "empty", message: "Your code is empty. Write the full code before checking." }],
        summary: "Your code is empty."
      };
    }
    return compareLines(expectedCode, submittedCode);
  }

  function prepareForPattern(code) {
    return prepareLines(code).map((x) => x.text).join("\n");
  }

  /* Public: exam evaluation with accepted variants / patterns. */
  function evaluateSubmission(submittedCode, expectedCode, options) {
    options = options || {};
    const variations = Array.isArray(options.acceptedVariations) ? options.acceptedVariations : [];
    const patterns = Array.isArray(options.acceptPatterns) ? options.acceptPatterns : [];

    if (!String(submittedCode == null ? "" : submittedCode).trim()) {
      return compareCode(expectedCode, submittedCode);
    }

    /* 1) Exact expected code */
    const main = compareLines(expectedCode, submittedCode);
    if (main.passed) {
      return Object.assign({}, main, { matched: "expected", matchedIndex: -1, matchedNote: null, summary: "Correct! Your code matches the expected solution." });
    }

    /* 2) Accepted full-code variations */
    let best = { result: main, source: "expected", index: -1, note: null };
    for (let idx = 0; idx < variations.length; idx++) {
      const alt = variations[idx];
      if (!alt || typeof alt.code !== "string") continue;
      const res = compareLines(alt.code, submittedCode);
      if (res.passed) {
        return Object.assign({}, res, {
          matched: "variation", matchedIndex: idx, matchedNote: alt.note || null,
          summary: "Correct! Your answer matches an accepted variation of the expected solution."
        });
      }
      if (res.cost < best.result.cost) {
        best = { result: res, source: "variation", index: idx, note: alt.note || null };
      }
    }

    /* 3) Accepted structural patterns (flexible variable names / messages) */
    if (patterns.length) {
      const candidate = prepareForPattern(submittedCode);
      for (let idx = 0; idx < patterns.length; idx++) {
        const p = patterns[idx];
        if (!p || !p.regex) continue;
        let rx;
        try {
          rx = p.regex instanceof RegExp ? p.regex : new RegExp(p.regex);
        } catch (err) {
          continue;
        }
        if (rx.test(candidate)) {
          return {
            passed: true, empty: false, cost: 0, similarity: 1,
            expectedLineCount: prepareLines(expectedCode).length,
            submittedLineCount: prepareLines(submittedCode).length,
            issues: [], summary: "Correct! Your answer matches an accepted equivalent solution.",
            matched: "pattern", matchedIndex: idx, matchedPatternIndex: idx, matchedNote: p.note || null
          };
        }
      }
    }

    /* Failed: return feedback from the closest comparison (prefer the main expected solution on ties) */
    return Object.assign({}, best.result, {
      passed: false, empty: false, matched: null, closestSource: best.source, closestIndex: best.index
    });
  }

  /* Small public helper for displaying line count */
  function countNonEmptyLines(code) {
    return prepareLines(code).length;
  }

  return {
    compareCode,
    evaluateSubmission,
    countNonEmptyLines,
    prepareLines,
    tokenizeLine,
    /* exposed for automated tests */
    _internals: { compareLines, tokenDiff, prepareLines, tokenizeLine }
  };
})();

window.CodeChecker = CodeChecker;
