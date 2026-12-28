/* Printable paper generator for every assessment and both final exam models.
   Uses a print-ready HTML document inside a preview modal and calls the
   browser's native print dialog (window.print) on the iframe document. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var Cat = App.catalog;

  function paperLabel(activityId) {
    var entry = Cat.getCollection(activityId);
    if (!entry) return 'Paper';
    var c = entry.collection;
    if (entry.catalogType === 'exam') return c.predicted ? 'Final Exam Model 2 — Predicted Practice Exam' : "Final Exam Model 1 — Teacher's Original Exam";
    if (entry.catalogType === 'saat') return c.title + ' — SAAT Question Bank';
    return c.title + ' — ' + c.subtitle;
  }

  function keyNote(entry, solved) {
    var c = entry.collection;
    if (!solved) return '';
    if (entry.catalogType === 'saat') return 'Solved version. ' + c.answerKeySource;
    if (entry.catalogType === 'exam') return 'Solved version. ' + c.answerKeySource;
    return 'Solved version. No answer key is printed in All AssessG12.pdf; every key and solution here was independently worked and verified for this study platform.';
  }

  function unsolvedNote(entry) {
    var c = entry.collection;
    if (entry.catalogType === 'exam') {
      if (c.predicted) return 'PREDICTED PRACTICE EXAM — NOT OFFICIAL. This is a practice prediction built from the supplied assessments; it is not an official teacher paper and not a guarantee of the real final.';
      return "Reconstructed from the teacher's original final exam PDF (finalteacher.pdf). The source contains no answer key.";
    }
    if (entry.catalogType === 'saat') return 'Original SAAT questions and diagrams from ' + c.sourceFile + '.';
    return 'Original assessment from ' + c.sourceFile + ' (' + c.sourcePages + ').';
  }

  function sectionMeta(entry, section, qs) {
    if (entry.catalogType === 'exam') {
      var s = section;
      return { label: s.label || '', title: s.title || '', note: s.range || (qs.length + ' questions'), instruction: s.instruction || '' };
    }
    return { label: section.label || '', title: section.title || '', note: qs.length + (qs.length === 1 ? ' question' : ' questions'), instruction: section.instruction || '' };
  }

  function answerSpace(q, collected) {
    var html = '';
    if (q.type === 'mcq' || q.type === 'tf') {
      return '<div class="answer-line"><strong>Answer:</strong> <span class="blank-line"></span></div>';
    }
    if (q.type === 'short') {
      html += '<div class="answer-line"><strong>Answer:</strong> <span class="blank-line"></span></div>';
      if (q.showWork) html += '<div class="work-box"><span class="work-box-label">Show your work</span></div>';
      return html;
    }
    if (q.type === 'multi') {
      (q.fields || []).forEach(function (f) {
        html += '<div class="answer-line"><strong>' + App.rich(f.label) + '</strong> <span class="blank-line"></span></div>';
      });
      if (q.showWork) html += '<div class="work-box"><span class="work-box-label">Show your work</span></div>';
      return html;
    }
    if (q.type === 'work') {
      return '<div class="work-box work-box-tall"><span class="work-box-label">Show your work</span></div>';
    }
    return html;
  }

  function choicesHTML(q, solved) {
    if (q.type !== 'mcq' && q.type !== 'tf') return '';
    var html = '<div class="paper-choices' + (q.type === 'tf' ? ' paper-choices-tf' : '') + '">';
    (q.choices || []).forEach(function (ch) {
      var isCorrect = solved && ch.key === q.answer;
      html += '<div class="paper-choice' + (isCorrect ? ' is-correct' : '') + '">' +
        '<span class="paper-choice-key">' + esc(ch.key) + '</span>' +
        '<span class="paper-choice-text">' + App.rich(ch.text) + '</span>' +
        (isCorrect ? '<span class="paper-correct-flag">Correct</span>' : '') +
      '</div>';
    });
    html += '</div>';
    return html;
  }

  function solutionHTML(q) {
    var R = App.render;
    var html = '<div class="paper-solution">';
    html += '<div class="paper-solution-answer"><strong>Correct answer:</strong> ' + R.correctAnswerHTML(q) + '</div>';
    html += '<div class="paper-solution-title">Step-by-step solution</div><ol class="paper-steps">' +
      (q.steps || []).map(function (s) { return '<li>' + App.rich(s) + '</li>'; }).join('') + '</ol>';
    if (q.why) html += '<p class="paper-why"><strong>Why:</strong> ' + App.rich(q.why) + '</p>';
    var rules = (q.ruleIds || []).map(function (id) { return Cat.rule(id); }).filter(Boolean);
    if (rules.length) {
      html += '<div class="paper-rules"><strong>Rules used:</strong> ' + rules.map(function (r) {
        return '<span class="paper-rule">' + esc(r.name) + ' <span class="paper-rule-formula">' + App.rich(r.formula) + '</span></span>';
      }).join(' ') + '</div>';
    }
    if (q.verificationNote) html += '<p class="paper-note"><strong>Verification note:</strong> ' + esc(q.verificationNote) + '</p>';
    html += '</div>';
    return html;
  }

  function buildPaperHTML(activityId, solved) {
    var entry = Cat.getCollection(activityId);
    if (!entry) return '';
    var c = entry.collection;
    var isExam = entry.catalogType === 'exam';
    var isM2 = activityId === 'm2';
    var title = paperLabel(activityId);
    var subtitleBits = [];
    if (isExam) {
      subtitleBits.push(c.predicted ? 'Predicted Teacher-Style Practice Exam' : "Teacher's Original Final Exam");
      subtitleBits.push(c.totalMarks + ' questions · ' + c.totalMarks + ' marks · ' + c.durationMin + ' minutes');
      subtitleBits.push(c.sourceLabel);
    } else if (entry.catalogType === 'saat') {
      subtitleBits.push(c.subtitle);
      subtitleBits.push(c.pages);
      subtitleBits.push(c.questions.length + ' questions');
      subtitleBits.push(c.sourceFile);
    } else {
      subtitleBits.push(c.subtitle);
      if (c.date) subtitleBits.push('Date: ' + c.date);
      subtitleBits.push(c.sourceFile + ' · ' + c.sourcePages);
      subtitleBits.push(c.questions.length + ' questions');
    }

    var h = '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
      '<base href="' + esc(document.baseURI) + '">' +
      '<title>' + esc(title) + (solved ? ' — Solved' : ' — Unsolved') + '</title>' +
      '<link rel="stylesheet" href="vendor/katex/katex.min.css">' +
      '<style>' + PAPER_CSS + '</style></head><body>' +
      '<header class="paper-header">' +
        '<div class="paper-kicker">Grade 12 Mathematics · Final Exam Preparation</div>' +
        '<h1>' + esc(title) + '</h1>' +
        '<p class="paper-sub">' + esc(subtitleBits.join(' · ')) + '</p>' +
        '<div class="paper-status ' + (solved ? 'status-solved' : 'status-unsolved') + '">' + (solved ? 'SOLVED VERSION · Answer key + full solutions' : 'UNSOLVED VERSION · Student paper') + '</div>' +
      '</header>';

    if (isM2) {
      h += '<div class="predicted-banner"><strong>Practice prediction — not an official examination.</strong> ' + esc(c.predictionNotice || '') + '</div>';
    }

    if (solved) {
      h += '<div class="key-note"><strong>Answer key note:</strong> ' + esc(keyNote(entry, true)) + '</div>';
    } else {
      h += '<div class="source-note">' + esc(unsolvedNote(entry)) + '</div>';
      h += '<div class="student-fields"><div><span>Name:</span><i></i></div><div><span>Date:</span><i></i></div></div>';
    }

    if (isExam) {
      var ins = isM2 ? c.instructions : (c.originalInstructions || c.instructions);
      h += '<section class="paper-instructions"><h2>Instructions</h2><ul>' + ins.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
      if (!isM2) {
        h += '<div class="paper-note-box">Source note: ' + esc(c.coverNote || '') + '</div>';
      }
    } else if (entry.catalogType === 'saat') {
      h += '<section class="paper-instructions"><h2>How to use this paper</h2><ul>' +
        '<li>The questions and answer choices below are reproduced from the SAAT pages in ' + esc(c.sourceFile) + '.</li>' +
        '<li>Choose the best answer for each question. Work through each section in order; each section keeps its original numbering.</li>' +
        '<li>' + (solved ? 'Answers, full solutions and the rules used are printed after each question.' : 'Write your answers in the spaces provided. Diagrams are reproduced exactly from the source.') + '</li>' +
      '</ul></section>';
    } else {
      h += '<section class="paper-instructions"><h2>Instructions</h2><ul>' +
        '<li>Answer all questions. Multiple-choice questions ask for the best answer; written-response questions require clear working.</li>' +
        '<li>For written-response questions, show sufficient working to justify your answer. Diagrams are reproduced from the original paper.</li>' +
        (solved ? '<li>Each question is followed by the correct answer, a complete solution and the rules used.</li>' : '<li>Write your answers in the spaces provided. Calculators are not required unless your teacher permits them.</li>') +
      '</ul></section>';
    }

    c.sections.forEach(function (section) {
      var qs = c.questions.filter(function (q) { return q.sectionId === section.id; });
      if (!qs.length) return;
      var meta = sectionMeta(entry, section, qs);
      h += '<section class="paper-section">' +
        '<div class="paper-section-head">' +
          (meta.label ? '<span class="paper-section-label">' + esc(meta.label) + '</span>' : '') +
          '<h2>' + esc(meta.title) + '</h2>' +
          '<span class="paper-section-count">' + esc(meta.note) + '</span>' +
        '</div>' +
        (meta.instruction ? '<p class="paper-section-instruction">' + esc(meta.instruction) + '</p>' : '');
      qs.forEach(function (q) {
        var numLabel = /^Bonus/.test(String(q.sourceNo)) ? String(q.sourceNo) : 'Q' + q.sourceNo;
        h += '<article class="paper-q' + (solved ? ' is-solved' : '') + '">' +
          '<div class="paper-q-head"><span class="paper-q-num">' + esc(numLabel) + '</span><div class="paper-q-body">' +
            '<div class="paper-q-meta">' + esc(q.format || (isExam ? section.title : '')) + (solved && (q.topic || q.chapter) ? ' · ' + esc((q.chapter ? 'Chapter ' + q.chapter + ' · ' : '') + (q.topic || '')) : '') + '</div>' +
            '<div class="paper-q-text">' + App.rich(q.text) + '</div>' +
            (q.diagram ? '<figure class="paper-figure"><img src="' + esc(q.diagram) + '" alt="' + esc(q.diagramAlt || 'Diagram for ' + numLabel) + '"></figure>' : '') +
            choicesHTML(q, solved) +
            (solved ? solutionHTML(q) : answerSpace(q)) +
          '</div></div>' +
        '</article>';
      });
      h += '</section>';
    });

    h += '<footer class="paper-footer">Grade 12 Mathematics · Final Exam Preparation · ' + esc(title) + ' · ' + (solved ? 'Solved version' : 'Unsolved version') +
      (isM2 ? ' · Practice prediction, not an official exam.' : '') + '</footer>';
    h += '</body></html>';
    return h;
  }

  function openPaper(activityId, solved) {
    var entry = Cat.getCollection(activityId);
    if (!entry) { App.ui.toast('Paper not found.', 'error'); return; }
    var html = buildPaperHTML(activityId, solved);
    var title = 'Print preview — ' + entry.collection.title + (solved ? ' (solved)' : ' (unsolved)');
    var printedOnce = false;
    var frameRef = null;
    App.ui.modal({
      title: title,
      size: 'xl',
      bodyHTML: '<div class="print-preview-note">' + App.icon('print', 16) + '<span>The print dialog should open automatically. Choose <strong>Save as PDF</strong> to download, or use the button below to reopen it. ' + (solved ? 'Answer key and solutions are included.' : 'Unsolved student paper.') + '</span></div>' +
        '<div class="print-preview-wrap"><iframe class="print-frame" title="Print-ready paper preview"></iframe></div>',
      actions: [
        { label: 'Close', className: 'btn-secondary', onClick: function (close) { close(); } },
        { label: 'Print / Save as PDF', className: 'btn-primary', onClick: function () { triggerPrint(); } }
      ],
      onMount: function (modalEl) {
        var frame = modalEl.querySelector('.print-frame');
        frameRef = frame;
        frame.addEventListener('load', function () {
          var doc = null;
          try { doc = frame.contentDocument; } catch (e) {}
          if (!doc) return;
          var doPrint = function () {
            if (printedOnce) return;
            printedOnce = true;
            setTimeout(function () {
              try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch (e) { App.ui.toast('Press Ctrl+P (or Cmd+P) to print the preview.', 'default'); }
            }, 220);
          };
          if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
            doc.fonts.ready.then(function () {
              var imgs = Array.prototype.slice.call(doc.images || []);
              var pending = imgs.filter(function (im) { return !im.complete; }).length;
              if (!pending) doPrint();
              else {
                var count = pending;
                imgs.forEach(function (im) {
                  if (im.complete) return;
                  var done = function () { count--; if (count <= 0) doPrint(); };
                  im.addEventListener('load', done, { once: true });
                  im.addEventListener('error', done, { once: true });
                });
                setTimeout(doPrint, 900);
              }
            }).catch(function () { setTimeout(doPrint, 300); });
          } else setTimeout(doPrint, 350);
        });
        frame.srcdoc = html;
      },
      onClose: function () { frameRef = null; }
    });
    function triggerPrint() {
      if (!frameRef) return;
      try { frameRef.contentWindow.focus(); frameRef.contentWindow.print(); }
      catch (e) { App.ui.toast('Could not open the print dialog. Use Ctrl+P / Cmd+P.', 'error'); }
    }
  }

  /* Shared markup for download buttons. data-download = activityId; data-solved = 0|1. */
  function buttons(activityId, opts) {
    opts = opts || {};
    var cls = opts.small ? 'btn btn-secondary btn-sm' : 'btn btn-secondary';
    return '<button type="button" class="' + cls + '" data-download="' + esc(activityId) + '" data-solved="0">' + App.icon('download', 16) + ' Download Unsolved Exam</button>' +
      '<button type="button" class="' + cls + '" data-download="' + esc(activityId) + '" data-solved="1">' + App.icon('download', 16) + ' Download Solved Exam</button>';
  }

  App.downloads = {
    buildPaperHTML: buildPaperHTML,
    open: openPaper,
    buttons: buttons,
    init: function () {
      document.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('[data-download]') : null;
        if (!btn) return;
        e.preventDefault();
        openPaper(btn.getAttribute('data-download'), btn.getAttribute('data-solved') === '1');
      });
    }
  };

  var PAPER_CSS = [
    '@page{size:A4;margin:14mm 13mm;}',
    '*{box-sizing:border-box;}',
    'html,body{margin:0;padding:0;background:#fff;color:#172435;}',
    'body{font-family:"Segoe UI",Tahoma,Arial,sans-serif;font-size:10.5pt;line-height:1.48;padding:24px 30px;}',
    '.paper-header{border-bottom:2.5px solid #163a56;padding-bottom:10px;margin-bottom:12px;}',
    '.paper-kicker{font-size:8pt;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#0f766e;}',
    '.paper-header h1{font-family:Georgia,"Times New Roman",serif;font-size:22pt;line-height:1.12;margin:5px 0 5px;color:#102b42;}',
    '.paper-sub{margin:0 0 8px;color:#4b5a68;font-size:9.2pt;}',
    '.paper-status{display:inline-block;border:1px solid #163a56;padding:2px 8px;border-radius:999px;font-size:8pt;font-weight:700;letter-spacing:.05em;color:#163a56;}',
    '.paper-status.status-solved{border-color:#157347;color:#157347;}',
    '.predicted-banner{border:1.5px solid #b57a1e;background:#fdf6e7;padding:7px 10px;margin:8px 0 10px;font-size:9.2pt;color:#5c3d0b;}',
    '.key-note,.source-note{font-size:8.8pt;border-left:3px solid #0f766e;background:#f3f8f7;padding:6px 9px;margin:0 0 10px;color:#33424f;}',
    '.source-note{border-left-color:#163a56;background:#f5f7fa;}',
    '.student-fields{display:flex;gap:22px;margin:8px 0 12px;font-size:10pt;}',
    '.student-fields>div{flex:1;display:flex;align-items:flex-end;gap:6px;}',
    '.student-fields span{font-weight:600;white-space:nowrap;}',
    '.student-fields i{display:block;border-bottom:1px solid #26384a;flex:1;height:16px;}',
    '.paper-instructions{border:1px solid #cdd5dd;border-radius:6px;padding:8px 12px;margin:8px 0 14px;break-inside:avoid;}',
    '.paper-instructions h2{font-size:10pt;margin:0 0 4px;color:#102b42;text-transform:uppercase;letter-spacing:.06em;}',
    '.paper-instructions ul{margin:0;padding-left:16px;}',
    '.paper-instructions li{margin:2px 0;}',
    '.paper-note-box{font-size:8.4pt;color:#5a6875;margin:-6px 0 12px;}',
    '.paper-section{margin-top:16px;}',
    '.paper-section-head{display:flex;align-items:baseline;gap:8px;border-bottom:1.5px solid #163a56;padding-bottom:4px;margin-bottom:4px;break-after:avoid;}',
    '.paper-section-label{font-size:8pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#0f766e;white-space:nowrap;}',
    '.paper-section-head h2{font-family:Georgia,"Times New Roman",serif;font-size:14pt;margin:0;color:#102b42;flex:1;}',
    '.paper-section-count{font-size:8.4pt;color:#5a6875;white-space:nowrap;}',
    '.paper-section-instruction{font-size:9pt;color:#556473;margin:2px 0 8px;font-style:italic;}',
    '.paper-q{margin:0 0 12px;padding:0 0 10px;border-bottom:1px solid #e1e6ea;break-inside:avoid;}',
    '.paper-q.is-solved{break-inside:auto;}',
    '.paper-q-head{display:flex;gap:8px;align-items:flex-start;}',
    '.paper-q-num{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:22px;padding:0 5px;border-radius:999px;background:#163a56;color:#fff;font-size:8.2pt;font-weight:700;white-space:nowrap;margin-top:1px;}',
    '.paper-q-body{flex:1;min-width:0;}',
    '.paper-q-meta{font-size:7.8pt;letter-spacing:.04em;text-transform:uppercase;color:#6a7885;font-weight:600;margin-bottom:1px;}',
    '.paper-q-text{font-size:10.4pt;line-height:1.5;color:#172435;overflow-wrap:anywhere;}',
    '.paper-figure{margin:8px 0 6px;text-align:center;break-inside:avoid;}',
    '.paper-figure img{max-width:min(100%,340px);max-height:190px;height:auto;width:auto;}',
    '.paper-choices{display:grid;grid-template-columns:1fr 1fr;gap:5px 14px;margin:7px 0 5px;}',
    '.paper-choices-tf{grid-template-columns:1fr 1fr;max-width:280px;}',
    '.paper-choice{display:flex;gap:6px;align-items:flex-start;border:1px solid #d5dce2;border-radius:4px;padding:4px 7px;font-size:9.8pt;break-inside:avoid;}',
    '.paper-choice.is-correct{border-color:#157347;background:#edf7f0;}',
    '.paper-choice-key{font-weight:700;min-width:14px;color:#163a56;}',
    '.paper-choice.is-correct .paper-choice-key{color:#157347;}',
    '.paper-choice-text{flex:1;}',
    '.paper-correct-flag{font-size:7.4pt;font-weight:700;text-transform:uppercase;color:#157347;letter-spacing:.04em;white-space:nowrap;}',
    '.answer-line{margin:7px 0 3px;font-size:9.8pt;display:flex;align-items:flex-end;gap:5px;}',
    '.answer-line strong{font-weight:600;white-space:nowrap;}',
    '.blank-line{display:inline-block;flex:1;min-width:110px;border-bottom:1px solid #394b5d;height:15px;}',
    '.work-box{border:1px solid #b8c2cb;border-radius:4px;min-height:130px;margin:7px 0 3px;padding:6px 8px;background-image:repeating-linear-gradient(transparent,transparent 27px,#dfe5ea 28px);background-position:0 6px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}',
    '.work-box-tall{min-height:180px;}',
    '.work-box-label{font-size:8pt;color:#6a7885;text-transform:uppercase;letter-spacing:.06em;font-weight:600;background:#fff;padding-right:4px;}',
    '.paper-solution{margin-top:8px;border:1px solid #cfd8df;border-radius:6px;background:#f8fafb;padding:8px 10px;break-inside:auto;}',
    '.paper-solution-answer{font-size:9.6pt;margin-bottom:3px;}',
    '.paper-solution-answer .answer-correct{color:#0d5c3e;font-weight:700;}',
    '.paper-solution-title{font-size:8.2pt;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#0f5f5a;margin:5px 0 2px;}',
    '.paper-steps{margin:2px 0 5px;padding-left:17px;font-size:9.5pt;}',
    '.paper-steps li{margin:2px 0;overflow-wrap:anywhere;}',
    '.paper-why{font-size:9.3pt;margin:4px 0;}',
    '.paper-rules{font-size:8.7pt;margin-top:4px;color:#33424f;}',
    '.paper-rule{display:inline;margin-right:8px;}',
    '.paper-rule-formula{display:inline-block;margin-left:3px;}',
    '.paper-rules .katex-display{margin:0.25em 0;text-align:left;}',
    '.paper-note{font-size:8.4pt;margin:4px 0 0;color:#5a6875;}',
    '.paper-footer{margin-top:18px;padding-top:6px;border-top:1px solid #cdd5dd;font-size:7.8pt;color:#6a7885;text-align:center;}',
    '.katex{font-size:1.02em;}',
    '.katex-display{margin:0.45em 0;overflow:visible;}',
    '.math-display{display:block;overflow-x:auto;overflow-y:hidden;}',
    '.paper-solution .katex-display{margin:0.35em 0;}',
    '@media print{body{padding:0;font-size:9.8pt;}.paper-q{padding-bottom:8px;margin-bottom:9px;}.paper-header h1{font-size:19pt;}.work-box{min-height:100px;}.work-box-tall{min-height:140px;}.paper-solution{background:#fff;}}'
  ].join('\n');
})();
