/* LEARN — searchable, bookmarkable rule reference cards grouped by chapter and topic. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var R = App.render;
  var D = window.APP_DATA;

  var state = { query: '', chapter: 'all', status: 'all' };

  function S() { return App.storage.getState(); }
  function isUnderstood(id) { return !!S().rules.understood[id]; }
  function isBookmarked(id) { return !!S().rules.bookmarked[id]; }

  function sourceTypeText(type) { return R.sourceTypeLabel(type); }

  function chapterOrder(ch) { return ch === 4 ? 0 : (ch === 5 ? 1 : 2); }
  function chapterTitle(ch) {
    if (ch === 4) return 'Chapter 4 · Trigonometric Functions';
    if (ch === 5) return 'Chapter 5 · Trigonometric Identities & Equations';
    return 'Chapter 7 · Conic Sections';
  }

  function filteredRules() {
    var q = state.query.trim().toLowerCase();
    return D.rules.filter(function (r) {
      if (state.chapter !== 'all' && r.chapter !== Number(state.chapter)) return false;
      if (state.status === 'understood' && !isUnderstood(r.id)) return false;
      if (state.status === 'unread' && isUnderstood(r.id)) return false;
      if (state.status === 'bookmarked' && !isBookmarked(r.id)) return false;
      if (!q) return true;
      var hay = [r.name, r.topic, r.lesson, r.explanation, r.when, r.conditions, r.example, r.mistake, r.chapterName, (r.sourceRefs || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).sort(function (a, b) {
      return (chapterOrder(a.chapter) - chapterOrder(b.chapter)) || (a.id < b.id ? -1 : 1);
    });
  }

  function ruleBadges(r) {
    var html = '';
    if (isUnderstood(r.id)) html += '<span class="status-pill status-understood">' + App.icon('check', 13) + 'Understood</span>';
    if (isBookmarked(r.id)) html += '<span class="status-pill status-bookmarked">' + App.icon('bookmark', 13) + 'Bookmarked</span>';
    return html;
  }

  function ruleCard(r) {
    var understood = isUnderstood(r.id), bookmarked = isBookmarked(r.id);
    return '<article class="rule-card" id="rule-' + r.id + '">' +
      '<div class="rule-card-head">' +
        '<div class="rule-card-meta"><span class="eyebrow">' + esc(r.lesson && r.lesson !== r.topic ? r.lesson : 'Rule ' + r.id.toUpperCase()) + '</span><div class="rule-badges">' + ruleBadges(r) + '</div></div>' +
        '<h3 class="rule-card-title"><a href="#/learn/' + r.id + '">' + esc(r.name) + '</a></h3>' +
      '</div>' +
      '<div class="rule-formula">' + App.rich(r.formula) + '</div>' +
      '<p class="rule-brief">' + App.rich(r.explanation) + '</p>' +
      '<div class="rule-card-foot">' +
        '<span class="tag tag-source-' + esc(r.sourceType) + '">' + esc(sourceTypeText(r.sourceType)) + '</span>' +
        '<div class="rule-card-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm' + (bookmarked ? ' is-active' : '') + '" data-rule-bookmark="' + r.id + '" aria-pressed="' + bookmarked + '">' + App.icon('bookmark', 15) + (bookmarked ? 'Bookmarked' : 'Bookmark') + '</button>' +
          '<button type="button" class="btn btn-ghost btn-sm' + (understood ? ' is-active' : '') + '" data-rule-understood="' + r.id + '" aria-pressed="' + understood + '">' + App.icon('check', 15) + (understood ? 'Understood' : 'Mark understood') + '</button>' +
          '<a class="btn btn-secondary btn-sm" href="#/learn/' + r.id + '">Open rule ' + App.icon('arrowRight', 14) + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function listHTML(rules) {
    if (!rules.length) {
      return '<div class="empty-state empty-state-compact"><div class="empty-icon">' + App.icon('learn', 26) + '</div><h2>No rules match these filters</h2><p>Try a different search term, or clear the chapter / status filter.</p><button type="button" class="btn btn-secondary" data-clear-rule-filters>Clear filters</button></div>';
    }
    var html = '';
    [4, 5, 7].forEach(function (ch) {
      var items = rules.filter(function (r) { return r.chapter === ch; });
      if (!items.length) return;
      var topics = [];
      items.forEach(function (r) { if (topics.indexOf(r.topic) === -1) topics.push(r.topic); });
      html += '<section class="rules-chapter">' +
        '<div class="rules-chapter-head"><div><div class="eyebrow">Reference rules</div><h2>' + esc(chapterTitle(ch)) + '</h2></div><span class="rules-count">' + items.length + ' rule' + (items.length === 1 ? '' : 's') + ' shown</span></div>';
      topics.forEach(function (t) {
        var tr = items.filter(function (r) { return r.topic === t; });
        html += '<div class="rule-topic"><h3 class="rule-topic-title">' + esc(t) + '</h3><div class="rule-list">' + tr.map(ruleCard).join('') + '</div></div>';
      });
      html += '</section>';
    });
    return html;
  }

  function statsHTML() {
    var rs = App.progress.rulesStats();
    var p = App.util.pct(rs.ratio);
    return '<div class="learn-stats">' +
      '<div class="learn-stat-main"><div class="eyebrow">Rule mastery</div><div class="learn-stat-line"><strong>' + p + '%</strong><span>' + rs.understood + ' of ' + rs.total + ' rules marked understood</span></div>' +
      '<div class="progress"><span style="width:' + p + '%"></span></div></div>' +
      '<div class="learn-stat-side"><span>' + App.icon('bookmark', 16) + '<strong>' + rs.bookmarked + '</strong> bookmarked</span><span>' + App.icon('learn', 16) + '<strong>' + D.rules.length + '</strong> total rules</span></div>' +
    '</div>';
  }

  function renderRules(view) {
    var html = '<header class="page-head">' +
        '<div class="eyebrow">Learn · Rule Reference</div>' +
        '<h1>Learn</h1>' +
        '<p class="page-lead">A concise exam reference built from the supplied assessments and SAAT pages. Every rule is labelled as printed in a source, applied in source questions, or supplementary.</p>' +
      '</header>' +
      '<div id="learn-stats">' + statsHTML() + '</div>' +
      '<section class="filter-panel rule-filter-panel" aria-label="Filter rules">' +
        '<div class="filter-field filter-search"><label for="rule-search">Search rules</label><div class="search-wrap">' + App.icon('learn', 17) + '<input id="rule-search" type="search" placeholder="Search by rule, topic, formula idea, example…" value="' + esc(state.query) + '" autocomplete="off"></div></div>' +
        '<div class="filter-field"><label for="rule-chapter">Chapter</label><select id="rule-chapter">' +
          '<option value="all"' + (state.chapter === 'all' ? ' selected' : '') + '>All chapters</option>' +
          '<option value="4"' + (String(state.chapter) === '4' ? ' selected' : '') + '>Chapter 4 · Trigonometric Functions</option>' +
          '<option value="5"' + (String(state.chapter) === '5' ? ' selected' : '') + '>Chapter 5 · Identities &amp; Equations</option>' +
          '<option value="7"' + (String(state.chapter) === '7' ? ' selected' : '') + '>Chapter 7 · Conic Sections</option>' +
        '</select></div>' +
        '<div class="filter-field"><label for="rule-status">Status</label><select id="rule-status">' +
          '<option value="all"' + (state.status === 'all' ? ' selected' : '') + '>All rules</option>' +
          '<option value="unread"' + (state.status === 'unread' ? ' selected' : '') + '>Not yet understood</option>' +
          '<option value="understood"' + (state.status === 'understood' ? ' selected' : '') + '>Understood</option>' +
          '<option value="bookmarked"' + (state.status === 'bookmarked' ? ' selected' : '') + '>Bookmarked</option>' +
        '</select></div>' +
      '</section>' +
      '<div class="list-meta"><span id="rules-result-count"></span><span class="legend-inline"><i class="legend-dot dot-explicit"></i>Printed in source <i class="legend-dot dot-applied"></i>Applied in source <i class="legend-dot dot-supplementary"></i>Supplementary</span></div>' +
      '<div id="rules-list"></div>';

    view.innerHTML = html;
    var listEl = view.querySelector('#rules-list');
    var countEl = view.querySelector('#rules-result-count');
    var searchEl = view.querySelector('#rule-search');
    var chapterEl = view.querySelector('#rule-chapter');
    var statusEl = view.querySelector('#rule-status');

    function updateList() {
      var rules = filteredRules();
      listEl.innerHTML = listHTML(rules);
      countEl.textContent = 'Showing ' + rules.length + ' of ' + D.rules.length + ' rules';
      view.querySelector('#learn-stats').innerHTML = statsHTML();
    }
    // Event delegation inside list (list contents are replaced, so delegate on listEl).
    listEl.addEventListener('click', function (e) {
      var ub = e.target.closest ? e.target.closest('[data-rule-understood]') : null;
      if (ub) { toggleUnderstood(ub.getAttribute('data-rule-understood')); updateList(); return; }
      var bb = e.target.closest ? e.target.closest('[data-rule-bookmark]') : null;
      if (bb) { toggleBookmark(bb.getAttribute('data-rule-bookmark')); updateList(); return; }
      var clear = e.target.closest ? e.target.closest('[data-clear-rule-filters]') : null;
      if (clear) {
        state.query = ''; state.chapter = 'all'; state.status = 'all';
        searchEl.value = ''; chapterEl.value = 'all'; statusEl.value = 'all';
        updateList();
      }
    });
    searchEl.addEventListener('input', function () { state.query = searchEl.value; updateList(); });
    chapterEl.addEventListener('change', function () { state.chapter = chapterEl.value; updateList(); });
    statusEl.addEventListener('change', function () { state.status = statusEl.value; updateList(); });
    updateList();
    App.util.scrollTop();
  }

  function toggleUnderstood(id) {
    var s = S();
    if (s.rules.understood[id]) delete s.rules.understood[id]; else s.rules.understood[id] = Date.now();
    App.storage.save();
  }
  function toggleBookmark(id) {
    var s = S();
    if (s.rules.bookmarked[id]) delete s.rules.bookmarked[id]; else s.rules.bookmarked[id] = Date.now();
    App.storage.save();
  }

  function renderRule(view, ruleId) {
    var r = D.rules.find(function (x) { return x.id === ruleId; });
    if (!r) { App.nav.notFound(); return; }
    var idx = D.rules.indexOf(r);
    var prev = idx > 0 ? D.rules[idx - 1] : null;
    var next = idx < D.rules.length - 1 ? D.rules[idx + 1] : null;
    var understood = isUnderstood(r.id), bookmarked = isBookmarked(r.id);
    var html = '<div class="session-top rule-detail-top">' +
        '<a class="back-link" href="#/learn">' + App.icon('arrowLeft', 16) + 'All rules</a>' +
        '<div class="eyebrow">' + esc(r.chapterName) + ' · ' + esc(r.topic) + '</div>' +
        '<div class="rule-detail-title-row"><h1>' + esc(r.name) + '</h1><div class="rule-badges">' + ruleBadges(r) + '</div></div>' +
        '<p class="rule-detail-lesson">' + (r.lesson && r.lesson !== r.topic ? esc(r.lesson) + ' · ' : '') + '<span class="tag tag-source-' + esc(r.sourceType) + '">' + esc(sourceTypeText(r.sourceType)) + '</span></p>' +
      '</div>' +
      '<article class="rule-detail-card">' +
        '<div class="rule-detail-formula">' + App.rich(r.formula) + '</div>' +
        '<div class="rule-detail-actions">' +
          '<button type="button" class="btn ' + (understood ? 'btn-primary' : 'btn-secondary') + '" id="rule-detail-understood" aria-pressed="' + understood + '">' + App.icon(understood ? 'check' : 'learn', 17) + (understood ? ' Marked as understood' : ' Mark as understood') + '</button>' +
          '<button type="button" class="btn ' + (bookmarked ? 'btn-primary' : 'btn-secondary') + '" id="rule-detail-bookmark" aria-pressed="' + bookmarked + '">' + App.icon('bookmark', 17) + (bookmarked ? ' Bookmarked' : ' Bookmark rule') + '</button>' +
        '</div>' +
        '<div class="rule-detail-grid">' +
          '<section class="rule-detail-section"><h2>What it says</h2><p>' + App.rich(r.explanation) + '</p></section>' +
          '<section class="rule-detail-section"><h2>When to use it</h2><p>' + App.rich(r.when) + '</p></section>' +
          '<section class="rule-detail-section"><h2>Conditions &amp; cautions</h2><p>' + App.rich(r.conditions) + '</p></section>' +
          '<section class="rule-detail-section"><h2>Short example</h2><p>' + App.rich(r.example) + '</p></section>' +
        '</div>' +
        '<section class="rule-detail-section mistake-callout"><h2>Common mistake to avoid</h2><p>' + App.rich(r.mistake) + '</p></section>' +
        '<section class="rule-detail-section source-block"><h2>Source reference</h2>' +
          '<p class="source-kind">' + (r.sourceType === 'explicit' ? 'This rule or its formula is printed in the supplied source material.' : (r.sourceType === 'applied' ? 'This standard rule is required by questions in the supplied source material; the formula is stated here in standard form.' : 'Supplementary standard mathematics added for clarity; it is not claimed to be printed in the supplied PDFs.')) + '</p>' +
          '<ul class="source-list">' + (r.sourceRefs || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
        '</section>' +
      '</article>' +
      '<nav class="rule-pager" aria-label="Rule navigation">' +
        (prev ? '<a class="pager-link pager-prev" href="#/learn/' + prev.id + '"><span class="pager-dir">' + App.icon('arrowLeft', 15) + ' Previous rule</span><strong>' + esc(prev.name) + '</strong></a>' : '<span class="pager-link pager-empty"></span>') +
        (next ? '<a class="pager-link pager-next" href="#/learn/' + next.id + '"><span class="pager-dir">Next rule ' + App.icon('arrowRight', 15) + '</span><strong>' + esc(next.name) + '</strong></a>' : '<span class="pager-link pager-empty"></span>') +
      '</nav>';

    view.innerHTML = html;
    function rerender() { var y = window.scrollY; renderRule(view, ruleId); window.scrollTo(0, y); }
    view.querySelector('#rule-detail-understood').addEventListener('click', function () { toggleUnderstood(ruleId); rerender(); });
    view.querySelector('#rule-detail-bookmark').addEventListener('click', function () { toggleBookmark(ruleId); rerender(); });
    App.util.scrollTop();
  }

  App.learnRules = {
    renderRules: renderRules,
    renderRule: renderRule
  };
})();
