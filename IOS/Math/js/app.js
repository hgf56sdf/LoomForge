/* Dashboard + route table + boot. */
(function () {
  var App = window.App;
  var esc = App.escapeHTML;
  var D = window.APP_DATA;

  function statCard(label, value, sub, href, icon) {
    return '<div class="dash-stat-card">' +
      '<div class="dash-stat-top"><span class="dash-stat-label">' + esc(label) + '</span><span class="dash-stat-icon">' + App.icon(icon || 'learn', 18) + '</span></div>' +
      '<div class="dash-stat-value">' + value + '</div>' +
      '<div class="dash-stat-sub">' + sub + (href ? ' <a class="text-link" href="' + href + '">Open</a>' : '') + '</div>' +
    '</div>';
  }

  function breakdownRow(label, doneText, ratio, weight) {
    var pct = App.util.pct(ratio);
    return '<div class="breakdown-row">' +
      '<div class="breakdown-label"><strong>' + esc(label) + '</strong><span>' + esc(doneText) + ' · ' + Math.round(weight * 100) + '% weight</span></div>' +
      '<div class="breakdown-bar"><div class="progress progress-sm"><span style="width:' + pct + '%"></span></div><em>' + pct + '%</em></div>' +
    '</div>';
  }

  function chapterCard(ch, def) {
    var p = App.progress.chapter(ch);
    var quizNA = p.learnQuiz.total === 0;
    var quizPct = quizNA ? '—' : App.util.pct(p.quiz) + '%';
    var saatPct = App.util.pct(p.saat);
    var saatText = 'Learn ' + p.saatCounts.learnDone + '/' + p.saatCounts.total + ' · Test ' + p.saatCounts.testDone + '/' + p.saatCounts.total;
    function row(label, ratio, valueText, detail, na) {
      return '<div class="chapter-row">' +
        '<div class="chapter-row-head"><span class="chapter-row-label">' + esc(label) + '</span><span class="chapter-row-value">' + esc(valueText) + '</span></div>' +
        '<div class="progress progress-sm' + (na ? ' is-empty' : '') + '"><span style="width:' + (na ? 0 : App.util.pct(ratio)) + '%"></span></div>' +
        '<div class="chapter-row-detail">' + esc(detail) + '</div>' +
      '</div>';
    }
    return '<article class="chapter-card">' +
      '<div class="chapter-card-head">' +
        '<div class="chapter-num">' + (ch === 7 ? '07' : '0' + ch) + '</div>' +
        '<div><h3>' + esc(def.title) + '</h3><p>' + esc(def.desc) + '</p></div>' +
        '<div class="chapter-overall"><strong>' + App.util.pct(p.overall) + '%</strong><span>chapter progress</span></div>' +
      '</div>' +
      '<div class="chapter-rows">' +
        row('Learning', p.learning, App.util.pct(p.learning) + '%', p.rules.understood + ' of ' + p.rules.total + ' rules understood', false) +
        row('Quiz', p.quiz, quizPct, quizNA ? 'No standalone quiz in the source' : p.learnQuiz.done + ' of ' + p.learnQuiz.total + ' lesson quiz completed', quizNA) +
        row('SAAT', p.saat, saatPct + '%', saatText, false) +
        row('Test', p.test, App.util.pct(p.test) + '%', p.testQuiz.done + ' of ' + p.testQuiz.total + ' chapter test completed', false) +
      '</div>' +
      '<div class="chapter-actions">' +
        '<a class="btn btn-secondary btn-sm" href="#/learn">' + App.icon('learn', 15) + ' Study rules</a>' +
        '<a class="btn btn-secondary btn-sm" href="' + def.saatHref + '">' + App.icon('saat', 15) + ' SAAT set</a>' +
        '<a class="btn btn-primary btn-sm" href="' + def.testHref + '">' + App.icon('test', 15) + ' Chapter test</a>' +
      '</div>' +
    '</article>';
  }

  function examQuickCard(modelId) {
    var coll = modelId === 'm1' ? D.finalModel1 : D.finalModel2;
    var ms = App.exam.modelState(modelId);
    var active = ms.active && !ms.active.completed ? ms.active : null;
    var best = ms.attempts.length ? Math.max.apply(null, ms.attempts.map(function (a) { return a.percentage; })) : null;
    var latest = ms.attempts.length ? ms.attempts[ms.attempts.length - 1] : null;
    var action = active
      ? '<a class="btn btn-primary btn-sm" href="#/exam/' + modelId + '">Resume exam</a>'
      : '<a class="btn btn-primary btn-sm" href="#/exam/' + modelId + '">Open ' + coll.shortTitle + '</a>';
    return '<article class="exam-quick-card' + (modelId === 'm2' ? ' exam-quick-predicted' : '') + '">' +
      '<div class="card-topline"><span class="eyebrow">' + (modelId === 'm1' ? 'Model 1 · Teacher’s original' : 'Model 2 · Predicted practice') + '</span>' + (modelId === 'm2' ? '<span class="status-chip status-warn">Not official</span>' : '') + '</div>' +
      '<h3>' + esc(coll.title) + '</h3>' +
      '<p class="muted small">' + coll.questions.length + ' questions · ' + coll.durationMin + ' minutes · ' + ms.attempts.length + ' attempt' + (ms.attempts.length === 1 ? '' : 's') + (best != null ? ' · best ' + Math.round(best) + '%' : '') + '</p>' +
      '<div class="btn-row">' + action + (latest ? '<a class="btn btn-secondary btn-sm" href="' + App.exam.resultRoute(modelId, latest.attemptId) + '">Latest results</a>' : '') + '</div>' +
    '</article>';
  }

  function renderDashboard(view) {
    var ov = App.progress.overall();
    var st = App.progress.stats();
    var target = App.progress.continueTarget();
    var pct = ov.percent;
    var isActiveTarget = target.kind !== 'recommended';
    var accText = st.accuracy == null ? '—' : Math.round(st.accuracy * 100) + '%';
    var accSub = st.events ? st.correctEvents + ' of ' + st.events + ' graded answers correct' : 'No graded answers yet';
    var solvedSub = 'Unique questions answered across all modes';
    var mistakeSub = st.totalMistakes ? st.resolvedMistakes + ' resolved · ' + st.totalMistakes + ' ever recorded' : 'No mistakes recorded yet';
    var examM1 = App.exam.modelState('m1').attempts.length, examM2 = App.exam.modelState('m2').attempts.length;
    var examSub = 'Model 1: ' + examM1 + ' · Model 2: ' + examM2;

    var html = '<header class="page-head dash-head">' +
        '<div class="eyebrow">Grade 12 Mathematics · Final Exam Preparation</div>' +
        '<h1>Dashboard</h1>' +
        '<p class="page-lead">Your real preparation status across Chapters 4, 5 and 7 — calculated only from work completed on this device.</p>' +
      '</header>' +
      '<section class="continue-card">' +
        '<div class="continue-main"><span class="continue-icon">' + App.icon(isActiveTarget ? 'play' : 'learn', 22) + '</span>' +
          '<div><div class="eyebrow">' + (isActiveTarget ? 'Continue studying' : 'Recommended next step') + '</div>' +
          '<h2>' + esc(target.title) + '</h2><p>' + esc(target.subtitle) + '</p></div></div>' +
        '<a class="btn btn-primary btn-lg" href="' + esc(target.route) + '">' + (isActiveTarget ? 'Continue studying' : 'Start studying') + ' ' + App.icon('arrowRight', 18) + '</a>' +
      '</section>' +
      '<div class="dash-top-grid">' +
        '<section class="overall-card">' +
          '<div class="overall-head"><div><div class="eyebrow">Overall preparation</div><h2><span class="overall-num">' + pct + '%</span> complete</h2>' +
          '<p class="muted">Weighted from finished learning and test activities. Every bar below reflects saved work — nothing is simulated.</p></div>' +
          '<div class="overall-ring" style="--score:' + pct + '"><span>' + pct + '%</span><small>overall</small></div></div>' +
          '<div class="overall-progress"><div class="progress progress-lg"><span style="width:' + pct + '%"></span></div></div>' +
          '<div class="breakdown-list">' +
            breakdownRow('Rule mastery', ov.rules.understood + ' / ' + ov.rules.total + ' understood', ov.rules.ratio, ov.weights.rules) +
            breakdownRow('Learn Quizzes', ov.learnQuizzes.done + ' / ' + ov.learnQuizzes.total + ' completed', ov.learnQuizzes.ratio, ov.weights.learnQuizzes) +
            breakdownRow('Learn SAAT', ov.learnSaat.done + ' / ' + ov.learnSaat.total + ' completed', ov.learnSaat.ratio, ov.weights.learnSaat) +
            breakdownRow('Test Quizzes', ov.testQuizzes.done + ' / ' + ov.testQuizzes.total + ' completed', ov.testQuizzes.ratio, ov.weights.testQuizzes) +
            breakdownRow('Test SAAT', ov.testSaat.done + ' / ' + ov.testSaat.total + ' completed', ov.testSaat.ratio, ov.weights.testSaat) +
            breakdownRow('Final exam models attempted', ov.finals.done + ' / ' + ov.finals.total + ' attempted', ov.finals.ratio, ov.weights.finals) +
          '</div>' +
          '<p class="overall-foot">Hints used so far: <strong>' + st.hintsUsed + '</strong> · Progress and mistakes are saved automatically in this browser.</p>' +
        '</section>' +
        '<div class="dash-stats-col">' +
          '<div class="dash-stats-grid">' +
            statCard('Questions solved', st.questionsSolved + '<small> / ' + st.totalQuestions + '</small>', solvedSub, '#/test-quizzes', 'quiz') +
            statCard('Accuracy', accText, accSub, null, 'check') +
            statCard('Outstanding mistakes', String(st.outstandingMistakes), mistakeSub, '#/mistakes', 'mistakes') +
            statCard('Final exam attempts', String(st.examAttempts), examSub, '#/exam', 'exam') +
          '</div>' +
          '<section class="quick-links-card">' +
            '<div class="eyebrow">Study shortcuts</div>' +
            '<div class="quick-links">' +
              '<a href="#/learn"><span class="quick-ico">' + App.icon('learn', 18) + '</span><span><strong>Rule reference</strong><small>' + (D.rules.length - ov.rules.understood) + ' rules left to mark understood</small></span></a>' +
              '<a href="#/learn-quizzes"><span class="quick-ico">' + App.icon('quiz', 18) + '</span><span><strong>Learn quizzes</strong><small>' + ov.learnQuizzes.done + ' of ' + ov.learnQuizzes.total + ' completed</small></span></a>' +
              '<a href="#/test-quizzes"><span class="quick-ico">' + App.icon('test', 18) + '</span><span><strong>Test quizzes</strong><small>' + ov.testQuizzes.done + ' of ' + ov.testQuizzes.total + ' completed</small></span></a>' +
              '<a href="#/mistakes"><span class="quick-ico">' + App.icon('mistakes', 18) + '</span><span><strong>Mistakes review</strong><small>' + st.outstandingMistakes + ' unresolved</small></span></a>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +
      '<section class="dash-section">' +
        '<div class="section-heading"><div><div class="eyebrow">By chapter</div><h2>Chapter progress</h2><p>Learning, quiz, SAAT and test progress for each chapter.</p></div></div>' +
        '<div class="chapter-grid">' +
          chapterCard(4, { title: 'Trigonometry', desc: 'Angles, radians, right triangles, laws and trigonometric graphs.', saatHref: '#/test-saat', testHref: '#/test-quiz/a4-test' }) +
          chapterCard(5, { title: 'Trigonometry', desc: 'Identities, sum & difference, double/half angles and equations.', saatHref: '#/test-saat', testHref: '#/test-quiz/a5-test' }) +
          chapterCard(7, { title: 'Conic Sections', desc: 'Parabolas, circles, ellipses, hyperbolas and classification.', saatHref: '#/test-saat', testHref: '#/test-quiz/a7-test' }) +
        '</div>' +
      '</section>' +
      '<section class="dash-section">' +
        '<div class="section-heading"><div><div class="eyebrow">Timed practice</div><h2>Final exam readiness</h2><p>Two full papers with countdown timers, separate histories and complete worked reviews.</p></div><a class="btn btn-secondary btn-sm" href="#/exam">Open simulator ' + App.icon('arrowRight', 14) + '</a></div>' +
        '<div class="exam-quick-grid">' + examQuickCard('m1') + examQuickCard('m2') + '</div>' +
      '</section>' +
      '<p class="dash-source-note">Sources: All AssessG12.pdf (5 original assessments) · Chapter 4&5 Trig.pdf (35 SAAT questions) · Chapter7 Conic.pdf (28 SAAT questions) · finalteacher.pdf (32-question teacher model).</p>';

    view.innerHTML = html;
  }

  function renderExamResults(view, match) {
    App.exam.renderResults(view, match[1], decodeURIComponent(match[2]));
  }
  function renderExamModel(view, match) {
    App.exam.renderExamRoute(view, match[1]);
  }

  var routes = [
    { pattern: /^#\/dashboard\/?$/, nav: 'dashboard', label: 'Dashboard', handler: renderDashboard },
    { pattern: /^#\/learn\/?$/, nav: 'learn', label: 'Learn', handler: function (view) { App.learnRules.renderRules(view); } },
    { pattern: /^#\/learn\/([^/]+)\/?$/, nav: 'learn', label: 'Learn', handler: function (view, m) { App.learnRules.renderRule(view, decodeURIComponent(m[1])); } },
    { pattern: /^#\/learn-quizzes\/?$/, nav: 'learn-quizzes', label: 'Learn Quizzes', handler: function (view) { App.learn.renderQuizHub(view); } },
    { pattern: /^#\/learn-quiz\/([^/]+)\/?$/, nav: 'learn-quizzes', label: 'Learn Quizzes', handler: function (view, m) { App.learn.renderSession(view, decodeURIComponent(m[1])); } },
    { pattern: /^#\/learn-saat\/?$/, nav: 'learn-saat', label: 'Learn SAAT', handler: function (view) { App.learn.renderSaatHub(view); } },
    { pattern: /^#\/learn-saat\/([^/]+)\/?$/, nav: 'learn-saat', label: 'Learn SAAT', handler: function (view, m) { App.learn.renderSession(view, decodeURIComponent(m[1])); } },
    { pattern: /^#\/test-quizzes\/?$/, nav: 'test-quizzes', label: 'Test Quizzes', handler: function (view) { App.test.renderQuizHub(view); } },
    { pattern: /^#\/test-quiz\/([^/]+)\/?$/, nav: 'test-quizzes', label: 'Test Quizzes', handler: function (view, m) { App.test.renderTestSession(view, decodeURIComponent(m[1])); } },
    { pattern: /^#\/test-saat\/?$/, nav: 'test-saat', label: 'Test SAAT', handler: function (view) { App.test.renderSaatHub(view); } },
    { pattern: /^#\/test-saat\/([^/]+)\/?$/, nav: 'test-saat', label: 'Test SAAT', handler: function (view, m) { App.test.renderTestSession(view, decodeURIComponent(m[1])); } },
    { pattern: /^#\/mistakes\/?$/, nav: 'mistakes', label: 'Mistakes Review', handler: function (view) { App.mistakes.renderHub(view); } },
    { pattern: /^#\/mistakes\/session\/?$/, nav: 'mistakes', label: 'Mistakes Review', topbar: 'Mistakes Retry', handler: function (view) { App.mistakes.renderRetrySession(view); } },
    { pattern: /^#\/exam\/?$/, nav: 'exam', label: 'Final Exam Simulator', topbar: 'Exam Simulator', handler: function (view) { App.exam.renderHub(view); } },
    { pattern: /^#\/exam\/(m1|m2)\/results\/([^/]+)\/?$/, nav: 'exam', label: 'Final Exam Simulator', topbar: 'Exam Results', handler: renderExamResults },
    { pattern: /^#\/exam\/(m1|m2)\/?$/, nav: 'exam', label: 'Final Exam Simulator', topbar: 'Exam Simulator', handler: renderExamModel }
  ];

  function boot() {
    App.nav.init({ routes: routes });
  }
  App.routes = routes;
  App.renderDashboard = renderDashboard;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
