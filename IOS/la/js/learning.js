/* Folio — dashboard, Learn lessons, and the vocabulary flashcard workspace */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;
  var Store = App.Store;
  var UI = App.UI;

  var learnFilter = 'all';
  var vocabState = null;

  /* ---------------------------------------------------------------------- */
  /* Progress helpers                                                        */
  /* ---------------------------------------------------------------------- */

  function topicStatus(topicId) {
    var entry = Store.state.learning.topics[topicId];
    return entry && entry.status ? entry.status : 'not-started';
  }

  function setTopicStatus(topicId, status) {
    Store.update(function (state) {
      state.learning.topics[topicId] = { status: status, updatedAt: new Date().toISOString() };
    });
  }

  function vocabStatus(vocabId) {
    var entry = Store.state.vocabulary.words[vocabId];
    return entry && entry.status ? entry.status : 'unmarked';
  }

  function setVocabStatus(vocabId, status) {
    Store.update(function (state) {
      if (!status || status === 'unmarked') delete state.vocabulary.words[vocabId];
      else state.vocabulary.words[vocabId] = { status: status, updatedAt: new Date().toISOString() };
    });
  }

  function learningStats() {
    var completed = 0;
    var learning = 0;
    Data.topics.forEach(function (t) {
      var s = topicStatus(t.id);
      if (s === 'completed') completed += 1;
      else if (s === 'learning') learning += 1;
    });
    var total = Data.topics.length;
    return {
      total: total,
      completed: completed,
      learning: learning,
      studied: completed + learning,
      notStarted: total - completed - learning,
      percent: total ? Math.round((completed / total) * 100) : 0
    };
  }

  function vocabularyStats() {
    var learned = 0;
    var needsRevision = 0;
    Data.vocabulary.forEach(function (v) {
      var s = vocabStatus(v.id);
      if (s === 'learned') learned += 1;
      else if (s === 'needs-revision') needsRevision += 1;
    });
    var total = Data.vocabulary.length;
    return {
      total: total,
      learned: learned,
      needsRevision: needsRevision,
      unmarked: total - learned - needsRevision,
      percent: total ? Math.round((learned / total) * 100) : 0
    };
  }

  function topicStatusMeta(status) {
    if (status === 'completed') return { label: 'Completed', cls: 'status-resolved', icon: 'check' };
    if (status === 'learning') return { label: 'Still learning', cls: 'status-learning', icon: 'rotate' };
    return { label: 'Not started', cls: 'status-neutral', icon: '' };
  }

  function statusPill(status) {
    var meta = topicStatusMeta(status);
    return '<span class="status-pill ' + meta.cls + '">' + (meta.icon ? UI.icon(meta.icon, 14) : '') + meta.label + '</span>';
  }

  function vocabStatusMeta(status) {
    if (status === 'learned') return { label: 'Learned', cls: 'status-resolved', icon: 'check' };
    if (status === 'needs-revision') return { label: 'Needs revision', cls: 'status-learning', icon: 'rotate' };
    return { label: 'Not marked', cls: 'status-neutral', icon: '' };
  }

  function vocabStatusPill(status) {
    var meta = vocabStatusMeta(status);
    return '<span class="status-pill ' + meta.cls + '">' + (meta.icon ? UI.icon(meta.icon, 14) : '') + meta.label + '</span>';
  }

  function getNextStep() {
    var ls = learningStats();
    var vs = vocabularyStats();
    var mc = App.Mistakes.counts();
    var nextTopic = Data.topics.find(function (t) { return topicStatus(t.id) !== 'completed'; });

    if (nextTopic) {
      return {
        eyebrow: 'Next lesson',
        title: nextTopic.title,
        meta: nextTopic.strandLabel + ' · Lesson ' + nextTopic.order + ' of ' + Data.topics.length + (nextTopic.standard ? ' · ' + nextTopic.standard : ''),
        description: nextTopic.summary,
        cta: 'Continue learning',
        href: 'learn/' + nextTopic.id
      };
    }
    if (vs.learned < vs.total) {
      return {
        eyebrow: 'Next step',
        title: 'Vocabulary flashcards',
        meta: vs.learned + ' of ' + vs.total + ' words marked learned',
        description: 'All eight lessons are complete. Keep going with the 21 words from the four selections—flip, sort, and mark what needs another look.',
        cta: 'Continue learning',
        href: 'vocabulary'
      };
    }
    if (mc.unresolved > 0) {
      return {
        eyebrow: 'Next step',
        title: 'Revise your mistakes',
        meta: mc.unresolved + ' unresolved mistake' + (mc.unresolved === 1 ? '' : 's') + ' waiting',
        description: 'You have completed every lesson and marked every word. Now clear the questions that are still unresolved.',
        cta: 'Continue learning',
        href: 'mistakes'
      };
    }
    if ((Store.state.exam.attempts || []).length === 0) {
      return {
        eyebrow: 'Next step',
        title: 'Sit the Mock Exam',
        meta: Data.examQuestions.length + ' questions · ' + Data.mockExam.marksIncluded + ' marks included',
        description: 'You have completed the learning and vocabulary decks. Time to try the original mock exam from the PDF.',
        cta: 'Continue learning',
        href: 'exam'
      };
    }
    return {
      eyebrow: 'Next step',
      title: 'Keep practising',
      meta: ls.completed + ' of ' + ls.total + ' lessons complete',
      description: 'Revisit mixed practice or take the mock exam again; each new exam attempt is independent.',
      cta: 'Continue learning',
      href: 'practice'
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Home / dashboard                                                        */
  /* ---------------------------------------------------------------------- */

  function homeStats() {
    var ls = learningStats();
    var vs = vocabularyStats();
    var sessions = (Store.state.practice && Store.state.practice.sessions) || [];
    var practiceTotal = 0;
    var practiceCorrect = 0;
    sessions.forEach(function (s) {
      practiceTotal += Number(s.total) || 0;
      practiceCorrect += Number(s.correct) || 0;
    });
    var practiceAccuracy = practiceTotal ? Math.round((practiceCorrect / practiceTotal) * 100) : null;

    var attempts = (Store.state.exam && Store.state.exam.attempts) || [];
    var finalizedScores = [];
    var pendingAttempts = 0;
    attempts.forEach(function (a) {
      try {
        var summary = App.Exam && App.Exam.attemptSummary ? App.Exam.attemptSummary(a) : null;
        if (summary) {
          if (summary.pendingCount === 0) finalizedScores.push(summary.earned);
          else pendingAttempts += 1;
        }
      } catch (err) {
        /* Ignore a malformed attempt rather than breaking the dashboard. */
      }
    });
    var bestFinal = finalizedScores.length ? Math.max.apply(null, finalizedScores) : null;

    return {
      learning: ls,
      vocabulary: vs,
      practice: {
        sessions: sessions.length,
        total: practiceTotal,
        correct: practiceCorrect,
        accuracy: practiceAccuracy
      },
      exam: {
        attempts: attempts.length,
        bestFinal: bestFinal,
        pendingAttempts: pendingAttempts,
        maxMarks: Data.mockExam.marksIncluded
      },
      mistakes: App.Mistakes.counts()
    };
  }

  function examGlanceHtml() {
    var html = '';
    Data.examSections.forEach(function (section) {
      html += '<li class="exam-glance-row">' +
        '<span class="exam-glance-title">' + UI.esc(section.label) + '</span>' +
        '<span class="exam-glance-meta">' + section.questionCount + ' question' + (section.questionCount === 1 ? '' : 's') + '</span>' +
        '<span class="exam-glance-marks">' + section.marks + ' marks</span>' +
        '</li>';
      if (section.id === 'section-3') {
        html += '<li class="exam-glance-row exam-glance-omitted">' +
          '<span class="exam-glance-title">Section Four – Writing</span>' +
          '<span class="exam-glance-meta">On paper in the real exam</span>' +
          '<span class="exam-glance-marks">5 marks</span>' +
          '</li>';
      }
    });
    return html;
  }

  function renderHome(main) {
    var s = homeStats();
    var next = getNextStep();

    var statsCards = [
      {
        label: 'Overall learning progress',
        value: UI.pct(s.learning.percent),
        note: s.learning.completed + ' of ' + s.learning.total + ' topics completed'
      },
      {
        label: 'Topics studied',
        value: s.learning.studied + ' / ' + s.learning.total,
        note: s.learning.learning + ' in progress · ' + s.learning.notStarted + ' not started'
      },
      {
        label: 'Practice questions completed',
        value: String(s.practice.total),
        note: s.practice.sessions ? 'Across ' + UI.plural(s.practice.sessions, 'practice session') : 'No practice sessions yet'
      },
      {
        label: 'Practice accuracy',
        value: s.practice.accuracy === null ? '—' : UI.pct(s.practice.accuracy),
        note: s.practice.total ? s.practice.correct + ' correct of ' + s.practice.total + ' answered' : 'Complete a practice set to see this'
      },
      {
        label: 'Mock exam attempts',
        value: String(s.exam.attempts),
        note: s.exam.attempts === 0
          ? 'Not attempted yet'
          : (s.exam.bestFinal !== null ? 'Best final score: ' + UI.formatScore(s.exam.bestFinal) + ' / ' + s.exam.maxMarks : 'Self-marking pending on ' + UI.plural(s.exam.pendingAttempts, 'attempt'))
      },
      {
        label: 'Questions needing revision',
        value: String(s.mistakes.unresolved),
        note: s.mistakes.resolved + ' resolved · ' + s.mistakes.total + ' tracked in total'
      }
    ];

    var html = '<div class="page home-page">' +
      '<section class="home-hero">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow">Grade 12 · First Term · English Language Arts</p>' +
      '<h1>Your study desk for the first-term exam.</h1>' +
      '<p class="lede">Learn the skills from the study guide, test yourself on every topic, then sit the original mock exam under exam conditions.</p>' +
      '<ul class="hero-facts" aria-label="What is inside">' +
      '<li><strong>8</strong><span>lessons from the guide</span></li>' +
      '<li><strong>21</strong><span>vocabulary words</span></li>' +
      '<li><strong>26</strong><span>mock exam questions</span></li>' +
      '</ul>' +
      '</div>' +
      '<aside class="continue-card" aria-label="Continue learning">' +
      '<p class="eyebrow">' + UI.esc(next.eyebrow) + '</p>' +
      '<h2>' + UI.esc(next.title) + '</h2>' +
      '<p class="continue-meta">' + UI.esc(next.meta) + '</p>' +
      '<p class="continue-desc">' + UI.esc(next.description) + '</p>' +
      '<div class="continue-progress">' +
      '<div class="progress-label"><span>Overall learning progress</span><strong>' + s.learning.completed + ' / ' + s.learning.total + '</strong></div>' +
      UI.progressBar(s.learning.completed, s.learning.total, 'Overall learning progress') +
      '</div>' +
      '<a class="btn btn-primary btn-lg btn-block" href="#/' + next.href + '">' + UI.esc(next.cta) + ' ' + UI.icon('arrowRight', 18) + '</a>' +
      '</aside>' +
      '</section>' +

      '<section aria-labelledby="home-stats-title">' +
      '<div class="section-head-row">' +
      '<div><p class="eyebrow">Overview</p><h2 id="home-stats-title" class="section-title">At a glance</h2></div>' +
      '<p class="section-note">Saved in this browser</p>' +
      '</div>' +
      '<div class="stat-grid stat-grid-3">' +
      statsCards.map(function (c) {
        return '<div class="stat-card"><span class="stat-label">' + UI.esc(c.label) + '</span><strong class="stat-value">' + UI.esc(c.value) + '</strong><span class="stat-note">' + UI.esc(c.note) + '</span></div>';
      }).join('') +
      '</div>' +
      '</section>' +

      '<div class="home-lower">' +
      '<section class="card home-panel">' +
      '<p class="eyebrow">Study path</p>' +
      '<h2 class="section-title-sm">A simple way to use Folio</h2>' +
      '<ol class="path-list">' +
      '<li><span class="path-num">1</span><div><h3>Learn the lesson</h3><p>Read the explanation, examples, and exam tips. Mark each topic completed or still learning.</p><a class="text-link" href="#/learn">Open Learn ' + UI.icon('arrowRight', 15) + '</a></div></li>' +
      '<li><span class="path-num">2</span><div><h3>Check yourself</h3><p>Use three questions per topic and a full 21-word vocabulary set. Missed questions go to Mistakes Review.</p><a class="text-link" href="#/practice">Open Test Yourself ' + UI.icon('arrowRight', 15) + '</a></div></li>' +
      '<li><span class="path-num">3</span><div><h3>Sit the Mock Exam</h3><p>Answer the original PDF questions in order, then check your answers against the official key.</p><a class="text-link" href="#/exam">Open Final Exam Simulator ' + UI.icon('arrowRight', 15) + '</a></div></li>' +
      '</ol>' +
      '</section>' +

      '<section class="card home-panel">' +
      '<p class="eyebrow">From the PDF</p>' +
      '<h2 class="section-title-sm">Mock exam at a glance</h2>' +
      '<ul class="exam-glance-list">' + examGlanceHtml() + '</ul>' +
      '<p class="glance-total"><strong>' + Data.mockExam.marksIncluded + ' marks included</strong> across ' + Data.examQuestions.length + ' questions. Writing (Section Four, 5 marks) is on paper and not printed in the PDF.</p>' +
      '<a class="text-link" href="#/exam">View exam details ' + UI.icon('arrowRight', 15) + '</a>' +
      '</section>' +
      '</div>' +

      '<footer class="home-footer">' +
      '<p>Built only from <em>' + UI.esc(Data.meta.sourcePdf) + '</em>. Progress is stored locally in this browser.</p>' +
      '<button type="button" class="text-link subtle-link" id="reset-all-data">Reset all saved data</button>' +
      '</footer>' +
      '</div>';

    main.innerHTML = html;

    var resetBtn = document.getElementById('reset-all-data');
    if (resetBtn) {
      resetBtn.addEventListener('click', async function () {
        var ok = await UI.confirm({
          title: 'Reset all saved data?',
          html: '<p>This clears learning progress, vocabulary marks, practice history, mock exam attempts, and all tracked mistakes from this browser. It cannot be undone.</p>',
          confirmLabel: 'Reset everything',
          cancelLabel: 'Keep my progress',
          variant: 'danger'
        });
        if (!ok) return;
        Store.resetAll();
        UI.toast('All saved progress has been reset.', 'info');
        renderHome(main);
      });
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Learn index                                                             */
  /* ---------------------------------------------------------------------- */

  function topicCardHtml(topic) {
    var status = topicStatus(topic.id);
    return '<a class="topic-card card status-' + status + '" href="#/learn/' + UI.esc(topic.id) + '">' +
      '<div class="topic-card-top">' +
      '<span class="topic-number" aria-hidden="true">' + String(topic.order).padStart(2, '0') + '</span>' +
      statusPill(status) +
      '</div>' +
      '<p class="topic-kicker">' + UI.esc(topic.strandLabel) + ' · Lesson ' + topic.order + ' of ' + Data.topics.length + (topic.standard ? ' · ' + UI.esc(topic.standard) : '') + '</p>' +
      '<h3 class="topic-title">' + UI.esc(topic.title) + '</h3>' +
      '<p class="topic-summary">' + UI.esc(topic.summary) + '</p>' +
      '<div class="topic-card-foot"><span>Study Guide p. ' + topic.sourcePages.join(', ') + '</span><span class="topic-open">Open lesson ' + UI.icon('arrowRight', 15) + '</span></div>' +
      '</a>';
  }

  function learnGroupsHtml() {
    var unfinished = Data.topics.filter(function (t) { return topicStatus(t.id) !== 'completed'; });
    var showUnfinishedOnly = learnFilter === 'unfinished';

    if (showUnfinishedOnly && !unfinished.length) {
      return '<div class="empty-inline card"><p>Every topic is marked completed. Switch back to <strong>All topics</strong> to revisit any lesson.</p><button type="button" class="btn btn-secondary btn-sm" data-learn-filter="all">Show all topics</button></div>';
    }

    return ['literary', 'grammar'].map(function (strand) {
      var list = Data.topics.filter(function (t) {
        if (t.strand !== strand) return false;
        if (showUnfinishedOnly && topicStatus(t.id) === 'completed') return false;
        return true;
      });
      if (!list.length) return '';
      var isLiterary = strand === 'literary';
      return '<section class="topic-group" aria-labelledby="group-' + strand + '">' +
        '<div class="group-head">' +
        '<div><p class="eyebrow">' + (isLiterary ? 'Literary Skills' : 'Grammar') + '</p>' +
        '<h2 class="section-title" id="group-' + strand + '">' + (isLiterary ? 'Reading literature closely' : 'Building clear, correct sentences') + '</h2></div>' +
        '<p class="group-desc">' + (isLiterary
          ? 'What each skill means, how to spot it, and the questions it is tested with.'
          : 'The four grammar topics, with correct (✓) and incorrect (✗) examples.') + '</p>' +
        '</div>' +
        '<div class="topic-grid">' + list.map(topicCardHtml).join('') + '</div>' +
        '</section>';
    }).join('');
  }

  function learnIndexHtml() {
    var ls = learningStats();
    var vs = vocabularyStats();
    var unfinished = ls.total - ls.completed;
    var showUnfinishedOnly = learnFilter === 'unfinished';

    var html = '<div class="page learn-index-page">' +
      '<header class="page-header page-header-split">' +
      '<div class="page-header-copy">' +
      '<p class="eyebrow">Learn</p>' +
      '<h1>Study the guide, one skill at a time.</h1>' +
      '<p class="lede">Eight focused lessons follow the study guide’s own structure: four literary skills and four grammar topics. Each lesson keeps the guide’s explanations, examples, and exam tips—without the wall of text.</p>' +
      '</div>' +
      '<div class="card learn-progress-card">' +
      '<p class="eyebrow">Course progress</p>' +
      '<div class="learn-progress-top"><strong>' + UI.pct(ls.percent) + '</strong><span>' + ls.completed + ' of ' + ls.total + ' topics completed</span></div>' +
      UI.progressBar(ls.completed, ls.total, 'Course progress') +
      '<p class="small muted">' + ls.learning + ' still learning · ' + ls.notStarted + ' not started</p>' +
      '</div>' +
      '</header>' +

      '<section class="vocab-banner" aria-labelledby="vocab-banner-title">' +
      '<div class="vocab-banner-copy">' +
      '<p class="eyebrow eyebrow-light">Vocabulary · ' + vs.total + ' words</p>' +
      '<h2 id="vocab-banner-title">Learn the exact words, in context.</h2>' +
      '<p>Every word from the guide’s four selections, with its part of speech, definition, and example. Study with interactive flashcards, search, filters, and a full 21-question vocabulary test.</p>' +
      '</div>' +
      '<div class="vocab-banner-side">' +
      '<div class="vocab-banner-stats"><span><strong>' + vs.learned + '</strong> learned</span><span><strong>' + vs.needsRevision + '</strong> needs revision</span><span><strong>' + vs.unmarked + '</strong> not marked</span></div>' +
      UI.progressBar(vs.learned, vs.total, 'Vocabulary words marked learned', 'light') +
      '<a class="btn btn-light btn-lg" href="#/vocabulary">Study vocabulary ' + UI.icon('arrowRight', 18) + '</a>' +
      '</div>' +
      '</section>' +

      '<div class="learn-toolbar">' +
      '<div class="segmented" role="group" aria-label="Filter topics">' +
      '<button type="button" class="segment' + (!showUnfinishedOnly ? ' is-active' : '') + '" data-learn-filter="all" aria-pressed="' + (!showUnfinishedOnly) + '">All topics <span class="segment-count">' + ls.total + '</span></button>' +
      '<button type="button" class="segment' + (showUnfinishedOnly ? ' is-active' : '') + '" data-learn-filter="unfinished" aria-pressed="' + showUnfinishedOnly + '">Unfinished <span class="segment-count">' + unfinished + '</span></button>' +
      '</div>' +
      '<p class="small muted">' + (showUnfinishedOnly ? 'Showing topics that are not yet completed.' : 'All eight lessons, in the guide’s order.') + '</p>' +
      '</div>' +

      '<div id="learn-groups">' + learnGroupsHtml() + '</div>' +
      '</div>';

    return html;
  }

  function renderLearn(main) {
    main.innerHTML = learnIndexHtml();

    function updateGroups(focusValue) {
      main.innerHTML = learnIndexHtml();
      bind(focusValue);
    }

    function bind(focusValue) {
      main.querySelectorAll('[data-learn-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          learnFilter = btn.getAttribute('data-learn-filter') === 'unfinished' ? 'unfinished' : 'all';
          updateGroups(learnFilter);
        });
        if (focusValue && btn.getAttribute('data-learn-filter') === focusValue) {
          try { btn.focus({ preventScroll: true }); } catch (err) { btn.focus(); }
        }
      });
    }

    bind(null);
  }

  /* ---------------------------------------------------------------------- */
  /* Lesson renderer                                                         */
  /* ---------------------------------------------------------------------- */

  function calloutMeta(variant) {
    switch (variant) {
      case 'tip': return { cls: 'callout-tip', icon: 'lightbulb', label: 'Exam tip' };
      case 'warning': return { cls: 'callout-warning', icon: 'alert', label: 'Watch out' };
      case 'rule': return { cls: 'callout-rule', icon: 'check', label: 'Rule to remember' };
      case 'example': return { cls: 'callout-example', icon: 'quote', label: 'Example' };
      default: return { cls: 'callout-note', icon: 'info', label: 'Note' };
    }
  }

  function renderBlock(block, index, topicId) {
    var id = 'sec-' + topicId + '-' + index;
    var heading = block.heading ? UI.esc(block.heading) : '';
    var paragraphs = (block.paragraphs || []).map(function (p) { return '<p>' + p + '</p>'; }).join('');
    var items = (block.items || []);

    if (block.type === 'callout') {
      var cm = calloutMeta(block.variant);
      var inner = '';
      if (heading) inner += '<h2 class="callout-title">' + heading + '</h2>';
      inner += paragraphs;
      if (items.length) {
        inner += '<ul class="callout-list">' + items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul>';
      }
      return '<section class="callout ' + cm.cls + '" id="' + id + '">' +
        '<div class="callout-head"><span class="callout-icon">' + UI.icon(cm.icon, 18) + '</span><span class="callout-label">' + cm.label + '</span></div>' +
        inner +
        '</section>';
    }

    var innerHtml = '';
    if (block.type === 'text') {
      innerHtml = paragraphs;
    } else if (block.type === 'list') {
      innerHtml = (block.intro ? '<p>' + block.intro + '</p>' : '') +
        '<ul class="lesson-list">' + items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul>';
    } else if (block.type === 'definitions') {
      innerHtml = '<dl class="definition-grid">' + items.map(function (it) {
        return '<div class="definition-card"><dt>' + it.term + '</dt><dd>' + it.definition + '</dd></div>';
      }).join('') + '</dl>';
    } else if (block.type === 'table') {
      var cols = block.columns || [];
      innerHtml = '<div class="table-wrap"><table class="content-table">' +
        '<thead><tr>' + cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead>' +
        '<tbody>' + (block.rows || []).map(function (row) {
          return '<tr>' + row.map(function (cell, ci) {
            return ci === 0 ? '<th scope="row">' + cell + '</th>' : '<td>' + cell + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>' +
        (block.caption ? '<p class="table-caption">' + UI.esc(block.caption) + '</p>' : '');
    } else if (block.type === 'steps') {
      if (block.flow) {
        innerHtml = (block.intro ? '<p>' + block.intro + '</p>' : '') +
          '<ol class="lesson-flow">' + items.map(function (it) {
            return '<li><span class="flow-num">' + '→' + '</span><span class="flow-label">' + it.title + '</span></li>';
          }).join('') + '</ol>';
      } else {
        innerHtml = (block.intro ? '<p>' + block.intro + '</p>' : '') +
          '<ol class="lesson-steps">' + items.map(function (it, i) {
            return '<li><span class="step-badge" aria-hidden="true">' + (i + 1) + '</span><div class="step-copy">' +
              (it.title ? '<h3>' + it.title + '</h3>' : '') +
              (it.text ? '<p>' + it.text + '</p>' : '') +
              '</div></li>';
          }).join('') + '</ol>';
      }
    }

    return '<section class="lesson-section" id="' + id + '">' +
      (heading ? '<h2 class="lesson-h2">' + heading + '</h2>' : '') +
      innerHtml +
      '</section>';
  }

  function lessonStatusLabel(status) {
    var meta = topicStatusMeta(status);
    return '<span class="status-pill ' + meta.cls + '">' + (meta.icon ? UI.icon(meta.icon, 14) : '') + meta.label + '</span>';
  }

  function lessonHtml(topic) {
    var idx = Data.topics.findIndex(function (t) { return t.id === topic.id; });
    var prev = Data.getPrevTopic(topic.id);
    var next = Data.getNextTopic(topic.id);
    var status = topicStatus(topic.id);
    var blocks = topic.sections || [];
    var tocBlocks = blocks.map(function (b, i) { return { block: b, index: i }; })
      .filter(function (x) { return x.block.heading && x.block.toc !== false; });

    var html = '<div class="page lesson-page">' +
      '<a class="back-link" href="#/learn">' + UI.icon('arrowLeft', 16) + ' All lessons</a>' +
      '<header class="lesson-header">' +
      '<p class="eyebrow">Learn · ' + UI.esc(topic.strandLabel) + ' · Lesson ' + topic.order + ' of ' + Data.topics.length + '</p>' +
      '<h1>' + UI.esc(topic.title) + '</h1>' +
      '<div class="meta-row">' +
      (topic.standard ? '<span class="code-chip">' + UI.esc(topic.standard) + '</span>' : '') +
      '<span class="meta-chip">Study Guide p. ' + topic.sourcePages.join(', ') + '</span>' +
      '<span id="lesson-status-chip">' + lessonStatusLabel(status) + '</span>' +
      '</div>' +
      '<p class="lede lesson-lede">' + UI.esc(topic.intro) + '</p>' +
      '</header>' +

      '<div class="lesson-layout">' +
      '<aside class="lesson-aside">' +
      '<section class="card aside-card lesson-progress-card" aria-label="Lesson progress">' +
      '<p class="eyebrow">Lesson progress</p>' +
      '<p class="aside-progress-status" id="lesson-aside-status">' + lessonStatusLabel(status) + '</p>' +
      '<div class="status-buttons">' +
      '<button type="button" class="btn btn-sm status-choice' + (status === 'learning' ? ' is-active-learning' : '') + '" data-topic-status="learning" aria-pressed="' + (status === 'learning') + '">Still learning</button>' +
      '<button type="button" class="btn btn-sm status-choice' + (status === 'completed' ? ' is-active-completed' : '') + '" data-topic-status="completed" aria-pressed="' + (status === 'completed') + '">' + (status === 'completed' ? 'Completed ' + UI.icon('check', 15) : 'Mark completed') + '</button>' +
      '</div>' +
      '<p class="small muted">Completed lessons count toward your overall progress. Switch back to “Still learning” at any time.</p>' +
      '</section>' +
      '<nav class="card aside-card lesson-toc" aria-label="On this page">' +
      '<p class="eyebrow">On this page</p>' +
      '<ul>' + tocBlocks.map(function (x) {
        return '<li><button type="button" class="toc-link" data-scroll-to="sec-' + topic.id + '-' + x.index + '">' + UI.esc(x.block.heading) + '</button></li>';
      }).join('') + '</ul>' +
      '</nav>' +
      '</aside>' +

      '<article class="lesson-body">' +
      '<section class="objectives-card card">' +
      '<p class="eyebrow">Learning objectives</p>' +
      '<h2 class="section-title-sm">By the end of this lesson, you can:</h2>' +
      '<ul class="objectives-list">' + topic.objectives.map(function (o) { return '<li>' + UI.icon('check', 16) + '<span>' + UI.esc(o) + '</span></li>'; }).join('') + '</ul>' +
      '</section>' +
      blocks.map(function (b, i) { return renderBlock(b, i, topic.id); }).join('') +
      '<section class="lesson-section keyterms-section">' +
      '<h2 class="lesson-h2">Key terms to know</h2>' +
      '<dl class="keyterms-grid">' + topic.keyTerms.map(function (k) {
        return '<div class="keyterm"><dt>' + UI.esc(k.term) + '</dt><dd>' + UI.esc(k.definition) + '</dd></div>';
      }).join('') + '</dl>' +
      '</section>' +
      '<section class="exam-tips-card card">' +
      '<div class="exam-tips-head"><span class="callout-icon">' + UI.icon('lightbulb', 18) + '</span><h2 class="section-title-sm">Exam tips from the guide</h2></div>' +
      '<ul class="tips-list">' + topic.examTips.map(function (tip) { return '<li>' + UI.esc(tip) + '</li>'; }).join('') + '</ul>' +
      '</section>' +
      '<section class="misconceptions-section">' +
      '<h2 class="lesson-h2">Common misunderstandings</h2>' +
      '<div class="misconception-list">' + topic.misconceptions.map(function (m) {
        return '<div class="misconception-card"><p class="misconception-myth"><span class="label-inline">Avoid</span> ' + UI.esc(m.myth) + '</p><p class="misconception-fix"><span class="label-inline">Instead</span> ' + UI.esc(m.correction) + '</p></div>';
      }).join('') + '</div>' +
      '</section>' +
      '<footer class="lesson-source">' +
      '<p class="eyebrow">Source &amp; coverage</p>' +
      '<p>' + UI.esc(topic.sourceNote) + '</p>' +
      '<p class="small muted">Lesson ' + (idx + 1) + ' of ' + Data.topics.length + ' · Folio follows the PDF’s structure and wording for definitions, examples, and tips.</p>' +
      '</footer>' +
      '</article>' +
      '</div>' +

      '<nav class="lesson-pager" aria-label="Lesson navigation">' +
      (prev
        ? '<a class="pager-link card" href="#/learn/' + UI.esc(prev.id) + '"><span class="pager-dir">' + UI.icon('arrowLeft', 16) + ' Previous lesson</span><span class="pager-title">' + UI.esc(prev.title) + '</span></a>'
        : '<a class="pager-link card" href="#/learn"><span class="pager-dir">' + UI.icon('arrowLeft', 16) + ' Course overview</span><span class="pager-title">All lessons</span></a>') +
      (next
        ? '<a class="pager-link pager-next card" href="#/learn/' + UI.esc(next.id) + '"><span class="pager-dir">Next lesson ' + UI.icon('arrowRight', 16) + '</span><span class="pager-title">' + UI.esc(next.title) + '</span></a>'
        : '<a class="pager-link pager-next card" href="#/vocabulary"><span class="pager-dir">Next ' + UI.icon('arrowRight', 16) + '</span><span class="pager-title">Vocabulary flashcards</span></a>') +
      '</nav>' +
      '</div>';

    return html;
  }

  function renderLesson(main, topicId) {
    var topic = Data.getTopic(topicId);
    if (!topic) {
      main.innerHTML = '<div class="page"><a class="back-link" href="#/learn">' + UI.icon('arrowLeft', 16) + ' All lessons</a><div class="empty-state card"><span class="empty-state-icon">' + UI.icon('alert', 26) + '</span><h1>Lesson not found</h1><p>That lesson does not exist. Choose a topic from the Learn overview.</p><div class="empty-actions"><a class="btn btn-primary" href="#/learn">Back to Learn</a></div></div></div>';
      return;
    }

    main.innerHTML = lessonHtml(topic);

    // TOC smooth-scroll without touching the hash router.
    main.querySelectorAll('[data-scroll-to]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-scroll-to'));
        UI.scrollToElement(target, { block: 'start' });
      });
    });

    main.querySelectorAll('[data-topic-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var newStatus = btn.getAttribute('data-topic-status');
        if (newStatus !== 'learning' && newStatus !== 'completed') return;
        setTopicStatus(topic.id, newStatus);

        // Update in place so reading position is preserved.
        var chip = document.getElementById('lesson-status-chip');
        var asideStatus = document.getElementById('lesson-aside-status');
        if (chip) chip.innerHTML = lessonStatusLabel(newStatus);
        if (asideStatus) asideStatus.innerHTML = lessonStatusLabel(newStatus);

        main.querySelectorAll('[data-topic-status]').forEach(function (b) {
          var s = b.getAttribute('data-topic-status');
          var active = s === newStatus;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
          b.classList.toggle('is-active-learning', active && s === 'learning');
          b.classList.toggle('is-active-completed', active && s === 'completed');
          if (s === 'completed') {
            b.innerHTML = active ? 'Completed ' + UI.icon('check', 15) : 'Mark completed';
          } else {
            b.textContent = 'Still learning';
          }
        });

        UI.toast(newStatus === 'completed' ? 'Marked “' + topic.title + '” as completed.' : 'Marked “' + topic.title + '” as still learning.', newStatus === 'completed' ? 'success' : 'info');
      });
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Vocabulary workspace                                                    */
  /* ---------------------------------------------------------------------- */

  function freshVocabState() {
    return {
      query: '',
      group: 'all',
      status: 'all',
      deck: Data.vocabulary.map(function (v) { return v.id; }),
      index: 0,
      flipped: false
    };
  }

  function vocabMatchesFilters(v) {
    var vs = vocabState;
    if (vs.group !== 'all' && v.selectionId !== vs.group) return false;
    if (vs.status !== 'all') {
      var status = vocabStatus(v.id);
      if (vs.status === 'unmarked' && status !== 'unmarked') return false;
      if (vs.status === 'learned' && status !== 'learned') return false;
      if (vs.status === 'needs-revision' && status !== 'needs-revision') return false;
    }
    var q = vs.query.trim().toLowerCase();
    if (q) {
      var haystack = [v.word, v.partOfSpeech, v.definition, v.example, v.context, v.selection].join(' ').toLowerCase();
      if (haystack.indexOf(q) === -1) return false;
    }
    return true;
  }

  function vocabPageHtml() {
    return '<div class="page vocab-page">' +
      '<a class="back-link" href="#/learn">' + UI.icon('arrowLeft', 16) + ' All lessons</a>' +
      '<header class="page-header">' +
      '<p class="eyebrow">Learn · Vocabulary</p>' +
      '<h1>Vocabulary</h1>' +
      '<p class="lede">' + Data.vocabMeta.title.replace('Vocabulary – ', '') + ' from the four selections. Each card carries the guide’s exact definition and example, plus a note on how the word is tested.</p>' +
      '</header>' +

      '<div id="vocab-summary"></div>' +

      '<div class="filter-bar card vocab-toolbar">' +
      '<div class="field field-search"><label for="vocab-search">Search</label>' +
      '<div class="search-wrap">' + UI.icon('search', 17) + '<input id="vocab-search" class="input" type="search" placeholder="Word, meaning, example…" autocomplete="off"></div></div>' +
      '<div class="field"><label for="vocab-group">Selection</label><select id="vocab-group" class="select"><option value="all">All selections (21)</option>' +
      Data.vocabGroups.map(function (g) { return '<option value="' + UI.esc(g.id) + '">' + UI.esc(g.label) + ' (' + Data.getVocabForGroup(g.id).length + ')</option>'; }).join('') +
      '</select></div>' +
      '<div class="field"><label for="vocab-status">Status</label><select id="vocab-status" class="select">' +
      '<option value="all">All statuses</option><option value="learned">Learned</option><option value="needs-revision">Needs revision</option><option value="unmarked">Not marked</option>' +
      '</select></div>' +
      '<button type="button" class="btn btn-ghost btn-sm filter-clear" id="vocab-clear-filters">Clear</button>' +
      '</div>' +

      '<div class="vocab-layout">' +
      '<section class="flashcard-panel" aria-label="Vocabulary flashcards">' +
      '<div class="flashcard-panel-head">' +
      '<div><p class="eyebrow">Flashcards</p><h2 class="section-title-sm" id="vocab-deck-title">Study deck</h2></div>' +
      '<button type="button" class="btn btn-secondary btn-sm" id="vocab-shuffle">' + UI.icon('shuffle', 16) + ' Shuffle</button>' +
      '</div>' +
      '<div id="vocab-deck-area"></div>' +
      '</section>' +

      '<aside class="card side-card vocab-tips-card">' +
      '<p class="eyebrow">From the guide</p>' +
      '<h2 class="side-card-title">' + UI.esc(Data.vocabTips.title) + '</h2>' +
      '<ul class="vocab-tip-list">' + Data.vocabTips.items.map(function (t) {
        return '<li><strong>' + UI.esc(t.label) + '</strong> ' + UI.esc(t.text) + '</li>';
      }).join('') + '</ul>' +
      '<p class="small muted">Study Guide p. ' + Data.vocabTips.sourcePage + '</p>' +
      '</aside>' +
      '</div>' +

      '<section class="word-library" aria-labelledby="word-library-title">' +
      '<div class="section-head-row">' +
      '<div><p class="eyebrow">Word list</p><h2 class="section-title" id="word-library-title">All 21 words</h2></div>' +
      '<p class="section-note" id="word-list-count"></p>' +
      '</div>' +
      '<div class="card word-list-card"><div id="vocab-word-list"></div></div>' +
      '</section>' +
      '</div>';
  }

  function currentVocabItem() {
    if (!vocabState || !vocabState.deck.length) return null;
    return Data.getVocab(vocabState.deck[vocabState.index]) || null;
  }

  function vocabSummaryHtml() {
    var vs = vocabularyStats();
    return '<section class="vocab-summary card" aria-label="Vocabulary progress">' +
      '<div class="vocab-summary-main">' +
      '<div class="vocab-summary-top"><p class="eyebrow">Deck progress</p><div class="vocab-summary-counts"><strong>' + vs.learned + '<span>/' + vs.total + '</span></strong><span>words marked learned</span></div></div>' +
      UI.progressBar(vs.learned, vs.total, 'Vocabulary words marked learned') +
      '</div>' +
      '<div class="vocab-summary-chips">' +
      '<span class="summary-chip"><span class="chip-dot dot-learned"></span>' + vs.learned + ' learned</span>' +
      '<span class="summary-chip"><span class="chip-dot dot-needs"></span>' + vs.needsRevision + ' needs revision</span>' +
      '<span class="summary-chip"><span class="chip-dot dot-unmarked"></span>' + vs.unmarked + ' not marked</span>' +
      '</div>' +
      '</section>';
  }

  function flashcardDeckHtml() {
    if (!vocabState.deck.length) {
      return '<div class="flashcard-empty card"><span class="empty-state-icon">' + UI.icon('search', 24) + '</span><h3>No words match these filters</h3><p>Try a different search, or clear the filters to return to all 21 words.</p><button type="button" class="btn btn-secondary btn-sm" id="vocab-empty-clear">Clear filters</button></div>';
    }

    var total = vocabState.deck.length;
    var item = currentVocabItem();
    var idx = vocabState.index;
    var status = vocabStatus(item.id);
    var flipped = vocabState.flipped;
    var frontStatus = vocabStatusMeta(status);

    var card = '<button type="button" class="flashcard' + (flipped ? ' is-flipped' : '') + '" id="vocab-flashcard" aria-pressed="' + flipped + '" aria-label="Flashcard for ' + UI.esc(item.word) + '. ' + (flipped ? 'Showing definition. Activate to show the word.' : 'Activate to show the definition.') + '">' +
      '<span class="flashcard-inner">' +
      '<span class="flashcard-face flashcard-front">' +
      '<span class="flashcard-top"><span class="tag tag-source">' + UI.esc(item.selection) + '</span><span class="pos-label">' + UI.esc(item.partOfSpeech) + '</span></span>' +
      '<span class="flashcard-word">' + UI.esc(item.word) + '</span>' +
      '<span class="flashcard-hint">Click or press Enter to reveal the definition</span>' +
      '<span class="flashcard-foot"><span>Card ' + (idx + 1) + ' of ' + total + '</span><span class="status-pill ' + frontStatus.cls + '">' + (frontStatus.icon ? UI.icon(frontStatus.icon, 14) : '') + frontStatus.label + '</span></span>' +
      '</span>' +
      '<span class="flashcard-face flashcard-back">' +
      '<span class="flashcard-top"><span class="tag tag-source">' + UI.esc(item.selection) + '</span><span class="pos-label">' + UI.esc(item.partOfSpeech) + '</span></span>' +
      '<span class="back-label">Definition</span>' +
      '<span class="back-definition">' + UI.esc(item.definition) + '</span>' +
      '<span class="back-label">Example from the guide</span>' +
      '<span class="back-example">“' + UI.esc(item.example) + '”</span>' +
      '<span class="back-label">In context</span>' +
      '<span class="back-context">' + UI.esc(item.context) + '</span>' +
      '</span>' +
      '</span>' +
      '</button>';

    var controls = '<div class="flashcard-controls">' +
      '<button type="button" class="btn btn-secondary" id="vocab-prev">' + UI.icon('arrowLeft', 17) + ' Previous</button>' +
      '<button type="button" class="btn btn-primary" id="vocab-flip">' + (flipped ? 'Show word' : 'Show definition') + '</button>' +
      '<button type="button" class="btn btn-secondary" id="vocab-next">Next ' + UI.icon('arrowRight', 17) + '</button>' +
      '</div>' +
      '<div class="flashcard-marks">' +
      '<span class="marks-label">Mark this word:</span>' +
      '<button type="button" class="btn btn-sm mark-btn' + (status === 'needs-revision' ? ' is-active-needs' : '') + '" id="vocab-mark-needs" data-mark="needs-revision" aria-pressed="' + (status === 'needs-revision') + '">' + UI.icon('rotate', 15) + ' Needs revision</button>' +
      '<button type="button" class="btn btn-sm mark-btn' + (status === 'learned' ? ' is-active-learned' : '') + '" id="vocab-mark-learned" data-mark="learned" aria-pressed="' + (status === 'learned') + '">' + UI.icon('check', 15) + ' Learned</button>' +
      '</div>' +
      '<p class="flashcard-tip">Tip: use Previous and Next to move through the deck, or Shuffle for a new order. Click an active mark again to clear it.</p>';

    return '<div class="flashcard-wrap">' + card + '</div>' + controls;
  }

  function wordRowHtml(v, current) {
    var status = vocabStatus(v.id);
    var group = Data.getVocabGroup(v.selectionId);
    return '<div class="word-row' + (current ? ' is-current' : '') + '" data-word-row="' + UI.esc(v.id) + '">' +
      '<div class="word-cell word-main"><span class="word-name">' + UI.esc(v.word) + '</span><span class="word-pos">' + UI.esc(v.partOfSpeech) + '</span></div>' +
      '<div class="word-cell word-selection"><span class="word-selection-name">' + UI.esc(group ? group.shortLabel : v.selection) + '</span><span class="word-page">p. ' + v.sourcePage + '</span></div>' +
      '<div class="word-cell word-definition">' + UI.esc(v.definition) + '</div>' +
      '<div class="word-cell word-status" data-row-status="' + UI.esc(v.id) + '">' + vocabStatusPill(status) + '</div>' +
      '<div class="word-cell word-action"><button type="button" class="btn btn-ghost btn-sm study-word-btn" data-study-word="' + UI.esc(v.id) + '">Study ' + UI.icon('arrowRight', 14) + '</button></div>' +
      '</div>';
  }

  function filteredVocabList() {
    return Data.vocabulary.filter(vocabMatchesFilters);
  }

  function renderVocabWordList() {
    var listEl = document.getElementById('vocab-word-list');
    var countEl = document.getElementById('word-list-count');
    if (!listEl) return;
    var currentId = vocabState.deck.length ? vocabState.deck[vocabState.index] : null;
    var list = filteredVocabList();

    if (countEl) {
      countEl.textContent = list.length === Data.vocabulary.length
        ? 'Showing all ' + list.length + ' words'
        : 'Showing ' + list.length + ' of ' + Data.vocabulary.length + ' words';
    }

    if (!list.length) {
      listEl.innerHTML = '<div class="empty-inline"><p>No words match your search and filters.</p></div>';
      return;
    }

    var head = '<div class="word-row word-row-head" aria-hidden="true">' +
      '<span>Word</span><span>Selection</span><span>Definition</span><span>Status</span><span></span>' +
      '</div>';
    listEl.innerHTML = head + list.map(function (v) { return wordRowHtml(v, v.id === currentId); }).join('');
  }

  function updateCurrentWordRow() {
    var currentId = vocabState.deck.length ? vocabState.deck[vocabState.index] : null;
    var rows = document.querySelectorAll('[data-word-row]');
    rows.forEach(function (row) {
      row.classList.toggle('is-current', row.getAttribute('data-word-row') === currentId);
    });
  }

  function renderVocabDeckArea(opts) {
    var options = opts || {};
    var area = document.getElementById('vocab-deck-area');
    if (!area) return;
    area.innerHTML = flashcardDeckHtml();
    bindDeckArea();
    updateCurrentWordRow();
    renderVocabResultCount();
    if (options.focusCard) {
      var card = document.getElementById('vocab-flashcard');
      if (card) {
        try { card.focus({ preventScroll: true }); } catch (err) { card.focus(); }
      }
    }
  }

  function flipVocabCard(force) {
    if (!vocabState.deck.length) return;
    var card = document.getElementById('vocab-flashcard');
    if (!card) return;
    var next = typeof force === 'boolean' ? force : !vocabState.flipped;
    vocabState.flipped = next;
    card.classList.toggle('is-flipped', next);
    card.setAttribute('aria-pressed', next ? 'true' : 'false');
    var item = currentVocabItem();
    if (item) {
      card.setAttribute('aria-label', 'Flashcard for ' + item.word + '. ' + (next ? 'Showing definition. Activate to show the word.' : 'Activate to show the definition.'));
    }
    var flipBtn = document.getElementById('vocab-flip');
    if (flipBtn) flipBtn.textContent = next ? 'Show word' : 'Show definition';
  }

  function moveVocabCard(delta) {
    if (!vocabState.deck.length) return;
    var len = vocabState.deck.length;
    vocabState.index = (vocabState.index + delta + len) % len;
    vocabState.flipped = false;
    renderVocabDeckArea({ focusCard: true });
  }

  function bindDeckArea() {
    var area = document.getElementById('vocab-deck-area');
    if (!area) return;

    var card = document.getElementById('vocab-flashcard');
    if (card) {
      card.addEventListener('click', function () { flipVocabCard(); });
    }

    var flipBtn = document.getElementById('vocab-flip');
    if (flipBtn) flipBtn.addEventListener('click', function () { flipVocabCard(); });

    var prevBtn = document.getElementById('vocab-prev');
    if (prevBtn) prevBtn.addEventListener('click', function () { moveVocabCard(-1); });

    var nextBtn = document.getElementById('vocab-next');
    if (nextBtn) nextBtn.addEventListener('click', function () { moveVocabCard(1); });

    var emptyClear = document.getElementById('vocab-empty-clear');
    if (emptyClear) {
      emptyClear.addEventListener('click', function () {
        clearVocabFilters(true);
      });
    }

    area.querySelectorAll('[data-mark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = currentVocabItem();
        if (!item) return;
        var target = btn.getAttribute('data-mark');
        var current = vocabStatus(item.id);
        var newStatus = current === target ? 'unmarked' : target;
        setVocabStatus(item.id, newStatus);

        if (newStatus === 'learned') UI.toast('Marked “' + item.word + '” as learned.', 'success', 2000);
        else if (newStatus === 'needs-revision') UI.toast('Marked “' + item.word + '” as needs revision.', 'info', 2000);
        else UI.toast('Cleared the mark for “' + item.word + '”.', 'info', 1800);

        refreshVocabAfterMark(item.id, newStatus);
      });
    });
  }

  function refreshVocabAfterMark(wordId, newStatus) {
    // The summary and word list never contain the pressed button, so they can re-render safely.
    var summary = document.getElementById('vocab-summary');
    if (summary) summary.innerHTML = vocabSummaryHtml();

    var statusFilterActive = vocabState.status !== 'all';
    if (statusFilterActive) {
      // The word may no longer belong in the filtered deck. Keep the deck consistent.
      var previousIndex = vocabState.index;
      var previousDeck = vocabState.deck.slice();
      var currentWordId = previousDeck[previousIndex];
      var newList = filteredVocabList();
      var newDeck = newList.map(function (v) { return v.id; });
      vocabState.deck = newDeck;
      if (!newDeck.length) {
        vocabState.index = 0;
        vocabState.flipped = false;
        renderVocabDeckArea({ focusCard: false });
      } else {
        var found = newDeck.indexOf(currentWordId);
        if (found !== -1) {
          vocabState.index = found;
          // Update in place to preserve flip and focus where possible.
          updateDeckStatusOnBack(newStatus);
        } else {
          vocabState.index = Math.min(previousIndex, newDeck.length - 1);
          vocabState.flipped = false;
          renderVocabDeckArea({ focusCard: true });
        }
      }
      renderVocabWordList();
      renderVocabResultCount();
      return;
    }

    // No status filter: update the current card and list in place.
    updateDeckStatusOnBack(newStatus);
    renderVocabWordList();
  }

  function updateDeckStatusOnBack(status) {
    var item = currentVocabItem();
    if (!item) return;
    var meta = vocabStatusMeta(status);
    var card = document.getElementById('vocab-flashcard');
    if (card) {
      var pill = card.querySelector('.flashcard-front .status-pill');
      if (pill) {
        pill.className = 'status-pill ' + meta.cls;
        pill.innerHTML = (meta.icon ? UI.icon(meta.icon, 14) : '') + meta.label;
      }
    }
    var needsBtn = document.getElementById('vocab-mark-needs');
    var learnedBtn = document.getElementById('vocab-mark-learned');
    if (needsBtn) {
      needsBtn.classList.toggle('is-active-needs', status === 'needs-revision');
      needsBtn.setAttribute('aria-pressed', status === 'needs-revision' ? 'true' : 'false');
    }
    if (learnedBtn) {
      learnedBtn.classList.toggle('is-active-learned', status === 'learned');
      learnedBtn.setAttribute('aria-pressed', status === 'learned' ? 'true' : 'false');
    }
  }

  function renderVocabResultCount() {
    var el = document.getElementById('vocab-deck-title');
    if (el) {
      el.textContent = vocabState.deck.length
        ? 'Card ' + (vocabState.index + 1) + ' of ' + vocabState.deck.length
        : 'No cards';
    }
  }

  function applyVocabFilters(opts) {
    var options = opts || {};
    var previousId = (!options.reset && vocabState.deck.length) ? vocabState.deck[vocabState.index] : null;
    var list = filteredVocabList();
    var newDeck = list.map(function (v) { return v.id; });
    vocabState.deck = newDeck;

    if (previousId) {
      var found = newDeck.indexOf(previousId);
      if (found !== -1) {
        vocabState.index = found;
        if (options.reset) vocabState.flipped = false;
      } else {
        vocabState.index = 0;
        vocabState.flipped = false;
      }
    } else {
      vocabState.index = 0;
      vocabState.flipped = false;
    }
    if (options.reset) vocabState.flipped = false;

    renderVocabDeckArea({ focusCard: !!options.focusCard });
    renderVocabWordList();
    renderVocabResultCount();
  }

  function clearVocabFilters(focusSearch) {
    vocabState.query = '';
    vocabState.group = 'all';
    vocabState.status = 'all';
    var search = document.getElementById('vocab-search');
    var group = document.getElementById('vocab-group');
    var status = document.getElementById('vocab-status');
    if (search) search.value = '';
    if (group) group.value = 'all';
    if (status) status.value = 'all';
    applyVocabFilters({ focusCard: !focusSearch });
    if (focusSearch && search) search.focus();
  }

  function renderVocabulary(main) {
    vocabState = freshVocabState();
    main.innerHTML = vocabPageHtml();

    var summary = document.getElementById('vocab-summary');
    if (summary) summary.innerHTML = vocabSummaryHtml();

    var search = document.getElementById('vocab-search');
    var group = document.getElementById('vocab-group');
    var status = document.getElementById('vocab-status');
    var clearBtn = document.getElementById('vocab-clear-filters');

    if (search) {
      search.addEventListener('input', function () {
        vocabState.query = search.value;
        applyVocabFilters();
      });
    }
    if (group) {
      group.addEventListener('change', function () {
        vocabState.group = group.value;
        applyVocabFilters({ reset: true });
      });
    }
    if (status) {
      status.addEventListener('change', function () {
        vocabState.status = status.value;
        applyVocabFilters({ reset: true });
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', function () { clearVocabFilters(true); });

    // Shuffle button lives outside the deck area.
    var shuffleBtn = document.getElementById('vocab-shuffle');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', function () {
        if (vocabState.deck.length < 2) return;
        vocabState.deck = UI.shuffle(vocabState.deck);
        vocabState.index = 0;
        vocabState.flipped = false;
        renderVocabDeckArea({ focusCard: true });
        UI.toast('Deck shuffled.', 'info', 1800);
      });
    }

    var wordList = document.getElementById('vocab-word-list');
    if (wordList) {
      wordList.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('[data-study-word]') : null;
        if (!btn) return;
        var wordId = btn.getAttribute('data-study-word');
        var idx = vocabState.deck.indexOf(wordId);
        if (idx === -1) {
          // Make sure the clicked word can be studied even if it was just filtered out.
          vocabState.deck = filteredVocabList().map(function (v) { return v.id; });
          idx = vocabState.deck.indexOf(wordId);
        }
        if (idx === -1) return;
        vocabState.index = idx;
        vocabState.flipped = false;
        renderVocabDeckArea({ focusCard: true });
        var top = document.querySelector('.flashcard-panel');
        if (top) {
          try { top.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { top.scrollIntoView(); }
        }
      });
    }

    renderVocabDeckArea({ focusCard: false });
    renderVocabWordList();
    renderVocabResultCount();
  }

  /* ---------------------------------------------------------------------- */
  /* Exports                                                                 */
  /* ---------------------------------------------------------------------- */

  App.Learning = {
    renderHome: renderHome,
    renderLearn: renderLearn,
    renderLesson: renderLesson,
    renderVocabulary: renderVocabulary,
    topicStatus: topicStatus,
    setTopicStatus: setTopicStatus,
    vocabStatus: vocabStatus,
    setVocabStatus: setVocabStatus,
    learningStats: learningStats,
    vocabularyStats: vocabularyStats,
    homeStats: homeStats
  };
})();
