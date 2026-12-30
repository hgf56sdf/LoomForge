/* Mistakes review: data helpers + Mistakes view rendering and retry logic. */
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const Progress = window.CS.Progress;
  const U = window.CS.UI;

  const ui = {
    filter: 'all',
    openId: null,
    selected: null,
    feedback: null,
    solved: false,
    retryCount: 0
  };

  function stateMistakes() { return Progress.state.mistakes; }

  function recordMistake(q, wrongAnswers) {
    const now = new Date().toISOString();
    const existing = stateMistakes()[q.id];
    const wrongTexts = wrongAnswers.map(function (id) { return { id: id, text: DATA.choiceText(q, id) }; });
    const entry = existing || {
      questionId: q.id,
      firstMissedAt: now,
      timesMissed: 0,
      reviewedCount: 0,
      history: []
    };
    entry.part = q.part;
    entry.number = q.number;
    entry.set = q.set;
    entry.title = q.displayLabel;
    entry.wrongAnswers = wrongAnswers.slice();
    entry.wrongTexts = wrongTexts;
    entry.correctAnswer = q.correctAnswer;
    entry.date = now;
    entry.lastMissedAt = now;
    entry.attempts = 2;
    entry.status = 'pending';
    entry.reviewedAt = null;
    entry.timesMissed = (entry.timesMissed || 0) + 1;
    entry.history = entry.history || [];
    entry.history.push({ date: now, wrongAnswers: wrongAnswers.slice(), correctAnswer: q.correctAnswer });
    if (entry.history.length > 20) entry.history.shift();
    stateMistakes()[q.id] = entry;
    Progress.commit();
    return entry;
  }

  function markReviewed(id) {
    const entry = stateMistakes()[id];
    if (!entry) return null;
    entry.status = 'reviewed';
    entry.reviewedAt = new Date().toISOString();
    entry.reviewedCount = (entry.reviewedCount || 0) + 1;
    Progress.commit();
    return entry;
  }

  function getMistake(id) { return stateMistakes()[id] || null; }

  function list(filter) {
    const f = filter || 'all';
    return Object.keys(stateMistakes()).map(function (id) {
      const m = stateMistakes()[id];
      const q = DATA.getQuestion(id);
      return q ? Object.assign({}, m, { question: q }) : null;
    }).filter(Boolean).filter(function (m) {
      if (f === 'all') return true;
      if (f === 'pending' || f === 'reviewed') return m.status === f;
      return String(m.part) === String(f);
    }).sort(function (a, b) {
      if ((a.status === 'pending') !== (b.status === 'pending')) return a.status === 'pending' ? -1 : 1;
      return new Date(b.lastMissedAt || b.date) - new Date(a.lastMissedAt || a.date);
    });
  }

  function counts() {
    const all = Object.values(stateMistakes());
    return {
      total: all.length,
      pending: all.filter(function (m) { return m.status !== 'reviewed'; }).length,
      reviewed: all.filter(function (m) { return m.status === 'reviewed'; }).length
    };
  }

  function pendingCount() { return counts().pending; }

  function setFilter(f) {
    ui.filter = f;
    ui.openId = null;
    render(document.getElementById('view-mistakes'));
  }

  function openMistake(id) {
    const m = getMistake(id);
    if (!m) { U.toast('That mistake is no longer in your review list.', 'info'); return; }
    ui.openId = id;
    ui.selected = null;
    ui.feedback = null;
    ui.solved = false; // reviewed mistakes can always be practised again
    ui.retryCount = 0;
    render(document.getElementById('view-mistakes'));
    const view = document.getElementById('view-mistakes');
    if (view) view.scrollIntoView({ block: 'start', behavior: 'auto' });
  }

  function backToList(focusId) {
    ui.openId = null;
    ui.selected = null;
    ui.feedback = null;
    render(document.getElementById('view-mistakes'));
    if (focusId) {
      const el = document.querySelector('#view-mistakes [data-mistake-open="' + focusId + '"]');
      if (el) el.focus({ preventScroll: true });
    }
  }

  function statusPill(status) {
    return status === 'reviewed'
      ? '<span class="status-pill status-good">' + U.icon('checkCircle') + 'Understood</span>'
      : '<span class="status-pill status-warn">' + U.icon('clock') + 'Needs review</span>';
  }

  function render(container) {
    if (!container) return;
    if (ui.openId) {
      const entry = getMistake(ui.openId);
      if (entry && DATA.getQuestion(ui.openId)) { renderDetail(container, entry, DATA.getQuestion(ui.openId)); return; }
      ui.openId = null;
    }
    renderList(container);
  }

  function renderHeader(c, subtitle) {
    return '<header class="page-head">' +
      '<div class="page-head-copy">' +
        '<span class="eyebrow">' + U.icon('mistakes') + 'Mistakes review</span>' +
        '<h1>Turn mistakes into mastery.</h1>' +
        '<p>' + (subtitle || 'Questions answered incorrectly after two practice attempts are collected here. Opening a mistake never removes it — only a successful retry marks it as understood.') + '</p>' +
      '</div>' +
      '<div class="page-head-actions">' +
        '<button type="button" class="btn btn-secondary" data-mistakes-export>' + U.icon('download') + '<span>Download report</span></button>' +
      '</div>' +
    '</header>';
  }

  function renderList(container) {
    const c = counts();
    const items = list(ui.filter);
    const filters = [
      { id: 'all', label: 'All mistakes', count: c.total },
      { id: '4', label: 'Part 4', count: list('4').length },
      { id: '5', label: 'Part 5', count: list('5').length },
      { id: '6', label: 'Part 6', count: list('6').length },
      { id: 'pending', label: 'Not yet reviewed', count: c.pending },
      { id: 'reviewed', label: 'Successfully reviewed', count: c.reviewed }
    ];
    let body = '';
    if (c.total === 0) {
      body = '<div class="empty-state">' +
        '<div class="empty-icon">' + U.icon('sparkles') + '</div>' +
        '<h3>No mistakes logged yet</h3>' +
        '<p>In Practice, a question is only marked incorrect after two wrong attempts. When that happens, it is added here automatically so you can review it and try again.</p>' +
        '<button type="button" class="btn btn-primary" data-goto-practice>' + U.icon('practice') + '<span>Start a practice session</span></button>' +
      '</div>';
    } else {
      body = '<div class="filter-bar" role="group" aria-label="Filter mistakes">' + filters.map(function (f) {
        return '<button type="button" class="filter-chip' + (ui.filter === f.id ? ' is-active' : '') + '" data-mistake-filter="' + f.id + '" aria-pressed="' + (ui.filter === f.id) + '">' + f.label + '<span class="chip-count">' + f.count + '</span></button>';
      }).join('') + '</div>';
      if (!items.length) {
        body += '<div class="empty-state empty-state-sm"><div class="empty-icon">' + U.icon('filter') + '</div><h3>No mistakes in this filter</h3><p>Try another filter to see your mistakes.</p><button type="button" class="btn btn-secondary" data-mistake-filter="all">Show all mistakes</button></div>';
      } else {
        body += '<div class="mistake-list">' + items.map(function (m) {
          const q = m.question;
          return '<article class="mistake-card' + (m.status === 'reviewed' ? ' is-reviewed' : '') + '">' +
            '<div class="mistake-card-top">' +
              '<div class="mistake-tags">' + U.partBadge(m.part, true) + '<span class="q-id">' + (m.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(m.number) + '</span>' + statusPill(m.status) + '</div>' +
              '<span class="mistake-date">' + U.icon('clock') + U.escapeHtml(U.formatDateShort(m.lastMissedAt || m.date)) + '</span>' +
            '</div>' +
            '<div class="mistake-q">' + q.question + '</div>' +
            '<div class="mistake-meta">' +
              '<span class="meta-item">' + U.icon('xCircle') + 'Your answers: ' + m.wrongAnswers.map(function (a) { return '<strong>' + U.escapeHtml(a) + '</strong>'; }).join(', ') + '</span>' +
              '<span class="meta-item">' + U.icon('checkCircle') + 'Correct: <strong>' + U.escapeHtml(m.correctAnswer) + '</strong></span>' +
              '<span class="meta-item">' + U.icon('refresh') + 'Missed ' + U.plural(m.timesMissed || 1, 'time') + '</span>' +
            '</div>' +
            '<div class="mistake-card-foot">' +
              '<span class="muted">' + (m.status === 'reviewed' ? 'Reviewed ' + U.escapeHtml(U.formatDateShort(m.reviewedAt)) : 'Open to review the explanation and retry') + '</span>' +
              '<button type="button" class="btn btn-primary btn-sm" data-mistake-open="' + U.escapeHtml(m.questionId) + '">' + U.icon('eye') + '<span>' + (m.status === 'reviewed' ? 'Open & practice again' : 'Review & retry') + '</span></button>' +
            '</div>' +
          '</article>';
        }).join('') + '</div>';
      }
    }

    container.innerHTML = renderHeader(container) +
      '<section class="mistake-summary" aria-label="Mistake summary">' +
        '<div class="mini-stat"><span class="mini-stat-icon tone-warn">' + U.icon('flag') + '</span><div><strong>' + c.pending + '</strong><span>Need review</span></div></div>' +
        '<div class="mini-stat"><span class="mini-stat-icon tone-good">' + U.icon('checkCircle') + '</span><div><strong>' + c.reviewed + '</strong><span>Understood</span></div></div>' +
        '<div class="mini-stat"><span class="mini-stat-icon tone-neutral">' + U.icon('layers') + '</span><div><strong>' + c.total + '</strong><span>Total mistakes logged</span></div></div>' +
      '</section>' +
      '<div class="mistake-body">' + body + '</div>';

    const exportBtn = container.querySelector('[data-mistakes-export]');
    if (exportBtn) exportBtn.addEventListener('click', function () { if (window.CS.Export) window.CS.Export.mistakesReport(); });
    container.querySelectorAll('[data-goto-practice]').forEach(function (b) { b.addEventListener('click', function () { window.CS.App.navigate('practice'); }); });
    container.querySelectorAll('[data-mistake-filter]').forEach(function (b) {
      b.addEventListener('click', function () { setFilter(b.getAttribute('data-mistake-filter')); });
    });
    container.querySelectorAll('[data-mistake-open]').forEach(function (b) {
      b.addEventListener('click', function () { openMistake(b.getAttribute('data-mistake-open')); });
    });
  }

  function renderDetail(container, m, q) {
    const wrongText = (m.wrongTexts || []).map(function (w) {
      return '<li><span class="choice-letter">' + U.escapeHtml(w.id) + '</span><span>' + (w.text || DATA.choiceText(q, w.id)) + '</span></li>';
    }).join('');

    container.innerHTML =
      '<div class="detail-toolbar">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-mistake-back>' + U.icon('arrowLeft') + '<span>All mistakes</span></button>' +
        '<div class="detail-toolbar-right">' + U.partBadge(m.part, true) + '<span class="q-id">' + (m.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(m.number) + '</span><span id="mistakeStatusSlot">' + statusPill(m.status) + '</span></div>' +
      '</div>' +
      '<div class="mistake-detail-grid">' +
        '<div class="mistake-main">' +
          '<section class="panel question-panel">' +
            '<div class="panel-kicker">' + U.icon('book') + '<span>Original question</span><span class="dot-sep">·</span><span>' + U.escapeHtml(q.topic) + '</span></div>' +
            '<div class="q-text">' + q.question + '</div>' +
            U.figureHtml(q.figure) +
            U.choicesStaticHtml(q, { highlightCorrect: true }) +
          '</section>' +
          '<section class="panel solution-panel">' +
            '<div class="panel-head"><div><span class="kicker">Worked solution</span><h3>Review why the correct answer works</h3></div><span class="answer-pill">Correct answer: ' + U.escapeHtml(q.correctAnswer) + '</span></div>' +
            U.solutionInner(q) +
          '</section>' +
        '</div>' +
        '<aside class="mistake-side">' +
          '<section class="panel side-panel">' +
            '<h3 class="side-title">' + U.icon('chart') + 'Mistake record</h3>' +
            '<dl class="meta-list">' +
              '<div><dt>Part</dt><dd>Part ' + m.part + '</dd></div>' +
              '<div><dt>Original number</dt><dd>' + (m.set === 'try' ? 'Try It ' : 'Q ') + U.escapeHtml(m.number) + '</dd></div>' +
              '<div><dt>First missed</dt><dd>' + U.escapeHtml(U.formatDate(m.firstMissedAt || m.date)) + '</dd></div>' +
              '<div><dt>Last missed</dt><dd>' + U.escapeHtml(U.formatDate(m.lastMissedAt || m.date)) + '</dd></div>' +
              '<div><dt>Attempts when logged</dt><dd>2</dd></div>' +
              '<div><dt>Times missed</dt><dd>' + (m.timesMissed || 1) + '</dd></div>' +
              '<div><dt>Status</dt><dd>' + (m.status === 'reviewed' ? 'Understood (reviewed)' : 'Needs review') + '</dd></div>' +
              (m.reviewedAt ? '<div><dt>Last reviewed</dt><dd>' + U.escapeHtml(U.formatDate(m.reviewedAt)) + '</dd></div>' : '') +
            '</dl>' +
            '<div class="wrong-box"><span class="wrong-label">Your previous incorrect answers</span><ol class="wrong-list">' + wrongText + '</ol></div>' +
          '</section>' +
          '<section class="panel retry-panel" id="mistakeRetryPanel">' +
            '<div class="panel-head"><div><span class="kicker">Retry it yourself</span><h3>Try the question again</h3></div></div>' +
            '<p class="retry-help">Choose an answer, then check it. A correct retry marks this mistake as understood. A wrong retry leaves it in your review list so you can try again.</p>' +
            '<div class="retry-question">' + q.question + '</div>' +
            U.figureHtml(q.figure) +
            retryChoicesHtml(q) +
            '<div id="mistakeFeedback" class="feedback-slot"></div>' +
            '<div class="retry-actions">' +
              '<button type="button" class="btn btn-primary" id="mistakeCheckBtn" disabled>' + U.icon('checkCircle') + '<span>Check answer</span></button>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-mistake-back>Back to mistakes</button>' +
            '</div>' +
          '</section>' +
        '</aside>' +
      '</div>';

    bindDetail(container, m, q);
    updateRetryUI(container, q, m);
  }

  function retryChoicesHtml(q) {
    return '<div class="answer-options" role="radiogroup" aria-label="Answer choices">' + q.choices.map(function (c, i) {
      return '<button type="button" class="answer-option" role="radio" aria-checked="false" data-retry-choice="' + U.escapeHtml(c.id) + '">' +
        '<span class="option-key">' + U.escapeHtml(c.id) + '</span><span class="option-text">' + c.text + '</span><span class="option-state" aria-hidden="true"></span>' +
      '</button>';
    }).join('') + '</div>';
  }

  function updateRetryUI(container, q, m) {
    const panel = container.querySelector('#mistakeRetryPanel');
    if (!panel) return;
    const feedback = panel.querySelector('#mistakeFeedback');
    const checkBtn = panel.querySelector('#mistakeCheckBtn');
    const statusSlot = container.querySelector('#mistakeStatusSlot');
    panel.querySelectorAll('[data-retry-choice]').forEach(function (btn) {
      const id = btn.getAttribute('data-retry-choice');
      const isSel = ui.selected === id;
      btn.classList.toggle('is-selected', isSel && !ui.solved);
      btn.setAttribute('aria-checked', String(isSel));
      btn.disabled = ui.solved;
      btn.classList.remove('is-correct', 'is-wrong');
      if (ui.solved && id === q.correctAnswer) btn.classList.add('is-correct');
    });
    if (checkBtn) {
      checkBtn.disabled = ui.solved || !ui.selected;
      checkBtn.innerHTML = ui.solved ? (U.icon('checkCircle') + '<span>Understood</span>') : (U.icon('checkCircle') + '<span>Check answer</span>');
    }
    if (feedback) {
      if (!ui.feedback) {
        feedback.innerHTML = '';
      } else if (ui.feedback.type === 'wrong') {
        feedback.innerHTML = '<div class="feedback feedback-warn"><span class="feedback-icon">' + U.icon('alert') + '</span><div><strong>Not quite — that is not the correct choice.</strong><p>' + U.escapeHtml(ui.feedback.text) + '</p></div></div>';
      } else if (ui.feedback.type === 'correct') {
        feedback.innerHTML = '<div class="feedback feedback-good"><span class="feedback-icon">' + U.icon('checkCircle') + '</span><div><strong>Correct — this mistake is now marked as understood.</strong><p>' + U.escapeHtml(ui.feedback.text) + '</p></div></div>';
      }
    }
    if (statusSlot) statusSlot.innerHTML = statusPill((getMistake(m.questionId) || m).status);
  }

  function bindDetail(container, m, q) {
    container.querySelectorAll('[data-mistake-back]').forEach(function (b) { b.addEventListener('click', function () { backToList(); }); });
    const panel = container.querySelector('#mistakeRetryPanel');
    if (!panel) return;
    panel.querySelectorAll('[data-retry-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (ui.solved) return;
        ui.selected = btn.getAttribute('data-retry-choice');
        ui.feedback = null;
        updateRetryUI(container, q, m);
      });
    });
    const checkBtn = panel.querySelector('#mistakeCheckBtn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        if (ui.solved || !ui.selected) return;
        const selected = ui.selected;
        ui.retryCount++;
        if (selected === q.correctAnswer) {
          ui.solved = true;
          Progress.recordReviewRetry(q.id, true);
          markReviewed(q.id);
          ui.feedback = { type: 'correct', text: 'You retried the question successfully. It stays in your mistake history as reviewed, so you can always revisit it.' };
          U.toast('Mistake marked as understood.', 'success');
          updateRetryUI(container, q, m);
          const fb = container.querySelector('#mistakeFeedback');
          if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } else {
          const chosen = q.choices.find(function (c) { return c.id === selected; });
          ui.selected = null;
          ui.feedback = { type: 'wrong', text: 'You chose ' + selected + ' (' + (chosen ? chosen.text.replace(/<[^>]+>/g, '') : '') + '). Re-read the worked solution above, then choose again. This mistake stays in your review list.' };
          updateRetryUI(container, q, m);
        }
      });
    }
    const exportBtn = container.querySelector('[data-mistakes-export]');
    if (exportBtn) exportBtn.addEventListener('click', function () { if (window.CS.Export) window.CS.Export.mistakesReport(); });
  }

  window.CS = window.CS || {};
  window.CS.Mistakes = {
    recordMistake: recordMistake,
    markReviewed: markReviewed,
    get: getMistake,
    list: list,
    counts: counts,
    pendingCount: pendingCount,
    render: render,
    open: openMistake,
    resetUi: function () { ui.filter = 'all'; ui.openId = null; ui.selected = null; ui.feedback = null; ui.solved = false; ui.retryCount = 0; }
  };
})();
