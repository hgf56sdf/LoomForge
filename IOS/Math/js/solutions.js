/* Shared question rendering, answer input widgets and solution presentation. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var R = {};

  R.diagram = function (q) {
    if (!q.diagram) return '';
    return '<figure class="q-diagram">' +
      '<img src="' + esc(q.diagram) + '" alt="' + esc(q.diagramAlt || 'Original diagram for this question') + '" loading="lazy">' +
      '<figcaption>Original diagram preserved from the source PDF</figcaption>' +
    '</figure>';
  };

  R.chapterBadge = function (chapter) {
    return '<span class="tag tag-chapter">Chapter ' + chapter + '</span>';
  };

  R.sourceRef = function (q) {
    var entry = App.catalog.getCollection(q._activityId || q.collectionId);
    var type = entry ? entry.catalogType : 'quiz';
    var coll = entry ? entry.collection : null;
    if (type === 'saat') {
      return coll.sourceLabel + ' · question p. ' + q.sourcePage + ' · printed solution p. ' + q.solutionPage;
    }
    if (type === 'exam') {
      if (q._activityId === 'm2' || coll && coll.predicted) {
        return 'Model 2 practice prediction · ' + (q.origin === 'Reused' ? 'reused from ' + (q.basedOn || 'source') : (q.basedOn || 'source-grounded'));
      }
      return 'finalteacher.pdf · p. ' + q.sourcePage + ' · Original Q' + q.sourceNo;
    }
    var label = q.sourceNo && /^Bonus/.test(q.sourceNo) ? q.sourceNo : 'Q' + q.sourceNo;
    return 'All AssessG12.pdf · p. ' + q.sourcePage + ' · ' + label;
  };

  R.questionEyebrow = function (q, index, total, extra) {
    var bits = ['Question ' + (index + 1) + ' of ' + total];
    if (extra) bits.unshift(extra);
    return '<div class="q-eyebrow"><span>' + esc(bits.join(' · ')) + '</span></div>';
  };

  R.tags = function (q) {
    var tags = [R.chapterBadge(q.chapter)];
    if (q.topic) tags.push('<span class="tag">' + esc(q.topic) + '</span>');
    if (q.difficulty) tags.push('<span class="tag tag-diff tag-' + esc(q.difficulty) + '">' + esc(q.difficulty) + '</span>');
    if (q.format === 'Bonus' || /^Bonus/.test(q.sourceNo || '')) tags.push('<span class="tag tag-bonus">Bonus</span>');
    return '<div class="tag-row">' + tags.join('') + '</div>';
  };

  R.correctAnswerHTML = function (q) {
    if (q.type === 'mcq' || q.type === 'tf') {
      var ch = (q.choices || []).find(function (c) { return c.key === q.answer; });
      var label = q.type === 'tf' ? (q.answer === 'T' ? 'True' : 'False') : q.answer + '. ' + (ch ? App.rich(ch.text) : '');
      return '<span class="answer-correct">' + label + '</span>';
    }
    if (q.type === 'short') {
      return '<span class="answer-correct">' + App.rich(q.answerDisplay || (q.accepted && q.accepted[0]) || '') + '</span>';
    }
    if (q.type === 'multi') {
      return '<ul class="correct-list">' + (q.fields || []).map(function (f) {
        return '<li><span class="correct-list-label">' + App.rich(f.label) + '</span> <span class="answer-correct">' + App.rich(f.answerDisplay || (f.accepted && f.accepted[0]) || '') + '</span></li>';
      }).join('') + '</ul>';
    }
    if (q.type === 'work') {
      return '<div class="answer-correct">' + App.rich(q.modelAnswer || q.answerDisplay || 'See the worked solution below.') + '</div>';
    }
    return '';
  };

  R.userAnswerHTML = function (q, response) {
    if (!App.math.isAnyResponse(q, response)) return '<span class="answer-blank">No answer</span>';
    var work = App.math.getWork(q, response);
    if (q.type === 'mcq' || q.type === 'tf') {
      var ch = (q.choices || []).find(function (c) { return c.key === response; });
      var label = q.type === 'tf' ? (response === 'T' ? 'True' : 'False') : response + '. ' + (ch ? App.rich(ch.text) : '');
      return '<span class="answer-given">' + label + '</span>';
    }
    var html = '';
    if (q.type === 'short') {
      html = '<span class="answer-given">' + App.rich(App.math.getResponseValue(q, response)) + '</span>';
    } else if (q.type === 'multi') {
      var vals = App.math.getResponseValue(q, response);
      var rows = [];
      (q.fields || []).forEach(function (f) {
        var v = vals[f.id];
        rows.push('<li><span class="correct-list-label">' + App.rich(f.label) + '</span> ' + (v && String(v).trim() ? '<span class="answer-given">' + App.rich(String(v)) + '</span>' : '<span class="answer-blank">No answer</span>') + '</li>');
      });
      html = '<ul class="given-list">' + rows.join('') + '</ul>';
    } else if (q.type === 'work') {
      html = '<div class="answer-given answer-work">' + App.rich(App.math.getResponseValue(q, response)) + '</div>';
    }
    if (work && work.trim()) {
      html += '<div class="work-saved"><span class="work-saved-label">Your written reasoning</span>' + App.rich(work) + '</div>';
    }
    return html;
  };

  /* Answer area HTML. opts: {disabled, grade, name}
     grade is the object returned by App.math.gradeQuestion (used to colour inputs). */
  R.answerArea = function (q, response, opts) {
    opts = opts || {};
    var disabled = !!opts.disabled;
    var grade = opts.grade || null;
    var dis = disabled ? ' disabled' : '';
    var html = '';
    if (q.type === 'mcq' || q.type === 'tf') {
      var selected = typeof response === 'string' ? response : '';
      var name = 'choice-' + q.id + '-' + (opts.name || 'a');
      html += '<div class="choice-list' + (q.type === 'tf' ? ' choice-list-tf' : '') + '" role="radiogroup" aria-label="Answer choices">';
      (q.choices || []).forEach(function (ch) {
        var cls = 'choice';
        if (selected === ch.key) cls += ' is-selected';
        if (grade && grade.gradable) {
          if (ch.key === q.answer) cls += ' is-correct';
          else if (selected === ch.key) cls += ' is-wrong';
        }
        html += '<label class="' + cls + '">' +
          '<input type="radio" name="' + esc(name) + '" value="' + esc(ch.key) + '"' + (selected === ch.key ? ' checked' : '') + dis + '>' +
          '<span class="choice-key">' + esc(q.type === 'tf' ? (ch.key === 'T' ? 'T' : 'F') : ch.key) + '</span>' +
          '<span class="choice-text">' + App.rich(ch.text) + '</span>' +
        '</label>';
      });
      html += '</div>';
      return html;
    }
    if (q.type === 'short') {
      var val = App.math.getResponseValue(q, response);
      var fRes = grade && grade.fieldResults && grade.fieldResults[0] ? grade.fieldResults[0].result : null;
      var inputCls = 'answer-input' + (fRes && !fRes.blank ? (fRes.correct ? ' is-correct' : ' is-wrong') : '');
      html += '<div class="answer-field">' +
        '<label class="field-label" for="ans-' + esc(q.id) + '">Your answer</label>' +
        '<input class="' + inputCls + '" id="ans-' + esc(q.id) + '" type="text" data-answer-input autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(val) + '" placeholder="' + esc(q.placeholder || 'Enter your answer') + '"' + dis + '>' +
      '</div>';
      if (q.showWork) {
        var w = App.math.getWork(q, response);
        html += '<div class="answer-field work-field"><label class="field-label" for="work-' + esc(q.id) + '">' + esc(q.workLabel || 'Show your reasoning') + '</label>' +
          '<textarea id="work-' + esc(q.id) + '" data-work-input rows="5" placeholder="Write your steps here…"' + dis + '>' + esc(w) + '</textarea></div>';
      }
      return html;
    }
    if (q.type === 'multi') {
      var vals = App.math.getResponseValue(q, response);
      var resMap = {};
      (grade && grade.fieldResults || []).forEach(function (fr) { resMap[fr.id] = fr.result; });
      html += '<div class="field-grid">';
      (q.fields || []).forEach(function (f, i) {
        var v = vals[f.id] == null ? '' : String(vals[f.id]);
        var r = resMap[f.id];
        var fid = 'ans-' + q.id + '-' + f.id;
        html += '<div class="answer-field">';
        html += '<label class="field-label" for="' + esc(fid) + '">' + App.rich(f.label) + '</label>';
        if (f.kind === 'select') {
          html += '<select class="answer-input answer-select' + (r && !r.blank ? (r.correct ? ' is-correct' : ' is-wrong') : '') + '" id="' + esc(fid) + '" data-field-id="' + esc(f.id) + '"' + dis + '>' +
            '<option value="">Choose…</option>' +
            (f.options || []).map(function (o) { return '<option value="' + esc(o) + '"' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
          '</select>';
        } else {
          var icls = 'answer-input' + (r && !r.blank ? (r.correct ? ' is-correct' : ' is-wrong') : '');
          html += '<input class="' + icls + '" id="' + esc(fid) + '" type="text" data-field-id="' + esc(f.id) + '" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(v) + '" placeholder="' + esc(f.placeholder || 'Enter your answer') + '"' + dis + '>';
        }
        if (opts.showFieldFeedback && r) {
          html += '<div class="field-feedback">' + (r.blank ? 'No answer' : (r.correct ? 'Correct' : 'Expected: <span class="field-expected">' + App.rich(f.answerDisplay || '') + '</span>')) + '</div>';
        }
        html += '</div>';
      });
      html += '</div>';
      if (q.showWork) {
        var wm = App.math.getWork(q, response);
        html += '<div class="answer-field work-field"><label class="field-label" for="work-' + esc(q.id) + '">' + esc(q.workLabel || 'Show your reasoning') + '</label>' +
          '<textarea id="work-' + esc(q.id) + '" data-work-input rows="6" placeholder="Write your steps here…"' + dis + '>' + esc(wm) + '</textarea></div>';
      }
      return html;
    }
    if (q.type === 'work') {
      var wt = App.math.getResponseValue(q, response);
      html += '<div class="answer-field work-field"><label class="field-label" for="work-' + esc(q.id) + '">Your response</label>' +
        '<textarea id="work-' + esc(q.id) + '" data-work-input rows="8" placeholder="' + esc(q.workPrompt || 'Write your work here…') + '"' + dis + '>' + esc(wt) + '</textarea></div>';
      return html;
    }
    return '';
  };

  R.collectResponse = function (q, root) {
    if (!root) return null;
    if (q.type === 'mcq' || q.type === 'tf') {
      var checked = root.querySelector('input[type="radio"]:checked');
      return checked ? checked.value : '';
    }
    if (q.type === 'short') {
      var inp = root.querySelector('[data-answer-input]');
      var work = root.querySelector('[data-work-input]');
      return { value: inp ? inp.value : '', work: work ? work.value : '' };
    }
    if (q.type === 'multi') {
      var fields = {};
      root.querySelectorAll('[data-field-id]').forEach(function (el) { fields[el.getAttribute('data-field-id')] = el.value; });
      var w = root.querySelector('[data-work-input]');
      return { fields: fields, work: w ? w.value : '' };
    }
    if (q.type === 'work') {
      var ta = root.querySelector('[data-work-input]');
      return { text: ta ? ta.value : '' };
    }
    return null;
  };

  R.rulesUsedHTML = function (q) {
    var rules = (q.ruleIds || []).map(function (id) { return App.catalog.rule(id); }).filter(Boolean);
    if (!rules.length) return '';
    var items = rules.map(function (r) {
      return '<li class="rule-use">' +
        '<div class="rule-use-head"><a href="#/learn/' + esc(r.id) + '" class="rule-link">' + esc(r.name) + '</a>' +
        '<span class="tag tag-source-' + esc(r.sourceType) + '">' + esc(sourceTypeLabel(r.sourceType)) + '</span></div>' +
        '<div class="rule-use-formula">' + App.rich(r.formula) + '</div>' +
      '</li>';
    }).join('');
    return '<section class="solution-block"><h4 class="solution-subtitle">Rule' + (rules.length > 1 ? 's' : '') + ' used</h4><ul class="rule-use-list">' + items + '</ul></section>';
  };

  function sourceTypeLabel(type) {
    if (type === 'explicit') return 'Printed in source';
    if (type === 'applied') return 'Applied in source';
    return 'Supplementary';
  }
  R.sourceTypeLabel = sourceTypeLabel;

  /* opts: {heading, tone, grade, userResponse, showUser, showCorrect, compact} */
  R.solutionPanel = function (q, opts) {
    opts = opts || {};
    var entry = App.catalog.getCollection(q._activityId || q.collectionId);
    var type = entry ? entry.catalogType : 'quiz';
    var html = '<section class="solution-panel" aria-label="Answer and solution">';
    if (opts.heading) {
      html += '<div class="solution-heading ' + (opts.tone ? 'solution-heading-' + opts.tone : '') + '">' +
        '<span class="solution-heading-icon">' + App.icon(opts.tone === 'incorrect' ? 'close' : (opts.tone === 'manual' ? 'learn' : 'check'), 20) + '</span>' +
        '<span>' + esc(opts.heading) + '</span></div>';
    }
    html += '<div class="solution-answer-grid">';
    html += '<div class="solution-answer-block"><div class="solution-label">Correct answer</div><div class="solution-value">' + R.correctAnswerHTML(q) + '</div></div>';
    if (opts.showUser) {
      html += '<div class="solution-answer-block"><div class="solution-label">Your answer</div><div class="solution-value">' + R.userAnswerHTML(q, opts.userResponse) + '</div></div>';
    }
    html += '</div>';
    html += '<section class="solution-block"><h4 class="solution-subtitle">Step-by-step solution</h4><ol class="solution-steps">' +
      (q.steps || []).map(function (s) { return '<li>' + App.rich(s) + '</li>'; }).join('') + '</ol></section>';
    if (q.why) {
      html += '<section class="solution-block why-block"><h4 class="solution-subtitle">Why this is correct</h4><p>' + App.rich(q.why) + '</p></section>';
    }
    html += R.rulesUsedHTML(q);
    if (q.verificationNote) {
      html += '<section class="solution-block note-block"><h4 class="solution-subtitle">Verification note</h4><p>' + esc(q.verificationNote) + '</p></section>';
    }
    if (type === 'exam' && q._activityId === 'm2') {
      html += '<section class="solution-block note-block"><h4 class="solution-subtitle">Question provenance</h4><p>' +
        esc((q.origin || 'Predicted') + ' · ' + (q.basedOn || 'Grounded in the supplied sources.')) + '</p></section>';
    }
    html += '<footer class="solution-source">' + App.icon('learn', 15) + '<span>Source: ' + esc(R.sourceRef(q)) + '</span></footer>';
    html += '</section>';
    return html;
  };

  R.answerKeyNote = function (entry) {
    var type = entry.catalogType, coll = entry.collection;
    if (type === 'saat') return coll.answerKeySource;
    if (type === 'exam') return coll.answerKeySource;
    return coll.answerKeySource;
  };

  App.render = R;
})();
