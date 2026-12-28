/* MISTAKES REVIEW — persistent mistake ledger, filtering, resolution and retry sessions. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var Cat = App.catalog;
  var Render = App.render;

  var ui = { tab: 'unresolved', chapter: 'all', source: 'all', topic: 'all', sort: 'newest' };

  function S() { return App.storage.getState(); }
  function clone(obj) { return JSON.parse(JSON.stringify(obj == null ? null : obj)); }
  function triesCopy(tries) {
    return (tries || []).map(function (t) {
      return { response: clone(t.response), correct: t.correct === true ? true : (t.correct === false ? false : null), attempt: t.attempt || 1, ts: t.ts || Date.now() };
    });
  }
  function keyFor(activityId, qid) { return Cat.questionKey(activityId, qid); }

  function recordMistake(activityId, q, entry, tries, meta) {
    var s = S();
    var key = keyFor(activityId, q.id);
    var now = Date.now();
    var coll = entry.collection;
    var rec = s.mistakes.byId[key];
    if (!rec) {
      rec = {
        key: key, activityId: activityId, activityType: entry.catalogType || 'quiz', questionId: q.id,
        chapter: q.chapter, topic: q.topic || 'General', difficulty: q.difficulty || '',
        source: coll.sourceLabel || coll.sourceFile || '', sourceTitle: coll.title || activityId,
        date: coll.date || '', firstAt: now, lastAt: now, failedAttempts: 0,
        resolved: false, resolvedAt: null, history: []
      };
      s.mistakes.byId[key] = rec;
    }
    rec.chapter = q.chapter;
    rec.topic = q.topic || rec.topic || 'General';
    rec.source = coll.sourceLabel || rec.source;
    rec.sourceTitle = coll.title || rec.sourceTitle;
    rec.activityType = entry.catalogType || rec.activityType;
    rec.lastAt = now;
    rec.failedAttempts = (rec.failedAttempts || 0) + 1;
    rec.resolved = false;
    rec.resolvedAt = null;
    rec.history.push({
      ts: now, event: meta.event || 'test-incorrect', attemptId: meta.attemptId || null,
      scope: meta.scope || null, selfMarked: !!meta.selfMarked, tries: triesCopy(tries)
    });
    App.storage.save();
    App.nav.refreshBadges();
    return rec;
  }

  function recordFromTest(q, entry, tries, meta) {
    meta = meta || {};
    return recordMistake(entry.collection.id, q, entry, tries, {
      event: meta.selfMarked ? 'self-marked-incorrect' : 'test-incorrect',
      attemptId: meta.attemptId, selfMarked: meta.selfMarked, scope: meta.source || 'test'
    });
  }

  function recordFromExam(q, coll, response, meta) {
    meta = meta || {};
    var activityId = coll.id;
    var entry = { collection: coll, catalogType: 'exam' };
    return recordMistake(activityId, q, entry, [{ response: clone(response), correct: false, attempt: 1, ts: Date.now() }], {
      event: 'exam-incorrect', attemptId: meta.attemptId, scope: 'exam'
    });
  }

  function recordFailure(key, tries, meta) {
    var s = S();
    var rec = s.mistakes.byId[key];
    if (!rec) return;
    var now = Date.now();
    rec.lastAt = now;
    rec.failedAttempts = (rec.failedAttempts || 0) + 1;
    rec.resolved = false;
    rec.resolvedAt = null;
    rec.history.push({ ts: now, event: meta && meta.selfMarked ? 'retry-self-marked-incorrect' : 'retry-incorrect', scope: 'retry', selfMarked: !!(meta && meta.selfMarked), tries: triesCopy(tries) });
    App.storage.save();
    App.nav.refreshBadges();
  }

  function resolveMistake(key, tries, meta) {
    var s = S();
    var rec = s.mistakes.byId[key];
    if (!rec) return;
    var now = Date.now();
    rec.resolved = true;
    rec.resolvedAt = now;
    rec.lastAt = now;
    rec.history.push({ ts: now, event: meta && meta.selfMarked ? 'self-marked-resolved' : 'retry-resolved', scope: 'retry', selfMarked: !!(meta && meta.selfMarked), tries: triesCopy(tries) });
    App.storage.save();
    App.nav.refreshBadges();
  }

  function getQuestion(rec) {
    return Cat.findQuestion(rec.activityId, rec.questionId);
  }
  function getEntry(rec) {
    return Cat.getCollection(rec.activityId);
  }
  function allMistakes() {
    var s = S();
    return Object.keys(s.mistakes.byId).map(function (k) { return s.mistakes.byId[k]; });
  }
  function unresolvedKeys() {
    return allMistakes().filter(function (m) { return !m.resolved; }).map(function (m) { return m.key; });
  }

  /* ───────── Retry session creation + config ───────── */
  function startRetry(keys, scopeLabel) {
    var s = S();
    var unique = [];
    keys.forEach(function (k) {
      var rec = s.mistakes.byId[k];
      if (rec && !rec.resolved && unique.indexOf(k) === -1) unique.push(k);
    });
    if (!unique.length) {
      App.ui.toast('There are no unresolved mistakes in that selection.', 'default');
      return false;
    }
    var now = Date.now();
    s.mistakes.active = {
      id: App.util.uid('retry'), scopeLabel: scopeLabel || 'Mistake retry',
      keys: unique, items: unique.map(function (k) { var r = s.mistakes.byId[k]; return { key: k, activityId: r.activityId, qid: r.questionId }; }),
      startedAt: now, updatedAt: now, index: 0, states: {}, drafts: {}, hintsUsed: 0,
      completed: false, completedAt: null, _total: unique.length
    };
    App.storage.save();
    App.nav.go('#/mistakes/session');
    return true;
  }

  function retrySummaryHTML(active) {
    var total = active.keys.length;
    var st = App.test.summaryFromStates(active);
    var acc = st.accuracy;
    var items = active.items.map(function (it) {
      return { q: Cat.findQuestion(it.activityId, it.qid), key: it.key, entry: Cat.getCollection(it.activityId) };
    });
    var remaining = unresolvedKeys().length;
    return '<div class="session-top">' +
        '<a class="back-link" href="#/mistakes">' + App.icon('arrowLeft', 16) + 'Mistakes Review</a>' +
        '<div class="eyebrow">Mistakes retry · Completed</div>' +
        '<h1>Retry session results</h1>' +
        '<p class="page-lead">' + esc(active.scopeLabel) + ' · completed ' + esc(App.util.formatDate(active.completedAt, true)) + '</p>' +
      '</div>' +
      '<section class="summary-card">' +
        '<div class="summary-head"><div><div class="eyebrow">Retry summary</div><h2>' + (st.incorrect === 0 ? 'Every mistake in this session is resolved.' : st.correctFirst + st.correctAfterHint + ' of ' + total + ' resolved in this session.') + '</h2>' +
        '<p class="muted">Resolved mistakes stay in your history; only unresolved ones appear in the retry queue. ' + (remaining ? remaining + ' unresolved mistake' + (remaining === 1 ? ' remains' : 's remain') : 'No unresolved mistakes remain') + '.</p></div>' +
        '<div class="score-ring" style="--score:' + App.util.pct(acc) + '"><span>' + App.util.pct(acc) + '%</span><small>resolved now</small></div></div>' +
        '<div class="stat-grid stat-grid-6">' +
          '<div class="stat-mini"><span class="stat-mini-label">Mistakes attempted</span><strong>' + total + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Resolved now</span><strong class="text-success">' + (st.correctFirst + st.correctAfterHint) + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Still unresolved</span><strong class="text-danger">' + st.incorrect + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Resolved on first attempt</span><strong class="text-success">' + st.correctFirst + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Resolved after hint</span><strong class="text-teal">' + st.correctAfterHint + '</strong></div>' +
          '<div class="stat-mini"><span class="stat-mini-label">Time taken</span><strong>' + esc(App.util.formatDuration(st.timeTakenSec)) + '</strong></div>' +
        '</div>' +
        '<div class="summary-actions">' +
          '<a class="btn btn-primary" href="#/mistakes">' + App.icon('mistakes', 16) + ' Back to Mistakes Review</a>' +
          (remaining ? '<button type="button" class="btn btn-secondary" data-retry-remaining="1">Retry remaining (' + remaining + ')</button>' : '') +
        '</div>' +
      '</section>' +
      '<section class="review-section">' +
        '<div class="review-head"><div><div class="eyebrow">Review</div><h2>Session review</h2><p class="muted">Attempt history is preserved. Failed retries remain in the unresolved list with one more recorded failure.</p></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" data-review-expand="all">Expand all</button><button type="button" class="btn btn-secondary btn-sm" data-review-expand="none">Collapse all</button></div></div>' +
        '<div class="review-list">' + items.map(function (it, i) { return App.test.reviewItemHTML(it.q, active.states[it.key], i); }).join('') + '</div>' +
      '</section>';
  }

  function renderRetrySession(view) {
    var s = S();
    var active = s.mistakes.active;
    if (!active) {
      view.innerHTML = '<header class="page-head"><div class="eyebrow">Mistakes Review</div><h1>No retry session</h1><p class="page-lead">Start a retry from the Mistakes Review page.</p></header>' +
        '<a class="btn btn-primary" href="#/mistakes">Go to Mistakes Review</a>';
      App.util.scrollTop();
      return;
    }
    var items = active.items.map(function (it) {
      return { key: it.key, q: Cat.findQuestion(it.activityId, it.qid), entry: Cat.getCollection(it.activityId) };
    }).filter(function (it) { return !!(it.q && it.entry); });
    if (!items.length) {
      s.mistakes.active = null; App.storage.save();
      App.nav.go('#/mistakes');
      return;
    }
    if (active._total == null) active._total = items.length;
    var cfg = {
      active: active, items: items, backHref: '#/mistakes', backLabel: 'Mistakes Review',
      modeName: 'Mistake retry',
      modeHint: 'First wrong answer gives a hint. Resolve the mistake by answering correctly on either attempt.',
      finishLabel: 'Finish retry session',
      eyebrow: function (a, item) { return 'Mistakes Review · ' + a.scopeLabel + ' · ' + item.entry.collection.title; },
      heading: function (item) { return item.q.topic || 'Mistake retry'; },
      onFirstWrong: function () {},
      onCorrect: function (item, st, a, second) {
        App.storage.addEvent({ key: item.key, activityId: item.entry.collection.id, activityType: item.entry.catalogType, qid: item.q.id, correct: true });
        resolveMistake(item.key, st.tries, { selfMarked: !!st.selfMarked });
      },
      onIncorrect: function (item, st, a) {
        App.storage.addEvent({ key: item.key, activityId: item.entry.collection.id, activityType: item.entry.catalogType, qid: item.q.id, correct: false });
        recordFailure(item.key, st.tries, { selfMarked: false });
      },
      onManualMark: function (item, st, a, correct) {
        App.storage.addEvent({ key: item.key, activityId: item.entry.collection.id, activityType: item.entry.catalogType, qid: item.q.id, correct: !!correct });
        if (correct) resolveMistake(item.key, st.tries, { selfMarked: true });
        else recordFailure(item.key, st.tries, { selfMarked: true });
      },
      onFinish: function () { /* active.completed already set by generic engine */ },
      summaryHTML: function (a) { return retrySummaryHTML(a); },
      bindSummary: function (v) {
        v.querySelectorAll('[data-review-expand]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var open = btn.getAttribute('data-review-expand') === 'all';
            v.querySelectorAll('details.review-item').forEach(function (d) { d.open = open; });
          });
        });
        var rem = v.querySelector('[data-retry-remaining]');
        if (rem) rem.addEventListener('click', function () { startRetry(unresolvedKeys(), 'Remaining unresolved mistakes'); });
      }
    };
    App.test.renderGeneric(view, cfg);
  }

  /* ───────── Hub UI ───────── */
  function eventLabel(ev) {
    switch (ev.event) {
      case 'test-incorrect': return 'Missed in a test';
      case 'self-marked-incorrect': return 'Self-marked incorrect in written response';
      case 'exam-incorrect': return 'Missed in a final exam simulation';
      case 'retry-incorrect': return 'Still incorrect in a retry';
      case 'retry-self-marked-incorrect': return 'Self-marked incorrect in a retry';
      case 'retry-resolved': return 'Resolved in retry';
      case 'self-marked-resolved': return 'Resolved in retry (self-marked correct)';
      default: return 'Recorded';
    }
  }

  function historyHTML(rec, q) {
    if (!rec.history || !rec.history.length) return '<p class="muted">No attempt history recorded.</p>';
    var items = rec.history.map(function (ev) {
      var tries = ev.tries || [];
      var triesHTML = tries.map(function (t, i) {
        return '<li><span class="attempt-label">Attempt ' + (i + 1) + (t.correct === true ? ' · correct' : (t.correct === false ? ' · incorrect' : '')) + '</span><div class="attempt-answer">' + Render.userAnswerHTML(q, t.response) + '</div></li>';
      }).join('');
      return '<li class="history-event"><div class="history-event-head"><span class="history-event-type">' + esc(eventLabel(ev)) + '</span><span class="history-event-date">' + esc(App.util.formatDate(ev.ts, true)) + '</span></div>' +
        (triesHTML ? '<ol class="attempt-list">' + triesHTML + '</ol>' : '') + '</li>';
    }).join('');
    return '<ol class="history-list">' + items + '</ol>';
  }

  function staticChoicesHTML(q, lastResponse) {
    if (q.type !== 'mcq' && q.type !== 'tf') return '';
    var chosen = lastResponse;
    return '<div class="choice-list choice-list-static' + (q.type === 'tf' ? ' choice-list-tf' : '') + '">' + (q.choices || []).map(function (ch) {
      var cls = 'choice is-static';
      if (ch.key === q.answer) cls += ' is-correct';
      else if (ch.key === chosen) cls += ' is-wrong';
      return '<div class="' + cls + '"><span class="choice-key">' + esc(ch.key) + '</span><span class="choice-text">' + App.rich(ch.text) + '</span>' + (ch.key === q.answer ? '<span class="choice-static-note">Correct</span>' : '') + '</div>';
    }).join('') + '</div>';
  }

  function lastTryResponse(rec) {
    if (!rec.history || !rec.history.length) return null;
    var ev = rec.history[rec.history.length - 1];
    if (!ev.tries || !ev.tries.length) return null;
    return ev.tries[ev.tries.length - 1].response;
  }

  function mistakeCard(rec) {
    var q = getQuestion(rec);
    if (!q) return '';
    var resolved = !!rec.resolved;
    var lastResp = lastTryResponse(rec);
    var historyCount = (rec.history || []).length;
    var card = '<article class="mistake-card ' + (resolved ? 'mistake-resolved' : 'mistake-unresolved') + '" data-mistake-key="' + esc(rec.key) + '">' +
      '<div class="mistake-top">' +
        '<div class="card-topline"><span class="eyebrow">Chapter ' + esc(rec.chapter) + ' · ' + esc(rec.topic) + '</span>' +
          (resolved ? '<span class="status-chip status-done">Resolved</span>' : '<span class="status-chip status-danger">Unresolved</span>') + '</div>' +
        '<div class="mistake-meta-grid">' +
          '<span><strong>Source</strong> ' + esc(rec.sourceTitle || rec.source) + '</span>' +
          '<span><strong>Recorded</strong> ' + esc(App.util.formatDate(rec.firstAt)) + '</span>' +
          '<span><strong>Last missed</strong> ' + esc(App.util.formatDate(rec.lastAt)) + '</span>' +
          '<span><strong>Failed attempts</strong> ' + rec.failedAttempts + '</span>' +
          (resolved ? '<span><strong>Resolved</strong> ' + esc(App.util.formatDate(rec.resolvedAt)) + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="q-text q-text-compact">' + App.rich(q.text) + '</div>' +
      Render.diagram(q) +
      staticChoicesHTML(q, lastResp) +
      '<details class="mistake-details">' +
        '<summary><span>Show correct answer, full solution, rules &amp; attempt history</span><span class="details-count">' + historyCount + ' histor' + (historyCount === 1 ? 'y event' : 'y events') + '</span></summary>' +
        '<div class="mistake-details-body">' +
          Render.solutionPanel(q, { userResponse: lastResp, showUser: App.math.isAnyResponse(q, lastResp) }) +
          '<section class="history-block"><h4 class="solution-subtitle">Previous attempt history</h4>' + historyHTML(rec, q) + '</section>' +
        '</div>' +
      '</details>' +
      (resolved ? '' : '<div class="mistake-actions"><button type="button" class="btn btn-primary" data-retry-one="' + esc(rec.key) + '">' + App.icon('refresh', 16) + ' Retry this mistake</button><span class="muted small">Resolving removes it from the unresolved list but keeps all history.</span></div>') +
    '</article>';
    return card;
  }

  function filterMistakes(list) {
    return list.filter(function (rec) {
      if (ui.tab === 'unresolved' && rec.resolved) return false;
      if (ui.tab === 'resolved' && !rec.resolved) return false;
      if (ui.chapter !== 'all' && String(rec.chapter) !== String(ui.chapter)) return false;
      if (ui.source !== 'all' && rec.activityId !== ui.source) return false;
      if (ui.topic !== 'all' && rec.topic !== ui.topic) return false;
      return true;
    }).sort(function (a, b) {
      if (ui.sort === 'oldest') return a.firstAt - b.firstAt;
      if (ui.sort === 'attempts') return (b.failedAttempts - a.failedAttempts) || (b.lastAt - a.lastAt);
      if (ui.sort === 'chapter') return (a.chapter - b.chapter) || (b.lastAt - a.lastAt);
      if (ui.sort === 'source') return String(a.sourceTitle).localeCompare(String(b.sourceTitle)) || (b.lastAt - a.lastAt);
      return b.lastAt - a.lastAt;
    });
  }

  function optionsHTML(values, current, labels) {
    return values.map(function (v) {
      var val = v.value != null ? v.value : v;
      var lab = v.label != null ? v.label : (labels ? labels(v) : v);
      return '<option value="' + esc(val) + '"' + (String(val) === String(current) ? ' selected' : '') + '>' + esc(lab) + '</option>';
    }).join('');
  }

  function renderHub(view) {
    var s = S();
    var mistakes = allMistakes();
    var unresolved = mistakes.filter(function (m) { return !m.resolved; });
    var resolved = mistakes.filter(function (m) { return m.resolved; });
    var counts = { unresolved: unresolved.length, resolved: resolved.length };
    var activeMistake = s.mistakes.active && !s.mistakes.active.completed ? s.mistakes.active : null;

    // sources and topics derived from recorded mistakes
    var sourceMap = {};
    mistakes.forEach(function (m) { sourceMap[m.activityId] = m.sourceTitle || m.source || m.activityId; });
    var topics = {};
    mistakes.forEach(function (m) { topics[m.topic] = true; });
    var chaptersPresent = {};
    mistakes.forEach(function (m) { chaptersPresent[m.chapter] = true; });
    var sources = Object.keys(sourceMap).sort(function (a, b) { return sourceMap[a].localeCompare(sourceMap[b]); });

    // ensure a filter selection still exists
    if (ui.chapter !== 'all' && !chaptersPresent[ui.chapter]) ui.chapter = 'all';
    if (ui.source !== 'all' && !sourceMap[ui.source]) ui.source = 'all';
    if (ui.topic !== 'all' && !topics[ui.topic]) ui.topic = 'all';

    var filtered = filterMistakes(mistakes);
    var filteredUnresolvedAll = mistakes.filter(function (m) {
      if (m.resolved) return false;
      if (ui.chapter !== 'all' && String(m.chapter) !== String(ui.chapter)) return false;
      if (ui.source !== 'all' && m.activityId !== ui.source) return false;
      if (ui.topic !== 'all' && m.topic !== ui.topic) return false;
      return true;
    });

    var html = '<header class="page-head page-head-row">' +
        '<div><div class="eyebrow">Practice · Mistakes Review</div><h1>Mistakes Review</h1>' +
        '<p class="page-lead">Every question you missed after two attempts — in tests, retries or final exam simulations — lives here. Retry unresolved mistakes; resolving one keeps its full history.</p></div>' +
        (activeMistake ? '<a class="btn btn-primary" href="#/mistakes/session">' + App.icon('play', 16) + ' Continue retry session · Q' + (activeMistake.index + 1) + '</a>' : '') +
      '</header>';

    if (!mistakes.length) {
      html += '<section class="empty-state">' +
        '<div class="empty-icon">' + App.icon('mistakes', 30) + '</div>' +
        '<h2>No mistakes recorded yet</h2>' +
        '<p>When a Test Quiz, Test SAAT or Final Exam Simulator question is answered incorrectly, it is saved here with its answer, solution, rules and attempt history. Correct-on-second-attempt questions are never recorded as mistakes.</p>' +
        '<div class="btn-row"><a class="btn btn-primary" href="#/test-quizzes">Start a test quiz</a><a class="btn btn-secondary" href="#/test-saat">Practice SAAT</a></div>' +
      '</section>';
      view.innerHTML = html;
      bindHub(view);
      return;
    }

    var chapterKeys = Object.keys(chaptersPresent).map(Number).sort();
    var activeChapterKeys = filteredUnresolvedAll.map(function (m) { return m.chapter; });
    html += '<div class="mistake-tabs" role="tablist" aria-label="Mistake status">' +
        '<button type="button" class="mistake-tab' + (ui.tab === 'unresolved' ? ' is-active' : '') + '" role="tab" aria-selected="' + (ui.tab === 'unresolved') + '" data-tab="unresolved">Unresolved <span class="tab-count">' + counts.unresolved + '</span></button>' +
        '<button type="button" class="mistake-tab' + (ui.tab === 'resolved' ? ' is-active' : '') + '" role="tab" aria-selected="' + (ui.tab === 'resolved') + '" data-tab="resolved">Resolved <span class="tab-count">' + counts.resolved + '</span></button>' +
      '</div>';

    if (counts.unresolved) {
      html += '<section class="retry-panel">' +
        '<div class="retry-panel-main"><div class="eyebrow">Retry queue</div><h2>' + counts.unresolved + ' unresolved mistake' + (counts.unresolved === 1 ? '' : 's') + '</h2>' +
        '<p class="muted">Retry a single question, the whole queue, or a chapter / source group. A correct answer on the first or second try resolves the mistake without deleting its history.</p>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-retry-all="1">' + App.icon('refresh', 16) + ' Retry all mistakes (' + counts.unresolved + ')</button>' +
        (activeMistake ? '<a class="btn btn-secondary" href="#/mistakes/session">Continue active retry</a>' : '') + '</div></div>' +
        '<div class="retry-groups">' +
          '<div class="retry-group"><label for="retry-chapter">Retry by chapter</label><div class="inline-control"><select id="retry-chapter">' +
            '<option value="">Choose chapter…</option>' + chapterKeys.map(function (c) { return '<option value="' + c + '">Chapter ' + c + ' (' + activeChapterKeys.filter(function (x) { return x === c; }).length + ')</option>'; }).join('') +
          '</select><button type="button" class="btn btn-secondary" data-retry-chapter-btn="1">Retry chapter</button></div></div>' +
          '<div class="retry-group"><label for="retry-source">Retry by source</label><div class="inline-control"><select id="retry-source">' +
            '<option value="">Choose source…</option>' + sources.map(function (id) { var n = unresolved.filter(function (m) { return m.activityId === id; }).length; return '<option value="' + esc(id) + '">' + esc(sourceMap[id]) + ' (' + n + ')</option>'; }).join('') +
          '</select><button type="button" class="btn btn-secondary" data-retry-source-btn="1">Retry source</button></div></div>' +
        '</div>' +
      '</section>';
    }

    html += '<section class="filter-panel mistake-filter-panel" aria-label="Filter mistakes">' +
      '<div class="filter-field"><label for="filter-chapter">Chapter</label><select id="filter-chapter"><option value="all">All chapters</option>' + chapterKeys.map(function (c) { return '<option value="' + c + '"' + (String(ui.chapter) === String(c) ? ' selected' : '') + '>Chapter ' + c + '</option>'; }).join('') + '</select></div>' +
      '<div class="filter-field"><label for="filter-source">Source</label><select id="filter-source"><option value="all">All sources</option>' + sources.map(function (id) { return '<option value="' + esc(id) + '"' + (ui.source === id ? ' selected' : '') + '>' + esc(sourceMap[id]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="filter-field"><label for="filter-topic">Topic</label><select id="filter-topic"><option value="all">All topics</option>' + Object.keys(topics).sort().map(function (t) { return '<option value="' + esc(t) + '"' + (ui.topic === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></div>' +
      '<div class="filter-field"><label for="sort-mistakes">Sort by</label><select id="sort-mistakes">' +
        '<option value="newest"' + (ui.sort === 'newest' ? ' selected' : '') + '>Newest first</option>' +
        '<option value="oldest"' + (ui.sort === 'oldest' ? ' selected' : '') + '>Oldest first</option>' +
        '<option value="attempts"' + (ui.sort === 'attempts' ? ' selected' : '') + '>Most failed attempts</option>' +
        '<option value="chapter"' + (ui.sort === 'chapter' ? ' selected' : '') + '>Chapter</option>' +
        '<option value="source"' + (ui.sort === 'source' ? ' selected' : '') + '>Source</option>' +
      '</select></div>' +
      '<div class="filter-field filter-action"><button type="button" class="btn btn-secondary btn-sm" id="retry-filtered"' + (filteredUnresolvedAll.length ? '' : ' disabled') + '>Retry filtered (' + filteredUnresolvedAll.length + ')</button></div>' +
    '</section>';

    if (!filtered.length) {
      html += '<div class="empty-inline"><strong>No ' + (ui.tab === 'unresolved' ? 'unresolved' : 'resolved') + ' mistakes match these filters.</strong><span>Try clearing a filter or switch tabs.</span><button type="button" class="btn btn-secondary btn-sm" id="clear-mistake-filters">Clear filters</button></div>';
    } else {
      var unresolvedShown = filtered.filter(function (m) { return !m.resolved; });
      html += '<div class="mistake-list">' +
        '<div class="list-meta"><span>' + filtered.length + ' ' + (ui.tab === 'unresolved' ? 'unresolved' : 'resolved') + ' mistake' + (filtered.length === 1 ? '' : 's') + ' shown</span>' +
        (ui.tab === 'unresolved' && unresolvedShown.length ? '<button type="button" class="btn btn-primary btn-sm" data-retry-filtered-list="1">' + App.icon('refresh', 15) + ' Retry shown (' + unresolvedShown.length + ')</button>' : '') + '</div>' +
        filtered.map(mistakeCard).join('') +
      '</div>';
    }
    view.innerHTML = html;
    bindHub(view, sourceMap);
  }

  function currentFilterUnresolved() {
    var list = allMistakes().filter(function (m) {
      if (m.resolved) return false;
      if (ui.chapter !== 'all' && String(m.chapter) !== String(ui.chapter)) return false;
      if (ui.source !== 'all' && m.activityId !== ui.source) return false;
      if (ui.topic !== 'all' && m.topic !== ui.topic) return false;
      return true;
    });
    return list.map(function (m) { return m.key; });
  }

  function bindHub(view, sourceMap) {
    view.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.tab = btn.getAttribute('data-tab');
        renderHub(view);
        App.util.scrollTop();
      });
    });
    function bindFilter(id, prop) {
      var el = view.querySelector('#' + id);
      if (el) el.addEventListener('change', function () { ui[prop] = el.value; renderHub(view); });
    }
    bindFilter('filter-chapter', 'chapter');
    bindFilter('filter-source', 'source');
    bindFilter('filter-topic', 'topic');
    bindFilter('sort-mistakes', 'sort');
    var clearBtn = view.querySelector('#clear-mistake-filters');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      ui.chapter = 'all'; ui.source = 'all'; ui.topic = 'all'; ui.sort = 'newest'; renderHub(view);
    });
    function singleScopeLabel(prefix) {
      var bits = [];
      if (ui.chapter !== 'all') bits.push('Chapter ' + ui.chapter);
      if (ui.source !== 'all' && sourceMap && sourceMap[ui.source]) bits.push(sourceMap[ui.source]);
      if (ui.topic !== 'all') bits.push(ui.topic);
      return bits.length ? prefix + ' · ' + bits.join(' · ') : prefix;
    }
    var retryAll = view.querySelector('[data-retry-all]');
    if (retryAll) retryAll.addEventListener('click', function () { startRetry(unresolvedKeys(), 'All unresolved mistakes'); });
    var retryFiltered = view.querySelector('#retry-filtered');
    if (retryFiltered) retryFiltered.addEventListener('click', function () { startRetry(currentFilterUnresolved(), singleScopeLabel('Filtered mistakes')); });
    var retryFilteredList = view.querySelector('[data-retry-filtered-list]');
    if (retryFilteredList) retryFilteredList.addEventListener('click', function () { startRetry(currentFilterUnresolved(), singleScopeLabel('Filtered mistakes')); });
    var chBtn = view.querySelector('[data-retry-chapter-btn]');
    if (chBtn) chBtn.addEventListener('click', function () {
      var sel = view.querySelector('#retry-chapter');
      var c = sel ? sel.value : '';
      if (!c) { App.ui.toast('Choose a chapter first.', 'default'); return; }
      var keys = allMistakes().filter(function (m) { return !m.resolved && String(m.chapter) === String(c); }).map(function (m) { return m.key; });
      startRetry(keys, 'Chapter ' + c + ' mistakes');
    });
    var srcBtn = view.querySelector('[data-retry-source-btn]');
    if (srcBtn) srcBtn.addEventListener('click', function () {
      var sel = view.querySelector('#retry-source');
      var sid = sel ? sel.value : '';
      if (!sid) { App.ui.toast('Choose a source first.', 'default'); return; }
      var keys = allMistakes().filter(function (m) { return !m.resolved && m.activityId === sid; }).map(function (m) { return m.key; });
      startRetry(keys, (sourceMap && sourceMap[sid] ? sourceMap[sid] : 'Source') + ' mistakes');
    });
    view.querySelectorAll('[data-retry-one]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-retry-one');
        var rec = S().mistakes.byId[key];
        startRetry([key], 'Single mistake · ' + (rec ? rec.topic : 'Review'));
      });
    });
  }

  App.mistakes = {
    recordFromTest: recordFromTest,
    recordFromExam: recordFromExam,
    recordFailure: recordFailure,
    resolveMistake: resolveMistake,
    startRetry: startRetry,
    renderHub: renderHub,
    renderRetrySession: renderRetrySession,
    unresolvedKeys: unresolvedKeys,
    countUnresolved: function () { return unresolvedKeys().length; },
    getByKey: function (key) { return S().mistakes.byId[key] || null; }
  };
})();
