/* ==========================================================================
   Physics Final Study Platform — My Progress page
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  function toLocalInput(ts) {
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function chapterLabel(id) {
    const c = PP.progress.CHAPTER_BY_ID[id];
    return c ? `Ch ${c.number} · ${c.short}` : '';
  }

  function metricCard(label, value, note) {
    return `<div class="metric-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`;
  }

  V.progress = function () {
    const stats = PP.progress.computeStats();
    const state = PP.progress.getState();
    const countdown = PP.progress.getExamCountdown();
    const firstAcc = stats.firstAttempts ? stats.firstAttemptAccuracy : null;
    const finalAcc = stats.finalizedOutcomes ? stats.finalAccuracy : null;
    const compAcc = stats.compCompleted ? U.pct1(stats.compCorrect, stats.compCompleted) : null;
    const quizAcc = stats.quizCompleted ? U.pct1(stats.quizCorrect, stats.quizCompleted) : null;

    const chaptersHtml = stats.chapterList.map((ch) => {
      const has = ch.outcomes > 0;
      const acc = has ? ch.accuracy : 0;
      const firstA = has ? U.pct1(ch.firstCorrect, ch.firstAttempts) : null;
      return `<div class="chapter-perf">
        <div class="chapter-perf-top">
          <span class="chapter-perf-name">Chapter ${ch.number} · ${ch.label}<small>${ch.outcomes} outcome${ch.outcomes === 1 ? '' : 's'}</small></span>
          <span class="chapter-perf-num">${has ? acc + '%' : '—'} <small>${has ? `(${ch.correct}/${ch.outcomes} correct)` : 'no data yet'}</small></span>
        </div>
        <div class="progress-bar"><span class="progress-fill ${acc >= 85 ? 'is-success' : acc < 60 && has ? 'is-warning' : ''}" style="width:${acc}%"></span></div>
        <div class="chapter-perf-foot">
          <span>${has ? `Final accuracy from completed questions` : 'Complete a lesson check or practice question in this chapter to see data.'}</span>
          <span>${has ? `First-attempt accuracy: ${firstA}% (${ch.firstCorrect}/${ch.firstAttempts})` : ''}</span>
        </div>
      </div>`;
    }).join('');

    const weakTopicsHtml = stats.weakTopics.length
      ? `<div class="weak-large-list">${stats.weakTopics.map((t, i) => {
          const acc = t.accuracy || 0;
          const cls = acc >= 85 ? 'is-good' : acc >= 65 ? 'is-mid' : '';
          return `<a class="weak-large ${cls}" href="${t.href || '#/learn'}" style="color:inherit;text-decoration:none">
            <div class="weak-rank">${i + 1}</div>
            <div class="weak-large-copy">
              <strong>${t.title}</strong>
              <span>${chapterLabel(t.chapterId)} · ${t.source} · ${t.correct}/${t.outcomes} correct</span>
            </div>
            <div class="weak-large-acc">${acc}%</div>
          </a>`;
        }).join('')}</div>
        <div class="info-strip" style="margin-top:14px">${U.icon('info')}<div>Topics are ranked by final accuracy across lesson checks, SAAT units, compilation modules and old quiz sets. Click a topic to jump back to it. ${stats.strongTopics.length ? `Your strongest topic right now: <strong>${stats.strongTopics[0].title}</strong> (${stats.strongTopics[0].accuracy}%).` : ''}</div></div>`
      : `<div class="empty-state"><div class="empty-state-icon">${U.icon('target')}</div><h3>${stats.topicList.some((t) => t.outcomes > 0) ? 'No weak topics right now' : 'No topic data yet'}</h3><p>${stats.topicList.some((t) => t.outcomes > 0) ? 'Every topic with completed questions is currently at 100% accuracy. Keep practising — any topic that drops below 100% will be listed here.' : 'Complete some questions and your weakest topics will be ranked here automatically.'}</p>${stats.topicList.some((t) => t.outcomes > 0) ? '' : `<a class="btn btn-primary btn-sm" href="#/learn">${U.icon('book')} Start with Lesson 1</a>`}</div>`;

    const quizCats = stats.quizByCategory || {};
    const quizCatSub = Object.values(quizCats).map((c) => `${c.title}: ${c.finalized}/${c.total}`).join(' · ');

    const breakdownHtml = `
      <div class="breakdown-item">
        <div class="breakdown-top"><span>Learn · lessons completed</span><span>${stats.lessonsCompleted}/${stats.lessonsTotal}</span></div>
        <div class="progress-bar"><span class="progress-fill" style="width:${U.pct(stats.lessonsCompleted, stats.lessonsTotal)}%"></span></div>
        <div class="breakdown-sub"><span>${stats.lessonQuestionsCorrect}/${stats.lessonQuestionsTotal} lesson-check answers correct</span><span>${stats.lessonsTotal - stats.lessonsCompleted} lesson${stats.lessonsTotal - stats.lessonsCompleted === 1 ? '' : 's'} remaining</span></div>
      </div>
      <div class="breakdown-item">
        <div class="breakdown-top"><span>SAAT Questions · practice completed</span><span>${stats.saatCompleted}/${stats.saatTotal}</span></div>
        <div class="progress-bar"><span class="progress-fill" style="width:${stats.saatPercent}%"></span></div>
        <div class="breakdown-sub"><span>${stats.saatStudied}/${stats.saatTotal} original questions studied</span><span>${stats.saatCorrect} correct · ${stats.saatWrong} to review</span></div>
      </div>
      <div class="breakdown-item">
        <div class="breakdown-top"><span>Compilation · questions finalized</span><span>${stats.compCompleted}/${stats.compTotal}</span></div>
        <div class="progress-bar"><span class="progress-fill" style="width:${stats.compPercent}%"></span></div>
        <div class="breakdown-sub"><span>${compAcc == null ? 'No finalized questions yet' : compAcc + '% final accuracy'}</span><span>${stats.compCorrectSecond} recovered on 2nd try · ${stats.compHints} hint${stats.compHints === 1 ? '' : 's'} · ${stats.compSkipped} skipped</span></div>
      </div>
      <div class="breakdown-item">
        <div class="breakdown-top"><span>Old Quizzes · unique questions finalized</span><span>${stats.quizCompleted}/${stats.quizTotal}</span></div>
        <div class="progress-bar"><span class="progress-fill" style="width:${stats.quizPercent}%"></span></div>
        <div class="breakdown-sub"><span>${quizAcc == null ? 'No finalized questions yet' : quizAcc + '% final accuracy'}</span><span>${stats.quizCorrectSecond} recovered on 2nd try</span></div>
        <div class="breakdown-sub"><span>${quizCatSub}</span></div>
      </div>
    `;

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('chart')} Insights · My Progress</div>
          <h1>My Progress</h1>
          <p>Everything here is calculated from your real saved work in this browser: completion, first-attempt accuracy, final accuracy, chapter performance and weak topics.</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-primary" href="#/learn">${U.icon('book')} Go to Learn</a>
        </div>
      </div>

      <section class="progress-hero">
        <div class="ring" style="--pct:${stats.overallPercent}">
          <div class="ring-inner"><strong>${stats.overallPercent}%</strong><span>Overall</span></div>
        </div>
        <div class="progress-hero-copy">
          <h2>${stats.overallDone === 0 ? 'Your progress starts here' : stats.overallPercent >= 100 ? 'Every section complete — excellent work' : `${stats.overallDone} of ${stats.overallTotal} study units complete`}</h2>
          <p>Overall completion counts 10 lessons, 111 SAAT questions, 105 compilation questions and 82 unique old-quiz questions. Each SAAT question counts once (when its practice step is complete), and each quiz question counts once no matter how many attempts it took.</p>
        </div>
        <div class="progress-hero-side">
          <div class="mini-metric-row"><span>Overall units</span><strong>${stats.overallDone} / ${stats.overallTotal}</strong></div>
          <div class="mini-metric-row"><span>Questions completed</span><strong>${stats.questionsDone} / ${stats.questionsTotal}</strong></div>
          <div class="mini-metric-row"><span>First-attempt accuracy</span><strong>${firstAcc == null ? '—' : firstAcc + '%'}</strong></div>
          <div class="mini-metric-row"><span>Final accuracy</span><strong>${finalAcc == null ? '—' : finalAcc + '%'}</strong></div>
        </div>
      </section>

      <div class="metric-grid">
        ${metricCard('Total correct answers', stats.correctOutcomes, `Final outcomes across all modules · ${finalAcc == null ? 'no answers yet' : finalAcc + '% final accuracy'}`)}
        ${metricCard('Total incorrect answers', stats.incorrectOutcomes, `Includes ${stats.skippedTotal} explicitly skipped question${stats.skippedTotal === 1 ? '' : 's'}`)}
        ${metricCard('First-attempt mistakes', stats.firstAttemptMistakes, `${stats.firstAttemptCorrect} of ${stats.firstAttempts} first attempts were correct`)}
        ${metricCard('Recovered on second attempt', stats.secondAttemptRecoveries, `${stats.hintsNeeded} hint${stats.hintsNeeded === 1 ? '' : 's'} shown across compilation and old quizzes`)}
      </div>

      <div class="progress-grid">
        <div class="stack">
          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Chapter performance</h2>
                <p class="card-sub">Final accuracy on completed questions from every module, grouped by chapter.</p>
              </div>
            </div>
            <div class="chapter-perf-list">${chaptersHtml}</div>
          </section>

          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Completion by section</h2>
                <p class="card-sub">How much of each study bank is complete.</p>
              </div>
            </div>
            <div class="breakdown-list">${breakdownHtml}</div>
          </section>
        </div>

        <div class="stack">
          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Weakest topics</h2>
                <p class="card-sub">The topics with the lowest accuracy so far — start here when you review.</p>
              </div>
            </div>
            ${weakTopicsHtml}
          </section>

          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Exam Simulator &amp; Mistake Review</h2>
                <p class="card-sub">Timed exam results and the mistakes collected across every section.</p>
              </div>
              <a class="btn btn-ghost btn-sm" href="#/exam">Open Simulator ${U.icon('arrow-right')}</a>
            </div>
            <div class="stack" style="gap:8px">
              <div class="mini-metric-row"><span>Exam attempts</span><strong>${stats.examAttempts}</strong></div>
              <div class="mini-metric-row"><span>Latest exam score</span><strong>${stats.latestExam ? `${stats.latestExamScore}/${stats.latestExamTotal} · ${PP.exam.percentText(stats.latestExam.scorePct)}` : '—'}</strong></div>
              <div class="mini-metric-row"><span>Best / average exam score</span><strong>${stats.bestExamPct == null ? '—' : `${PP.exam.percentText(stats.bestExamPct)} / ${PP.exam.percentText(stats.avgExamPct)}`}</strong></div>
              <div class="mini-metric-row"><span>Saved mistakes (total / repeated)</span><strong>${stats.totalMistakes} / ${stats.repeatedMistakes}</strong></div>
              <div class="mini-metric-row"><span>Mistakes recovered at least once</span><strong>${stats.mistakesReviewedOnce} · ${stats.mistakesNeedingRetry} need retry</strong></div>
            </div>
            <div class="cluster mt-12">
              <a class="btn btn-outline btn-sm" href="#/mistakes">${U.icon('rotate')} Mistake Review</a>
              <a class="btn btn-outline btn-sm" href="#/study-plan">${U.icon('list')} 2-Day Study Plan</a>
            </div>
          </section>

          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">Exam countdown</h2>
                <p class="card-sub">The initial target is two days from your first visit. Adjust it to your real exam time if needed.</p>
              </div>
              <span class="chip ${countdown.urgent ? 'chip-warning' : 'chip-primary'}">${U.icon('clock')} ${countdown.short}</span>
            </div>
            <div class="info-strip">${U.icon('info')}<div><strong>${countdown.passed ? 'Exam day is here.' : countdown.heroLabel + ' remaining.'}</strong> Current target: ${U.formatDateTime(countdown.target)}. Saved on this device only.</div></div>
            <form class="exam-setting" id="exam-target-form">
              <div class="field flex-1">
                <label for="exam-target-input">Exam target (local date &amp; time)</label>
                <input class="input" type="datetime-local" id="exam-target-input" value="${toLocalInput(countdown.target)}" required>
              </div>
              <button class="btn btn-outline" type="submit">${U.icon('clock')} Update target</button>
            </form>
          </section>

          <section class="panel">
            <div class="card-head">
              <div>
                <h2 class="card-title">How progress is calculated</h2>
                <p class="card-sub">No arbitrary percentages and no double counting.</p>
              </div>
            </div>
            <ul class="lblock" style="display:block;padding:0;border:0;background:transparent;box-shadow:none;margin:0">
              <li style="margin-bottom:8px;color:#C7D2E2;font-size:0.83rem;line-height:1.55"><strong>Overall completion</strong> = completed units ÷ 308 possible units (10 lessons + 111 SAAT questions + 105 compilation questions + 82 old-quiz questions).</li>
              <li style="margin-bottom:8px;color:#C7D2E2;font-size:0.83rem;line-height:1.55"><strong>Lesson completion</strong> requires reaching the end of the blocks and answering all three check questions.</li>
              <li style="margin-bottom:8px;color:#C7D2E2;font-size:0.83rem;line-height:1.55"><strong>First-attempt accuracy</strong> = first attempts that were correct ÷ all first attempts (including lesson checks, SAAT practice, compilation and old quizzes).</li>
              <li style="margin-bottom:8px;color:#C7D2E2;font-size:0.83rem;line-height:1.55"><strong>Final accuracy</strong> = questions whose final outcome is correct ÷ finalized questions. A second-attempt recovery counts as finally correct, but its first attempt still counts as a first-attempt mistake.</li>
              <li style="color:#C7D2E2;font-size:0.83rem;line-height:1.55"><strong>Weakest chapters &amp; topics</strong> use final accuracy on completed outcomes only; a topic with low accuracy and more completed questions ranks higher.</li>
            </ul>
          </section>
        </div>
      </div>

      <section class="reset-zone">
        <div>
          <h3>${U.icon('reset')} Reset all progress</h3>
          <p>Clears every saved lesson check, SAAT walkthrough, compilation answer, old quiz answer, activity item and exam target from this browser. Your original PDFs and DOCX files are never modified.</p>
        </div>
        <button class="btn btn-danger" type="button" data-reset-progress>${U.icon('trash')} Reset Progress</button>
      </section>
    `;
  };

  V.bindProgress = function () {
    const form = document.getElementById('exam-target-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('exam-target-input');
        if (!input || !input.value) return;
        const ts = new Date(input.value).getTime();
        if (Number.isNaN(ts)) {
          U.toast('Please choose a valid date and time.', 'error');
          return;
        }
        PP.progress.setExamTarget(ts);
        if (PP.router && PP.router.updateShell) PP.router.updateShell();
        U.toast('Exam countdown updated.', 'success');
        if (PP.router && PP.router.refresh) PP.router.refresh({ scroll: false });
      });
    }
    const resetBtn = document.querySelector('[data-reset-progress]');
    if (resetBtn && PP.actions && PP.actions.confirmReset) {
      resetBtn.addEventListener('click', () => PP.actions.confirmReset());
    }
  };
})();
