# Grade 12 Mathematics — Final Exam Preparation Platform

A complete, offline-capable study platform for the supplied Grade 12 Mathematics final-exam materials (Chapters 4, 5 and 7). It contains a verified rule reference, every original previous assessment, all 63 SAAT questions, two full final-exam simulators, a persistent Mistakes Review, printable solved/unsolved papers and real progress tracking.

**No server, build step, package manager or internet connection is required.**

---

## 1. How to launch

1. Open this folder in File Explorer (Windows), Finder (macOS) or your file manager (Linux).
2. Double-click **`index.html`**.
3. Use any current browser: Chrome, Edge, Firefox or Safari (desktop, tablet or phone).

The app runs from `file://` directly. All libraries (KaTeX and its fonts), styles, data and diagrams are bundled locally. Nothing is sent anywhere.

- **Progress** is saved in this browser’s `localStorage` under `g12-math-final-prep-v1`.
- **Download Unsolved Exam** and **Download Solved Exam** open a print-ready preview and trigger the browser’s native print dialog. Choose **Save as PDF** (or a printer) from that dialog. If your browser blocks the automatic dialog, click **Print / Save as PDF** in the preview or press `Ctrl+P` / `Cmd+P`.
- **Reset progress** is at the bottom of the sidebar and always requires confirmation. It clears learning, tests, mistakes and exam history while keeping your light/dark preference.
- **Light / dark mode** is the moon/sun button in the top bar. On phones and narrow tablets, navigation is in the menu button.

---

## 2. What is included

| Area | Contents |
|---|---|
| **Dashboard** | Real weighted overall preparation, questions solved, accuracy, outstanding mistakes, final-exam attempts, completed counts, three chapter cards (Learning / Quiz / SAAT / Test) and a Continue Studying action to the latest unfinished activity. |
| **Learn** | 34 rule cards across Chapters 4, 5 and 7, grouped by topic. Each card has formula, explanation, when to use it, conditions, short example, common mistake, source type and source references. Search, chapter/status filters, bookmark, mark understood, open a rule, and Previous/Next rule navigation. |
| **Learn Quizzes** | The five original assessments from `All AssessG12.pdf`. Learn mode reveals the answer, complete steps, reasoning and rules after each submission. Written-response questions are self-marked against the model solution. |
| **Learn SAAT** | Both original SAAT collections — Chapter 4 & 5 (35 questions, four sections) and Chapter 7 (28 questions, three sections). Submit first; then see the answer, solution and rules. |
| **Test Quizzes** | Independent mode for the same five assessments. First wrong answer gives a relevant hint and concept without revealing the answer. Second wrong answer reveals the full solution and records the question in Mistakes Review. Correct on the second try is counted correct after hint and is **not** a mistake. |
| **Test SAAT** | Independent mode for both SAAT collections with the same two-attempt rule. |
| **Mistakes Review** | Every question missed after two attempts (tests, retries and incorrect answered exam questions). Filter by chapter, source, topic and sort by date, failed attempts, chapter or source. Retry one, all, by chapter, by source or the filtered queue. Resolved mistakes remain in history; resolving never deletes history. |
| **Final Exam Simulator** | **Model 1** is the teacher’s original 32-question exam. **Model 2** is a clearly labelled 34-question predicted teacher-style practice paper. Both are timed, navigable, flaggable, auto-saving and auto-submitting at zero. Separate attempt histories, section/chapter breakdowns and detailed reviews. |

### Question inventory (209 verified items)

| Source | Collection | Items |
|---|---|---:|
| `quizzes/All AssessG12.pdf` p. 6 | Chapter 4 Quiz (Lessons 1, 2 & 3; Quiz No. 4) | 11 (8 MC + 2 written + bonus) |
| `quizzes/All AssessG12.pdf` pp. 8–9 | Chapter 4 Test (Test No. 5) | 22 (20 MC + 2 bonus) |
| `quizzes/All AssessG12.pdf` p. 7 | Chapter 5 Quiz (Lessons 1, 2 & 3; Quiz No. 5) | 11 (6 MC + 4 written + bonus) |
| `quizzes/All AssessG12.pdf` pp. 1–2 | Chapter 5 Test (Test No. 7) | 15 (10 MC + Q11–14 + bonus) |
| `quizzes/All AssessG12.pdf` pp. 4–5 | Chapter 7 Test (Test No. 7, Conic Sections) | 21 (20 MC + bonus) |
| `saat/Chapter 4&5 Trig.pdf` | Chapter 4 & 5 SAAT (Sections 1–4) | 35 (10 + 6 + 10 + 9) |
| `saat/Chapter7 Conic.pdf` | Chapter 7 SAAT (Sections 12–14) | 28 (9 + 10 + 9) |
| `final-model1/finalteacher.pdf` | Final Exam Model 1 — teacher’s original | 32 |
| Predicted from all sources | Final Exam Model 2 — practice prediction (**not official**) | 34 |
| **Total** | | **209** |

Fifteen original diagrams were extracted as image crops directly from the PDF pages: 10 from `All AssessG12.pdf` (four in the Chapter 4 Quiz, six in the Chapter 4 Test) and five from `Chapter 4&5 Trig.pdf` (Section 2). They are listed in [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md). `finalteacher.pdf`, `Chapter7 Conic.pdf` and the remaining SAAT questions have no question diagrams in the source.

---

## 3. Important source findings (read before comparing with the request list)

1. **`All AssessG12.pdf` is a five-assessment packet, not nine separate papers.** It contains one Chapter 4 quiz covering Lessons 1, 2 and 3 together, one Chapter 5 quiz covering Lessons 1, 2 and 3 together, the Chapter 4 Test, the Chapter 5 Test and the Chapter 7 Test. No separate Lesson 1 / Lesson 2 / Lesson 3 papers exist. I preserved the five actual originals and did not fabricate separate lesson quizzes. The UI explains this on the selection pages.
2. **Only the SAAT PDFs contain printed answers and solutions.** Every SAAT key was checked against the printed answer pages (63 of 63 match). `All AssessG12.pdf` and `finalteacher.pdf` have no answer key; all keys, hints and solutions for those were independently solved and verified for this platform. The app never calls them teacher-provided keys.
3. **`finalteacher.pdf` labels its conic material “Chapters 4, 5 & 6”.** The platform groups that conic content as Chapter 7 to match the other sources; the source cover wording is noted on Model 1 and in the audit.
4. **Model 1’s “Open-Ended Problems” are multiple choice in the source.** They were preserved exactly that way; they were not converted into free-response questions.
5. **Model 2 is a practice prediction, not an official paper.** It matches the requested structure exactly — 10 Multiple Choice, 8 Complete the Sentence, 6 True/False, 8 Open-Ended, 2 Bonus (34 total). It uses the leaked vertex/focus True/False clue (answer: False) and a conic-classification Open-Ended task that requires completing the square and explaining the classification.
6. **Uncertainties and minor misprints** (Chapter 4 Quiz Q4 sign ambiguity, Chapter 5 Quiz Q3 absolute-value nuance, “Hypresents.” misprint in Chapter 7 Test Q4, a misprinted `mLN` in SAAT Section 2 Q4, approximation choices, etc.) are documented in [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) and, where relevant, inside the solution panel itself.

---

## 4. Exact behaviour of the main systems

### Learning mode (Learn Quizzes / Learn SAAT)
- Select or type an answer, then **Submit answer**. Before submission no answer or solution is shown; an optional **Show hint** button is available and its use is stored.
- After submission: correct answer, your answer, step-by-step solution, why it is correct, rules used, source reference. Then **Next question** until the summary.
- **Written-response / proof / explanation questions** cannot be graded reliably by an exact checker. After you submit your work, the model solution appears and you self-mark honestly (“I got it right” / “I need to review this”). Self-marking is recorded in results and can be reviewed.
- Summary: questions completed, correct, incorrect, final accuracy, hints/time, review of all solutions, restart.
- Active index, submitted answers, drafts, hint flags and self-marks survive refresh.

### Independent test mode (Test Quizzes / Test SAAT)
For automatically graded questions:
1. Correct on attempt 1 → **correct on first attempt**; no mistake.
2. Wrong on attempt 1 → relevant hint plus concept/rule names; answer is **not** revealed; question is **not** recorded yet.
3. Correct on attempt 2 → **correct after hint**; counted correct; **not** recorded as a mistake.
4. Wrong on attempt 2 → **incorrect**; correct answer and full solution revealed; recorded in Mistakes Review.

Written-response questions use the same honest self-marking described above; self-marked correct counts on first attempt, self-marked incorrect is recorded in Mistakes Review. Results show total, first-attempt correct, correct after hint, incorrect after two attempts, final accuracy, time taken and a full review.

### Mistakes Review
- A question is recorded when it is answered incorrectly on the second attempt in a test, self-marked incorrect in a written-response test question, answered incorrectly (but not left blank) in a final exam, or failed again in a retry.
- Each record keeps the question, original choices/diagram, correct answer, full solution, rules, all recorded attempts, chapter, source, topic, dates, failed-attempt count and resolved status.
- Retrying uses the same two-attempt hint rule. A correct answer on either attempt resolves the mistake. Failed retries leave it unresolved and increment failed attempts. History is never deleted on resolution.

### Final Exam Simulator
- Model 1: 32 questions, 4 sections, 1 mark each, **60-minute** practice countdown.
- Model 2: 34 questions, 5 sections, 1 mark each, **75-minute** practice countdown. Open-Ended questions auto-grade their final answer boxes (classification, center, values, equation, etc.); the written reasoning textarea is saved and shown beside the model solution but is **not auto-graded**.
- Answers and solutions are hidden during the exam. Navigate by Previous/Next or the question navigator; flag/unflag; clear an answer; all answers, flags, current question and the timer survive leaving or refreshing. The countdown uses a stored end time, so it keeps running while away.
- Submitting asks for confirmation and shows answered, unanswered, flagged and remaining time. If time reaches zero, the exam submits automatically.
- Scoring is 1 mark per fully correct question. An **unanswered** question scores zero and is **not** recorded as a mistake; an answered question that is incorrect is recorded in Mistakes Review.
- Results: score/percentage, correct/incorrect/unanswered, time used, section breakdown, chapter breakdown, filterable/expandable review of every question with your answer, correct answer, full steps and rules. Each attempt is stored separately for its model.
- Reattempting starts a fresh active attempt; earlier attempts remain in that model’s history with “View results” links.

### Printable papers
Every assessment, both SAAT collections and both exam models have **Download Unsolved Exam** and **Download Solved Exam**:
- Unsolved: header, source/provenance, instructions, name/date lines, all questions in original order, choices, preserved diagrams, answer lines/workspaces. Model 2 carries a bold “practice prediction — not official” banner.
- Solved: all questions, correct choices marked, correct answers, full step-by-step solutions, brief “why”, and rules used. Solved papers state their answer-key provenance (printed in SAAT vs independently verified vs predicted).
- The preview opens in a modal iframe and calls the iframe document’s `window.print()`; the iframe keeps KaTeX fonts and diagrams intact. PDFs were rendered from this pipeline during QA.

---

## 5. Progress calculations (no fake percentages)

**Overall preparation** uses fixed weights and real saved activity:

| Component | Weight | Rule |
|---|---:|---|
| Rule mastery | 20% | rules marked understood ÷ 34 |
| Learn Quizzes | 15% | unique assessments with at least one completed learning attempt ÷ 5 |
| Learn SAAT | 10% | SAAT collections with at least one completed learning attempt ÷ 2 |
| Test Quizzes | 20% | unique assessments with at least one submitted test ÷ 5 |
| Test SAAT | 10% | SAAT collections with at least one submitted test ÷ 2 |
| Final exam models attempted | 25% | models with at least one submitted exam ÷ 2 |

- **Chapter card overall** averages the available components among Learning, Quiz, SAAT and Test. Chapter 7 has no standalone source quiz, so its Quiz row says “No standalone quiz in the source” and is excluded from its overall rather than counted as 0.
- **Questions solved** = unique question keys with at least one graded answer across learning, tests, mistakes retries and exams (maximum 209). Unanswered exam questions do not count.
- **Accuracy** = correct graded answers ÷ all graded answer outcomes recorded on this device. Retakes and retries add outcomes, so accuracy reflects all work, not just the latest attempt.
- **Outstanding mistakes** = recorded mistakes not yet resolved; resolved items stay in history.
- **Continue Studying** prefers the most recently touched unfinished activity (learning session, test, retry session or active exam). If nothing is unfinished, it recommends the next incomplete stage, then unresolved mistakes, then exam review.

---

## 6. Project structure

```
Math/
├── index.html                  Single-page shell, local KaTeX, script order
├── README.md
├── docs/
│   ├── CONTENT_AUDIT.md        Source-by-source inventory, diagram register, key verification, Model 2 mapping, uncertainties
│   └── QA_REPORT.md            What was tested and the observed results
├── css/
│   ├── style.css               Variables, light/dark themes, base type, buttons, tags, progress
│   ├── layout.css              Sidebar, topbar, page frames, grid layouts
│   ├── components.css          Dashboard, rule cards, Mistakes Review, notices, modals
│   ├── quiz.css                Question/session UI, solutions, summaries, exam UI, results
│   └── responsive.css          Drawer, tablet/mobile layouts, mobile exam/results adjustments
├── js/
│   ├── core.js                 App namespace, icons, KaTeX rich text, modal/toast
│   ├── math.js                 Safe expression parser, unit handling, equivalence and grading
│   ├── storage.js              Versioned localStorage state and reset
│   ├── catalog.js              Question/collection/rule lookup index
│   ├── progress.js             Dashboard/chapter/continue calculations
│   ├── solutions.js            Shared question, answer-area and solution rendering
│   ├── downloads.js            Printable paper generator and print-preview modal
│   ├── learn.js                Rule list, search/filter, bookmarks and rule detail
│   ├── quiz-engine.js          Learning-mode engine (Learn Quizzes, Learn SAAT)
│   ├── test-engine.js          Independent test engine (tests, SAAT, shared retry engine)
│   ├── mistakes.js             Mistake ledger, filters, resolution, retry config/summary
│   ├── exam-engine.js          Simulator hub, timed exam shell, scoring, results, histories
│   ├── navigation.js           Drawer, theme, reset, hash router
│   └── app.js                  Dashboard and route table
├── data/
│   ├── rules.js                34 rule cards (24 explicit, 10 applied in source)
│   ├── quizzes.js              Five original assessments (80 items)
│   ├── saat45.js               Chapter 4 & 5 SAAT (35 questions)
│   ├── saat7.js                Chapter 7 SAAT (28 questions)
│   ├── final-model1.js         Teacher's original exam (32 questions)
│   └── final-model2.js         Predicted exam (34 questions, full provenance per item)
├── assets/diagrams/            15 original diagram crops (PNG)
├── vendor/katex/               KaTeX 0.16.11 (JS, CSS, 60 font files, MIT license)
├── final-model1/               Source PDF (untouched)
├── quizzes/                    Source PDF (untouched)
└── saat/                       Source PDFs (untouched)
```

Why classic scripts instead of ES modules? Browsers block module imports under `file://` in some configurations. Classic scripts with a single `App` namespace work when `index.html` is opened directly, with no build step.

Why is there no `exam-generator.js`? Model 2 is a fixed, reviewed, source-mapped 34-question paper stored in `data/final-model2.js`. Generating exam questions randomly at runtime would conflict with the requirement that every question be verified, source-grounded and stable. The provenance fields (`origin`, `basedOn`, `ruleIds`, `steps`, `why`) carry the generation intelligence.

Why localStorage rather than IndexedDB? The complete state (answers, attempts, mistake history, settings) is small JSON — typically a few tens of kilobytes — and is read synchronously at boot. `localStorage` is the appropriate browser store here; IndexedDB would add asynchronous complexity without a benefit. If storage is unavailable or full, the app shows an error toast instead of silently pretending to save.

---

## 7. Answer checking

`js/math.js` uses a small safe parser — not `eval` — supporting `+ − × ÷ ^`, parentheses, implicit multiplication (`2pi`, `2sqrt(3)`), `sqrt`, `sin/cos/tan`, `pi`, `π`, `√`, `−`, superscripts `²`/`³`, common LaTeX forms (`\frac`, `\sqrt`, `\pi`, `\text{...}`) and trailing units (`cm`, `cm²`, `units`, `°`, etc.).

- Numeric answers compare by value with a small tolerance, so `8π/3`, `\frac{8\pi}{3}` and `8.38` are equivalent.
- Multi-value answers compare as an unordered set, so `π/3, 2π/3` and `2π/3 or π/3` both work.
- Points accept `(2,-1)`, `2,-1` and `(x, y) = (2, -1)`.
- Equations normalize spacing, Unicode superscripts and `*`; accepted equivalent arrangements are listed per field.
- Words ignore case/outer punctuation; expression answers accept listed equivalent forms (e.g. `sin x`, `sinx`, `sin(x)`).

Written reasoning is never faked as auto-graded: proof/explanation questions are self-marked, and Model 2’s Open-Ended reasoning is saved for review while the answer boxes determine the score.

---

## 8. QA summary

Full detail is in [`docs/QA_REPORT.md`](docs/QA_REPORT.md). Highlights:

- All 209 questions are unique; 15/15 diagram references resolve and load.
- 3,364 TeX snippets in data render with local KaTeX and zero parse errors.
- All 63 SAAT keys match the printed answer pages; automated grading tests cover all auto-graded accepted answers and equivalences.
- End-to-end browser runs completed **every Learning collection and every Test collection** (100% correct walkthrough), marked all 34 rules, and completed both final exams (32/32 on Model 1; 34/34 on Model 2 in a clean full run; the mixed-wrong Model 2 run scored 31/34 exactly as predicted, recorded 2 mistakes and left 1 unanswered unrecorded).
- Tested first-wrong hint/no-reveal/no-mistake, second-wrong reveal/mistake, second-attempt correct counted as correct, self-marked written work, Mistakes Review filtering/retry/resolution/history, exam reload persistence, flagging, submission confirmation, auto-submit at zero, results filters and separate histories.
- Tested printable HTML generation for all 9 papers × 2 versions, iframe preview loading with local KaTeX and images, and actual PDF output via print CSS.
- Responsive checks at 1440 px, 820 px class tablet rules and 390 px phone viewport: no page-level horizontal overflow; math display blocks scroll inside their own containers; drawer, mobile question navigation and mobile exam inputs were exercised.
- Dark mode, theme persistence, reset confirmation, reset clearing progress while keeping theme, and no console/page errors in tested flows.

---

## 9. Known limitations and intentional choices

- Progress is per browser profile/device; there is no account or sync. Clearing site data or using a private window removes it.
- The source does not provide standalone lesson quizzes; combined quizzes are the faithful representation.
- `finalteacher.pdf` and `All AssessG12.pdf` have no official keys; all such keys are independent and flagged as independently verified.
- Written-response questions rely on honest self-marking. Model 2’s written reasoning is not auto-graded.
- Model 2 is a prediction for practice only — not an official paper, leaked paper or guarantee.
- Printed layout depends on browser print-to-PDF support; the app supplies print CSS and A4 guidance, but exact page breaks differ slightly between browsers. Solved SAAT papers can be long (17 pages in the checked Chromium print).
- Some source items contain typos or imprecise wording (documented in the audit); the platform preserves the mathematics and flags the ambiguity rather than silently changing it.

---

## 10. Third-party components

- **KaTeX 0.16.11** — bundled locally under `vendor/katex/` with its MIT license (`vendor/katex/LICENSE`). No runtime CDN is needed.
- Fonts are system fonts; no external font requests.

The source PDFs remain untouched in `final-model1/`, `quizzes/` and `saat/`.
