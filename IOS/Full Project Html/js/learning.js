/* ==========================================================================
   Physics Final Study Platform — Learn (lesson overview + lesson reader)
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const V = (PP.views = PP.views || {});
  const U = PP.utils;

  let lessonTestSelection = null; // { lessonId, qIndex, selected }
  let lessonTestFeedback = null; // { lessonId, index, selected, correct }
  let activeObserver = null;
  let activeScrollHandler = null;

  function blockIcon(type) {
    return {
      concept: 'lightbulb',
      mainIdea: 'lightbulb',
      definition: 'book',
      definitions: 'book',
      formula: 'calculator',
      example: 'pencil',
      remember: 'book',
      examTip: 'zap',
      notes: 'alert',
      table: 'list',
      compare: 'layers',
      diagram: 'eye'
    }[type] || 'book';
  }

  function blockLabel(type) {
    return {
      concept: 'Concept',
      mainIdea: 'Main Idea',
      definition: 'Important Definition',
      definitions: 'Important Definitions',
      formula: 'Formula',
      example: 'Short Example',
      remember: 'Remember',
      examTip: 'Exam Tip',
      notes: 'Exam notes',
      table: 'Comparison Table',
      compare: 'Compare',
      diagram: 'Diagram'
    }[type] || 'Study block';
  }

  function renderTable(table) {
    if (!table) return '';
    const head = '<thead><tr>' + table.columns.map((c) => `<th>${c}</th>`).join('') + '</tr></thead>';
    const rows = table.rows.map((r) => '<tr>' + r.map((cell, i) => (i === 0 ? `<td>${cell}</td>` : `<td>${cell}</td>`)).join('') + '</tr>').join('');
    return `<div class="table-wrap"><table class="compare-table">${head}<tbody>${rows}</tbody></table></div>`;
  }

  function renderBullets(bullets) {
    if (!bullets || !bullets.length) return '';
    return '<ul>' + bullets.map((b) => `<li>${b}</li>`).join('') + '</ul>';
  }

  function renderBlock(block, index) {
    const num = String(index + 1).padStart(2, '0');
    const kicker = `<div class="lblock-kicker">${U.icon(blockIcon(block.type))}<span>${U.escapeHtml(block.kicker || blockLabel(block.type))}</span></div>`;
    let body = '';

    if (block.type === 'concept' || block.type === 'mainIdea') {
      body += `<h2>${block.title || ''}</h2>`;
      if (block.lead) body += `<p class="lblock-lead">${block.lead}</p>`;
      if (block.figure) {
        body += `<div class="diagram-wrap">${PP.figures.get(block.figure)}${block.caption ? `<p class="diagram-caption">${block.caption}</p>` : ''}</div>`;
      }
      (block.body || []).forEach((p) => { body += `<p>${p}</p>`; });
      body += renderBullets(block.bullets);
    } else if (block.type === 'definitions' || block.type === 'definition') {
      body += `<h2>${block.title || ''}</h2>`;
      const items = block.items || (block.term ? [{ term: block.term, text: block.text }] : []);
      items.forEach((item) => {
        body += `<div class="definition-box"><span class="term">${item.term}</span><p>${item.text}</p></div>`;
      });
    } else if (block.type === 'remember') {
      body += `<h2>${block.title || ''}</h2>`;
      body += `<div class="remember-box"><ul>${(block.items || block.bullets || []).map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
    } else if (block.type === 'examTip') {
      body += `<h2>${block.title || ''}</h2>`;
      body += `<div class="exam-tip-box"><ul>${(block.items || block.bullets || []).map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
    } else if (block.type === 'formula') {
      body += `<h2>${block.title || ''}</h2>`;
      (block.formulas || []).forEach((f) => {
        const vars = (f.vars || []).map((v) => `<div class="formula-var"><code>${v.sym}</code><span>${v.desc}</span></div>`).join('');
        body += `<div class="formula-card">
          <div class="formula-card-head"><span class="formula-name">${f.name}</span><span class="chip chip-primary">Formula card</span></div>
          <div class="formula-display">${f.expr}</div>
          <p class="formula-purpose"><strong>What it calculates:</strong> ${f.purpose}</p>
          <div class="formula-vars">${vars}</div>
          <p class="formula-when"><strong>When to use:</strong><span>${f.when}</span></p>
        </div>`;
      });
    } else if (block.type === 'example') {
      body += `<h2>${block.title || ''}</h2>`;
      const steps = (block.steps || []).map((s) => `<li>${s}</li>`).join('');
      body += `<div class="example-box">
        <div class="example-problem"><strong>Problem</strong>${block.problem}</div>
        <ol class="example-steps">${steps}</ol>
        <div class="example-answer">${U.icon('check')}<span>${block.answer}</span></div>
      </div>`;
    } else if (block.type === 'notes') {
      body += `<h2>${block.title || ''}</h2>`;
      body += `<div class="notes-box"><ul>${(block.items || []).map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
    } else if (block.type === 'table') {
      body += `<h2>${block.title || ''}</h2>`;
      body += renderTable({ columns: block.columns, rows: block.rows });
    } else if (block.type === 'compare') {
      body += `<h2>${block.title || ''}</h2>`;
      body += '<div class="compare-cards">' + (block.cards || []).map((c) => `<div class="compare-card"><h4>${c.title}</h4><ul>${(c.items || []).map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('') + '</div>';
    } else if (block.type === 'diagram') {
      body += `<h2>${block.title || ''}</h2>`;
      if (block.body) block.body.forEach((p) => { body += `<p>${p}</p>`; });
      body += `<div class="diagram-wrap">${PP.figures.get(block.figure)}${block.caption ? `<p class="diagram-caption">${block.caption}</p>` : ''}</div>`;
      body += renderBullets(block.bullets);
      if (block.table) body += renderTable(block.table);
    } else {
      body += `<h2>${block.title || ''}</h2>`;
      (block.body || []).forEach((p) => { body += `<p>${p}</p>`; });
    }

    return `<section class="lblock lblock-${block.type}" data-block-index="${index}">
      <div class="lblock-num">${num}</div>
      <div class="lblock-main">${kicker}${body}</div>
    </section>`;
  }

  function getChapter(lesson) {
    return (PP.course.chapters || []).find((c) => c.id === lesson.chapterId) || { title: lesson.chapterTitle, tagline: '' };
  }

  function nextLessonOf(lessonId) {
    const lessons = PP.lessons || [];
    const idx = lessons.findIndex((l) => l.id === lessonId);
    return idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null;
  }

  /* ======================================================================
     Learn overview
     ====================================================================== */
  V.learnOverview = function () {
    const stats = PP.progress.computeStats();
    const nextLesson = PP.progress.findNextIncompleteLesson();
    const nextId = nextLesson ? nextLesson.id : null;
    const lessons = PP.lessons || [];

    let chaptersHtml = '';
    (PP.course.chapters || []).forEach((chapter) => {
      const chapterLessons = chapter.sections.map((s) => lessons.find((l) => l.id === s.id)).filter(Boolean);
      const done = chapterLessons.filter((l) => PP.progress.isLessonCompleted(l.id)).length;
      chaptersHtml += `<section class="chapter-block" aria-labelledby="chapter-${chapter.id}-title">
        <div class="chapter-head">
          <div class="chapter-num">${chapter.number}</div>
          <div class="chapter-head-copy">
            <h2 id="chapter-${chapter.id}-title">${chapter.title}</h2>
            <p>${chapter.tagline}</p>
          </div>
          <span class="chapter-count">${done}/2 lessons complete</span>
        </div>
        <div class="lesson-grid">
          ${chapterLessons.map((lesson) => {
            const view = PP.progress.lessonEntryView(lesson.id);
            const isNext = lesson.id === nextId;
            const stateClass = view.completed ? 'is-completed' : isNext ? 'is-next' : '';
            let statusChip;
            if (view.completed) statusChip = `<span class="chip chip-success">${U.icon('circle-check')} Completed</span>`;
            else if (view.answered > 0) statusChip = `<span class="chip chip-warning">${U.icon('pencil')} Test in progress</span>`;
            else if (isNext) statusChip = `<span class="chip chip-primary">${U.icon('play')} Up next</span>`;
            else statusChip = `<span class="chip">Not started</span>`;
            const scoreText = view.completed
              ? `<span class="lesson-score">${U.icon('trophy')} Lesson test <strong>${view.score}/3</strong></span>`
              : `<span class="lesson-score">${U.icon('clock')} ${lesson.blocks.length} blocks · 3-question test</span>`;
            return `<a class="lesson-card ${stateClass}" href="#/learn/${lesson.id}">
              <div class="lesson-card-top">
                <span class="lesson-card-label">Section ${lesson.section}</span>
                ${statusChip}
              </div>
              <h3>${lesson.title}</h3>
              <p>${lesson.summary}</p>
              <div class="lesson-card-tags">${lesson.focus.slice(0, 3).map((f) => `<span class="chip">${f}</span>`).join('')}</div>
              <div class="lesson-card-foot">
                ${scoreText}
                <span class="lesson-card-cta">${view.completed ? 'Review' : view.answered > 0 ? 'Continue' : 'Study'} ${U.icon('arrow-right')}</span>
              </div>
            </a>`;
          }).join('')}
        </div>
      </section>`;
    });

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <div class="page-kicker">${U.icon('book')} Learn</div>
          <h1>Ten short lessons. One clear path.</h1>
          <p>Each presentation is distilled into a few short, exam-focused blocks: one main idea at a time, key definitions, formulas, a short example, things to remember and exam tips. Finish the blocks, then pass a 3-question check to mark the lesson complete.</p>
        </div>
        <div class="page-head-actions">
          ${nextLesson
            ? `<a class="btn btn-primary" href="#/learn/${nextLesson.id}">${U.icon('play')} ${done(lessons) === 0 ? 'Start Learning' : 'Continue Learning'}</a>`
            : `<a class="btn btn-primary" href="#/progress">${U.icon('chart')} View Progress</a>`}
        </div>
      </div>

      <div class="learn-summary">
        <div class="learn-summary-main">
          <div class="ring" style="--pct:${U.pct(stats.lessonsCompleted, stats.lessonsTotal)}">
            <div class="ring-inner"><strong>${stats.lessonsCompleted}/${stats.lessonsTotal}</strong><span>Lessons</span></div>
          </div>
          <div>
            <h2>${stats.lessonsCompleted === 0 ? 'Your lesson path starts with Chapter 21' : stats.lessonsCompleted === stats.lessonsTotal ? 'All ten lessons completed' : `${stats.lessonsTotal - stats.lessonsCompleted} lessons left to complete`}</h2>
            <p>${nextLesson ? `Next up: <strong>${nextLesson.title}</strong> (Chapter ${nextLesson.chapterNumber}, Section ${nextLesson.section}).` : 'Every lesson is complete. Revisit any lesson whenever you want, or move on to SAAT practice.'}</p>
          </div>
        </div>
        <div class="learn-summary-side">
          <div class="mini-metric-row"><span>Lesson checks correct</span><strong>${stats.lessonQuestionsCorrect}/${stats.lessonQuestionsTotal}</strong></div>
          <div class="mini-metric-row"><span>Learning blocks written</span><strong>${lessons.reduce((n, l) => n + l.blocks.length, 0)}</strong></div>
          <div class="mini-metric-row"><span>Presentation PDFs processed</span><strong>10 / 10</strong></div>
        </div>
      </div>

      ${chaptersHtml}
    `;
  };

  function done(lessons) {
    return (lessons || []).filter((l) => PP.progress.isLessonCompleted(l.id)).length;
  }

  /* ======================================================================
     Lesson view
     ====================================================================== */
  function endCardInner(lesson, view) {
    if (view.reachedEnd) {
      return `<div class="lesson-end-status is-ready">${U.icon('circle-check')} End of learning blocks reached</div>
        <button class="btn btn-primary" type="button" data-start-test>${view.testCompleted ? 'Review lesson test' : 'Start the 3-question lesson test'} ${U.icon('arrow-right')}</button>`;
    }
    return `<div class="lesson-end-status">${U.icon('lock')} Read through the blocks to unlock the test</div>
      <button class="btn btn-primary" type="button" data-start-test>I've reached the end — unlock test ${U.icon('arrow-right')}</button>`;
  }

  function renderTestDots(answers, currentIndex) {
    let html = '<div class="test-progress" aria-label="Lesson test progress">';
    for (let i = 0; i < 3; i += 1) {
      const a = answers[i];
      const cls = a ? (a.correct ? 'is-correct' : 'is-wrong') : (i === currentIndex ? 'is-current' : '');
      html += `<span class="test-dot ${cls}"></span>`;
    }
    html += '</div>';
    return html;
  }

  function renderLessonTest(lesson, view) {
    if (!view.reachedEnd) {
      return `<section class="lesson-test is-locked" id="lesson-test" aria-label="Lesson test locked">
        <div class="lesson-test-head">
          <div>
            <h2>${U.icon('lock')} 3-question lesson test</h2>
            <p>Reach the end of the learning blocks above to unlock the test. It takes less than a minute.</p>
          </div>
          <span class="chip">Locked</span>
        </div>
        <div class="info-strip">${U.icon('info')}<div>The test checks the three most important ideas in this lesson. Once you unlock it, each answer gives immediate feedback and a short explanation.</div></div>
      </section>`;
    }

    const answers = view.entry.test.answers;

    // Feedback state for a just-submitted answer
    if (lessonTestFeedback && lessonTestFeedback.lessonId === lesson.id) {
      const fb = lessonTestFeedback;
      const q = lesson.test[fb.index];
      const isLast = fb.index === 2;
      const choices = q.choices.map((c, i) => {
        let cls = 'test-choice';
        let mark = '';
        if (i === q.answer) { cls += ' correct'; mark = ` ${U.icon('check')}`; }
        else if (i === fb.selected) { cls += ' wrong'; mark = ` ${U.icon('x')}`; }
        return `<div class="${cls}"><span class="choice-letter">${U.letter(i)}</span><span class="flex-1">${c}${mark}</span></div>`;
      }).join('');
      return `<section class="lesson-test" id="lesson-test" aria-label="Lesson test feedback">
        <div class="lesson-test-head">
          <div>
            <h2>Lesson check</h2>
            <p>Question ${fb.index + 1} of 3 · immediate feedback</p>
          </div>
          ${renderTestDots(answers, fb.index)}
        </div>
        <div class="test-question">
          <h3>${q.q}</h3>
          <div class="test-choice-list">${choices}</div>
        </div>
        <div class="feedback-box test-feedback ${fb.correct ? 'is-success' : 'is-error'}">
          <div class="feedback-title">${U.icon(fb.correct ? 'circle-check' : 'circle-x')} ${fb.correct ? 'Correct!' : 'Not quite — the correct answer is highlighted.'}</div>
          <p>${q.explanation}</p>
        </div>
        <div class="test-question-actions">
          <span class="quiz-actions-note">${isLast ? 'All three questions answered.' : 'Your progress is saved automatically.'}</span>
          <button class="btn btn-primary" type="button" data-test-next>${isLast ? 'See my result' : 'Next question'} ${U.icon('arrow-right')}</button>
        </div>
      </section>`;
    }

    // Completed summary
    if (view.testCompleted) {
      const score = view.score;
      const percent = U.pct(score, 3);
      const next = nextLessonOf(lesson.id);
      const review = lesson.test.map((q, i) => {
        const a = answers[i];
        const ok = a && a.correct;
        return `<div class="test-review-item">${U.icon(ok ? 'circle-check' : 'circle-x', ok ? 'text-success' : 'text-error')}<div><strong>Q${i + 1}:</strong> ${ok ? 'Correct' : `Correct answer: ${U.letter(q.answer)}`} — ${q.explanation}</div></div>`;
      }).join('');
      return `<section class="lesson-test" id="lesson-test" aria-label="Lesson test result">
        <div class="test-result">
          <div class="ring" style="--pct:${percent}">
            <div class="ring-inner"><strong>${score}/3</strong><span>${percent}%</span></div>
          </div>
          <span class="chip chip-success">${U.icon('circle-check')} Lesson completed</span>
          <h3>${score === 3 ? 'Perfect score!' : score === 2 ? 'Nice work — one to review.' : 'Lesson complete — review the ideas below.'}</h3>
          <p>You scored <strong>${score} out of 3 (${percent}%)</strong> on the lesson check for <strong>${lesson.title}</strong>. ${score === 3 ? 'You are ready for the next lesson.' : 'Read the explanations, then revisit any block or retake the test whenever you like.'}</p>
          <div class="test-result-actions">
            ${next
              ? `<a class="btn btn-primary" href="#/learn/${next.id}">Next Lesson: ${next.title} ${U.icon('arrow-right')}</a>`
              : `<a class="btn btn-primary" href="#/saat">Continue to SAAT Questions ${U.icon('arrow-right')}</a>`}
            <a class="btn btn-outline" href="#/learn">${U.icon('book')} Back to Learn</a>
            <button class="btn btn-ghost" type="button" data-retake-test>${U.icon('rotate')} Retake test</button>
          </div>
          <div class="test-review">${review}</div>
        </div>
      </section>`;
    }

    // Current unanswered question
    const qIndex = Math.max(0, answers.findIndex((a) => !a));
    const q = lesson.test[qIndex];
    const selection = lessonTestSelection && lessonTestSelection.lessonId === lesson.id && lessonTestSelection.qIndex === qIndex ? lessonTestSelection.selected : null;
    const choices = q.choices.map((c, i) => `<button class="test-choice${selection === i ? ' selected' : ''}" type="button" data-test-choice="${i}"><span class="choice-letter">${U.letter(i)}</span><span class="flex-1">${c}</span></button>`).join('');
    return `<section class="lesson-test" id="lesson-test" aria-label="Lesson test question ${qIndex + 1}">
      <div class="lesson-test-head">
        <div>
          <h2>${U.icon('clipboard')} Lesson check</h2>
          <p>Question ${qIndex + 1} of 3 · choose one answer, then submit.</p>
        </div>
        ${renderTestDots(answers, qIndex)}
      </div>
      <div class="test-question">
        <h3>${q.q}</h3>
        <div class="test-choice-list" data-test-choices>${choices}</div>
        <div class="test-question-actions">
          <span class="quiz-actions-note">Select the best answer. You'll get instant feedback.</span>
          <button class="btn btn-primary" type="button" data-test-submit disabled>Submit Answer ${U.icon('arrow-right')}</button>
        </div>
      </div>
    </section>`;
  }

  V.lesson = function (lessonId) {
    const lesson = (PP.lessons || []).find((l) => l.id === lessonId);
    if (!lesson) {
      return `<div class="empty-state"><div class="empty-state-icon">${U.icon('alert')}</div><h3>Lesson not found</h3><p>The lesson you asked for does not exist.</p><a class="btn btn-primary" href="#/learn">Back to Learn</a></div>`;
    }
    const view = PP.progress.lessonEntryView(lesson.id);
    const chapter = getChapter(lesson);
    const blocksHtml = lesson.blocks.map((b, i) => renderBlock(b, i)).join('');

    return `
      <div class="lesson-topline">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/learn">Learn</a> ${U.icon('chevron-right')}
          <span>Chapter ${lesson.chapterNumber}</span> ${U.icon('chevron-right')}
          <span>Section ${lesson.section}</span>
        </nav>
        <a class="btn btn-ghost btn-sm" href="#/learn">${U.icon('arrow-left')} All lessons</a>
      </div>

      <header class="lesson-hero">
        <div class="lesson-hero-meta">
          <span class="chip chip-primary">Chapter ${lesson.chapterNumber} · ${chapter.title}</span>
          <span class="chip chip-secondary">Section ${lesson.section}</span>
          ${view.completed ? `<span class="chip chip-success">${U.icon('circle-check')} Lesson completed · ${view.score}/3</span>` : ''}
        </div>
        <h1>${lesson.title}</h1>
        <p>${lesson.summary}</p>
        <div class="lesson-hero-info">
          <span>${U.icon('layers')} ${lesson.blocks.length} learning blocks</span>
          <span>${U.icon('clipboard')} 3-question check</span>
          <span>${U.icon('clock')} About 8–10 minutes</span>
          <span>${U.icon('file')} Source: ${lesson.sourceFile}</span>
        </div>
        <div class="lesson-focus">${lesson.focus.map((f) => `<span class="chip">${f}</span>`).join('')}</div>
      </header>

      <div class="reading-track" aria-hidden="true">
        <span id="reading-label">0 of ${lesson.blocks.length} blocks reached</span>
        <div class="progress-bar"><span class="progress-fill" id="reading-fill" style="width:0%"></span></div>
        <span id="reading-pct">0%</span>
      </div>

      <div class="lesson-blocks" id="lesson-blocks">
        ${blocksHtml}
      </div>

      <div class="lesson-end" id="lesson-end">
        <h2>You've reached the end of the blocks</h2>
        <p>Now check your understanding with three multiple-choice questions. You need all three answered to complete the lesson; you can retake the check any time.</p>
        <div class="lesson-end-row" id="lesson-end-row">
          ${endCardInner(lesson, view)}
        </div>
      </div>

      <div id="lesson-test-mount">
        ${renderLessonTest(lesson, view)}
      </div>
    `;
  };

  /* ======================================================================
     Lesson bindings
     ====================================================================== */
  function afterLessonStateChange(lesson, options) {
    const root = document.getElementById('view-root');
    if (!root) return;
    const view = PP.progress.lessonEntryView(lesson.id);
    const mount = document.getElementById('lesson-test-mount');
    if (mount) mount.innerHTML = renderLessonTest(lesson, view);
    U.setIcons(root);
    bindTestArea(lesson);
    updateEndRow(lesson);
    if (PP.router && PP.router.updateShell) PP.router.updateShell();
    if (options && options.scroll !== false) {
      const testEl = document.getElementById('lesson-test');
      if (testEl) testEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function updateEndRow(lesson) {
    const row = document.getElementById('lesson-end-row');
    if (!row) return;
    const view = PP.progress.lessonEntryView(lesson.id);
    row.innerHTML = endCardInner(lesson, view);
    U.setIcons(row);
    const btn = row.querySelector('[data-start-test]');
    if (btn) btn.addEventListener('click', () => onStartTest(lesson));
  }

  function onStartTest(lesson) {
    const entry = PP.progress.ensureLessonEntry(lesson.id);
    if (!entry.reachedEnd) {
      entry.reachedEnd = true;
      entry.updatedAt = Date.now();
      PP.progress.saveState();
      afterLessonStateChange(lesson, { scroll: false });
    }
    const testEl = document.getElementById('lesson-test');
    if (testEl) testEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function markReachedEnd(lesson) {
    const entry = PP.progress.ensureLessonEntry(lesson.id);
    if (!entry.reachedEnd) {
      entry.reachedEnd = true;
      entry.updatedAt = Date.now();
      PP.progress.saveState();
      afterLessonStateChange(lesson, { scroll: false });
    }
  }

  function bindTestArea(lesson) {
    const testEl = document.getElementById('lesson-test');
    if (!testEl) return;

    const submitBtn = testEl.querySelector('[data-test-submit]');
    const choiceBtns = testEl.querySelectorAll('[data-test-choice]');
    const view = PP.progress.lessonEntryView(lesson.id);
    const qIndex = Math.max(0, view.entry.test.answers.findIndex((a) => !a));

    choiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-test-choice'));
        lessonTestSelection = { lessonId: lesson.id, qIndex, selected: idx };
        choiceBtns.forEach((b) => b.classList.toggle('selected', b === btn));
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (!lessonTestSelection || lessonTestSelection.lessonId !== lesson.id || lessonTestSelection.qIndex !== qIndex) return;
        const selected = lessonTestSelection.selected;
        const q = lesson.test[qIndex];
        const correct = selected === q.answer;
        const entry = PP.progress.ensureLessonEntry(lesson.id);
        entry.test.answers[qIndex] = { selected: selected, correct: correct };
        const nowDone = entry.test.answers.every(Boolean);
        if (nowDone) entry.test.completed = true;
        entry.updatedAt = Date.now();
        const score = entry.test.answers.reduce((n, a) => n + (a && a.correct ? 1 : 0), 0);
        if (nowDone) {
          entry.lastScore = score;
          entry.bestScore = entry.bestScore == null ? score : Math.max(entry.bestScore, score);
        }
        PP.progress.saveState();
        if (PP.mistakes) {
          const snap = PP.mistakes.fromLesson(lesson, qIndex);
          if (correct) PP.mistakes.recordCorrect(snap, selected);
          else PP.mistakes.recordWrong(snap, selected);
        }
        lessonTestFeedback = { lessonId: lesson.id, index: qIndex, selected: selected, correct: correct };
        lessonTestSelection = null;
        if (nowDone) {
          PP.progress.logActivity('lesson', `Lesson completed: ${lesson.title}`, `Scored ${score}/3 on the lesson check · Chapter ${lesson.chapterNumber}, Section ${lesson.section}`, 'trophy');
        }
        afterLessonStateChange(lesson, { scroll: false });
        const t = document.getElementById('lesson-test');
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const nextBtn = testEl.querySelector('[data-test-next]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        lessonTestFeedback = null;
        afterLessonStateChange(lesson, { scroll: false });
        const t = document.getElementById('lesson-test');
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const retakeBtn = testEl.querySelector('[data-retake-test]');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', async () => {
        const ok = await U.confirmDialog({
          title: 'Retake this lesson test?',
          body: 'Your previous answers for these three questions will be replaced by your new attempt. The lesson stays marked as completed.',
          confirmLabel: 'Retake test',
          cancelLabel: 'Keep my score',
          icon: 'rotate'
        });
        if (!ok) return;
        const entry = PP.progress.ensureLessonEntry(lesson.id);
        entry.test = { answers: [null, null, null], completed: false };
        entry.reachedEnd = true;
        entry.updatedAt = Date.now();
        PP.progress.saveState();
        lessonTestFeedback = null;
        lessonTestSelection = null;
        afterLessonStateChange(lesson, { scroll: false });
      });
    }
  }

  V.bindLesson = function (lessonId) {
    const lesson = (PP.lessons || []).find((l) => l.id === lessonId);
    if (!lesson) return;
    const root = document.getElementById('view-root');

    // Reset transient UI if switching lessons
    if (lessonTestFeedback && lessonTestFeedback.lessonId !== lesson.id) lessonTestFeedback = null;
    if (lessonTestSelection && lessonTestSelection.lessonId !== lesson.id) lessonTestSelection = null;

    // Clean up observers/listeners from a previous lesson
    if (activeObserver) { activeObserver.disconnect(); activeObserver = null; }
    if (activeScrollHandler) { window.removeEventListener('scroll', activeScrollHandler); activeScrollHandler = null; }

    const blocks = root.querySelectorAll('.lblock');
    const total = blocks.length;
    const seen = new Set();
    let userReached = PP.progress.lessonEntryView(lesson.id).reachedEnd;

    function updateReading() {
      const fill = document.getElementById('reading-fill');
      const label = document.getElementById('reading-label');
      const pctEl = document.getElementById('reading-pct');
      if (!fill || !label || !pctEl) return;
      const p = U.pct(seen.size, total);
      fill.style.width = p + '%';
      label.textContent = `${seen.size} of ${total} blocks reached`;
      pctEl.textContent = p + '%';
    }

    if ('IntersectionObserver' in window) {
      activeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-block-index');
            if (idxAttr != null) {
              const idx = Number(idxAttr);
              seen.add(idx);
              // Reaching the final learning block counts as reaching the end, even after a fast scroll.
              if (idx === total - 1) {
                for (let k = 0; k < total; k += 1) seen.add(k);
                userReached = true;
              }
            } else if (entry.target.id === 'lesson-end') {
              // Seeing the end-of-blocks card also means the reader reached the end.
              for (let k = 0; k < total; k += 1) seen.add(k);
              userReached = true;
            }
            updateReading();
            if (userReached && !PP.progress.lessonEntryView(lesson.id).reachedEnd) {
              markReachedEnd(lesson);
            }
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      blocks.forEach((b) => activeObserver.observe(b));
      const endEl = document.getElementById('lesson-end');
      if (endEl) activeObserver.observe(endEl);
    } else {
      // Fallback for very old browsers: mark seen on scroll
      const fallback = () => {
        blocks.forEach((b) => {
          const r = b.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.9) seen.add(Number(b.getAttribute('data-block-index')));
        });
        const last = blocks[total - 1];
        const reachedBottom = last && last.getBoundingClientRect().top < window.innerHeight * 0.92;
        if (reachedBottom) {
          for (let k = 0; k < total; k += 1) seen.add(k);
          userReached = true;
        }
        updateReading();
        if (userReached && !PP.progress.lessonEntryView(lesson.id).reachedEnd) markReachedEnd(lesson);
      };
      activeScrollHandler = fallback;
      window.addEventListener('scroll', fallback, { passive: true });
      fallback();
    }

    // Initial reading state (blocks already visible)
    blocks.forEach((b) => {
      const r = b.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.85 && r.bottom > 0) seen.add(Number(b.getAttribute('data-block-index')));
    });
    updateReading();

    // Existing end-card / test bindings
    updateEndRow(lesson);
    bindTestArea(lesson);
  };

  V.cleanupLesson = function () {
    if (activeObserver) { activeObserver.disconnect(); activeObserver = null; }
    if (activeScrollHandler) { window.removeEventListener('scroll', activeScrollHandler); activeScrollHandler = null; }
  };

  V.clearLessonTransient = function () {
    lessonTestSelection = null;
    lessonTestFeedback = null;
  };

})();
