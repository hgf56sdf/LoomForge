# Chemistry SAAT Preparation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Deliver a complete offline Chemistry SAAT study app for Parts 4–6 of `zama SAAT chemistry.pdf`, with learning blocks, all source questions and solutions, two-attempt practice, mistake review, a 42-question exam simulator, persistence and HTML exports.

**Architecture:** Single `index.html` with classic scripts (no ES modules, so `file://` works). `js/data.js` defines the `CS.DATA` registry; content files register 212 questions and 30 learning blocks. Separate IIFE modules handle storage, progress, mistakes, learning, practice, exam, export, and app shell/dashboard.

**Tech Stack:** HTML5, CSS3, vanilla ES6 JavaScript, `localStorage`, Blob/object URLs. No runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-30-chemistry-saat-design.md`

## Global Constraints

- Only source: `zama SAAT chemistry.pdf`, Chapters 4–6 (main bank + Try It pages with duplicate printed numbers isolated as `.tN`).
- No backend, Node/Python runtime, frameworks, CDN, build step or network requirement.
- Default exam: All Parts, 60 minutes, 42 unique questions; every selected part pool must hold ≥ 42 unique questions.
- Two-attempt practice: first wrong → hint only; second wrong → incorrect, correct answer + solution shown, mistake saved.
- Persist all progress/theme/active sessions in `localStorage`; reset requires confirmation.
- Responsive at 360/390/768/1024/1440 px; all colors through theme variables.

## Review Focus

- First wrong practice attempt never marks incorrect or adds a mistake → covered in Task 5 tests.
- Refresh resumes active practice/exam; expired exam auto-submits → covered in Tasks 5–6 tests.
- Timer expiry off the exam tab still submits → covered in Task 6 tests.
- Unsolved exports contain no answers/solutions → covered in Task 7 tests.
- Reset only happens after explicit confirm; theme is preserved → covered in Task 3/8 tests.

---

### Task 1: Source extraction and content data

**Files:** Create `js/data.js`, `js/content/part4-bank-1.js`, `part4-bank-2.js`, `part4-try.js`, `part5-bank.js`, `part5-try.js`, `part6-bank.js`, `part6-try.js`, `js/content/learning-part4.js`, `learning-part5.js`, `learning-part6.js`, figure crops in `assets/images/`.

**Interfaces:** Produces `window.CS.DATA` with `addQuestions(array)`, `setLearning(part, blocks)`, `questions` (212), `byId`, `parts`, `learning` (30 blocks), `totalQuestions()`, `questionsByPart(part)`.

- [x] Extract high-resolution crops for 4.21, 4.30, 4.39, 5.5, 5.6, 5.8, 5.9, 5.11, Try It 5.4, 6.35 and selected learning figures; save under `assets/images/`.
- [x] Author 89 Part 4 questions (79 bank + 10 Try It) with exact source wording, choices, verified answers, hints and full solution fields.
- [x] Author 62 Part 5 questions (52 + 10) and 61 Part 6 questions (51 + 10) in the same schema.
- [x] Author 10 learning blocks per part (30 total) with all required sections.
- [x] Validate with a Node script: 212 unique IDs, counts 89/62/61, sequential bank numbers, 4 choices each, valid answer keys, non-empty solution/hint fields, 30 blocks × 10 fields, figure files exist.

### Task 2: Shell, theme and CSS

**Files:** Create `index.html`, `css/themes.css`, `css/style.css`, `css/responsive.css`.

**Interfaces:** Header (`brand`, Overview/Learn/Practice/Final Exam nav, progress pill, Mistakes button with badge, theme toggle), `#app` with five view containers, modal root, toast root, mobile bottom nav. Theme applied via `document.documentElement.dataset.theme` before paint.

- [x] Write semantic HTML shell with inline pre-paint theme bootstrap and ordered script tags.
- [x] Define light/dark CSS custom properties (surface, ink, muted, border, accent, part colors, success, warning, danger, shadows, radii).
- [x] Style buttons, cards, pills, progress bars/rings, forms, choices, callouts, tabs, tables, modal, toast, exam timer/navigator, exported-report styles.
- [x] Add responsive rules at 1100/900/640/420 px, mobile bottom nav, stacking/sidebar collapse; no body horizontal overflow.

### Task 3: Storage and progress engine

**Files:** Create `js/storage.js`, `js/progress.js`.

**Interfaces:** `CS.Storage.load/save/reset`, `getTheme/setTheme`; `CS.Progress.state`, `ensureQuestion(id)`, `recordLearn(id, correct)`, `recordPractice(id, result)`, `recordExam(answers, questionIds)`, `recordReviewRetry(id)`, `completeBlock(id)`, `uncompleteBlock(id)`, `computeStats()`, `resetProgress()`, `subscribe(fn)` / `emit()`.

- [x] Tests: fresh state has zero counters; completing a block persists; first practice outcome sets `completedAt`/`lastOutcome`; second wrong increments incorrect and pending mistake; reset clears progress but keeps theme.
- [x] Implement safe localStorage wrapper with versioned defaults, try/catch fallback, state normalization.
- [x] Implement question aggregates, derived dashboard stats, per-part progress, best exam score, reset with event emission.

### Task 4: Learning module

**Files:** Create `js/learning.js`.

**Interfaces:** `CS.Learn.render(container)`, internal state `{mode:'material'|'questions', part, blockIndex, questionId, solve:{...}}`. Records block completion via Progress, solves via `recordLearn`.

- [x] Render mode switch + part cards/counts.
- [x] Material mode: sidebar block list + dropdown, full block sections, prev/next, mark complete, saved progress.
- [x] Question mode: browsable bank/Try It lists, three numbered sections (original, solution, solve-it-yourself), figures, solution toggle, answer check feedback/retry, mastery, next/prev.
- [x] Tests: mastered persists; wrong learn answer gives retry without error; next/prev wrap correctly.

### Task 5: Practice module

**Files:** Create `js/practice.js`, `js/mistakes.js`.

**Interfaces:** `CS.Practice.render(container)`, `startSession(filter)`, `recordResult(id, result, wrongAnswers)`; `CS.Mistakes.add(id, wrongAnswers)`, `retrySucceed(id)`, `list(filter)`, `render(container)`.

- [x] Tests (pure state machine functions): first wrong yields `stage='second'` and no mistake; second attempt correct yields `secondCorrect`; second wrong yields `incorrect` + mistake with 2 wrong answers; first correct yields `firstCorrect`; time/accuracy summary arithmetic.
- [x] Selection screen: Part 4, Part 5, Part 6, All Parts cards with counts and progress; two-attempt explanation; active-last-session handling.
- [x] Session UI: progress, question and figure, choices, hint after first wrong, full solution + correct answer only after second wrong, next/finish, persistence of active session.
- [x] Completion summary + retry incorrect/restart/return/review solutions.
- [x] Mistakes view: filters (all/part/pending/reviewed), no deletion on open, detail with original/solution/incorrect answers, retry and mark reviewed only on success.

### Task 6: Final exam module

**Files:** Create `js/exam.js`.

**Interfaces:** `CS.Exam.render(container)`, `buildExam(config)` → `{questions, poolErrors}`, `start(config)`, `selectAnswer(choice)`, `go(index)`, `submit(auto)`, `globalTick()`.

- [x] Tests: All Parts selects 42 unique with 14 per part; single part selects 42 unique; impossible pool returns error not duplicates; scoring counts correct/incorrect/unanswered and per-part stats; auto-submit at zero.
- [x] Setup: title, instructions, scope and timer configuration, availability note, start/resume handling.
- [x] Active exam UI: header/timer ring + bar, question meta, choices editable, navigator grid, prev/next, submit confirm, persistent state with absolute `endsAt`.
- [x] Global timer: ticks outside exam view, auto-submits on expiry.
- [x] Result view: score summary, per-part table, review filters/details with solutions, save history, retake, download report.

### Task 7: Exports

**Files:** Create `js/export.js`, `js/content/figure-embeds.js`.

**Interfaces:** `CS.Export.download(filename, html)`, `questions({solved, part})`, `mistakesReport()`, `examReport(resultId)`. Uses embedded data URLs for figures so downloaded files are standalone.

- [x] Test: unsolved generator excludes `correctAnswer`, hints, solution text; solved includes answer and solution; empty mistakes/exam handled gracefully.
- [x] Implement standalone styled HTML reports and Blob downloads with URL revocation.
- [x] Wire buttons on dashboard, exam result and mistakes view.

### Task 8: App shell, dashboard, theme, QA

**Files:** Create `js/app.js`, `js/content/figure-embeds.js`; update `README.txt`.

- [x] View router for Overview/Learn/Practice/Final Exam/Mistakes; update title, tabs, hash optional; preserve active exam.
- [x] Theme init (saved else system), toggle, save; progress pill updates on `cs:statechange`; toast and accessible modal/confirm system.
- [x] Dashboard: hero, overall ring, 6 stat cards, part progress + learning/practice/exam progress, downloads card, exam history with view links, reset danger zone with confirmation.
- [x] Add header exam-in-progress pill/resume when active exam exists.
- [x] Run automated Node data/logic validation and browser E2E tests (load via `file://`), including: all tabs, learning completion persistence, practice two-attempt flow, mistake retry, 42-question exam + timer auto-submit, exports via download events, reset cancel/confirm, theme persistence, 360/390/768/1024/1440 overflow checks, console-error check.
- [x] Fix defects, update README with usage, source mapping, stats definitions, downloads, reset, and validation notes.


---

## Execution Notes

- Added `js/ui.js` as a shared UI helper module (icons, accessible modal/confirm, toasts, formatting, question/solution renderers) loaded before the feature modules.
- Content was split into `js/content/part4-bank-1.js`, `part4-bank-2.js`, `part4-try.js`, `part5-bank-1.js`, `part5-bank-2.js`, `part5-try.js`, `part6-bank-1.js`, `part6-bank-2.js`, `part6-try.js`, `learning-part4.js`, `learning-part5.js`, `learning-part6.js`, and `figure-embeds.js`.
- Final inventory: 212 questions (Part 4: 89 = 79 bank + 10 Try It; Part 5: 62 = 52 + 10; Part 6: 61 = 51 + 10) and 30 learning blocks.
- Verification passed: 16/16 logic checks, 90/90 browser E2E checks, 107/107 responsive/layout checks across 360/390/768/1024/1440 px, 44/44 accessibility/QA checks, 8/8 edge checks. Details are in `README.txt`.
