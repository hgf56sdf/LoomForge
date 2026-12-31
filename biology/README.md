# BioFinal — Biology Final Exam Studio

A complete, offline Biology Final Exam preparation website built with **only HTML5, CSS3 and vanilla JavaScript**. There is no backend, server, build step, framework, package install, or internet connection requirement.

It contains **359 original questions** transcribed from the two source PDFs in this folder:

| Resource | Section 3 | Section 4 | Section 5 | Total |
|---|---:|---:|---:|---:|
| **Zama** — *Zama SAAT – Biology* | 55 (41 solved + 14 Try It?) | 96 (77 solved + 19 Try It?) | 77 (60 solved + 17 Try It?) | **228** |
| **Abdulkareem** — *Abdulkareem Question Bank* | 35 | 52 | 44 | **131** |
| **Total** | **90** | **148** | **121** | **359** |

Two Abdulkareem items have unresolved answer-key problems and are flagged and excluded from scored practice/exams; see [`docs/SOURCE_AUDIT.md`](docs/SOURCE_AUDIT.md).

---

## How to open and use it

1. Open **`index.html`** in a modern browser (Chrome, Edge, Firefox or Safari). Double-clicking the file works — no server is needed.
2. Use the sidebar to move between **Dashboard**, **Learn Zama**, **Learn Abdulkareem**, **Practise Zama**, **Practise Abdulkareem**, **Final Exam Simulator**, **Mistakes Review**, **My Progress**, and **Downloads & PDFs**.
3. Progress is saved automatically in this browser's `localStorage`. Reopening the file keeps your progress on the same browser and device.
4. Use the sun/moon button in the top bar to switch between light and dark themes.

> If you move the project to another folder, move the whole folder — the PDFs, images, CSS and JS live alongside `index.html`.

---

## What is included

### 1. Learn Zama / Learn Abdulkareem
- Each resource is kept completely separate and organised by its original **Section 3, 4 and 5**.
- Each section has a searchable/filterable question list (type, status, review mark, source notes), independent progress, **Start studying / Resume**, and **Random question**.
- Every question follows the strict three-stage sequence:
  1. **Stage 1 — Question only:** original question, original choices, diagram if present, reference. The answer is hidden.
  2. **Stage 2 — Answer & explanation:** correct answer; the original PDF explanation in its own “From the original PDF” panel; a clearly labelled **Added study coach explanation** with step-by-step reasoning and a “Why this is correct” panel. Where the source prints only an answer key, the app says so instead of inventing a source explanation.
  3. **Stage 3 — Original question + answer:** the unchanged question and choices, then the original answer, original explanation (if printed), study takeaway, and actions: **Previous Question**, **Next Question**, **Mark as Understood**, **Mark for Review**, **Return to Section**.
- Skipping stages is blocked even through the URL; an unfinished Stage 2 question resumes at Stage 2.
- The last learning session is saved and offered on the Dashboard and in the section header.

### 2. Practise Zama / Practise Abdulkareem
- **Only questions from that resource** are used, and progress/mistakes are tracked independently.
- Build a set by section, optionally include/exclude Try It? questions (Zama), choose random or original order.
- Two-attempt engine:
  - **First try correct:** success, question marked **mastered**, answer and explanation shown.
  - **First try wrong:** a question-specific hint appears; the student tries again. **No mistake is recorded.**
  - **Second try correct:** success after a hint; no mistake recorded.
  - **Second try wrong:** the question is recorded in Mistakes Review, the correct answer and explanation are revealed, and the student continues.
- Unfinished sessions survive page refresh and can be resumed from the Practise page.
- Session summary shows first-try correct, second-try correct, mistakes recorded, incorrect attempts, accuracy, and per-question outcomes. Settings can be reused for another session.

### 3. Final Exam Simulator
- Setup options: **Both resources / Zama only / Abdulkareem only**, **Sections 3/4/5**, **10 / 20 / 30 / 40 / 50 / All**, and random question order.
- Each exam is sampled without repeating a question. Questions with disputed answer keys are excluded from the pool (357 scorable questions).
- During the exam: question number, source and section badges, original question/choices/diagram, selectable answers, Previous/Next, progress bar, elapsed timer, question navigator with answered/unanswered markers, and Save & exit. **No answers are shown until submission.**
- Every answer is auto-saved; an exam in progress resumes after a refresh.
- A confirmation dialog warns about unanswered questions before submission.
- Results show score and percentage, correct/incorrect/unanswered counts, performance by resource and by section, and a review of every missed question with your answer, the correct answer, the original explanation and the study-coach note. Missed questions are tagged as **exam mistakes** in Mistakes Review.
- **Retry missed questions** creates a retry exam containing only the missed items (and no new mistakes are recorded when the retry is perfect).

### 4. Mistakes Review
- Practice mistakes are added automatically after the second incorrect attempt; exam mistakes (including unanswered exam questions) are tagged with an “Exam-tagged” badge.
- Dashboard counts: total, Zama, Abdulkareem, resolved vs unresolved, and breakdown by resource + section.
- Filters: keyword, resource, section, origin (practice/exam), and status (unresolved/resolved/all).
- Each card shows the original question, source/section reference, correct answer, previous incorrect attempts, original explanation, study-coach explanation, and source notes.
- **Retry Question** presents the question with no hint or answer shown. Correct → resolved; incorrect → stays unresolved and the new attempt is appended.
- **Retry All Unresolved** walks through all currently filtered unresolved mistakes, with a running resolved/unresolved tally.
- Mistake history is append-only: retrying or resolving never deletes earlier attempts. Retrying an already-resolved mistake and answering incorrectly reopens it.

### 5. My Progress
- Overall completion donut and unique counts for studied, practised, mastered, first-try rate, accuracy, mistakes, and exam average/best.
- Per-resource cards, completion-by-section chart, and a full six-row section breakdown table.
- Exam history with links back to every results page.
- Transparent definitions and a **Reset all progress** option with a confirmation dialog (keeps the theme preference).

### 6. Downloads & PDFs
- **Original PDFs:** direct download links and “View PDF” links for both copied source PDFs.
- **16 printable packs** (solved + unsolved for every resource: full resource plus each of Sections 3, 4 and 5):
  - **Solved pack:** original questions, choices, embedded diagrams, correct answer, original PDF explanation where printed, clearly labelled study-coach note, and source notes.
  - **Unsolved pack:** original questions, choices and diagrams only. No answers, explanations, hints or coaching notes are included.
- Packs open as self-contained HTML in a new tab with a **Print / Save as PDF** button; A4 print CSS is built in. If the browser blocks the new tab, the same printable file is downloaded automatically instead so nothing is lost. A direct HTML download button is also provided for each pack.

### 7. Dashboard, search, shortcuts and polish
- Dashboard: overall completion, total questions, completed, mastered, total mistakes, Zama and Abdulkareem progress with section bars, recent activity, quick tools, and a context-aware **Continue / Resume** button.
- Global question search (`/` or `Ctrl/Cmd+K`) with keyword matching and source/section filters; clicking a result opens it in Learn at Stage 1.
- Bookmarks via **Mark for Review**; review lists are available per source landing and through the section filter.
- Keyboard shortcuts: `?` for the shortcut list, `/` or `Ctrl/Cmd+K` for search, arrow keys in Learn/Exam, `1`–`4` + `Enter` in Practice, `U`/`R` in Learn Stage 3, `Esc` to close dialogs/return to section.
- Full light and dark themes, saved across sessions and applied before first paint.
- Responsive layout tested at 390 px mobile, tablet and desktop; off-canvas navigation drawer on mobile.
- Toasts, confirmation dialogs, focus-trapped modal dialogs, skip link, ARIA labels/roles, visible focus rings, `prefers-reduced-motion` support.
- Corrupted `localStorage` is detected, backed up under `biofinal.state.corrupt_backup`, and replaced with a clean state. A version field and migration scaffold are included.

---

## Project structure

```
biology/
├── index.html
├── README.md
├── css/
│   ├── themes.css        # light/dark design tokens, theme transition
│   ├── style.css         # shell, sidebar, dashboard, base patterns
│   ├── components.css    # buttons, cards, learning/practice/exam/mistakes/downloads
│   └── responsive.css    # desktop → mobile adaptation
├── js/
│   ├── utils.js          # helpers, icons, toasts, accessible modals
│   ├── storage.js        # versioned LocalStorage, validation/recovery, mistake records
│   ├── data.js           # normalised question lookup + source references
│   ├── progress.js       # stats engine, donut/bar charts, Dashboard, My Progress
│   ├── learning.js       # Learn landing, section lists, three-stage player
│   ├── practice.js       # two-attempt practice engine + session summary
│   ├── exam.js           # exam setup, runner, grading, results, retry-missed
│   ├── mistakes.js       # Mistakes Review + single/Retry All modal
│   ├── downloads.js      # printable solved/unsolved HTML packs + original PDFs
│   ├── navigation.js     # hash router, theme, sidebar, global search, shortcuts
│   └── app.js            # bootstrap
├── data/
│   ├── zama-s3.js, zama-s4.js, zama-s5.js              # 228 Zama questions
│   ├── abdulkareem-s3.js, abdulkareem-s4.js, abdulkareem-s5.js  # 131 Abdulkareem questions
│   └── image-data.js     # 33 diagram crops embedded as data URIs
├── assets/images/
│   ├── favicon.svg
│   └── questions/*.png   # 33 source diagram crops
├── resources/
│   ├── zama/zama-saat-biology.pdf
│   └── abdulkareem/abdulkareem.pdf
└── docs/
    └── SOURCE_AUDIT.md   # provenance, counts, source issues, validation
```

### Why question data is in `.js` files rather than fetched JSON

The site must work when `index.html` is opened directly from the file system. Browsers block `fetch()` of local JSON from `file://` pages, so the question banks are plain JavaScript files assigning to `window.BIO_QUESTIONS`. They are still plain data objects; no framework is involved.

---

## Mastery, completion and accuracy definitions

- **Studied:** reached Stage 3 of a question in Learn (Go to Stage 2 → Next → Stage 3).
- **Practised:** resolved at least once in Practice (first-try or second-try success or recorded mistake).
- **Completed:** studied **or** practised — each unique question counts once.
- **Mastered:** answered **correctly on the first attempt** in Practice. (Second-try success counts as a correct resolution for accuracy but not mastery.)
- **Practice accuracy:** (first-try correct + second-try correct) ÷ resolved practice questions.
- **First-try rate:** first-try correct ÷ resolved practice questions.
- **Mistakes logged:** unique questions with a mistake record. A practice mistake is created only after the second wrong attempt; exam mistakes (wrong or unanswered) and retries are also stored with their origin and full history.
- **Exam score:** correct ÷ total questions; unanswered questions count as incorrect. Section and resource performance use the same rule.

These definitions are also shown in the UI where the numbers appear.

---

## Data fidelity and source notes

- Every question, choice, answer and diagram comes from the two PDFs. Questions are stored once in one shared database used by Learn, Practice, Exams, Mistakes, Progress and Downloads.
- All 359 items in the two source PDFs are four-option multiple-choice questions; there are no true/false or short-answer items in the source material. A capitalization/whitespace-insensitive text answer normaliser is included in `js/utils.js` for any future text items.
- Zama explanations are original PDF text. **No original explanation was written for Abdulkareem or Zama Try It? items**; those show an explicit “only an answer key is provided” note plus a clearly separated coach explanation written for this study app.
- Source typos and irregular numbering are preserved and documented in [`docs/SOURCE_AUDIT.md`](docs/SOURCE_AUDIT.md).
- Two items are **disputed and excluded from scored pools** because the printed key cannot be used safely:
  - `abd-s4-q19`: key B says roundworms are “COELEMATES”, which is scientifically incorrect.
  - `abd-s4-q46`: key C points at the placeholder option “add text”.
  Both remain readable in Learn with a visible warning. All other placeholder/clipped wording is preserved and flagged.

---

## Verification summary

Tested in the Chromium-based preview browser using the local project files (no server or backend):

- All 359 answer positions cross-checked against separately encoded source keys; counts per section/family verified; unique IDs and all 33 image references verified.
- Learn Zama: landing, section list (55 questions, filters), Stage 1 answer hidden, Stage 2 original + coach explanations, Stage 3 Q+A, marks, previous/next, URL stage-skip guard, progress updates, keyboard flow.
- Learn Abdulkareem: section list labels, diagram question with embedded image, missing-original-explanation path, source-language isolation.
- Practise Zama: first wrong → hint, no mistake recorded; second correct → success, not mastered, no mistake; two wrong → mistake recorded + answer/explanation; exit → confirm → resume after reload; full 41-question session summary counts verified; keyboard 1–4/Enter.
- Practise Abdulkareem: only `abd-*` IDs in the 129-question pool, no Zama session interference, independent stats.
- Final Exam Simulator: setup configuration (resources/sections/count/randomize), 10-question Zama-only exam, save/reload persistence, navigation, unanswered tracking, confirmation dialog, 6/10 + 2 wrong + 2 unanswered → 60%, exam-tagged mistakes, review cards, retry-missed (4 questions → 100% retry result); mixed 10-question exam with all three sections and a perfect score.
- Mistakes Review: practice mistake appears; single retry wrong keeps unresolved + appends history; retry correct resolves; resolved filter; retry resolved → wrong reopens with history; Retry All (3 resolved, 1 unresolved) and sidebar badge update.
- Downloads: original PDF links present; self-contained printable solved/unsolved HTML generated; solved pack has 35/35 Section 3 Abdulkareem answers; unsolved pack has 0 answer boxes, 0 “Correct answer” text and no answer/coach styles; full Abdulkareem pack has 131 questions; printable HTML was rendered and visually checked for solved and unsolved packs; popup-blocked fallback triggers a printable-HTML download and explanatory toast.
- Progress: stats update correctly after practice/exam/mistake activity; exam history links; reset dialog cancel and confirm; reset clears progress while keeping theme.
- Theme: light and dark verified on dashboard, Learn, Practice, Exam results, Downloads; theme persists after reload.
- Responsive: 390 px mobile iframe preview verified for Dashboard, drawer navigation, Learn with diagram, Practice question, Exam setup and Exam runner — no horizontal overflow.
- Storage recovery unit checks: invalid JSON → backup + clean state; legacy/malformed records → migrated/sanitised; blocked storage → in-memory fallback without crashing.
- Storage caveat: LocalStorage is tied to the browser profile you use. Your progress stays on this device in that browser and is never uploaded. Clearing site data or resetting progress removes it.

---

## Credits and caveats

- Source content © their respective authors (Zama SAAT – Biology and the Abdulkareem question-bank contributors). This app is a study organiser over those documents; verify disputed items with your instructor.
- The master coaching notes, hints, UI, code and printable pack generator were written for this project. They are always labelled as added content and never alter the original question text or answer choices.
