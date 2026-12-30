/* Downloads: standalone HTML reports built with Blob + URL.createObjectURL (no server, no libraries). */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const U = window.CS.UI;

  function figureHtml(fig) {
    if (!fig || !fig.src) return '';
    const map = window.CS.FIGURE_EMBEDS || {};
    const src = map[fig.src] || fig.src;
    return '<figure class="q-figure"><img src="' + src + '" alt="' + U.escapeHtml(fig.alt || 'Source diagram') + '">' +
      (fig.caption ? '<figcaption>' + fig.caption + '</figcaption>' : '') + '</figure>';
  }

  function exportCss() {
    return `
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;background:#f4f5ef;color:#14201f;font-family:"Segoe UI",system-ui,-apple-system,sans-serif;line-height:1.6;font-size:15px}
.page{max-width:920px;margin:0 auto;padding:32px 20px 64px}
.report-head{background:#10211f;color:#f3f8f6;border-radius:20px;padding:28px 30px;margin-bottom:22px}
.brandline{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#7ee0cb;font-weight:700}
.report-head h1{font-family:Georgia,"Times New Roman",serif;font-weight:600;font-size:32px;line-height:1.15;margin:8px 0 8px}
.report-head p{margin:0;color:#c6d8d3;max-width:70ch}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.meta span{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:5px 12px;font-size:12.5px;color:#e5f1ee}
.card{background:#fff;border:1px solid #dfe5df;border-radius:16px;padding:22px 24px;margin:0 0 16px;box-shadow:0 2px 10px rgba(15,23,22,.04);break-inside:avoid-page}
.q-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:12px;font-size:12.5px}
.pill{display:inline-flex;align-items:center;border-radius:999px;padding:3px 10px;font-weight:700;font-size:11.5px;letter-spacing:.04em;background:#eef2ef;color:#334743}
.pill.q{background:#e2f3ef;color:#0b5d54}
.pill.ans{background:#e5f5eb;color:#14653c}
.pill.bad{background:#fde9e6;color:#9a2e22}
.pill.warn{background:#fff2d8;color:#7c5210}
h2.sec-title{font-family:Georgia,"Times New Roman",serif;font-size:23px;margin:30px 0 12px;color:#14201f}
h3.q-title{font-size:18px;margin:0 0 8px;color:#10211f}
.q-text{font-size:16px;line-height:1.65;color:#172421;margin:6px 0 12px}
.q-text sub,.q-text sup{font-size:.75em}
.q-figure{margin:12px 0;padding:10px;border:1px solid #dfe5df;border-radius:12px;background:#fafbf8;text-align:center}
.q-figure img{max-width:100%;height:auto;border-radius:8px}
.q-figure figcaption{font-size:12px;color:#62736e;margin-top:6px}
ol.choices{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:7px}
ol.choices li{display:flex;gap:10px;align-items:flex-start;border:1px solid #e0e6df;border-radius:10px;padding:8px 11px;background:#fbfcfa}
ol.choices li .letter{flex:0 0 25px;height:25px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#edf1ee;font-weight:700;font-size:12.5px;color:#2f4440}
ol.choices li.correct{border-color:#7cc79b;background:#effaf3}
ol.choices li.correct .letter{background:#1c8a5a;color:#fff}
ol.choices li.selected-wrong{border-color:#e3a59b;background:#fdf1ef}
ol.choices li.selected-wrong .letter{background:#c04536;color:#fff}
.tag{font-size:11px;font-weight:700;margin-left:8px;color:#1c7c54;white-space:nowrap}
.tag.bad{color:#b23b2e}
.hint{background:#fff7e6;border:1px solid #f1d9a9;border-left:4px solid #dfa235;border-radius:10px;padding:10px 14px;margin:12px 0;font-size:14px}
.solution{margin-top:12px}
.sol-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px}
.sol-cell{background:#f6f8f4;border:1px solid #e1e7df;border-radius:10px;padding:9px 12px;font-size:13.5px}
.sol-label{font-size:11px;text-transform:uppercase;letter-spacing:.08em;font-weight:800;color:#56706a;margin-bottom:3px}
.sol-steps{margin:8px 0 10px;padding:0;list-style:none;counter-reset:step}
.sol-steps li{display:flex;gap:10px;padding:6px 0;border-bottom:1px dashed #e1e7e1;font-size:14px}
.sol-steps li:last-child{border-bottom:0}
.step-num{flex:0 0 23px;height:23px;border-radius:50%;background:#0f766e;color:#fff;font-weight:700;font-size:12px;display:inline-flex;align-items:center;justify-content:center;margin-top:1px}
.answer-box{background:#e7f6ee;border:1px solid #a7d8bc;border-radius:10px;padding:10px 14px;font-weight:600;color:#145c3c;margin:10px 0}
.note-box{background:#eef4fb;border:1px solid #c9d9ee;border-radius:10px;padding:10px 14px;margin:10px 0;font-size:13.5px;color:#284666}
.others{font-size:13.5px;color:#3d4e4b;margin:10px 0 0}
.others strong{color:#1e2f2c}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:16px 0}
.stat{background:#fff;border:1px solid #dfe5df;border-radius:14px;padding:14px 16px}
.stat strong{display:block;font-size:24px;line-height:1.1;color:#10211f}
.stat span{font-size:12.5px;color:#61736f}
table{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:8px}
th,td{padding:8px 10px;border-bottom:1px solid #e2e8e1;text-align:left}
th{font-size:11.5px;text-transform:uppercase;letter-spacing:.07em;color:#5f746f}
.empty{background:#fff;border:1px dashed #cbd6cf;border-radius:16px;padding:28px;text-align:center;color:#536863}
footer{margin-top:28px;font-size:12.5px;color:#687a76;text-align:center}
@media(max-width:640px){.sol-grid{grid-template-columns:1fr}.report-head{padding:22px 20px}.report-head h1{font-size:26px}}
@media print{body{background:#fff}.page{max-width:none;padding:0}.card{box-shadow:none}}
`;
  }

  function reportShell(opts) {
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + U.escapeHtml(opts.title) + '</title>\n<style>' + exportCss() + '</style>\n</head>\n<body>\n<div class="page">\n' +
      '<header class="report-head"><div class="brandline">Chemistry SAAT Preparation</div><h1>' + U.escapeHtml(opts.title) + '</h1><p>' + opts.subtitle + '</p><div class="meta">' + (opts.meta || []).map(function (m) { return '<span>' + U.escapeHtml(m) + '</span>'; }).join('') + '</div></header>\n' +
      (opts.body || '') +
      '<footer>Generated ' + U.escapeHtml(U.formatDate(new Date().toISOString())) + ' · Source: ' + U.escapeHtml(DATA.meta.sourcePdf) + ' (Chapters/ Parts 4–6, book pages 381–401) · Offline report — no external files required.</footer>\n</div>\n</body>\n</html>';
  }

  function choiceListHtml(q, opts) {
    const o = opts || {};
    return '<ol class="choices">' + q.choices.map(function (c) {
      let cls = '';
      let tag = '';
      if (o.markCorrect && c.id === q.correctAnswer) { cls = ' class="correct"'; tag = '<span class="tag">✓ Correct answer</span>'; }
      if (o.selected && c.id === o.selected && c.id !== q.correctAnswer) { cls = ' class="selected-wrong"'; tag = '<span class="tag bad">✗ Selected</span>'; }
      if (o.selected && c.id === o.selected && c.id === q.correctAnswer) { tag = '<span class="tag">✓ Your answer · Correct</span>'; }
      return '<li' + cls + '><span class="letter">' + U.escapeHtml(c.id) + '</span><span class="ctext">' + c.text + tag + '</span></li>';
    }).join('') + '</ol>';
  }

  function solutionHtml(q) {
    const s = q.solution || {};
    return '<div class="solution">' +
      '<div class="sol-grid">' +
        '<div class="sol-cell"><div class="sol-label">What the question asks</div>' + s.ask + '</div>' +
        '<div class="sol-cell"><div class="sol-label">What is given</div>' + s.given + '</div>' +
        '<div class="sol-cell"><div class="sol-label">Concept tested</div>' + s.concept + '</div>' +
        '<div class="sol-cell"><div class="sol-label">Rule / formula</div>' + s.rule + '</div>' +
        '<div class="sol-cell" style="grid-column:1/-1"><div class="sol-label">Why this rule applies</div>' + s.why + '</div>' +
      '</div>' +
      '<div class="sol-label">Step-by-step working</div>' +
      '<ol class="sol-steps">' + (s.steps || []).map(function (st, i) { return '<li><span class="step-num">' + (i + 1) + '</span><div>' + st + '</div></li>'; }).join('') + '</ol>' +
      '<div class="answer-box"><strong>Final answer:</strong> ' + s.final + '</div>' +
      (s.others ? '<div class="others"><strong>Why the other choices don’t fit:</strong> ' + s.others + '</div>' : '') +
      (q.sourceNote ? '<div class="note-box"><strong>Source / accuracy note:</strong> ' + q.sourceNote + '</div>' : '') +
    '</div>';
  }

  function qLabel(q) { return q.longLabel; }

  function solvedQuestionHtml(q, index) {
    return '<article class="card">' +
      '<div class="q-head"><span class="pill q">' + U.escapeHtml(qLabel(q)) + '</span><span class="pill">' + U.escapeHtml(q.topic) + '</span><span class="pill ans">Correct answer: ' + U.escapeHtml(q.correctAnswer) + '</span><span class="pill">Question ' + index + '</span></div>' +
      '<h3 class="q-title">' + U.escapeHtml(qLabel(q)) + '</h3>' +
      '<div class="q-text">' + q.question + '</div>' + figureHtml(q.figure) + choiceListHtml(q, { markCorrect: true }) +
      '<div class="hint"><strong>Hint:</strong> ' + q.hint + '</div>' + solutionHtml(q) + '</article>';
  }

  function unsolvedQuestionHtml(q, index) {
    return '<article class="card">' +
      '<div class="q-head"><span class="pill q">' + U.escapeHtml(qLabel(q)) + '</span><span class="pill">' + U.escapeHtml(q.topic) + '</span><span class="pill">Question ' + index + '</span></div>' +
      '<h3 class="q-title">' + U.escapeHtml(qLabel(q)) + '</h3>' +
      '<div class="q-text">' + q.question + '</div>' + figureHtml(q.figure) + choiceListHtml(q, {}) + '</article>';
  }

  function questionsHtmlFor(partFilter, solved) {
    const parts = String(partFilter) === 'all' ? [4, 5, 6] : [Number(partFilter)];
    let body = '';
    let count = 0;
    parts.forEach(function (pid) {
      let qs = DATA.questionsByPart(pid);
      qs = qs.slice().sort(function (a, b) {
        if (a.set !== b.set) return a.set === 'bank' ? -1 : 1;
        return Number(a.number.split('.')[1]) - Number(b.number.split('.')[1]);
      });
      if (!qs.length) return;
      const p = DATA.getPart(pid);
      body += '<h2 class="sec-title">Part ' + pid + ' — ' + U.escapeHtml(p.name) + ' <span style="font-family:Segoe UI,sans-serif;font-size:13px;color:#63756f;font-weight:500">(' + qs.length + ' questions)</span></h2>';
      qs.forEach(function (q, i) {
        count++;
        body += solved ? solvedQuestionHtml(q, count) : unsolvedQuestionHtml(q, count);
      });
    });
    return { body: body, count: count, parts: parts };
  }

  function questions(opts) {
    const o = opts || {};
    const solved = !!o.solved;
    const part = o.part == null ? 'all' : String(o.part);
    const built = questionsHtmlFor(part, solved);
    if (!built.count) { U.toast('No questions found for that selection.', 'error'); return; }
    const scopeText = part === 'all' ? 'Parts 4, 5 and 6' : 'Part ' + part;
    const title = solved ? 'Solved Questions — ' + scopeText : 'Unsolved Question Paper — ' + scopeText;
    const subtitle = solved
      ? 'Every original question from the selected parts with its verified correct answer, hint, complete worked solution, notes on wrong choices and source accuracy notes.'
      : 'A clean practice paper containing only the original questions and answer choices — no answers, hints or explanations are included.';
    const html = reportShell({
      title: title,
      subtitle: subtitle,
      meta: [built.count + ' questions', scopeText, solved ? 'With answers & full solutions' : 'Questions only — no answers included', DATA.meta.sourcePdf],
      body: built.body
    });
    const fname = 'chemistry-saat-' + (solved ? 'solved' : 'unsolved') + '-' + (part === 'all' ? 'all-parts' : 'part-' + part) + '.html';
    download(fname, html);
    return html;
  }

  function mistakesReport() {
    const list = window.CS.Mistakes.list('all');
    const counts = window.CS.Mistakes.counts();
    let body = '';
    if (!list.length) {
      body = '<div class="empty"><h2>No mistakes logged yet</h2><p>Complete practice sessions to collect questions answered incorrectly after two attempts. They will appear here with your answers, the correct answer, explanations and review status.</p></div>';
    } else {
      body += '<div class="stats"><div class="stat"><strong>' + counts.total + '</strong><span>Total mistakes logged</span></div><div class="stat"><strong>' + counts.pending + '</strong><span>Not yet reviewed</span></div><div class="stat"><strong>' + counts.reviewed + '</strong><span>Successfully reviewed</span></div></div>';
      list.forEach(function (m, i) {
        const q = m.question;
        const stCls = m.status === 'reviewed' ? 'ans' : 'warn';
        const stText = m.status === 'reviewed' ? 'Understood · reviewed' : 'Needs review';
        body += '<article class="card">' +
          '<div class="q-head"><span class="pill q">' + U.escapeHtml(qLabel(q)) + '</span><span class="pill">' + U.escapeHtml(q.topic) + '</span><span class="pill ' + stCls + '">' + stText + '</span><span class="pill bad">' + (m.timesMissed || 1) + '× missed</span></div>' +
          '<h3 class="q-title">Question ' + (i + 1) + ' of ' + list.length + ' · ' + U.escapeHtml(qLabel(q)) + '</h3>' +
          '<div class="q-text">' + q.question + '</div>' + figureHtml(q.figure) +
          '<div class="hint"><strong>Your incorrect answers:</strong> ' + (m.wrongTexts || []).map(function (w) { return U.escapeHtml(w.id) + ' — ' + w.text; }).join('; ') + '<br><strong>Correct answer:</strong> ' + U.escapeHtml(q.correctAnswer) + ' — ' + DATA.choiceText(q, q.correctAnswer) + '<br><strong>First missed:</strong> ' + U.escapeHtml(U.formatDate(m.firstMissedAt || m.date)) + ' · <strong>Last missed:</strong> ' + U.escapeHtml(U.formatDate(m.lastMissedAt || m.date)) + ' · <strong>Attempts when logged:</strong> 2' + (m.reviewedAt ? ' · <strong>Last reviewed:</strong> ' + U.escapeHtml(U.formatDate(m.reviewedAt)) : '') + '</div>' +
          choiceListHtml(q, { markCorrect: true }) + solutionHtml(q) + '</article>';
      });
    }
    const html = reportShell({
      title: 'Mistakes Report',
      subtitle: 'Questions answered incorrectly after two practice attempts, with your answers, the correct answers, full explanations and review status.',
      meta: [counts.total + ' mistakes', counts.pending + ' need review', counts.reviewed + ' understood', DATA.meta.sourcePdf],
      body: body
    });
    download('chemistry-saat-mistakes-report.html', html);
    return html;
  }

  function examReport(resultId) {
    const history = window.CS.Progress.state.exam.history || [];
    const r = resultId ? history.find(function (x) { return x.id === resultId; }) : history[0];
    if (!r) {
      U.toast('No exam result is available yet. Complete a final exam first.', 'info');
      return null;
    }
    const scopeText = String(r.scope) === 'all' ? 'All Parts' : 'Part ' + r.scope;
    let body = '<div class="stats">' +
      '<div class="stat"><strong>' + r.total + '</strong><span>Total questions</span></div>' +
      '<div class="stat"><strong>' + r.correct + '</strong><span>Correct answers</span></div>' +
      '<div class="stat"><strong>' + r.incorrect + '</strong><span>Incorrect answers</span></div>' +
      '<div class="stat"><strong>' + r.unanswered + '</strong><span>Unanswered</span></div>' +
      '<div class="stat"><strong>' + U.fmtPct(r.percent) + '</strong><span>Final percentage</span></div>' +
      '<div class="stat"><strong>' + U.escapeHtml(U.formatDuration(r.timeTakenSec)) + '</strong><span>Time taken</span></div>' +
    '</div>';
    body += '<div class="card"><h2 class="sec-title" style="margin-top:0">Part-by-part performance</h2><table><thead><tr><th>Part</th><th>Questions</th><th>Correct</th><th>Incorrect</th><th>Unanswered</th><th>Score</th></tr></thead><tbody>' +
      (r.partStats || []).map(function (p) {
        return '<tr><td>Part ' + p.part + ' — ' + U.escapeHtml(p.name) + '</td><td>' + p.total + '</td><td>' + p.correct + '</td><td>' + p.incorrect + '</td><td>' + p.unanswered + '</td><td><strong>' + U.fmtPct(p.percent) + '</strong></td></tr>';
      }).join('') + '</tbody></table></div>';
    body += '<h2 class="sec-title">Complete question-by-question review</h2>';
    (r.details || []).forEach(function (d) {
      const q = DATA.getQuestion(d.questionId);
      if (!q) return;
      const stCls = d.selected == null ? '' : d.isCorrect ? 'ans' : 'bad';
      const stText = d.selected == null ? 'Unanswered' : d.isCorrect ? 'Correct' : 'Incorrect';
      const yourAns = d.selected == null ? 'Not answered' : d.selected + ' — ' + DATA.choiceText(q, d.selected);
      const correctAns = d.correctAnswer + ' — ' + DATA.choiceText(q, q.correctAnswer);
      body += '<article class="card">' +
        '<div class="q-head"><span class="pill q">' + U.escapeHtml(qLabel(q)) + '</span><span class="pill">' + U.escapeHtml(q.topic) + '</span><span class="pill ' + stCls + '">' + stText + '</span><span class="pill">Question ' + d.index + '</span></div>' +
        '<div class="q-text">' + q.question + '</div>' + figureHtml(q.figure) + choiceListHtml(q, { markCorrect: true, selected: d.selected }) +
        '<div class="hint"><strong>Your answer:</strong> ' + yourAns + '<br><strong>Correct answer:</strong> ' + correctAns + '<br><strong>Status:</strong> ' + stText + '</div>' +
        solutionHtml(q) + '</article>';
    });
    const html = reportShell({
      title: 'Final Exam Result & Performance Report',
      subtitle: 'Your scored Chemistry Final Exam with part-by-part performance and a complete review of all 42 questions, including answers, explanations and solutions.',
      meta: [U.formatDate(r.date), scopeText, 'Score: ' + U.fmtPct(r.percent), r.correct + '/' + r.total + ' correct', 'Timer: ' + r.timerMinutes + ' min', 'Time: ' + U.formatDuration(r.timeTakenSec)],
      body: body
    });
    const stamp = (r.date || '').slice(0, 10) || 'result';
    download('chemistry-saat-exam-result-' + stamp + '.html', html);
    return html;
  }

  function download(filename, content, mime) {
    const blob = new Blob([content], { type: (mime || 'text/html') + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
    U.toast('Download started: ' + filename, 'success', 3000);
  }

  window.CS = window.CS || {};
  window.CS.Export = {
    download: download,
    questions: questions,
    mistakesReport: mistakesReport,
    examReport: examReport
  };
})();
