/* Folio — Final Exam Simulator using the original PDF mock exam */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Data = window.StudyData;
  var Store = App.Store;
  var UI = App.UI;

  var QUESTION_INDEX = {};
  Data.examQuestions.forEach(function (q, i) { QUESTION_INDEX[q.id] = i; });

  function nowIso() {
    return new Date().toISOString();
  }

  function makeId(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function getAttempt(attemptId) {
    var attempts = (Store.state.exam && Store.state.exam.attempts) || [];
    for (var i = 0; i < attempts.length; i++) {
      if (attempts[i].id === attemptId) return attempts[i];
    }
    return null;
  }

  function attemptNumber(attemptId) {
    var attempts = (Store.state.exam && Store.state.exam.attempts) || [];
    for (var i = 0; i < attempts.length; i++) {
      if (attempts[i].id === attemptId) return i + 1;
    }
    return null;
  }

  function cloneAnswers(answers) {
    var out = {};
    Data.examQuestions.forEach(function (q) {
      var a = answers && answers[q.id] ? answers[q.id] : null;
      if (q.type === 'mcq') {
        out[q.id] = { selected: a && Number.isInteger(a.selected) ? a.selected : null, text: '' };
      } else {
        out[q.id] = { selected: null, text: a && typeof a.text === 'string' ? a.text : '' };
      }
    });
    return out;
  }

  function isAnswered(answer, q) {
    if (!answer) return false;
    if (q.type === 'mcq') return Number.isInteger(answer.selected);
    return typeof answer.text === 'string' && answer.text.trim().length > 0;
  }

  /* ---------------------------------------------------------------------- */
  /* Grading                                                                 */
  /* ---------------------------------------------------------------------- */

  function evaluateAttempt(attempt) {
    var results = [];
    var earned = 0;
    var correct = 0;
    var partial = 0;
    var incorrect = 0;
    var unanswered = 0;
    var pending = 0;
    var answered = 0;
    var totalMarks = 0;

    Data.examQuestions.forEach(function (q) {
      totalMarks += q.marks;
      var ans = attempt.answers && attempt.answers[q.id] ? attempt.answers[q.id] : (q.type === 'mcq' ? { selected: null } : { text: '' });
      var status = '';
      var qEarned = 0;

      if (q.type === 'mcq') {
        if (!Number.isInteger(ans.selected)) {
          status = 'unanswered';
          unanswered += 1;
        } else {
          answered += 1;
          if (ans.selected === q.correct) {
            status = 'correct';
            qEarned = q.marks;
            correct += 1;
          } else {
            status = 'incorrect';
            incorrect += 1;
          }
        }
      } else {
        var text = typeof ans.text === 'string' ? ans.text.trim() : '';
        if (!text) {
          status = 'unanswered';
          unanswered += 1;
        } else {
          answered += 1;
          var mark = attempt.selfMarks ? attempt.selfMarks[q.id] : null;
          if (mark === null || mark === undefined) {
            status = 'pending';
            pending += 1;
          } else if (mark >= q.marks) {
            status = 'correct';
            qEarned = q.marks;
            correct += 1;
          } else if (mark > 0) {
            status = 'partial';
            qEarned = mark;
            partial += 1;
          } else {
            status = 'incorrect';
            incorrect += 1;
          }
        }
      }

      earned += qEarned;
      results.push({
        question: q,
        answer: ans,
        status: status,
        earned: qEarned,
        max: q.marks
      });
    });

    earned = Math.round(earned * 100) / 100;
    return {
      results: results,
      totalQuestions: Data.examQuestions.length,
      totalMarks: totalMarks,
      earned: earned,
      percent: totalMarks ? Math.round((earned / totalMarks) * 100) : 0,
      correct: correct,
      partial: partial,
      incorrect: incorrect,
      unanswered: unanswered,
      pending: pending,
      pendingCount: pending,
      answered: answered,
      final: pending === 0
    };
  }

  function attemptSummary(attempt) {
    return evaluateAttempt(attempt);
  }

  /* ---------------------------------------------------------------------- */
  /* Starting, submitting, self-marking                                      */
  /* ---------------------------------------------------------------------- */

  function newActiveExam() {
    return {
      id: makeId('attempt'),
      startedAt: nowIso(),
      currentIndex: 0,
      answers: cloneAnswers({})
    };
  }

  async function beginNewAttempt() {
    var existing = Store.state.exam.active;
    if (existing) {
      var ok = await UI.confirm({
        title: 'Start a new exam attempt?',
        html: '<p>You already have an exam in progress. Starting a new attempt will discard those current answers. Completed attempts in your history are not affected.</p>',
        confirmLabel: 'Start new attempt',
        cancelLabel: 'Keep current exam',
        variant: 'danger'
      });
      if (!ok) return false;
    }
    var active = newActiveExam();
    Store.update(function (state) {
      state.exam.active = active;
    });
    App.Router.navigate('exam/take');
    return true;
  }

  function submitActiveExam() {
    var active = Store.state.exam.active;
    if (!active) return null;

    var submittedAt = nowIso();
    var answers = cloneAnswers(active.answers);
    var selfMarks = {};
    var openBlanks = [];

    Data.examQuestions.forEach(function (q) {
      if (q.type !== 'open') return;
      var text = answers[q.id] && answers[q.id].text ? answers[q.id].text.trim() : '';
      if (text) {
        selfMarks[q.id] = null;
      } else {
        selfMarks[q.id] = 0;
        openBlanks.push(q.id);
      }
    });

    var attempt = {
      id: active.id,
      startedAt: active.startedAt,
      submittedAt: submittedAt,
      answers: answers,
      selfMarks: selfMarks
    };

    Store.update(function (state) {
      state.exam.attempts.push(attempt);
      state.exam.active = null;
    });

    // Save mistakes for multiple choice (wrong or unanswered) and blank written answers.
    Data.examQuestions.forEach(function (q) {
      var ans = answers[q.id];
      if (q.type === 'mcq') {
        if (!Number.isInteger(ans.selected) || ans.selected !== q.correct) {
          App.Mistakes.recordExamMistake(q, Number.isInteger(ans.selected) ? ans.selected : null);
        }
      } else if (openBlanks.indexOf(q.id) !== -1) {
        App.Mistakes.recordExamMistake(q, '', { eventKey: attempt.id + ':' + q.id });
      }
    });

    return attempt;
  }

  /* ---------------------------------------------------------------------- */
  /* Overview                                                                */
  /* ---------------------------------------------------------------------- */

  function sectionTypeCounts(sectionId) {
    var mcq = 0;
    var open = 0;
    Data.examQuestions.forEach(function (q) {
      if (q.sectionId !== sectionId) return;
      if (q.type === 'mcq') mcq += 1; else open += 1;
    });
    return { mcq: mcq, open: open };
  }

  function sectionListing() {
    var parts = [];
    Data.examSections.forEach(function (section) {
      var c = sectionTypeCounts(section.id);
      var desc = '';
      if (section.id === 'section-1') desc = '3 passages · ' + c.mcq + ' multiple choice + ' + c.open + ' open-ended';
      else if (section.id === 'section-2') desc = 'Parts A–C · ' + c.mcq + ' multiple choice + ' + c.open + ' open-ended';
      else if (section.id === 'section-3') desc = '4 multiple choice + 2 proofreading';
      else if (section.id === 'section-5') desc = 'Passage “Not Yet” · ' + c.mcq + ' multiple choice + ' + c.open + ' open-ended';
      else desc = c.mcq + ' multiple choice + ' + c.open + ' open-ended';

      parts.push({
        number: section.ordinal,
        label: section.label,
        desc: desc,
        marks: section.marks + ' marks',
        questions: section.questionCount + ' question' + (section.questionCount === 1 ? '' : 's') + ' · pp. ' + section.sourcePage
      });
      if (section.id === 'section-3') {
        parts.push({
          number: 'Four',
          label: 'Section Four – Writing',
          desc: 'On paper in the real exam — not printed in the PDF',
          marks: '5 marks',
          questions: 'Not included',
          omitted: true
        });
      }
    });
    return parts;
  }

  function overviewHtml() {
    var active = Store.state.exam.active;
    var attempts = (Store.state.exam && Store.state.exam.attempts) || [];
    var sections = sectionListing();

    var html = '<div class="page exam-overview-page">' +
      '<header class="page-header page-header-split">' +
      '<div class="page-header-copy">' +
      '<p class="eyebrow">Final Exam Simulator</p>' +
      '<h1>The Mock Exam</h1>' +
      '<p class="lede">' + UI.esc(Data.mockExam.intro) + '</p>' +
      '<div class="meta-row">' +
      '<span class="tag tag-source">Original PDF exam · pp. 6–16</span>' +
      '<span class="meta-chip">' + Data.examQuestions.length + ' questions</span>' +
      '<span class="meta-chip">' + Data.mockExam.marksIncluded + ' marks included</span>' +
      '</div>' +
      '</div>';

    if (active) {
      var activeAnswered = 0;
      Data.examQuestions.forEach(function (q) { if (isAnswered(active.answers[q.id], q)) activeAnswered += 1; });
      html += '<aside class="card exam-start-card">' +
        '<p class="eyebrow">Attempt in progress</p>' +
        '<h2>Question ' + (active.currentIndex + 1) + ' of ' + Data.examQuestions.length + '</h2>' +
        '<p class="small muted">' + activeAnswered + ' answered so far. Your answers are saved in this browser.</p>' +
        '<a class="btn btn-primary btn-lg btn-block" href="#/exam/take">Resume Exam ' + UI.icon('arrowRight', 18) + '</a>' +
        '<button type="button" class="btn btn-secondary btn-block" id="new-exam">Start new attempt</button>' +
        '<p class="small muted">Starting over discards the answers in progress.</p>' +
        '</aside>';
    } else {
      html += '<aside class="card exam-start-card">' +
        '<p class="eyebrow">' + (attempts.length ? 'New attempt' : 'Ready when you are') + '</p>' +
        '<h2>' + Data.examQuestions.length + ' questions · ' + Data.mockExam.marksIncluded + ' marks</h2>' +
        '<p class="small muted">Sections One, Two, Three, and Five exactly as printed in the PDF. Open-ended answers are self-marked after submission.</p>' +
        '<button type="button" class="btn btn-primary btn-lg btn-block" id="begin-exam">Begin Exam ' + UI.icon('arrowRight', 18) + '</button>' +
        '<p class="small muted">Each attempt starts fresh. Earlier attempts stay in your history.</p>' +
        '</aside>';
    }

    html += '</header>' +

      '<div class="exam-info-grid">' +
      '<section class="card exam-structure-card">' +
      '<div class="section-head-row">' +
      '<div><p class="eyebrow">Structure</p><h2 class="section-title-sm">What is in the exam</h2></div>' +
      '<p class="section-note">' + Data.examSections.length + ' sections printed · ' + Data.examQuestions.length + ' questions</p>' +
      '</div>' +
      '<ol class="exam-structure-list">' +
      sections.map(function (s) {
        if (s.omitted) {
          return '<li class="exam-structure-row is-omitted">' +
            '<span class="es-number" aria-hidden="true">04</span>' +
            '<div class="es-main"><h3>' + UI.esc(s.label) + '</h3><p>' + UI.esc(s.desc) + '</p><span class="es-meta">' + UI.esc(s.questions) + '</span></div>' +
            '<div class="es-marks"><strong>5</strong><span>marks · not included</span></div>' +
            '</li>';
        }
        return '<li class="exam-structure-row">' +
          '<span class="es-number" aria-hidden="true">' + String(Number(s.number === 'One' ? 1 : s.number === 'Two' ? 2 : s.number === 'Three' ? 3 : 5)).padStart(2, '0') + '</span>' +
          '<div class="es-main"><h3>' + UI.esc(s.label) + '</h3><p>' + UI.esc(s.desc) + '</p><span class="es-meta">' + UI.esc(s.questions) + '</span></div>' +
          '<div class="es-marks"><strong>' + s.marks.split(' ')[0] + '</strong><span>marks</span></div>' +
          '</li>';
      }).join('') +
      '</ol>' +
      '</section>' +

      '<aside class="exam-side">' +
      '<section class="card exam-rules-card">' +
      '<p class="eyebrow">Before you begin</p>' +
      '<h2 class="section-title-sm">How the simulator works</h2>' +
      '<ul class="rule-list">' +
      '<li><strong>Original questions, in order.</strong> Wording, options, numbering, sections, passages, and instructions are preserved from the PDF.</li>' +
      '<li><strong>Move freely.</strong> Go back and forward, change answers, or leave questions unanswered. Answers save automatically in this browser.</li>' +
      '<li><strong>Multiple choice.</strong> ' + UI.esc(Data.mockExam.answerKeyIntro) + ' Graded automatically on submission.</li>' +
      '<li><strong>Open-ended answers.</strong> After you submit, compare your response with the official model answer and self-mark it 0, ½, or 1. Blank answers earn 0.</li>' +
      '<li><strong>Submit when ready.</strong> You will confirm before finishing. After submission, answers can no longer be changed.</li>' +
      '</ul>' +
      '</section>' +
      '<section class="callout callout-warning exam-limitation-card">' +
      '<div class="callout-head"><span class="callout-icon">' + UI.icon('alert', 18) + '</span><span class="callout-label">Source limitation</span></div>' +
      '<h2 class="callout-title">Section Four is not printed in the PDF</h2>' +
      '<p>The PDF states: <strong>“' + UI.esc(Data.mockExam.omitted.quote) + '”</strong> No Section Four questions or answer key appear in it, so none have been invented.</p>' +
      '<p>This simulator includes the four printed sections. Your score is out of the <strong>17 marks included in the PDF</strong>, not the full exam including the 5-mark Writing section.</p>' +
      '</section>' +
      '</aside>' +
      '</div>';

    if (attempts.length) {
      html += '<section class="exam-history" aria-labelledby="attempts-title">' +
        '<div class="section-head-row">' +
        '<div><p class="eyebrow">Saved locally</p><h2 class="section-title" id="attempts-title">Your attempts</h2></div>' +
        '<p class="section-note">' + attempts.length + ' completed attempt' + (attempts.length === 1 ? '' : 's') + '</p>' +
        '</div>' +
        '<div class="attempt-list">';

      attempts.map(function (attempt, i) {
        return { attempt: attempt, number: i + 1, summary: evaluateAttempt(attempt) };
      }).reverse().forEach(function (x) {
        var s = x.summary;
        html += '<article class="attempt-row card">' +
          '<div class="attempt-main">' +
          '<p class="eyebrow">Attempt #' + x.number + ' · ' + UI.esc(UI.formatDate(x.attempt.submittedAt, true)) + '</p>' +
          '<h3>' + (s.final ? 'Final score: ' + UI.formatScore(s.earned) + ' / ' + s.totalMarks : 'Self-marking pending') + '</h3>' +
          '<p class="small muted">' + (s.final ? 'Graded with the official key and your written-answer self-marks.' : s.pendingCount + ' written answer' + (s.pendingCount === 1 ? '' : 's') + ' still to self-mark.') + '</p>' +
          '</div>' +
          '<div class="attempt-score"><strong>' + UI.formatScore(s.earned) + ' / ' + s.totalMarks + '</strong><span>' + s.percent + '% · ' + (s.final ? 'final' : 'current') + '</span></div>' +
          '<div class="attempt-action">' +
          (s.pendingCount ? '<span class="status-pill status-learning">' + UI.icon('rotate', 14) + s.pendingCount + ' to self-mark</span>' : '<span class="status-pill status-resolved">' + UI.icon('check', 14) + 'Final</span>') +
          '<a class="btn btn-secondary btn-sm" href="#/exam/results/' + encodeURIComponent(x.attempt.id) + '">View results ' + UI.icon('arrowRight', 15) + '</a>' +
          '</div>' +
          '</article>';
      });

      html += '</div></section>';
    }

    html += '<p class="source-footnote">Mock exam content: <em>' + UI.esc(Data.mockExam.sourceDocument) + '</em>, ' + UI.esc(Data.mockExam.sourcePages) + '. Practice questions in Test Yourself are separate and original.</p>' +
      '</div>';

    return html;
  }

  function renderOverview(main) {
    main.innerHTML = overviewHtml();

    var beginBtn = document.getElementById('begin-exam');
    if (beginBtn) beginBtn.addEventListener('click', function () { beginNewAttempt(); });

    var newBtn = document.getElementById('new-exam');
    if (newBtn) newBtn.addEventListener('click', function () { beginNewAttempt(); });
  }

  /* ---------------------------------------------------------------------- */
  /* Taking the exam                                                         */
  /* ---------------------------------------------------------------------- */

  function answerStatusClass(status) {
    switch (status) {
      case 'correct': return { label: 'Correct', cls: 'status-resolved', icon: 'check' };
      case 'partial': return { label: 'Partly correct', cls: 'status-learning', icon: 'rotate' };
      case 'pending': return { label: 'Awaiting self-mark', cls: 'status-learning', icon: 'rotate' };
      case 'incorrect': return { label: 'Incorrect', cls: 'status-unresolved', icon: 'x' };
      default: return { label: 'Unanswered', cls: 'status-neutral', icon: '' };
    }
  }

  function promptLabel(q, withPrefix) {
    var label = (q.type === 'open' ? 'OPEN-ENDED ' : '') + q.numberLabel + ':';
    if (!withPrefix) return label;
    return '<span class="question-prefix">' + UI.esc(label) + '</span> ';
  }

  function examQuestionHtml(active, index) {
    var q = Data.examQuestions[index];
    var ans = active.answers[q.id] || (q.type === 'mcq' ? { selected: null } : { text: '' });
    var ctx = Data.getExamContext(q);
    var total = Data.examQuestions.length;

    var html = '<article class="question-card exam-question-card">' +
      '<div class="exam-question-top">' +
      '<div class="exam-question-tags">' +
      '<span class="pill pill-accent">Question ' + (index + 1) + ' of ' + total + '</span>' +
      '<span class="exam-section-label">' + UI.esc(ctx.section ? ctx.section.label : 'Mock Exam') + ' · ' + (q.type === 'open' ? 'OPEN-ENDED ' : '') + UI.esc(q.numberLabel) + '</span>' +
      '</div>' +
      '<div class="exam-question-meta"><span>' + UI.esc(UI.marksLabel(q.marks)) + '</span><span class="meta-dot">·</span><span>' + UI.esc(q.standard) + '</span></div>' +
      '</div>' +
      UI.renderExamContext(q, { open: true }) +
      '<h1 class="question-prompt" id="exam-question-title" tabindex="-1">' + promptLabel(q, true) + UI.esc(q.prompt) + '</h1>' +
      (q.quotedText ? '<blockquote class="question-quote">' + UI.esc(q.quotedText) + '</blockquote>' : '');

    if (q.type === 'mcq') {
      html += '<form id="exam-form" novalidate>' +
        '<fieldset class="options-fieldset"><legend class="sr-only">Choose one answer</legend>' +
        UI.renderOptions({ options: q.options, selected: Number.isInteger(ans.selected) ? ans.selected : null, name: 'exam-option', disabled: false, reveal: false }) +
        '</fieldset>' +
        '<p class="field-help">Select one answer. You can change it until you submit the exam.</p>' +
        '</form>';
    } else {
      var text = typeof ans.text === 'string' ? ans.text : '';
      html += '<div class="open-response-block">' +
        '<label class="field-label" for="exam-open-answer">Your answer</label>' +
        '<textarea id="exam-open-answer" class="textarea" rows="9" placeholder="Write your answer in complete sentences…" spellcheck="true">' + UI.esc(text) + '</textarea>' +
        '<div class="textarea-meta"><span>Write in complete sentences. Your answer saves as you type.</span><span id="exam-word-count">' + UI.wordCount(text) + ' word' + (UI.wordCount(text) === 1 ? '' : 's') + '</span></div>' +
        '</div>';
    }

    html += '<div class="exam-question-nav">' +
      '<button type="button" class="btn btn-secondary" id="exam-prev"' + (index === 0 ? ' disabled' : '') + '>' + UI.icon('arrowLeft', 17) + ' Previous</button>' +
      '<div class="exam-nav-right">' +
      '<button type="button" class="btn btn-ghost" data-finish-exam>Finish Exam</button>' +
      '<button type="button" class="btn btn-primary" id="exam-next"' + (index >= total - 1 ? ' disabled' : '') + '>Next ' + UI.icon('arrowRight', 17) + '</button>' +
      '</div>' +
      '</div>' +
      '</article>';

    return html;
  }

  function paletteHtml(active) {
    var html = '';
    Data.examSections.forEach(function (section) {
      var qids = [];
      section.parts.forEach(function (part) {
        part.questionIds.forEach(function (id) { qids.push(id); });
      });
      html += '<div class="palette-section">' +
        '<p class="palette-section-title">' + UI.esc(section.shortLabel) + '</p>' +
        '<div class="palette-grid">' +
        qids.map(function (qid) {
          var q = Data.getExamQuestion(qid);
          var index = QUESTION_INDEX[qid];
          var ans = active.answers[qid];
          var answered = isAnswered(ans, q);
          var current = index === active.currentIndex;
          var classes = 'palette-btn ' + (answered ? 'is-answered' : 'is-unanswered') + (current ? ' is-current' : '');
          return '<button type="button" class="' + classes + '" data-goto-index="' + index + '"' +
            (current ? ' aria-current="true"' : '') +
            ' aria-label="Question ' + (index + 1) + ', ' + UI.esc(section.label) + ', ' + (answered ? 'answered' : 'unanswered') + (current ? ', current question' : '') + '">' + (index + 1) + '</button>';
        }).join('') +
        '</div>' +
        '</div>';
    });
    return html;
  }

  function renderTaking(main) {
    var active = Store.state.exam.active;
    if (!active) {
      App.Router.replace('exam');
      return;
    }

    UI.setFocusMode(true);
    document.body.classList.add('exam-focus');

    main.innerHTML = '<div class="exam-take-shell" id="exam-take-root">' +
      '<header class="exam-topbar">' +
      '<div class="exam-topbar-brand">' +
      '<span class="brand-mark brand-mark-sm" aria-hidden="true">F</span>' +
      '<div class="exam-topbar-titles"><span class="exam-topbar-title">Mock Exam</span><span class="exam-topbar-sub">Grade 12 · First Term · English Language Arts</span></div>' +
      '</div>' +
      '<div class="exam-topbar-actions">' +
      '<span class="exam-saved">' + UI.icon('check', 15) + ' Saved automatically</span>' +
      (App.Theme && App.Theme.buttonHtml ? App.Theme.buttonHtml({ compact: true, className: 'exam-theme-toggle' }) : '') +
      '<a class="btn btn-ghost btn-sm" href="#/exam" id="exam-exit">Save &amp; exit</a>' +
      '<button type="button" class="btn btn-primary btn-sm" data-finish-exam>Finish Exam</button>' +
      '</div>' +
      '</header>' +

      '<div class="exam-layout">' +
      '<aside class="exam-palette-col" aria-label="Question overview">' +
      '<details class="exam-palette-card card" id="exam-palette-details">' +
      '<summary class="exam-palette-summary"><span class="exam-palette-title">' + UI.icon('flag', 16) + ' Question overview</span><span class="exam-palette-count" id="palette-summary-count"></span></summary>' +
      '<div class="exam-palette-body">' +
      '<div class="palette-legend">' +
      '<span><i class="legend-dot legend-answered"></i>Answered</span>' +
      '<span><i class="legend-dot legend-unanswered"></i>Unanswered</span>' +
      '<span><i class="legend-dot legend-current"></i>Current</span>' +
      '</div>' +
      '<div id="exam-palette"></div>' +
      '</div>' +
      '</details>' +
      '</aside>' +
      '<section class="exam-question-col" aria-label="Exam question">' +
      '<div id="exam-question-area"></div>' +
      '</section>' +
      '</div>' +
      '</div>';

    var root = document.getElementById('exam-take-root');
    var paletteDetails = document.getElementById('exam-palette-details');
    var paletteEl = document.getElementById('exam-palette');
    var paletteCount = document.getElementById('palette-summary-count');
    var questionArea = document.getElementById('exam-question-area');
    var isMobile = function () { return window.matchMedia('(max-width: 960px)').matches; };

    // Desktop shows the overview by default; mobile keeps it folded above the question.
    paletteDetails.open = !isMobile();

    function currentActive() {
      return Store.state.exam.active;
    }

    function updatePalette() {
      var a = currentActive();
      if (!a) return;
      var answeredCount = 0;
      Data.examQuestions.forEach(function (q) { if (isAnswered(a.answers[q.id], q)) answeredCount += 1; });
      paletteEl.innerHTML = paletteHtml(a);
      paletteCount.textContent = answeredCount + ' of ' + Data.examQuestions.length + ' answered';
    }

    function openQuestion(index, opts) {
      var options = opts || {};
      var a = currentActive();
      if (!a) { App.Router.replace('exam'); return; }
      var max = Data.examQuestions.length - 1;
      var nextIndex = Math.max(0, Math.min(max, index));
      a.currentIndex = nextIndex;
      Store.save();
      questionArea.innerHTML = examQuestionHtml(a, nextIndex);
      updatePalette();
      if (isMobile() && paletteDetails) paletteDetails.open = false;
      window.scrollTo(0, 0);

      if (options.focusTitle !== false) {
        var titleEl = document.getElementById('exam-question-title');
        if (titleEl) {
          try { titleEl.focus({ preventScroll: true }); } catch (err) { titleEl.focus(); }
        }
      }
    }

    async function askToFinish() {
      var a = currentActive();
      if (!a) return;
      var answeredCount = 0;
      Data.examQuestions.forEach(function (q) { if (isAnswered(a.answers[q.id], q)) answeredCount += 1; });
      var unanswered = Data.examQuestions.length - answeredCount;

      var html = '<div class="confirm-summary">' +
        '<div class="confirm-counts">' +
        '<div class="confirm-count"><strong>' + answeredCount + '</strong><span>answered</span></div>' +
        '<div class="confirm-count' + (unanswered ? ' is-warning' : '') + '"><strong>' + unanswered + '</strong><span>unanswered</span></div>' +
        '<div class="confirm-count"><strong>' + Data.examQuestions.length + '</strong><span>total questions</span></div>' +
        '</div>' +
        '<p>' + (unanswered
          ? (unanswered === 1 ? 'One question is still unanswered.' : unanswered + ' questions are still unanswered.') + ' You can submit anyway, or keep working.'
          : 'Every question has an answer.') + '</p>' +
        '<p>After you submit, you cannot change your answers. Multiple-choice questions are graded immediately; written answers are self-marked on the results page using the official model answers.</p>' +
        '<p class="small muted">Section Four – Writing (5 marks) is not part of this PDF exam; scoring is out of 17 included marks.</p>' +
        '</div>';

      var ok = await UI.confirm({
        title: 'Submit the Mock Exam?',
        html: html,
        confirmLabel: 'Submit exam',
        cancelLabel: 'Keep working'
      });
      if (!ok) return;

      var attempt = submitActiveExam();
      if (attempt) {
        App.Router.navigate('exam/results/' + encodeURIComponent(attempt.id));
      }
    }

    root.addEventListener('click', function (e) {
      var target = e.target;
      var gotoBtn = target.closest ? target.closest('[data-goto-index]') : null;
      if (gotoBtn) {
        openQuestion(Number(gotoBtn.getAttribute('data-goto-index')));
        return;
      }
      if (target.closest && target.closest('[data-finish-exam]')) {
        askToFinish();
        return;
      }
      var prevBtn = target.closest ? target.closest('#exam-prev') : null;
      if (prevBtn && !prevBtn.disabled) {
        openQuestion(currentActive().currentIndex - 1);
        return;
      }
      var nextBtn = target.closest ? target.closest('#exam-next') : null;
      if (nextBtn && !nextBtn.disabled) {
        openQuestion(currentActive().currentIndex + 1);
        return;
      }
    });

    root.addEventListener('change', function (e) {
      var target = e.target;
      if (!target || target.name !== 'exam-option') return;
      var a = currentActive();
      if (!a) return;
      var q = Data.examQuestions[a.currentIndex];
      if (!q || q.type !== 'mcq') return;
      a.answers[q.id].selected = Number(target.value);
      Store.save();
      updatePalette();
    });

    root.addEventListener('input', function (e) {
      var target = e.target;
      if (!target || target.id !== 'exam-open-answer') return;
      var a = currentActive();
      if (!a) return;
      var q = Data.examQuestions[a.currentIndex];
      if (!q || q.type !== 'open') return;
      a.answers[q.id].text = target.value;
      Store.save();
      updatePalette();
      var countEl = document.getElementById('exam-word-count');
      if (countEl) {
        var wc = UI.wordCount(target.value);
        countEl.textContent = wc + ' word' + (wc === 1 ? '' : 's');
      }
    });

    openQuestion(active.currentIndex || 0, { focusTitle: false });
  }

  /* ---------------------------------------------------------------------- */
  /* Results                                                                 */
  /* ---------------------------------------------------------------------- */

  function contextForResults(q) {
    var ctx = Data.getExamContext(q);
    if (!ctx.section || !ctx.part) return '';
    var inner = '';
    if (ctx.section.instructions) inner += '<p class="context-instruction">' + UI.esc(ctx.section.instructions) + '</p>';
    inner += '<p class="result-context-part"><strong>' + UI.esc(ctx.part.label) + '</strong></p>';
    if (ctx.part.context) inner += UI.renderContextContent(ctx.part.context);
    return '<details class="result-context"><summary>Source text &amp; instructions</summary><div class="result-context-body">' + inner + '</div></details>';
  }

  function keyPanelHtml(q) {
    var isMcq = q.type === 'mcq';
    return '<div class="key-panel">' +
      '<div class="key-panel-head"><span class="key-panel-label">' + (isMcq ? 'Official answer key' : 'Official model answer') + ' · PDF p. ' + q.answerKey.sourcePage + '</span></div>' +
      '<p' + (isMcq ? '' : ' class="model-text"') + '>' + UI.esc(q.answerKey.text) + '</p>' +
      '</div>';
  }

  function selfMarkStateText(mark) {
    if (mark === null || mark === undefined) return 'Not yet marked';
    if (mark === 0) return '0 / 1 · no credit';
    if (mark === 0.5) return '½ / 1 · partial credit';
    return '1 / 1 · full credit';
  }

  function selfMarkRowHtml(q, attempt) {
    var ans = attempt.answers[q.id] || { text: '' };
    var hasText = typeof ans.text === 'string' && ans.text.trim().length > 0;
    if (!hasText) {
      return '<p class="result-auto-zero">No response — automatically <strong>0 marks</strong>. This question counts as unanswered.</p>';
    }
    var mark = attempt.selfMarks ? attempt.selfMarks[q.id] : null;
    if (mark === undefined) mark = null;
    var buttons = [
      { value: 0, symbol: '0', label: 'No credit' },
      { value: 0.5, symbol: '½', label: 'Partial' },
      { value: 1, symbol: '1', label: 'Full credit' }
    ].map(function (b) {
      return '<button type="button" class="mark-choice' + (mark === b.value ? ' is-active' : '') + '" data-self-mark="' + b.value + '" data-qid="' + UI.esc(q.id) + '" aria-pressed="' + (mark === b.value) + '">' +
        '<span class="mark-symbol">' + b.symbol + '</span><span class="mark-caption">' + b.label + '</span></button>';
    }).join('');
    var note = mark === null
      ? 'Choose a mark to finish grading this answer.'
      : mark >= 1
        ? 'Full credit — not added as a mistake from this answer.'
        : 'Saved to Mistakes Review for another try.';
    return '<div class="self-mark-row">' +
      '<div class="self-mark-head"><span class="self-mark-label">Self-mark using the model above</span><span class="self-mark-state" data-mark-state="' + UI.esc(q.id) + '">' + UI.esc(selfMarkStateText(mark)) + '</span></div>' +
      '<div class="mark-scale" role="group" aria-label="Self-mark for ' + UI.esc(q.numberLabel) + '">' + buttons + '</div>' +
      '<p class="mark-note" data-mark-note="' + UI.esc(q.id) + '">' + UI.esc(note) + '</p>' +
      '</div>';
  }

  function resultCardHtml(res, attempt) {
    var q = res.question;
    var ans = res.answer;
    var meta = answerStatusClass(res.status);
    var isMcq = q.type === 'mcq';
    var earnedText = res.status === 'pending' ? 'Pending / ' + UI.formatScore(res.max) : UI.formatScore(res.earned) + ' / ' + UI.formatScore(res.max);
    var ctx = Data.getExamContext(q);

    var html = '<article class="result-card card result-' + res.status + '" id="result-' + UI.esc(q.id) + '" data-result-qid="' + UI.esc(q.id) + '">' +
      '<header class="result-card-head">' +
      '<div class="result-card-tags">' +
      '<span class="result-qnum">Question ' + q.globalNumber + ' · ' + UI.esc(ctx.section ? ctx.section.shortLabel : '') + ' · ' + (isMcq ? '' : 'OPEN-ENDED ') + UI.esc(q.numberLabel) + '</span>' +
      '<span class="pill pill-neutral">' + UI.esc(UI.marksLabel(q.marks)) + '</span>' +
      '<span class="pill pill-neutral">' + UI.esc(q.standard) + '</span>' +
      '</div>' +
      '<div class="result-card-status">' +
      '<span class="status-pill ' + meta.cls + '">' + (meta.icon ? UI.icon(meta.icon, 14) : '') + meta.label + '</span>' +
      '<span class="result-earned">' + UI.esc(earnedText) + '</span>' +
      '</div>' +
      '</header>' +
      contextForResults(q) +
      '<h3 class="result-prompt">' + promptLabel(q, true) + UI.esc(q.prompt) + '</h3>' +
      (q.quotedText ? '<blockquote class="question-quote">' + UI.esc(q.quotedText) + '</blockquote>' : '');

    if (isMcq) {
      html += '<fieldset class="options-fieldset result-options" disabled><legend class="sr-only">Answer options with the correct answer marked</legend>' +
        UI.renderOptions({
          options: q.options,
          selected: Number.isInteger(ans.selected) ? ans.selected : null,
          name: 'res-' + q.id,
          disabled: true,
          reveal: true,
          correctIndex: q.correct,
          wrongSelectedIndex: Number.isInteger(ans.selected) && ans.selected !== q.correct ? ans.selected : -1
        }) +
        '</fieldset>' +
        keyPanelHtml(q) +
        (res.status === 'incorrect' || res.status === 'unanswered'
          ? '<p class="result-mistake-note">Saved to Mistakes Review.</p>'
          : '');
    } else {
      var text = typeof ans.text === 'string' ? ans.text.trim() : '';
      html += '<div class="response-block">' +
        '<span class="label-inline">Your answer</span>' +
        (text ? '<p class="response-text">' + UI.esc(text) + '</p>' : '<p class="response-text is-empty">No answer submitted.</p>') +
        '</div>' +
        keyPanelHtml(q) +
        selfMarkRowHtml(q, attempt);
    }

    html += '</article>';
    return html;
  }

  function summaryHtml(attempt, summary) {
    var meta = [
      { label: 'Correct answers', value: summary.correct, note: 'full credit' },
      { label: 'Partly correct', value: summary.partial, note: 'written · ½ mark' },
      { label: 'Incorrect answers', value: summary.incorrect, note: '0 credit' },
      { label: 'Unanswered', value: summary.unanswered, note: 'blank responses' }
    ];
    if (summary.pendingCount) {
      meta.push({ label: 'Awaiting self-mark', value: summary.pendingCount, note: 'written answers' });
    }

    var pendingBanner = '';
    if (summary.pendingCount) {
      pendingBanner = '<div class="pending-banner" role="status">' +
        '<div class="pending-copy"><strong>Self-marking is still needed.</strong> ' + summary.pendingCount + ' written answer' + (summary.pendingCount === 1 ? '' : 's') + ' need' + (summary.pendingCount === 1 ? 's' : '') + ' a mark. Read each official model answer below and choose 0, ½, or 1. Your score updates immediately.</div>' +
        '<button type="button" class="btn btn-primary btn-sm" id="jump-pending">Go to first unmarked answer ' + UI.icon('arrowRight', 15) + '</button>' +
        '</div>';
    }

    return '<section class="result-score-card card ' + (summary.final ? 'is-final' : 'is-pending') + '">' +
      '<div class="score-main">' +
      '<p class="eyebrow">' + (summary.final ? 'Final score' : 'Current score') + '</p>' +
      '<div class="score-number"><strong>' + UI.formatScore(summary.earned) + '</strong><span>/ ' + summary.totalMarks + '</span></div>' +
      '<p class="score-percent">' + summary.percent + '%</p>' +
      '<p class="small muted">' + (summary.final ? 'All questions are graded and self-marked.' : 'Includes all multiple-choice marks and the written answers you have marked so far.') + '</p>' +
      '</div>' +
      '<div class="result-score-stats">' +
      meta.map(function (m) {
        return '<div class="score-stat"><span class="score-stat-label">' + UI.esc(m.label) + '</span><strong>' + UI.esc(String(m.value)) + '</strong><span class="score-stat-note">' + UI.esc(m.note) + '</span></div>';
      }).join('') +
      '</div>' +
      '</section>' +
      pendingBanner +
      '<p class="result-scope-note">' + UI.icon('info', 15) + '<span>Scored out of the <strong>' + summary.totalMarks + ' marks included in the PDF</strong>. Section Four – Writing (5 marks) is completed on paper in the real exam and is not printed in the source PDF, so it is not part of this score.</span></p>';
  }

  function renderResults(main, attemptIdParam) {
    var attemptId;
    try { attemptId = decodeURIComponent(attemptIdParam); } catch (err) { attemptId = attemptIdParam; }
    var attempt = getAttempt(attemptId);
    var number = attemptNumber(attemptId);

    if (!attempt || !number) {
      main.innerHTML = '<div class="page"><a class="back-link" href="#/exam">' + UI.icon('arrowLeft', 16) + ' Final Exam Simulator</a><div class="empty-state card"><span class="empty-state-icon">' + UI.icon('alert', 26) + '</span><h1>Attempt not found</h1><p>That exam attempt is not saved in this browser. It may belong to a different browser profile, or saved data may have been reset.</p><div class="empty-actions"><a class="btn btn-primary" href="#/exam">Back to Final Exam</a></div></div></div>';
      return;
    }

    var summary = evaluateAttempt(attempt);

    main.innerHTML = '<div class="page exam-results-page">' +
      '<a class="back-link" href="#/exam">' + UI.icon('arrowLeft', 16) + ' Final Exam Simulator</a>' +
      '<header class="page-header page-header-split">' +
      '<div class="page-header-copy">' +
      '<p class="eyebrow">Final Exam Simulator · Attempt #' + number + '</p>' +
      '<h1>Mock Exam results</h1>' +
      '<p class="lede">Submitted ' + UI.esc(UI.formatDate(attempt.submittedAt, true)) + '. Multiple-choice answers are graded with the official answer key; written answers are self-marked using the official model answers.</p>' +
      '</div>' +
      '<div class="header-actions">' +
      '<button type="button" class="btn btn-primary" id="exam-retake">' + UI.icon('rotate', 17) + ' Retake exam</button>' +
      '<a class="btn btn-secondary" href="#/exam">Back to exam</a>' +
      '</div>' +
      '</header>' +

      '<div id="result-summary"></div>' +

      '<section class="exam-result-review" aria-labelledby="review-title">' +
      '<div class="section-head-row">' +
      '<div><p class="eyebrow">Question by question</p><h2 class="section-title" id="review-title">Your answers and the official key</h2></div>' +
      '<p class="section-note">Original order · Q1–Q' + Data.examQuestions.length + '</p>' +
      '</div>' +
      '<div class="result-list" id="result-list"></div>' +
      '</section>' +

      '<p class="source-footnote">Answer key: <em>' + UI.esc(Data.mockExam.sourceDocument) + '</em>, pp. 15–16. ' + UI.esc(Data.mockExam.answerKeyIntro) + '</p>' +
      '</div>';

    var summaryEl = document.getElementById('result-summary');
    var listEl = document.getElementById('result-list');
    var latestAttempt = attempt;
    var latestSummary = summary;

    function paintSummary() {
      latestAttempt = getAttempt(attemptId);
      latestSummary = evaluateAttempt(latestAttempt);
      summaryEl.innerHTML = summaryHtml(latestAttempt, latestSummary);
    }

    function paintList() {
      latestAttempt = getAttempt(attemptId);
      latestSummary = evaluateAttempt(latestAttempt);
      listEl.innerHTML = latestSummary.results.map(function (res) { return resultCardHtml(res, latestAttempt); }).join('');
    }

    function refreshAfterMark(qid, focusMarkValue) {
      var scrollY = window.scrollY;
      latestAttempt = getAttempt(attemptId);
      latestSummary = evaluateAttempt(latestAttempt);
      paintSummary();

      var res = latestSummary.results.find(function (r) { return r.question.id === qid; });
      var oldCard = document.getElementById('result-' + qid);
      if (res && oldCard) {
        var wasOpen = oldCard.querySelector('.result-context');
        var wasContextOpen = wasOpen ? wasOpen.open : false;
        oldCard.outerHTML = resultCardHtml(res, latestAttempt);
        var newCard = document.getElementById('result-' + qid);
        if (newCard) {
          var ctxEl = newCard.querySelector('.result-context');
          if (ctxEl) ctxEl.open = wasContextOpen;
          if (focusMarkValue !== undefined) {
            var btn = newCard.querySelector('[data-self-mark="' + focusMarkValue + '"]');
            if (btn) {
              try { btn.focus({ preventScroll: true }); } catch (err) { btn.focus(); }
            }
          }
        }
      }
      window.scrollTo(0, scrollY);
    }

    function handleSelfMark(btn) {
      var qid = btn.getAttribute('data-qid');
      var value = parseFloat(btn.getAttribute('data-self-mark'));
      var q = Data.getExamQuestion(qid);
      if (!q || q.type !== 'open') return;

      var curAttempt = getAttempt(attemptId);
      var ans = curAttempt.answers[qid];
      var text = ans && typeof ans.text === 'string' ? ans.text.trim() : '';
      if (!text) return;
      if (curAttempt.selfMarks[qid] === value) return;

      Store.update(function (state) {
        var a = state.exam.attempts.find(function (x) { return x.id === attemptId; });
        if (a) a.selfMarks[qid] = value;
      });

      if (value >= q.marks) {
        App.Mistakes.resolve('exam', qid);
      } else {
        App.Mistakes.recordExamMistake(q, text, { eventKey: attemptId + ':' + qid });
      }

      refreshAfterMark(qid, value);
    }

    paintSummary();
    paintList();

    listEl.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-self-mark]') : null;
      if (!btn) return;
      handleSelfMark(btn);
    });

    summaryEl.addEventListener('click', function (e) {
      var jump = e.target.closest ? e.target.closest('#jump-pending') : null;
      if (!jump) return;
      latestSummary = evaluateAttempt(getAttempt(attemptId));
      var firstPending = latestSummary.results.find(function (r) { return r.status === 'pending'; });
      if (!firstPending) return;
      var card = document.getElementById('result-' + firstPending.question.id);
      if (!card) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var firstMark = card.querySelector('[data-self-mark]');
      if (firstMark) {
        try { firstMark.focus({ preventScroll: true }); } catch (err) { firstMark.focus(); }
      }
    });

    var retakeBtn = document.getElementById('exam-retake');
    if (retakeBtn) retakeBtn.addEventListener('click', function () { beginNewAttempt(); });
  }

  App.Exam = {
    attemptSummary: attemptSummary,
    evaluateAttempt: evaluateAttempt,
    renderOverview: renderOverview,
    renderTaking: renderTaking,
    renderResults: renderResults,
    beginNewAttempt: beginNewAttempt,
    submitActiveExam: submitActiveExam
  };
})();
