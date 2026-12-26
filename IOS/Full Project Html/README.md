# Physics Final — Study Platform

A complete, offline, dark-themed study platform for the Grade 12 Physics Final covering **Chapters 21–25** (Electric Fields, Current Electricity, Series & Parallel Circuits, Magnetic Fields, Electromagnetic Induction).

Built with **only HTML5, CSS3 and vanilla JavaScript**. No frameworks, no build step, no backend, no database, no APIs, no external fonts and no network requests.

---

## How to run

1. Open the folder `Full Project Html/`.
2. Double-click **`index.html`** (or right-click → Open with → Chrome / Edge / Firefox).
3. That's it. Every feature works from `file://` with no server.

- Progress is saved in this browser's `localStorage` under the key `physicsFinalPrep.v1`.
- Use the same browser and browser profile to keep progress between sessions. Clearing site data or using a private window will remove it.
- All data files are classic `<script>` files, so the site works without CORS or a local server.
- Recommended desktop view: 1280 px or wider. The layout also works on tablets and phones (drawer navigation below 960 px).

---

## What is inside

| Section | What you get |
|---|---|
| **Dashboard** | Welcome message, two-day exam countdown, overall completion, **Continue Your Preparation** panel (most important unfinished task + Continue button, incomplete lessons, remaining SAAT/Compilation/Old Quiz questions, repeated mistakes, weakest chapters), total correct/incorrect, first-attempt accuracy, Continue Studying, recent activity. |
| **Learn** | 10 concise, exam-focused lessons (one per presentation section) with 79 short summary blocks: 28 Main Idea blocks, 1 Important Definitions block (3 terms), 18 Formula blocks (28 formula cards), 13 Short Examples, 2 Remember blocks, 7 small Comparison Tables and 10 Exam Tip blocks, plus exactly 3 MCQs after every lesson. |
| **SAAT Questions** | All 111 questions in the range **7.21–8.29** in original order and wording. Each question follows a 4-step teaching sequence: original question → guided solution → practice (new numbers for calculations, exact original for concepts) → complete + next question. |
| **Compilation** | All 105 compilation questions with original wording, choices, order, answer key explanations, 25 embedded figures, and the exact two-attempt system. |
| **Old Quizzes** | 82 unique questions from 5 original DOCX quizzes, organised into Chapter 23 Electricity, General Electricity, and Chapter 24 Magnetic Fields. Model A/B duplicates are merged. Source filenames are shown for traceability. |
| **Mistake Review** | Auto-collects every incorrect answer from Learn, SAAT, Compilation, Old Quizzes and the Exam Simulator. Saves the question, choices, correct answer, last wrong answer, chapter, source, explanation, wrong count and retry history. Priority retry queue sorts repeated mistakes first; correct retries never delete a mistake. |
| **Exam Simulator** | Timed multiple-choice simulator: **Full Exam** (40 questions, 8 per chapter, 60 minutes) and **Short Practice** (20 questions, 4 per chapter, 30 minutes). Verified pool from all question banks + SAAT practice variants, no duplicate question/stem within an exam, answers hidden until submission, full results review, saved history, wrong answers feed Mistake Review. |
| **My 2-Day Study Plan** | Dedicated page with Day 1 learning tasks and Day 2 practice tasks, interactive auto-updating checklists, estimated durations, completion percentages, direct links, carried-over redistribution for unfinished Day 1 tasks, plus a compact Formula Sheet revision page. |
| **My Progress** | Real completion %, lesson/question counts, correct/incorrect totals, first-attempt mistakes, second-attempt recoveries, chapter performance, weakest topics, per-section breakdown, exam target setting, Reset Progress. |

Everything is multiple choice. There are **no open-ended, essay or written-answer questions**.

---

## Folder structure

```
Full Project Html/
├── index.html
├── README.md
├── CONTENT_AUDIT.md
├── css/
│   ├── style.css          (theme, shell, sidebar, topbar, layout helpers)
│   ├── components.css     (buttons, cards, lessons, quiz engine, SAAT, modal, toast)
│   └── responsive.css     (tablet/mobile breakpoints and drawer behaviour)
├── js/
│   ├── app.js             (bootstrap)
│   ├── utils.js           (icons, modal, toast, helpers)
│   ├── figures.js         (local SVG diagrams + figure manifest)
│   ├── progress.js        (localStorage store, counts, analytics, countdown; preserves existing keys)
│   ├── mistakes.js        (Mistake Review store, one-time backfill, priority queue, retry views)
│   ├── exam.js            (Exam Simulator pool, sampling, timer, grading, history, results)
│   ├── study-plan.js      (My 2-Day Study Plan + Formula Sheet)
│   ├── learning.js        (Learn overview, concise-block renderer, lesson tests)
│   ├── saat.js            (SAAT 4-step teaching + practice flow)
│   ├── quiz-engine.js     (shared two-attempt quiz engine; feeds Mistake Review)
│   ├── compilation.js     (Compilation overview + question routes)
│   ├── quizzes.js         (Old Quizzes overview + question routes)
│   ├── dashboard.js       (Dashboard + Continue Your Preparation priority engine)
│   ├── progress-view.js   (My Progress page)
│   └── navigation.js      (hash router, shell updates, drawer, reset)
├── data/
│   ├── lessons.js         (10 lessons + 30 lesson-check MCQs)
│   ├── saat-ch7.js        (82 SAAT questions: 7.21–7.102)
│   ├── saat-ch8.js        (29 SAAT questions: 8.1–8.29)
│   ├── saat-questions.js  (SAAT aggregator + metadata/grouping)
│   ├── compilation-questions.js (105 questions + units/modules)
│   ├── old-quizzes.js     (82 unique questions + categories + merge notes)
│   └── question-metadata.js (counts, flags, audit metadata)
└── assets/
    └── figures/
        ├── saat/          (3 cropped scans: 7.27, 8.13, 8.18)
        └── comp/          (25 figures cropped from the compilation PDF)
```

The original PDFs, DOCX files, `ch21/`–`ch25/`, `Compilitaion/`, `SAAT/` and `old quizzes/` folders are **not modified** and are not required at runtime.

---

## Content provenance

### Learn — 10 presentation PDFs

Every presentation in `ch21/`–`ch25/` was read in full, then reduced to a short exam-focused summary (v1.1 redesign). The lessons do **not** copy slides or long paragraphs: each block teaches one main idea using only the types Main Idea, Important Definition(s), Formula, Short Example, Remember, Exam Tip and small Comparison Table.

| Lesson | Source PDF | Blocks |
|---|---|---:|
| 21-1 Measuring Electric Fields | `ch21/Ch21_Section1_Measuring_Electric_Fields.pdf` | 8 |
| 21-2 Applications of Electric Fields | `ch21/Ch21_Section2_Applications_of_Electric_Fields.pdf` | 7 |
| 22-1 Current and Circuits | `ch22/Ch22_Section1_Current_and_Circuits.pdf` | 7 |
| 22-2 Using Electrical Energy | `ch22/Ch22_Section2_Using_Electrical_Energy.pdf` | 9 |
| 23-1 Simple Circuits | `ch23/Ch23_Section1_Simple_Circuits.pdf` | 9 |
| 23-2 Applications of Circuits | `ch23/Ch23_Section2_Applications_of_Circuits.pdf` | 7 |
| 24-1 Understanding Magnetism | `ch24/Ch24_Section1_Understanding_Magnetism.pdf` | 8 |
| 24-2 Applying Magnetic Forces | `ch24/Ch24_Section2_Applying_Magnetic_Forces.pdf` | 9 |
| 25-1 Inducing Currents | `ch25/Ch25_Section1_Inducing_Currents.pdf` | 8 |
| 25-2 Applications of Induced Currents | `ch25/Ch25_Section2_Applications_of_Induced_Currents.pdf` | 7 |
| | **Total** | **79** |

- Block types used: 28 Main Idea, 1 Important Definitions (3 terms), 18 Formula blocks containing 28 formula cards, 13 Short Examples, 2 Remember, 7 small Comparison Tables, 10 Exam Tips.
- Formula cards keep what the formula calculates, symbol meanings, units and when to use it.
- The **30 lesson-check MCQs are unchanged** from v1.0, so saved lesson answers and scores stay valid. A lesson is complete only after the student reaches the end of the blocks **and** answers all three lesson-check questions.

### SAAT Questions — `SAAT/saat.pdf`

- The PDF is a **scanned image document** (no text layer). All 15 pages were read visually at high resolution.
- Requested range: **7.21 through 8.29**. Exact sequence present: **7.21–7.102 (82 questions)** then **8.1–8.29 (29 questions)** = **111 questions**, no gaps.
- Out-of-range items in the same PDF and why they are excluded: Chapter 7 “Try It” questions 7.1–7.6 (separate numbering, before/outside the range) and Chapter 8 questions 8.30–8.34 (after 8.29).
- **47 calculation** questions and **64 conceptual** questions.
- Calculation questions: the original question is shown first, then a step-by-step solution, then a **new practice version** with changed numbers and recalculated choices. Every calculation variation is self-contained (figures with old numbers are hidden in the variation).
- Conceptual questions: the practice step repeats the **exact original** question and choices.
- Original wording, choices, order, numbering and units are preserved. Images for 7.27, 8.13 and 8.18 are cropped from the SAAT PDF; the remaining SAAT diagrams are redrawn as local SVGs with the same meaning.
- **Source notes (4, non-blocking):**
  - `7.76`, `7.77`, `7.78` — the printed SAAT solutions contain a unit typo (Ω/V where A or Ω belongs). The numeric answer choices are correct and kept.
  - `7.84` — wording typo (“measure the resistor in is”) is preserved; intended meaning is “measure resistance” (Ohmometer).
  - Each is flagged in the app with a “Source note” box; none changes the original question.

### Compilation — `Compilitaion/compilitaion.pdf`

- Text, 105 questions, answer key and **25 embedded figures** were extracted from the 25-page PDF.
- All **105 questions** are included in order: 4 units, 17 modules (21 + 25 + 29 + 30 questions).
- Wording, choices and numbers are unchanged. The 25 figure questions use cropped original figures.
- The answer key in the PDF was verified for all 105 questions; every key letter matches the physics and the app’s answer index.
- Note: the compilation contents label says “Questions 8.1 to 8.29 · 30 questions” for Unit 4; the bank actually has 30 questions (numbered 76–105). All 30 are included, consistent with the PDF’s own total of 105.

### Old Quizzes — `old quizzes/`

| Category | Source file(s) | Raw entries | Duplicates removed | Unique kept |
|---|---|---:|---:|---:|
| Chapter 23 Electricity | `Electricity_Ch23_Test_Model_A.docx`, `Electricity_Ch23_Test_Model_B.docx` | 84 | 42 | 42 |
| General Electricity | `Electricity_MCQ_Quiz.docx` | 20 | 0 | 20 |
| Chapter 24 Magnetic Fields | `Magnetic_Fields_Ch24_Quiz.docx`, `Magnetic_Fields_Ch24_Quiz_Model_B.docx` | 40 | 20 | 20 |
| **Total** | **5 files** | **144** | **62** | **82** |

- Model A and Model B in each pair contain the **same questions** in a different order with reordered choices (verified question-by-question: 42/42 and 20/20 stems matched). Only one copy of each question is kept; the displayed wording and choice order come from Model A. Both source filenames are shown for traceability.
- General Electricity is a separate single-file quiz; all 20 of its questions are kept. Some repeat concepts from the Chapter 23 test in different wording, which is noted on the Old Quizzes page.
- The DOCX files contained **no answer key**. Every one of the 82 answers was solved and verified; explanations and hints were written for each. No question wording, number or choice was changed. Bonus questions are preserved as **Bonus 1** and **Bonus 2** (items 41–42 of the Chapter 23 set).

---

## Progress, scoring and analytics

Stored in `localStorage` (`physicsFinalPrep.v1`):

- Completed lessons and each lesson-check answer (selected, correct, explanation).
- Lesson scores and best score.
- SAAT: original studied, stage, practice selection/result.
- Compilation: status, attempts, hint shown, timestamps.
- Old quizzes: same as compilation, per question.
- Current SAAT question, current compilation question, current question per old quiz category.
- Last visited route and last study route.
- Recent activity (latest 14 events).
- Exam target timestamp.
- **v1.1 additions (same storage key, old progress preserved):** `mistakes` (per-question wrong count, correct retry count, last wrong answer, retry history, snapshot and explanation), `exam` (`active` attempt, `history`, seen counts, recent keys) and `studyPlan` (`day1Date`, manual checklist state, carried-over task IDs). Existing saves are upgraded in place; old wrong attempts are backfilled into Mistake Review once via `mistakeBackfillDone`.

**Overall completion** uses real available content and no double counting:

```
308 study units = 10 lessons + 111 SAAT questions + 105 compilation questions + 82 old-quiz questions
overall %       = completed units ÷ 308 × 100 (rounded)
```

- A **lesson** unit completes when the end of blocks is reached and all 3 lesson-check questions are answered.
- A **SAAT** unit completes when the original has been studied (Step 1→2) and its practice question is answered once (Step 3). “Original studied” and “practice completed” are also shown separately.
- A **compilation / old quiz** unit completes once finalized (`correct_first`, `correct_second`, `incorrect` or `skipped`). It is never counted again regardless of attempts.
- **First-attempt accuracy** = first attempts correct ÷ all first attempts (lesson checks, SAAT practice, compilation, old quizzes). A first-attempt mistake is any of these answered incorrectly on the first try.
- **Final accuracy** = finalized questions with final outcome correct ÷ all finalized questions. A second-attempt recovery counts as eventually correct, but its first attempt remains a first-attempt mistake.
- **Hints needed** counts compilation and old-quiz questions where a hint was shown after a first incorrect answer.
- **Chapter performance** and **weakest topics** use final accuracy on completed outcomes. Only chapters/topics below 100% are listed as weak; chapters/topics with no completed questions are excluded rather than treated as 0%.
- The dashboard **Recent study activity** is populated only by real events (lesson completion, SAAT study/practice, quiz answers).

### Reset Progress

- Available from the sidebar and the bottom of **My Progress**.
- A confirmation modal explains exactly what will be cleared; cancellation changes nothing.
- Confirming clears all app progress, activity and exam-target settings from `localStorage`; it never touches the original PDFs or DOCX files.

### Exam countdown

- On first use the target is set to **2 days from first visit**.
- The countdown appears on the dashboard, topbar and sidebar.
- **My Progress → Exam countdown** lets you set a real exam date/time; the value is saved and every countdown updates.

---

## Two-attempt rules (Compilation and Old Quizzes)

1. **First attempt correct** → question is finalized correct, green highlight, explanation, Next enabled.
2. **First attempt incorrect** → first attempt recorded wrong, the chosen answer is marked “1st attempt · wrong”, a question-specific hint appears, **the correct answer is not revealed**, and one second attempt is enabled. Next stays disabled.
3. **Second attempt correct** → finalized as **eventually correct**; first attempt remains a mistake, explanation shown, Next enabled.
4. **Second attempt incorrect** → finalized **incorrect**; correct answer highlighted and explained, Next enabled.
5. **Skip** → available only after a first incorrect answer. It requires an explicit confirmation modal and immediately finalizes the question as **skipped / incorrect** with the answer revealed. Without submitting a second attempt or explicitly skipping, you cannot advance to the next question through the quiz controls.
6. Hints appear once per question and the hint-used flag is saved.
7. **Mistake Review link:** every incorrect submission in Compilation and Old Quizzes (first wrong, second wrong) is collected automatically; a second-attempt recovery marks the saved mistake as recovered without deleting it. Wrong lesson-check answers and wrong SAAT practice answers are collected the same way.

---

## Mistake Review (v1.1)

- **Automatic collection from every section:** Learn lesson checks, SAAT practice, Compilation, Old Quizzes and Final Exam Simulator (including unanswered exam questions).
- **Saved per mistake:** canonical key, question, choices, correct answer, last wrong answer, chapter, source label, explanation, figure reference, wrong count, correct-retry count, last result and full retry history.
- **Never auto-deleted:** a correct retry increases “Recovered” and sets the last result to correct, but the item stays in Mistake Review for another check. Missing it again increases its wrong count and moves it up.
- **Priority order:** highest wrong count first → questions whose last result was wrong → most recent mistakes. “Repeated” means missed 2 or more times.
- **Retry modes:** “Retry priority queue” works through mistakes in priority order; “Retry this question” retries a single item. Each retry gives immediate feedback, the correct answer and the explanation.
- **Filters:** All, Repeated (2+ wrong), Needs retry, Last retry correct.
- **Legacy progress:** on first launch after the update, wrong attempts already saved in v1.0 progress are migrated once into Mistake Review (no double counting on later reloads).

---

## Final Exam Simulator (v1.1)

| Mode | Questions | Per chapter | Time limit |
|---|---:|---:|---:|
| **Full Exam** | 40 | 8 (Ch 21–25) | 60 minutes |
| **Short Practice** | 20 | 4 (Ch 21–25) | 30 minutes |

- **Verified pool:** 375 entries across all five chapters — 30 Learn checks, 111 SAAT originals, 47 verified SAAT new-number practice variants, 105 Compilation questions and 82 unique Old Quiz questions; 365 globally unique normalized stems. Each chapter has far more within-chapter unique stems than the 8 required (Ch 21: 82, Ch 22: 96, Ch 23: 91, Ch 24: 58, Ch 25: 42). A few stems appear in more than one chapter through the Old Quiz sources; the sampler still removes all duplicate keys and stems globally within every exam.
- **No duplicates inside an exam:** selection checks both canonical question keys and normalized question stems. Source categories are round-robined within each chapter (random start order), preferring questions not in the previous exam and least-seen questions; final question order is shuffled.
- **Exam rules:** one question at a time with a navigator; selecting an option saves immediately; the timer is based on `expiresAt` so it survives refresh/leaving; **no correctness, correct answer or explanation is revealed until submission**; submitting with unanswered questions requires confirmation.
- **Results:** score, percentage, accuracy on answered, time used, chapter performance, and every incorrect/unanswered question with your answer, the correct choice and an explanation. Last 25 attempts are saved in exam history with review links.
- **Mistake Review integration:** every incorrect or unanswered exam question is added to Mistake Review automatically; a correct exam answer only updates an existing mistake’s retry count.
- **Timer expiry:** an expired active attempt is submitted automatically (with `autoSubmitted: true`) when the exam page/overview is opened, or immediately when the timer reaches zero on screen.
- **Discard:** an active attempt can be discarded with confirmation; discarded attempts are not saved to history and do not add mistakes.

---

## My 2-Day Study Plan (v1.1)

- **Day 1 — Today: Learning (11 tasks):** all 10 short lessons + 3-question checks, then “Start the SAAT questions” (completed once at least one SAAT original is studied).
- **Day 2 — Tomorrow: Practice (8 base tasks):** Finish SAAT → Complete Compilation → Complete Old Quizzes → Review mistakes → Revisit weak chapters (every chapter at 80%+ final accuracy with completed questions) → Take the Final Exam Simulator → Review incorrect answers (all questions missed in the latest exam retried correctly after it; auto-satisfied if that exam was perfect) → Revise important formulas (the only manual checkbox; opens the Formula Sheet).
- **Estimated durations:** lessons 10 min each, Start SAAT 20 min, Finish SAAT 75 min, Compilation 65 min, Old Quizzes 45 min, Review mistakes 25 min, Weak chapters 20 min, Exam 60 min, Review exam misses 15 min, Formulas 20 min. Day 1 = 2h; Day 2 base = 5h 25m.
- **Auto-updating:** every task except formula revision reads real progress/exam/mistake data; tasks can revert to incomplete if a condition regresses (for example a new exam miss).
- **Redistribute unfinished Day 1 work:** a “Move unfinished Day 1 tasks to Day 2” button immediately copies unfinished Day 1 tasks into a “Carried over from Day 1” block on Day 2. They are **never marked complete**, keep their links, add their time to Day 2’s workload, and remain counted once in the overall plan. On the next calendar day after Day 1, unfinished Day 1 tasks are carried automatically. A “Return carried tasks to Day 1” button undoes the redistribution.
- **Formula Sheet (`#/formulas`):** all 28 formula cards from the lessons in one revision page, with a manual “Mark formulas as revised” button linked to the study-plan task.

---

## Dashboard — Continue Your Preparation (v1.1)

The dashboard adds a data-driven priority panel:

- **Most important unfinished task + Continue button:** active exam → incomplete lesson (next lesson) → next SAAT question → next Compilation question → next incomplete Old Quiz → repeated mistakes (priority retry) → other saved mistakes → first timed exam → weakest chapter → review cycle. The Continue button opens the exact unfinished route.
- **Six live status cards:** incomplete lessons, remaining SAAT questions, remaining Compilation questions, remaining Old Quiz questions, repeated mistakes, and weakest chapters — each with real counts, next incomplete item and a direct link.

---

## Verification performed

- All original 314 routes plus the new v1.1 routes (320-route audit: dashboard, Learn, all 10 lessons, all 111 SAAT, all 105 Compilation, all 82 Old Quizzes, Mistake Review, retry, Exam Simulator, study plan, Formula Sheet, progress) rendered in a headless Chromium browser via `file://`: **0 failures, 0 console errors, 0 page errors, 0 broken images**.
- All **111 SAAT flows** driven through Steps 2→4: **0 failures**.
- Full end-to-end run in a fresh browser profile: all 10 lessons, all 111 SAAT questions, all 105 compilation questions and all 82 old-quiz questions completed through the UI → **overall 308/308 units, 328/328 correct, 100%**, no errors.
- Two-attempt states (first wrong + hint, second correct, second wrong, explicit skip) exercised through the UI.
- Reset modal cancel/confirm verified; progress persistence across reloads verified.
- Mobile (390 px) overflow check on all page types: no horizontal overflow.
- Data validations: all question/choice counts, unique IDs, answer indexes, practice variations and figure references checked.
- Compilation normalized text/answer comparison: 105/105 stems and choice sets match the extracted PDF; 105/105 answer letters match the extracted key.
- Old quizzes normalized text comparison: 42/42, 20/20 and 20/20 stems and choice sets match the source DOCX files; Model A/B duplicate matching confirmed 42/42 and 20/20.
- **v1.1:** full end-to-end run through the UI in a fresh profile with the redesigned lessons and new features: all 10 lessons, 111 SAAT, 105 Compilation, 82 Old Quizzes, a perfect Short Practice exam (20/20), and a manual formulas check reached **2-Day Study Plan 19/19 (100%)**, **overall 308/308 units**, no console/page errors.
- **v1.1:** 80 sampled exam generations (40 Full + 40 Short) validated exact totals, 8/4 questions per chapter, and zero duplicate keys or stems within an exam.
- **v1.1:** Short Practice exam flow tested end-to-end (a 95% run and unanswered/expired 0% runs): answer hiding during the exam, selection persistence across refresh, timer countdown, confirm-on-submit, result review, exam history, and automatic mistake collection.
- **v1.1:** Full Exam 40-question/60-minute configuration verified; leaving 28 unanswered and 4 wrong added all 32 items to Mistake Review; retrying all 32 in the priority queue correctly kept all 32 saved with wrong counts intact and completed both “Review mistakes” and “Review incorrect answers” study-plan tasks.
- **v1.1:** active-exam discard, cancel/confirm on unanswered submit, auto-submit on timer expiry, and active-exam resume banner tested.
- **v1.1:** Mistake Review filters, priority ordering, single retry, queue retry, wrong/correct retry updates and non-deletion verified.
- **v1.1:** legacy v1.0 localStorage state migrated once — 5 old wrong questions backfilled (6 wrong attempts), existing lesson progress and activity preserved, reload did not double-count.
- **v1.1:** Study Plan manual carry-over, undo, automatic carry when Day 1 date has passed, formulas checkbox (both from plan and formula sheet) and plan auto-update verified.
- **v1.1:** New pages checked for horizontal overflow at 390 px, 768 px and 1024 px; mobile drawer shows all nine nav items; no console errors.

See **`CONTENT_AUDIT.md`** for the complete audit report.

---

## Design and technical notes

- Palette: `#0B0F19` background, `#111827` secondary, `#171F2E` cards, `#263247` borders, `#6366F1` primary, `#38BDF8` secondary, `#22C55E` success, `#EF4444` error, `#F8FAFC` text, `#94A3B8` secondary text.
- System fonts only (Segoe UI / system UI) and serif math for formula displays; no external font loading.
- SVG icons are inline and local. Figures are local inline SVGs or local PNG crops. Nothing is fetched from the internet.
- Hash routing (`#/dashboard`, `#/learn/21-1`, `#/saat/7.21`, `#/compilation/q/4`, `#/quizzes/ch23/q/1`, `#/mistakes`, `#/mistakes/retry`, `#/exam`, `#/exam/take`, `#/exam/results/<id>`, `#/study-plan`, `#/formulas`, `#/progress`) keeps the last section in the URL and supports refresh/back.
- Responsive rules are in `css/responsive.css`; below 960 px the sidebar becomes an off-canvas drawer with overlay, Escape-to-close and focus-friendly controls.
- `prefers-reduced-motion` is respected.
- Keyboard: all interactive controls are real buttons/links; focus-visible outlines are defined; the confirmation modal traps Tab and closes on Escape.

---

## Credits

All physics content, questions and figures come from the provided course materials. Original files remain untouched in their original folders.
