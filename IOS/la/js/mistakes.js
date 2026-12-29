/* Folio — mistake tracking, single-mistake review, and "Revise My Mistakes" */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;
  var Store = App.Store;
  var UI = App.UI;

  var filters = { topic: 'all', source: 'all', status: 'all' };

  function nowIso() {
    return new Date().toISOString();
  }

  function makeId(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function mistakeKey(source, questionId) {
    return source + '::' + questionId;
  }

  function truncate(text, length) {
    var str = String(text || '').replace(/\s+/g, ' ').trim();
    if (str.length <= length) return str;
    return str.slice(0, Math.max(0, length - 1)).replace(/\s+\S*$/, '') + '…';
  }

  function getAll() {
    var items = Store.state.mistakes.items || {};
    return Object.keys(items).map(function (id) { return items[id]; });
  }

  function getById(id) {
    return (Store.state.mistakes.items || {})[id] || null;
  }

  function getUnresolved() {
    return getAll().filter(function (m) { return !m.resolved; });
  }

  function getResolved() {
    return getAll().filter(function (m) { return m.resolved; });
  }

  function topicOrder(topicId) {
    if (topicId === 'vocabulary') return 9;
    var t = Data.getTopic(topicId);
    return t ? t.order : 99;
  }

  function counts() {
    var all = getAll();
    var unresolved = 0;
    var resolved = 0;
    var byTopicMap = {};

    all.forEach(function (m) {
      if (m.resolved) resolved += 1; else unresolved += 1;
      if (!byTopicMap[m.topicId]) {
        byTopicMap[m.topicId] = {
          topicId: m.topicId,
          label: m.topicLabel || Data.getTopicLabel(m.topicId),
          total: 0,
          unresolved: 0
        };
      }
      byTopicMap[m.topicId].total += 1;
      if (!m.resolved) byTopicMap[m.topicId].unresolved += 1;
    });

    var topics = Object.keys(byTopicMap).map(function (k) { return byTopicMap[k]; });
    topics.sort(function (a, b) {
      return b.total - a.total || b.unresolved - a.unresolved || topicOrder(a.topicId) - topicOrder(b.topicId);
    });

    return {
      total: all.length,
      unresolved: unresolved,
      resolved: resolved,
      topics: topics
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Recording and resolving                                                 */
  /* ---------------------------------------------------------------------- */

  function record(payload, options) {
    var opts = options || {};
    var id = mistakeKey(payload.source, payload.questionId);
    var result = null;

    Store.update(function (state) {
      var items = state.mistakes.items;
      var existing = items[id];
      var now = nowIso();
      var eventKeys = existing && Array.isArray(existing.eventKeys) ? existing.eventKeys.slice() : [];
      var increment = true;

      if (opts.eventKey) {
        if (eventKeys.indexOf(opts.eventKey) !== -1) increment = false;
        else eventKeys.push(opts.eventKey);
      }

      if (existing) {
        var merged = {};
        Object.keys(existing).forEach(function (k) { merged[k] = existing[k]; });
        Object.keys(payload).forEach(function (k) { merged[k] = payload[k]; });
        merged.id = id;
        merged.resolved = false;
        merged.resolvedAt = null;
        merged.timesMissed = existing.timesMissed + (increment ? 1 : 0);
        if (increment) {
          merged.lastMissedAt = now;
          merged.date = now;
        }
        merged.eventKeys = eventKeys;
        merged.updatedAt = now;
        items[id] = merged;
        result = { item: merged, isNew: false, incremented: increment };
      } else {
        var item = {};
        Object.keys(payload).forEach(function (k) { item[k] = payload[k]; });
        item.id = id;
        item.firstMissedAt = now;
        item.lastMissedAt = now;
        item.date = now;
        item.timesMissed = 1;
        item.resolved = false;
        item.resolvedAt = null;
        item.eventKeys = eventKeys;
        item.updatedAt = now;
        items[id] = item;
        result = { item: item, isNew: true, incremented: true };
      }
    });

    return result;
  }

  function bumpWrong(id, patch) {
    var result = null;
    Store.update(function (state) {
      var item = state.mistakes.items[id];
      if (!item) return;
      var now = nowIso();
      item.timesMissed = (item.timesMissed || 0) + 1;
      item.resolved = false;
      item.resolvedAt = null;
      item.lastMissedAt = now;
      item.date = now;
      item.updatedAt = now;
      if (patch) {
        if (Object.prototype.hasOwnProperty.call(patch, 'selectedIndex')) item.selectedIndex = patch.selectedIndex;
        if (Object.prototype.hasOwnProperty.call(patch, 'selectedText')) item.selectedText = patch.selectedText;
        if (Object.prototype.hasOwnProperty.call(patch, 'selectedLabel')) item.selectedLabel = patch.selectedLabel;
      }
      result = item;
    });
    return result;
  }

  function resolve(idOrSource, questionId) {
    var id = questionId === undefined ? idOrSource : mistakeKey(idOrSource, questionId);
    var result = null;
    Store.update(function (state) {
      var item = state.mistakes.items[id];
      if (!item) return;
      if (!item.resolved) {
        var now = nowIso();
        item.resolved = true;
        item.resolvedAt = now;
        item.updatedAt = now;
      }
      result = item;
    });
    return result;
  }

  function recordPracticeMistake(question, selectedIndex, options) {
    var opts = options || {};
    var hasSelection = Number.isInteger(selectedIndex) && selectedIndex >= 0 && selectedIndex < question.options.length;
    var selectedText = hasSelection ? question.options[selectedIndex] : '';
    var selectedLabel = hasSelection ? UI.letterFor(selectedIndex) + '. ' + selectedText : 'No answer';
    var correctIndex = question.correct;
    var correctText = UI.letterFor(correctIndex) + '. ' + question.options[correctIndex];
    var topicLabel = question.topicId === 'vocabulary' ? 'Vocabulary' : Data.getTopicLabel(question.topicId);

    return record({
      source: 'practice',
      questionId: question.id,
      sourceLabel: 'Test Yourself',
      sourceDetail: opts.sourceDetail || 'Test Yourself',
      topicId: question.topicId,
      topicLabel: topicLabel,
      vocabId: question.vocabId || null,
      type: 'mcq',
      marks: 1,
      standard: '',
      prompt: question.prompt,
      options: question.options.slice(),
      correctIndex: correctIndex,
      correctText: correctText,
      explanation: question.explanation,
      selectedIndex: hasSelection ? selectedIndex : null,
      selectedText: selectedText,
      selectedLabel: selectedLabel
    });
  }

  function buildExamPayload(question, selected, options) {
    var opts = options || {};
    var ctx = Data.getExamContext(question);
    var sectionLabel = ctx.section ? ctx.section.label : 'Mock Exam';
    var selectedIndex = null;
    var selectedText = '';
    var selectedLabel = 'No answer';

    if (question.type === 'mcq') {
      if (Number.isInteger(selected) && selected >= 0 && selected < question.options.length) {
        selectedIndex = selected;
        selectedText = question.options[selected];
        selectedLabel = UI.letterFor(selected) + '. ' + selectedText;
      }
    } else {
      selectedText = typeof selected === 'string' ? selected.trim() : '';
      selectedLabel = selectedText || 'No answer';
    }

    var isMcq = question.type === 'mcq';
    var correctText = isMcq
      ? UI.letterFor(question.correct) + '. ' + question.options[question.correct]
      : question.answerKey.text;

    return {
      source: 'exam',
      questionId: question.id,
      sourceLabel: 'Final Exam Simulator',
      sourceDetail: 'Mock Exam · ' + sectionLabel + ' · ' + (isMcq ? question.numberLabel : 'OPEN-ENDED ' + question.numberLabel),
      topicId: question.primaryTopicId,
      topicLabel: Data.getTopicLabel(question.primaryTopicId),
      vocabId: question.vocabId || null,
      type: question.type,
      marks: question.marks,
      standard: question.standard,
      prompt: question.prompt,
      quotedText: question.quotedText || '',
      options: isMcq ? question.options.slice() : [],
      correctIndex: isMcq ? question.correct : null,
      correctText: correctText,
      explanation: isMcq ? (question.answerKey.rationale || question.answerKey.text) : question.answerKey.text,
      officialKey: question.answerKey.text,
      official: true,
      selectedIndex: selectedIndex,
      selectedText: selectedText,
      selectedLabel: selectedLabel
    };
  }

  function recordExamMistake(question, selected, options) {
    var opts = options || {};
    var payload = buildExamPayload(question, selected, opts);
    return record(payload, { eventKey: opts.eventKey || null });
  }

  /* ---------------------------------------------------------------------- */
  /* Unified question view for review / revision                             */
  /* ---------------------------------------------------------------------- */

  function getReviewQuestion(item) {
    if (!item) return null;

    if (item.source === 'practice') {
      var pq = Data.getPracticeQuestion(item.questionId);
      if (pq) {
        var topicLabel = pq.topicId === 'vocabulary' ? 'Vocabulary' : Data.getTopicLabel(pq.topicId);
        return {
          type: 'mcq',
          prompt: pq.prompt,
          quotedText: '',
          options: pq.options.slice(),
          correctIndex: pq.correct,
          correctText: UI.letterFor(pq.correct) + '. ' + pq.options[pq.correct],
          explanation: pq.explanation,
          model: '',
          keyLabel: 'Why this is the answer',
          official: false,
          marks: 1,
          standard: '',
          sourceDetail: item.sourceDetail || 'Test Yourself',
          topicLabel: topicLabel,
          contextHtml: '',
          marksLabel: ''
        };
      }
    } else if (item.source === 'exam') {
      var eq = Data.getExamQuestion(item.questionId);
      if (eq) {
        var ctx = Data.getExamContext(eq);
        var isMcq = eq.type === 'mcq';
        return {
          type: eq.type,
          prompt: eq.prompt,
          quotedText: eq.quotedText || '',
          options: isMcq ? eq.options.slice() : [],
          correctIndex: isMcq ? eq.correct : null,
          correctText: isMcq ? UI.letterFor(eq.correct) + '. ' + eq.options[eq.correct] : eq.answerKey.text,
          explanation: isMcq ? (eq.answerKey.rationale || eq.answerKey.text) : eq.answerKey.text,
          model: isMcq ? '' : eq.answerKey.text,
          criteria: eq.answerKey.criteria || [],
          keyLabel: (isMcq ? 'Official answer key' : 'Official model answer') + ' · PDF p. ' + eq.answerKey.sourcePage,
          official: true,
          marks: eq.marks,
          standard: eq.standard,
          sourceDetail: 'Mock Exam · ' + (ctx.section ? ctx.section.label : 'Section') + ' · ' + (isMcq ? eq.numberLabel : 'OPEN-ENDED ' + eq.numberLabel),
          topicLabel: Data.getTopicLabel(eq.primaryTopicId),
          contextHtml: UI.renderExamContext(eq, { open: true }),
          marksLabel: UI.marksLabel(eq.marks)
        };
      }
    }

    // Fallback: use the snapshot saved with the mistake.
    var isSnapshotMcq = item.type === 'mcq';
    return {
      type: item.type,
      prompt: item.prompt,
      quotedText: item.quotedText || '',
      options: Array.isArray(item.options) ? item.options.slice() : [],
      correctIndex: isSnapshotMcq ? item.correctIndex : null,
      correctText: item.correctText,
      explanation: item.explanation,
      model: isSnapshotMcq ? '' : (item.officialKey || item.correctText || item.explanation),
      criteria: [],
      keyLabel: item.source === 'exam' ? 'Official answer' : 'Why this is the answer',
      official: item.source === 'exam',
      marks: item.marks || 1,
      standard: item.standard || '',
      sourceDetail: item.sourceDetail || item.sourceLabel,
      topicLabel: item.topicLabel,
      contextHtml: '',
      marksLabel: item.marks ? UI.marksLabel(item.marks) : ''
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Shared feedback builders                                                */
  /* ---------------------------------------------------------------------- */

  function mcqFeedbackHtml(q, selected, correct, heading) {
    var body = '<div class="feedback-heading">' +
      '<span class="feedback-icon">' + UI.icon(correct ? 'check' : 'x', 20) + '</span>' +
      '<h3>' + UI.esc(heading) + '</h3>' +
      '</div>';
    if (!correct) {
      body += '<p class="feedback-correct-answer"><span class="label-inline">Correct answer</span> ' + UI.esc(q.correctText) + '</p>';
    }
    body += '<div class="key-panel">' +
      '<div class="key-panel-head"><span class="key-panel-label">' + UI.esc(q.keyLabel) + '</span></div>' +
      '<p>' + UI.esc(q.explanation) + '</p>' +
      '</div>';
    return '<section class="feedback ' + (correct ? 'feedback-correct' : 'feedback-incorrect') + '" id="review-feedback" tabindex="-1" aria-live="polite">' + body + '</section>';
  }

  function openFeedbackHtml(q, heading, tone, selfAssessHtml) {
    var iconName = tone === 'correct' ? 'check' : tone === 'incorrect' ? 'x' : 'info';
    var body = '<div class="feedback-heading">' +
      '<span class="feedback-icon">' + UI.icon(iconName, 20) + '</span>' +
      '<h3>' + UI.esc(heading) + '</h3>' +
      '</div>' +
      '<div class="key-panel key-panel-model">' +
      '<div class="key-panel-head"><span class="key-panel-label">' + UI.esc(q.keyLabel) + '</span></div>' +
      '<p class="model-text">' + UI.esc(q.model) + '</p>' +
      '</div>' +
      (selfAssessHtml || '');
    return '<section class="feedback ' + (tone === 'correct' ? 'feedback-correct' : tone === 'incorrect' ? 'feedback-incorrect' : 'feedback-neutral') + '" id="review-feedback" tabindex="-1" aria-live="polite">' + body + '</section>';
  }

  function selfAssessHtml() {
    return '<div class="self-assess">' +
      '<p class="self-assess-title">Did your answer meet the model?</p>' +
      '<p class="self-assess-help">Multiple-choice answers are graded automatically. For a written answer, judge your response against the official model above. “Yes” resolves the mistake; “Not yet” keeps it on your list and adds one to the missed count.</p>' +
      '<div class="self-assess-actions">' +
      '<button type="button" class="btn btn-success" data-self-outcome="correct">' + UI.icon('check', 17) + ' Yes — mark resolved</button>' +
      '<button type="button" class="btn btn-secondary" data-self-outcome="incorrect">Not yet — keep for revision</button>' +
      '</div>' +
      '</div>';
  }

  function quoteBlock(q) {
    return q.quotedText ? '<blockquote class="question-quote">' + UI.esc(q.quotedText) + '</blockquote>' : '';
  }

  /* ---------------------------------------------------------------------- */
  /* Mistakes overview                                                       */
  /* ---------------------------------------------------------------------- */

  function overviewPageHtml(c) {
    var items = getAll();
    var unresolved = c.unresolved;
    var activeRev = Store.state.revision && Store.state.revision.active && Store.state.revision.active.phase === 'active' ? Store.state.revision.active : null;

    var html = '<div class="page mistakes-page">';

    html += '<header class="page-header page-header-split">' +
      '<div class="page-header-copy">' +
      '<p class="eyebrow">Mistakes Review</p>' +
      '<h1>Turn slips into strengths.</h1>' +
      '<p class="lede">Every question you miss in Test Yourself or the Mock Exam is saved here. Re-attempt it from memory, read the explanation, and clear it from your revision list.</p>' +
      '</div>' +
      '<div class="header-actions">' +
      '<button type="button" class="btn btn-primary btn-lg" id="start-revision"' + (unresolved ? '' : ' disabled') + '>' + UI.icon('rotate', 18) + '<span>Revise My Mistakes</span>' + (unresolved ? '<span class="btn-count">' + unresolved + '</span>' : '') + '</button>' +
      '<p class="action-note">' + (unresolved ? 'Unresolved mistakes · shuffled · answers hidden until you submit' : 'No unresolved mistakes to revise') + '</p>' +
      '</div>' +
      '</header>';

    if (activeRev) {
      html += '<div class="resume-banner" role="status">' +
        '<div class="resume-copy"><span class="resume-label">Revision session in progress</span><span class="resume-title">' + UI.esc(activeRev.queue.length - activeRev.index) + ' mistake' + (activeRev.queue.length - activeRev.index === 1 ? '' : 's') + ' left in this session</span></div>' +
        '<div class="resume-actions"><button type="button" class="btn btn-primary btn-sm" id="resume-revision">Resume revision</button><button type="button" class="btn btn-ghost btn-sm" id="discard-revision">Discard</button></div>' +
        '</div>';
    }

    html += '<div class="stat-grid stat-grid-3">' +
      '<div class="stat-card"><span class="stat-label">Total mistakes</span><strong class="stat-value">' + c.total + '</strong><span class="stat-note">Unique questions tracked</span></div>' +
      '<div class="stat-card stat-card-accent"><span class="stat-label">Unresolved</span><strong class="stat-value">' + c.unresolved + '</strong><span class="stat-note">Still on your revision list</span></div>' +
      '<div class="stat-card"><span class="stat-label">Successfully revised</span><strong class="stat-value">' + c.resolved + '</strong><span class="stat-note">Answered correctly during review</span></div>' +
      '</div>';

    if (!items.length) {
      html += '<section class="empty-state card">' +
        '<span class="empty-state-icon">' + UI.icon('check', 26) + '</span>' +
        '<h2>No mistakes tracked yet</h2>' +
        '<p>When you miss a question in Test Yourself or the Mock Exam, it will appear here with its source, topic, and explanation. You can then retry it without seeing the answer in advance.</p>' +
        '<div class="empty-actions"><a class="btn btn-primary" href="#/practice">Start practice</a><a class="btn btn-secondary" href="#/exam">Open the Mock Exam</a></div>' +
        '</section>';
    } else {
      html += '<div class="mistakes-layout">' +
        '<section class="mistakes-main" aria-label="Tracked mistakes">' +
        '<div class="filter-bar card">' +
        '<div class="field"><label for="mistake-filter-topic">Topic</label><select id="mistake-filter-topic" class="select">' + topicOptions() + '</select></div>' +
        '<div class="field"><label for="mistake-filter-source">Source</label><select id="mistake-filter-source" class="select">' +
        '<option value="all"' + (filters.source === 'all' ? ' selected' : '') + '>All sources</option>' +
        '<option value="practice"' + (filters.source === 'practice' ? ' selected' : '') + '>Test Yourself</option>' +
        '<option value="exam"' + (filters.source === 'exam' ? ' selected' : '') + '>Final Exam Simulator</option>' +
        '</select></div>' +
        '<div class="field"><label for="mistake-filter-status">Status</label><select id="mistake-filter-status" class="select">' +
        '<option value="all"' + (filters.status === 'all' ? ' selected' : '') + '>All statuses</option>' +
        '<option value="unresolved"' + (filters.status === 'unresolved' ? ' selected' : '') + '>Needs revision</option>' +
        '<option value="resolved"' + (filters.status === 'resolved' ? ' selected' : '') + '>Resolved</option>' +
        '</select></div>' +
        '<button type="button" class="btn btn-ghost btn-sm filter-clear" id="clear-mistake-filters">Clear filters</button>' +
        '</div>' +
        '<p class="list-count" id="mistakes-count" aria-live="polite"></p>' +
        '<div class="mistakes-list" id="mistakes-list"></div>' +
        '</section>' +
        '<aside class="mistakes-side">' +
        topicStatsHtml(c) +
        '<section class="card side-card">' +
        '<h2 class="side-card-title">How revision works</h2>' +
        '<ol class="plain-steps">' +
        '<li><span class="step-index">1</span><div><strong>Try again from memory.</strong><p>The correct answer stays hidden until you submit a new attempt.</p></div></li>' +
        '<li><span class="step-index">2</span><div><strong>Read the explanation.</strong><p>Compare your answer with the key or the official model answer.</p></div></li>' +
        '<li><span class="step-index">3</span><div><strong>Resolve it with a correct answer.</strong><p>Wrong answers stay on the list and add one to the missed count.</p></div></li>' +
        '</ol>' +
        '</section>' +
        '</aside>' +
        '</div>';
    }

    html += '</div>';
    return html;
  }

  function topicOptions() {
    var html = '<option value="all"' + (filters.topic === 'all' ? ' selected' : '') + '>All topics</option>';
    Data.questionTopicOptions().forEach(function (t) {
      html += '<option value="' + UI.esc(t.id) + '"' + (filters.topic === t.id ? ' selected' : '') + '>' + UI.esc(t.title) + '</option>';
    });
    return html;
  }

  function topicStatsHtml(c) {
    var html = '<section class="card side-card topic-stats-card">' +
      '<h2 class="side-card-title">Topics with most mistakes</h2>';
    if (!c.topics.length) {
      html += '<p class="muted small">Topics appear here once you have missed questions.</p>';
    } else {
      var max = c.topics[0].total || 1;
      html += '<div class="topic-bars">';
      c.topics.forEach(function (t) {
        var width = Math.max(6, Math.round((t.total / max) * 100));
        html += '<div class="topic-bar-row">' +
          '<div class="topic-bar-head"><span class="topic-bar-label">' + UI.esc(t.label) + '</span><span class="topic-bar-count">' + t.total + '</span></div>' +
          '<div class="mini-bar" aria-hidden="true"><span style="width:' + width + '%"></span></div>' +
          '<span class="topic-bar-note">' + (t.unresolved ? t.unresolved + ' unresolved' : 'all resolved') + '</span>' +
          '</div>';
      });
      html += '</div><p class="muted small side-footnote">Counts include resolved mistakes.</p>';
    }
    html += '</section>';
    return html;
  }

  function filteredMistakes() {
    var list = getAll().filter(function (m) {
      if (filters.topic !== 'all' && m.topicId !== filters.topic) return false;
      if (filters.source !== 'all' && m.source !== filters.source) return false;
      if (filters.status === 'unresolved' && m.resolved) return false;
      if (filters.status === 'resolved' && !m.resolved) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (a.resolved !== b.resolved) return a.resolved ? 1 : -1;
      if (a.resolved) {
        return new Date(b.resolvedAt || 0).getTime() - new Date(a.resolvedAt || 0).getTime();
      }
      return new Date(b.lastMissedAt || 0).getTime() - new Date(a.lastMissedAt || 0).getTime();
    });
    return list;
  }

  function mistakeCardHtml(m) {
    var statusClass = m.resolved ? 'status-resolved' : 'status-unresolved';
    var statusText = m.resolved ? 'Resolved' : 'Needs revision';
    var href = '#/mistakes/review/' + encodeURIComponent(m.id);
    return '<article class="mistake-card card' + (m.resolved ? ' is-resolved' : '') + '">' +
      '<div class="mistake-card-top">' +
      '<span class="status-pill ' + statusClass + '">' + UI.icon(m.resolved ? 'check' : 'rotate', 14) + statusText + '</span>' +
      '<span class="tag tag-source">' + UI.esc(m.sourceLabel) + '</span>' +
      '<span class="tag tag-topic">' + UI.esc(m.topicLabel) + '</span>' +
      '</div>' +
      '<p class="mistake-prompt">' + UI.esc(m.prompt) + '</p>' +
      '<p class="mistake-selected"><span class="label-inline">Your last answer</span> ' + UI.esc(truncate(m.selectedLabel || 'No answer', 190)) + '</p>' +
      '<div class="mistake-card-foot">' +
      '<span class="mistake-meta">Missed ' + UI.esc(UI.plural(m.timesMissed, 'time')) + ' · Last missed ' + UI.esc(UI.formatDate(m.lastMissedAt)) + (m.resolved ? ' · Resolved ' + UI.esc(UI.formatDate(m.resolvedAt)) : '') + '</span>' +
      '<a class="btn btn-secondary btn-sm" href="' + href + '">Review mistake ' + UI.icon('arrowRight', 16) + '</a>' +
      '</div>' +
      '</article>';
  }

  function renderMistakeList() {
    var listEl = document.getElementById('mistakes-list');
    var countEl = document.getElementById('mistakes-count');
    if (!listEl) return;
    var all = getAll();
    var list = filteredMistakes();
    var hasFilter = filters.topic !== 'all' || filters.source !== 'all' || filters.status !== 'all';

    if (countEl) {
      countEl.textContent = hasFilter
        ? 'Showing ' + list.length + ' of ' + all.length + ' tracked mistake' + (all.length === 1 ? '' : 's')
        : all.length + ' tracked mistake' + (all.length === 1 ? '' : 's') + ' · unresolved first';
    }

    if (!list.length) {
      listEl.innerHTML = '<div class="empty-inline card"><p>No mistakes match these filters.</p><button type="button" class="btn btn-secondary btn-sm" id="clear-mistake-filters-inline">Clear filters</button></div>';
      var inlineClear = document.getElementById('clear-mistake-filters-inline');
      if (inlineClear) inlineClear.addEventListener('click', clearFilters);
      return;
    }

    listEl.innerHTML = list.map(mistakeCardHtml).join('');
  }

  function clearFilters() {
    filters = { topic: 'all', source: 'all', status: 'all' };
    var topicEl = document.getElementById('mistake-filter-topic');
    var sourceEl = document.getElementById('mistake-filter-source');
    var statusEl = document.getElementById('mistake-filter-status');
    if (topicEl) topicEl.value = 'all';
    if (sourceEl) sourceEl.value = 'all';
    if (statusEl) statusEl.value = 'all';
    renderMistakeList();
  }

  function renderOverview(main) {
    var c = counts();
    main.innerHTML = overviewPageHtml(c);

    var startBtn = document.getElementById('start-revision');
    if (startBtn) {
      startBtn.addEventListener('click', async function () {
        var active = Store.state.revision && Store.state.revision.active;
        if (active && active.phase === 'active') {
          var ok = await UI.confirm({
            title: 'Start a new revision session?',
            html: '<p>A revision session is already in progress. Starting a new one will replace it with all currently unresolved mistakes.</p>',
            confirmLabel: 'Start new session',
            cancelLabel: 'Keep current session'
          });
          if (!ok) return;
        }
        if (startRevisionSession()) {
          App.Router.navigate('mistakes/revise');
        }
      });
    }

    var resumeBtn = document.getElementById('resume-revision');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', function () {
        App.Router.navigate('mistakes/revise');
      });
    }

    var discardBtn = document.getElementById('discard-revision');
    if (discardBtn) {
      discardBtn.addEventListener('click', async function () {
        var ok = await UI.confirm({
          title: 'Discard this revision session?',
          html: '<p>Your saved mistakes and their revision status will stay exactly as they are. Only the unfinished shuffled session will be cleared.</p>',
          confirmLabel: 'Discard session',
          cancelLabel: 'Keep session',
          variant: 'danger'
        });
        if (!ok) return;
        Store.update(function (state) { state.revision.active = null; });
        UI.toast('Revision session discarded.', 'info');
        renderOverview(main);
      });
    }

    var topicEl = document.getElementById('mistake-filter-topic');
    var sourceEl = document.getElementById('mistake-filter-source');
    var statusEl = document.getElementById('mistake-filter-status');
    if (topicEl) {
      topicEl.addEventListener('change', function () { filters.topic = topicEl.value; renderMistakeList(); });
    }
    if (sourceEl) {
      sourceEl.addEventListener('change', function () { filters.source = sourceEl.value; renderMistakeList(); });
    }
    if (statusEl) {
      statusEl.addEventListener('change', function () { filters.status = statusEl.value; renderMistakeList(); });
    }
    var clearBtn = document.getElementById('clear-mistake-filters');
    if (clearBtn) clearBtn.addEventListener('click', clearFilters);

    if (c.total > 0) renderMistakeList();
  }

  /* ---------------------------------------------------------------------- */
  /* Single mistake review                                                   */
  /* ---------------------------------------------------------------------- */

  function freshAttempt() {
    return {
      selected: null,
      text: '',
      submitted: false,
      awaitingSelf: false,
      selfOutcome: null,
      mcCorrect: null,
      wasResolvedBefore: false
    };
  }

  function statusPillHtml(item) {
    return '<span class="status-pill ' + (item.resolved ? 'status-resolved' : 'status-unresolved') + '">' +
      UI.icon(item.resolved ? 'check' : 'rotate', 14) + (item.resolved ? 'Resolved' : 'Needs revision') + '</span>';
  }

  function singleReviewHtml(item, q, attempt) {
    var statusText = item.resolved ? 'Resolved' : 'Needs revision';
    var heading = '<div class="page mistake-review-page">' +
      '<a class="back-link" href="#/mistakes">' + UI.icon('arrowLeft', 16) + ' All mistakes</a>' +
      '<header class="review-header">' +
      '<p class="eyebrow">Mistakes Review · ' + UI.esc(item.sourceLabel) + '</p>' +
      '<h1>Try it again.</h1>' +
      '<p class="lede">Read the question again and answer from memory. The correct answer and explanation stay hidden until you submit.</p>' +
      '<div class="meta-row">' +
      statusPillHtml(item) +
      '<span class="meta-chip">' + UI.esc(q.topicLabel) + '</span>' +
      '<span class="meta-chip">' + (q.type === 'open' ? 'Written answer' : 'Multiple choice') + '</span>' +
      '<span class="meta-chip">Missed ' + UI.esc(UI.plural(item.timesMissed, 'time')) + '</span>' +
      '</div>' +
      '</header>';

    heading += '<div class="review-layout">' +
      '<section class="review-main">' +
      '<article class="question-card review-card">' +
      '<div class="question-topline">' +
      '<span class="tag tag-source">' + UI.esc(q.sourceDetail) + '</span>' +
      (q.marksLabel ? '<span class="pill pill-neutral">' + UI.esc(q.marksLabel) + '</span>' : '') +
      (q.standard ? '<span class="pill pill-neutral">' + UI.esc(q.standard) + '</span>' : '') +
      '</div>' +
      q.contextHtml +
      '<h2 class="question-prompt" id="review-question" tabindex="-1">' + UI.esc(q.prompt) + '</h2>' +
      quoteBlock(q);

    if (q.type === 'mcq') {
      if (!attempt.submitted) {
        heading += '<form id="review-form" novalidate>' +
          '<fieldset class="options-fieldset"><legend class="sr-only">Choose one answer</legend>' +
          UI.renderOptions({ options: q.options, selected: attempt.selected, name: 'review-option', disabled: false, reveal: false }) +
          '</fieldset>' +
          '<div class="question-actions">' +
          '<button type="button" class="btn btn-primary" id="review-submit"' + (attempt.selected === null ? ' disabled' : '') + '>Submit Answer</button>' +
          '<a class="btn btn-ghost" href="#/mistakes">Back to mistakes</a>' +
          '</div>' +
          '</form>';
      } else {
        heading += '<fieldset class="options-fieldset" disabled><legend class="sr-only">Answer options</legend>' +
          UI.renderOptions({
            options: q.options,
            selected: attempt.selected,
            name: 'review-option',
            disabled: true,
            reveal: true,
            correctIndex: q.correctIndex,
            wrongSelectedIndex: attempt.mcCorrect ? -1 : attempt.selected
          }) +
          '</fieldset>' +
          mcqFeedbackHtml(q, attempt.selected, attempt.mcCorrect, singleHeading(attempt.mcCorrect, attempt.wasResolvedBefore)) +
          '<div class="question-actions">' +
          '<button type="button" class="btn btn-primary" id="review-retry">' + UI.icon('rotate', 16) + ' Try again</button>' +
          '<a class="btn btn-ghost" href="#/mistakes">Back to mistakes</a>' +
          '</div>';
      }
    } else {
      if (!attempt.submitted) {
        heading += '<form id="review-form" novalidate>' +
          '<label class="field-label" for="review-open-answer">Your new answer</label>' +
          '<textarea id="review-open-answer" class="textarea" rows="8" placeholder="Write your answer in complete sentences…" spellcheck="true">' + UI.esc(attempt.text) + '</textarea>' +
          '<p class="field-help">Answer from memory. The official model answer will appear after you submit.</p>' +
          '<div class="question-actions">' +
          '<button type="button" class="btn btn-primary" id="review-submit"' + (attempt.text.trim() ? '' : ' disabled') + '>Submit Answer</button>' +
          '<a class="btn btn-ghost" href="#/mistakes">Back to mistakes</a>' +
          '</div>' +
          '</form>';
      } else if (attempt.awaitingSelf) {
        heading += '<div class="your-answer-block"><span class="label-inline">Your new answer</span><p>' + UI.esc(attempt.text.trim()) + '</p></div>' +
          openFeedbackHtml(q, 'Compare your answer with the official model.', 'neutral', selfAssessHtml());
      } else {
        var openTone = attempt.selfOutcome === 'correct' ? 'correct' : 'incorrect';
        heading += '<div class="your-answer-block"><span class="label-inline">Your new answer</span><p>' + UI.esc(attempt.text.trim()) + '</p></div>' +
          openFeedbackHtml(q, singleHeading(attempt.selfOutcome === 'correct', attempt.wasResolvedBefore), openTone, '') +
          '<div class="question-actions">' +
          '<button type="button" class="btn btn-primary" id="review-retry">' + UI.icon('rotate', 16) + ' Try again</button>' +
          '<a class="btn btn-ghost" href="#/mistakes">Back to mistakes</a>' +
          '</div>';
      }
    }

    heading += '</article>' +
      '</section>' +
      '<aside class="review-side">' +
      '<section class="card side-card">' +
      '<h2 class="side-card-title">Mistake record</h2>' +
      '<dl class="detail-list">' +
      '<div><dt>Status</dt><dd>' + statusText + '</dd></div>' +
      '<div><dt>Source</dt><dd>' + UI.esc(item.sourceLabel) + '</dd></div>' +
      '<div><dt>Topic</dt><dd>' + UI.esc(item.topicLabel) + '</dd></div>' +
      '<div><dt>Times missed</dt><dd>' + item.timesMissed + '</dd></div>' +
      '<div><dt>First missed</dt><dd>' + UI.esc(UI.formatDate(item.firstMissedAt)) + '</dd></div>' +
      '<div><dt>Last missed</dt><dd>' + UI.esc(UI.formatDate(item.lastMissedAt)) + '</dd></div>' +
      (item.resolvedAt ? '<div><dt>Resolved</dt><dd>' + UI.esc(UI.formatDate(item.resolvedAt)) + '</dd></div>' : '') +
      '</dl>' +
      '</section>' +
      '<section class="card side-card">' +
      '<h2 class="side-card-title">Remember</h2>' +
      (q.type === 'open'
        ? '<p class="small muted">Written answers are self-assessed against the official model. Opening this page does not resolve the mistake—only a correct new attempt does.</p>'
        : '<p class="small muted">The answer and explanation stay hidden until you submit. A correct new attempt resolves the mistake; another wrong answer adds one to the missed count.</p>') +
      '</section>' +
      '</aside>' +
      '</div>' +
      '</div>';

    return heading;
  }

  function singleHeading(correct, wasResolvedBefore) {
    if (correct) {
      return wasResolvedBefore ? 'Correct — this mistake stays resolved.' : 'Correct — this mistake is now resolved.';
    }
    return wasResolvedBefore ? 'Not yet — this mistake has been reopened.' : 'Not yet — this mistake is still unresolved.';
  }

  function renderReview(main, mistakeId) {
    var id;
    try { id = decodeURIComponent(mistakeId); } catch (err) { id = mistakeId; }
    var item = getById(id);

    if (!item) {
      main.innerHTML = '<div class="page"><div class="empty-state card"><span class="empty-state-icon">' + UI.icon('alert', 26) + '</span><h1>Mistake not found</h1><p>This mistake may have been removed, or the link is incomplete.</p><div class="empty-actions"><a class="btn btn-primary" href="#/mistakes">Back to Mistakes Review</a></div></div></div>';
      return;
    }

    var attempt = freshAttempt();
    var q = getReviewQuestion(item);

    function paint(opts) {
      opts = opts || {};
      var scrollY = opts.keepScroll ? window.scrollY : 0;
      item = getById(id);
      if (!item) {
        renderReview(main, id);
        return;
      }
      q = getReviewQuestion(item);
      main.innerHTML = singleReviewHtml(item, q, attempt);
      bind();
      if (opts.keepScroll) window.scrollTo(0, scrollY);

      var focusEl = opts.focus ? document.getElementById(opts.focus) : null;
      if (focusEl && typeof focusEl.focus === 'function') {
        try { focusEl.focus({ preventScroll: true }); } catch (err) { focusEl.focus(); }
        if (opts.scrollTo) {
          try { focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err2) { focusEl.scrollIntoView(); }
        }
      }
    }

    function submit() {
      if (attempt.submitted) return;
      if (q.type === 'mcq') {
        if (attempt.selected === null) return;
        attempt.wasResolvedBefore = item.resolved;
        attempt.submitted = true;
        attempt.mcCorrect = attempt.selected === q.correctIndex;
        if (attempt.mcCorrect) {
          resolve(item.id);
        } else {
          bumpWrong(item.id, {
            selectedIndex: attempt.selected,
            selectedText: q.options[attempt.selected],
            selectedLabel: UI.letterFor(attempt.selected) + '. ' + q.options[attempt.selected]
          });
        }
        paint({ keepScroll: true, focus: 'review-feedback', scrollTo: true });
      } else {
        if (!attempt.text.trim()) return;
        attempt.wasResolvedBefore = item.resolved;
        attempt.submitted = true;
        attempt.awaitingSelf = true;
        paint({ keepScroll: true, focus: 'review-feedback', scrollTo: true });
      }
    }

    function selfAssess(outcome) {
      if (!attempt.submitted || !attempt.awaitingSelf) return;
      attempt.awaitingSelf = false;
      attempt.selfOutcome = outcome;
      if (outcome === 'correct') {
        resolve(item.id);
      } else {
        var text = attempt.text.trim();
        bumpWrong(item.id, { selectedIndex: null, selectedText: text, selectedLabel: text });
      }
      paint({ keepScroll: true, focus: 'review-feedback', scrollTo: true });
    }

    function bind() {
      var form = document.getElementById('review-form');
      var submitBtn = document.getElementById('review-submit');

      if (q.type === 'mcq') {
        main.querySelectorAll('input[name="review-option"]').forEach(function (input) {
          input.addEventListener('change', function () {
            if (input.checked) {
              attempt.selected = Number(input.value);
              if (submitBtn) submitBtn.disabled = false;
            }
          });
        });
      } else {
        var textarea = document.getElementById('review-open-answer');
        if (textarea) {
          textarea.addEventListener('input', function () {
            attempt.text = textarea.value;
            if (submitBtn) submitBtn.disabled = !attempt.text.trim();
          });
        }
      }

      if (submitBtn) {
        submitBtn.addEventListener('click', submit);
      }

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          submit();
        });
      }

      main.querySelectorAll('[data-self-outcome]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selfAssess(btn.getAttribute('data-self-outcome'));
        });
      });

      var retryBtn = document.getElementById('review-retry');
      if (retryBtn) {
        retryBtn.addEventListener('click', function () {
          attempt = freshAttempt();
          paint({ scrollTo: false, focus: 'review-question', keepScroll: false });
          var questionEl = document.getElementById('review-question');
          if (questionEl) {
            try { questionEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { questionEl.scrollIntoView(); }
          }
        });
      }
    }

    paint({ keepScroll: false });
  }

  /* ---------------------------------------------------------------------- */
  /* Revision session                                                        */
  /* ---------------------------------------------------------------------- */

  function freshRevisionCurrent() {
    return {
      selected: null,
      text: '',
      submitted: false,
      awaitingSelf: false,
      selfOutcome: null,
      mcCorrect: null
    };
  }

  function startRevisionSession() {
    var unresolved = getUnresolved();
    if (!unresolved.length) {
      UI.toast('No unresolved mistakes to revise.', 'info');
      return false;
    }
    var queue = UI.shuffle(unresolved.map(function (m) { return m.id; }));
    Store.update(function (state) {
      state.revision.active = {
        id: makeId('revision'),
        startedAt: nowIso(),
        queue: queue,
        index: 0,
        records: {},
        current: freshRevisionCurrent(),
        phase: 'active',
        finishedAt: null
      };
    });
    return true;
  }

  function revisionQuestionHtml(rev, item, q) {
    var cur = rev.current;
    var complete = cur.submitted && !(q.type === 'open' && cur.awaitingSelf);
    var isLast = rev.index >= rev.queue.length - 1;

    var html = '<div class="page revision-page">' +
      '<div class="revision-top">' +
      '<a class="back-link" href="#/mistakes">' + UI.icon('arrowLeft', 16) + ' Save &amp; exit</a>' +
      '<span class="eyebrow">Revise My Mistakes</span>' +
      '<span class="revision-counter">Mistake ' + (rev.index + 1) + ' of ' + rev.queue.length + '</span>' +
      '</div>' +
      UI.progressBar(rev.index + 1, rev.queue.length, 'Revision progress') +
      '<article class="question-card revision-card">' +
      '<div class="question-topline">' +
      statusPillHtml(item) +
      '<span class="tag tag-source">' + UI.esc(q.sourceDetail) + '</span>' +
      '<span class="pill pill-neutral">' + (q.type === 'open' ? 'Written answer' : 'Multiple choice') + '</span>' +
      '</div>' +
      q.contextHtml +
      '<p class="question-source-line">' + UI.esc(item.topicLabel) + ' · Missed ' + UI.esc(UI.plural(item.timesMissed, 'time')) + '</p>' +
      '<h1 class="question-prompt" id="revision-question" tabindex="-1">' + UI.esc(q.prompt) + '</h1>' +
      quoteBlock(q);

    if (q.type === 'mcq') {
      if (!cur.submitted) {
        html += '<form id="revision-form" novalidate>' +
          '<fieldset class="options-fieldset"><legend class="sr-only">Choose one answer</legend>' +
          UI.renderOptions({ options: q.options, selected: cur.selected, name: 'revision-option', disabled: false, reveal: false }) +
          '</fieldset>' +
          '</form>';
      } else {
        html += '<fieldset class="options-fieldset" disabled><legend class="sr-only">Answer options</legend>' +
          UI.renderOptions({
            options: q.options,
            selected: cur.selected,
            name: 'revision-option',
            disabled: true,
            reveal: true,
            correctIndex: q.correctIndex,
            wrongSelectedIndex: cur.mcCorrect ? -1 : cur.selected
          }) +
          '</fieldset>' +
          mcqFeedbackHtml(q, cur.selected, cur.mcCorrect, cur.mcCorrect ? 'Correct — this mistake is resolved.' : 'Not yet — kept on your list for revision.');
      }
    } else {
      if (!cur.submitted) {
        html += '<form id="revision-form" novalidate>' +
          '<label class="field-label" for="revision-open-answer">Your answer</label>' +
          '<textarea id="revision-open-answer" class="textarea" rows="8" placeholder="Write your answer in complete sentences…" spellcheck="true">' + UI.esc(cur.text) + '</textarea>' +
          '<p class="field-help">The model answer stays hidden until you submit.</p>' +
          '</form>';
      } else if (cur.awaitingSelf) {
        html += '<div class="your-answer-block"><span class="label-inline">Your answer</span><p>' + UI.esc(cur.text.trim()) + '</p></div>' +
          openFeedbackHtml(q, 'Compare your answer with the official model.', 'neutral', selfAssessHtml());
      } else {
        var tone = cur.selfOutcome === 'correct' ? 'correct' : 'incorrect';
        html += '<div class="your-answer-block"><span class="label-inline">Your answer</span><p>' + UI.esc(cur.text.trim()) + '</p></div>' +
          openFeedbackHtml(q, cur.selfOutcome === 'correct' ? 'Marked resolved — well done.' : 'Not yet — kept on your list for revision.', tone, '');
      }
    }

    html += '<div class="question-actions revision-actions">' +
      (!cur.submitted
        ? '<button type="button" class="btn btn-primary" id="revision-submit"' + ((q.type === 'mcq' ? cur.selected === null : !cur.text.trim()) ? ' disabled' : '') + '>Submit Answer</button>'
        : '') +
      '<button type="button" class="btn ' + (complete ? 'btn-primary' : 'btn-secondary') + '" id="revision-next"' + (complete ? '' : ' disabled') + '>' + (isLast ? 'See Revision Summary' : 'Next Mistake') + (complete ? ' ' + UI.icon('arrowRight', 16) : '') + '</button>' +
      '</div>' +
      '</article>' +
      '</div>';

    return html;
  }

  function paintRevisionResults(main, rev) {
    var results = rev.queue.map(function (id) {
      var item = getById(id);
      return item ? { item: item, record: rev.records[id] || null } : null;
    }).filter(Boolean);

    var attempted = results.filter(function (r) { return r.record; });
    var correctCount = attempted.filter(function (r) { return r.record.outcome === 'correct'; }).length;
    var incorrectCount = attempted.length - correctCount;
    var remaining = getUnresolved().length;

    var html = '<div class="page revision-results-page">' +
      '<header class="page-header page-header-split">' +
      '<div class="page-header-copy">' +
      '<p class="eyebrow">Revise My Mistakes</p>' +
      '<h1>Revision complete.</h1>' +
      '<p class="lede">You worked through ' + attempted.length + ' unresolved mistake' + (attempted.length === 1 ? '' : 's') + '. ' + (incorrectCount === 0 ? 'Every mistake in this session is now resolved.' : 'The ones you did not yet answer correctly are still on your list, ready for another try.') + '</p>' +
      '</div>' +
      '<div class="header-actions">' +
      (remaining > 0
        ? '<button type="button" class="btn btn-primary btn-lg" id="revise-remaining">' + UI.icon('rotate', 18) + ' Revise remaining mistakes <span class="btn-count">' + remaining + '</span></button>'
        : '<a class="btn btn-primary btn-lg" href="#/practice">Continue with practice ' + UI.icon('arrowRight', 18) + '</a>') +
      '<a class="btn btn-secondary" href="#/mistakes">Back to Mistakes Review</a>' +
      '</div>' +
      '</header>' +
      '<div class="stat-grid stat-grid-4">' +
      '<div class="stat-card"><span class="stat-label">Mistakes revised</span><strong class="stat-value">' + attempted.length + '</strong><span class="stat-note">of ' + rev.queue.length + ' in this session</span></div>' +
      '<div class="stat-card stat-card-success"><span class="stat-label">Resolved</span><strong class="stat-value">' + correctCount + '</strong><span class="stat-note">correct this session</span></div>' +
      '<div class="stat-card"><span class="stat-label">Still to review</span><strong class="stat-value">' + incorrectCount + '</strong><span class="stat-note">wrong again this session</span></div>' +
      '<div class="stat-card"><span class="stat-label">Open mistakes left</span><strong class="stat-value">' + remaining + '</strong><span class="stat-note">across all sources</span></div>' +
      '</div>' +
      '<section class="card revision-summary-card">' +
      '<h2 class="section-title-sm">Session summary</h2>' +
      '<ul class="revision-result-list">';

    results.forEach(function (r) {
      var m = r.item;
      var outcome = r.record ? r.record.outcome : null;
      var isCorrect = outcome === 'correct';
      var badge = outcome
        ? '<span class="status-pill ' + (isCorrect ? 'status-resolved' : 'status-unresolved') + '">' + UI.icon(isCorrect ? 'check' : 'x', 14) + (isCorrect ? 'Resolved' : 'Still unresolved') + '</span>'
        : '<span class="status-pill status-neutral">Not reached</span>';
      html += '<li class="revision-result-item">' +
        '<div class="revision-result-main">' +
        '<p class="revision-result-prompt">' + UI.esc(truncate(m.prompt, 150)) + '</p>' +
        '<span class="muted small">' + UI.esc(m.topicLabel) + ' · ' + UI.esc(m.sourceLabel) + '</span>' +
        '</div>' +
        badge +
        '<a class="btn btn-ghost btn-sm" href="#/mistakes/review/' + encodeURIComponent(m.id) + '">Open ' + UI.icon('arrowRight', 15) + '</a>' +
        '</li>';
    });

    html += '</ul></section></div>';
    main.innerHTML = html;

    var remainingBtn = document.getElementById('revise-remaining');
    if (remainingBtn) {
      remainingBtn.addEventListener('click', function () {
        if (startRevisionSession()) {
          renderRevision(main);
          window.scrollTo(0, 0);
        }
      });
    }
  }

  function renderRevision(main) {
    var rev = Store.state.revision && Store.state.revision.active;
    if (!rev) {
      renderOverview(main);
      return;
    }
    if (rev.phase === 'results') {
      paintRevisionResults(main, rev);
      return;
    }

    // Skip any queue entries whose mistake no longer exists.
    while (rev.index < rev.queue.length && !getById(rev.queue[rev.index])) {
      rev.index += 1;
    }
    if (rev.index >= rev.queue.length) {
      rev.phase = 'results';
      rev.finishedAt = nowIso();
      Store.save();
      paintRevisionResults(main, rev);
      return;
    }

    var mid = rev.queue[rev.index];
    var item = getById(mid);
    var q = getReviewQuestion(item);

    function paint(opts) {
      opts = opts || {};
      var scrollY = opts.keepScroll ? window.scrollY : 0;
      main.innerHTML = revisionQuestionHtml(rev, getById(mid), q);
      bind();
      if (opts.keepScroll) window.scrollTo(0, scrollY);
      var focusEl = opts.focus ? document.getElementById(opts.focus) : null;
      if (focusEl && typeof focusEl.focus === 'function') {
        try { focusEl.focus({ preventScroll: true }); } catch (err) { focusEl.focus(); }
        if (opts.scrollTo) {
          try { focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err2) { focusEl.scrollIntoView(); }
        }
      }
    }

    function submit() {
      var cur = rev.current;
      if (cur.submitted) return;
      if (q.type === 'mcq') {
        if (cur.selected === null) return;
        var correct = cur.selected === q.correctIndex;
        cur.submitted = true;
        cur.mcCorrect = correct;
        rev.records[mid] = { outcome: correct ? 'correct' : 'incorrect', at: nowIso() };
        if (correct) {
          resolve(mid);
        } else {
          bumpWrong(mid, {
            selectedIndex: cur.selected,
            selectedText: q.options[cur.selected],
            selectedLabel: UI.letterFor(cur.selected) + '. ' + q.options[cur.selected]
          });
        }
        Store.save();
        paint({ keepScroll: true, focus: 'review-feedback', scrollTo: true });
      } else {
        if (!cur.text.trim()) return;
        cur.submitted = true;
        cur.awaitingSelf = true;
        Store.save();
        paint({ keepScroll: true, focus: 'review-feedback', scrollTo: true });
      }
    }

    function selfAssess(outcome) {
      var cur = rev.current;
      if (!cur.submitted || !cur.awaitingSelf) return;
      cur.awaitingSelf = false;
      cur.selfOutcome = outcome;
      rev.records[mid] = { outcome: outcome, at: nowIso() };
      if (outcome === 'correct') {
        resolve(mid);
      } else {
        var text = cur.text.trim();
        bumpWrong(mid, { selectedIndex: null, selectedText: text, selectedLabel: text });
      }
      Store.save();
      paint({ keepScroll: true, focus: 'review-feedback', scrollTo: true });
    }

    function next() {
      var cur = rev.current;
      if (!cur.submitted) return;
      if (q.type === 'open' && cur.awaitingSelf) return;
      if (rev.index >= rev.queue.length - 1) {
        rev.phase = 'results';
        rev.finishedAt = nowIso();
        Store.save();
        paintRevisionResults(main, rev);
        window.scrollTo(0, 0);
        var heading = main.querySelector('h1');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
        return;
      }
      rev.index += 1;
      rev.current = freshRevisionCurrent();
      Store.save();
      renderRevision(main);
      window.scrollTo(0, 0);
      var nextHeading = document.getElementById('revision-question');
      if (nextHeading) {
        try { nextHeading.focus({ preventScroll: true }); } catch (err) { nextHeading.focus(); }
      }
    }

    function bind() {
      var cur = rev.current;
      if (q.type === 'mcq' && !cur.submitted) {
        main.querySelectorAll('input[name="revision-option"]').forEach(function (input) {
          input.addEventListener('change', function () {
            if (!input.checked) return;
            rev.current.selected = Number(input.value);
            var btn = document.getElementById('revision-submit');
            if (btn) btn.disabled = false;
            Store.save();
          });
        });
      } else if (q.type === 'open' && !cur.submitted) {
        var textarea = document.getElementById('revision-open-answer');
        if (textarea) {
          textarea.addEventListener('input', function () {
            rev.current.text = textarea.value;
            var btn = document.getElementById('revision-submit');
            if (btn) btn.disabled = !textarea.value.trim();
            Store.save();
          });
        }
      }

      var form = document.getElementById('revision-form');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          submit();
        });
      }

      main.querySelectorAll('[data-self-outcome]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selfAssess(btn.getAttribute('data-self-outcome'));
        });
      });

      var submitBtn = document.getElementById('revision-submit');
      if (submitBtn) {
        submitBtn.addEventListener('click', submit);
      }

      var nextBtn = document.getElementById('revision-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', next);
      }
    }

    paint({ keepScroll: false });
  }

  App.Mistakes = {
    key: mistakeKey,
    getAll: getAll,
    getById: getById,
    getUnresolved: getUnresolved,
    getResolved: getResolved,
    counts: counts,
    record: record,
    bumpWrong: bumpWrong,
    resolve: resolve,
    recordPracticeMistake: recordPracticeMistake,
    recordExamMistake: recordExamMistake,
    getReviewQuestion: getReviewQuestion,
    startRevisionSession: startRevisionSession,
    renderOverview: renderOverview,
    renderReview: renderReview,
    renderRevision: renderRevision
  };
})();
