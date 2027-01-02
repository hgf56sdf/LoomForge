# BioFinal — Biology Final Exam Studio

A complete, offline Biology Final Exam preparation website built with **only HTML5, CSS3 and vanilla JavaScript**. There is no backend, server, build step, framework, package install, or internet connection requirement.

It contains **579 questions** from three resources:

- **Zama** — 228 questions from the Zama SAAT Biology PDF
- **Abdulkareem** — 131 questions from the question-bank PDF
- **Compilation Questions** — 220 questions compiled from four ScienceGate SAAT Biology tests (Sections 5, 6, 8 and 9), all solved through the site to 100%

| Resource | Sections | Questions | Scored pool* |
|---|---|---:|---:|
| **Zama** — *Zama SAAT – Biology* | 3, 4, 5 | 228 (178 solved + 50 Try It?) | 228 |
| **Abdulkareem** — *Abdulkareem Question Bank* | 3, 4, 5 | 131 | 129 |
| **Compilation** — *ScienceGate SAAT Biology tests* | 5, 6, 8, 9 | 220 | 218 |
| **Total** | | **579** | **575** |

\* The scored pool excludes four items whose source answer key cannot be used safely (2 Abdulkareem items and 2 Compilation items). All four stay readable in Learn with a visible warning and are excluded from scored Practice. See [`docs/SOURCE_AUDIT.md`](docs/SOURCE_AUDIT.md).

### Questions by section

| Section | Zama | Abdulkareem | Compilation | Total |
|---|---:|---:|---:|---:|
| Section 3 | 55 | 35 | — | 90 |
| Section 4 | 96 | 52 | — | 148 |
| Section 5 | 77 | 44 | 36 | 157 |
| Section 6 | — | — | 16 | 16 |
| Section 8 | — | — | 85 | 85 |
| Section 9 | — | — | 83 | 83 |
| **Total** | **228** | **131** | **220** | **579** |

The Compilation sections keep their original ScienceGate numbering and titles:

| Section | Title | Questions |
|---|---|---:|
| 5 | Kingdom of Protista | 36 |
| 6 | Kingdom of Fungi | 16 |
| 8 | Kingdom of Animals | 85 |
| 9 | Vertebrate Animals | 83 |

---

## How to open and use it

1. Open **`index.html`** in a modern browser (Chrome, Edge, Firefox or Safari). Double-clicking the file works — no server is needed.
2. Use the sidebar to move between **Dashboard**, **Learn Zama**, **Learn Abdulkareem**, **Learn Compilation**, **Practise Zama**, **Practise Abdulkareem**, **Practise Compilation**, **Final Exam Simulator**, **Mistakes Review**, **My Progress**, and **Downloads & PDFs**.
3. Progress is saved automatically in this browser's `localStorage`. Reopening the file keeps your progress on the same browser and device.
4. Use the sun/moon button in the top bar to switch between light and dark themes.
5. The complete Compilation Questions PDF is ready to open or download from the **Learn Compilation** page, the **Dashboard** Downloads section, or directly at:
   - `resources/compilation/saat-biology-compilation-questions.pdf` — solved study pack (92 A4 pages, all 220 questions with answers and explanations)
   - `resources/compilation/saat-biology-compilation-questions-unsolved.pdf` — questions-only practice paper (44 A4 pages)

> If you move the project to another folder, move the whole folder — the PDFs, images, CSS and JS live alongside `index.html`.

---

## What is included

### 1. Learn Zama / Learn Abdulkareem / Learn Compilation
- Each resource is kept completely separate and organised by its own original sections:
  - Zama and Abdulkareem: **Sections 3, 4 and 5**
  - Compilation: **Section 5 — Kingdom of Protista**, **Section 6 — Kingdom of Fungi**, **Section 8 — Kingdom of Animals**, **Section 9 — Vertebrate Animals**
- Each section has a searchable/filterable question list (type, status, review mark, source notes), independent progress, **Start studying / Resume**, and **Random question**.
- Every question follows the strict three-stage sequence:
  1. **Stage 1 — Question only:** original question, original choices, diagram, table or image options if present, and reference. The answer is hidden.
  2. **Stage 2 — Answer & explanation:** correct answer, the source explanation in its own panel (titled “From the original PDF” for Zama/Abdulkareem or “From the ScienceGate test” for the Compilation), a clearly labelled **Added study coach explanation** with step-by-step reasoning and a “Why this is correct” panel. Where the source prints only an answer key, the app says so instead of inventing a source explanation. Questions with diagrams, tables or image options show them again here with the correct choice highlighted.
  3. **Stage 3 — Original question + answer:** the unchanged question and choices, then the original answer, source explanation, study takeaway, and actions: **Previous Question**, **Next Question**, **Mark as Understood**, **Mark for Review**, **Return to Section**.
- Skipping stages is blocked even through the URL; an unfinished Stage 2 question resumes at Stage 2.
- The last learning session is saved and offered on the Dashboard and in the section header.
- **Compilation specifics:** source tables are rendered as real tables (Section 6 Q2 and Section 9 Q70), the four diagram options for “Which figure represents the digestive system of a wolf?” (Section 9 Q71) are rendered as image choices, all 36 source diagrams are embedded, and flagged items display a **Source note** panel with the reason for the flag.

### 2. Practise Zama / Practise Abdulkareem / Practise Compilation
- **Only questions from that resource** are used, and progress/mistakes are tracked independently.
- Build a set by section, optionally include/exclude Try It? questions (Zama), choose random or source order.
- Two-attempt engine:
  - **First try correct:** success, question marked **mastered**, answer and explanation shown.
  - **First try wrong:** a question-specific hint appears; the student tries again. **No mistake is recorded.**
  - **Second try correct:** success after a hint; no mistake recorded.
  - **Second try wrong:** the question is recorded in Mistakes Review, the correct answer and explanation are revealed, and the student continues.
- Compilation practice pool: **218 scorable questions** across Sections 5, 6, 8 and 9 (the two disputed items are automatically skipped). Table questions, diagram questions and the image-option question work in Practice just like in Learn.
- Unfinished sessions survive page refresh and can be resumed from the Practise page.
- Session summary shows first-try correct, second-try correct, mistakes recorded, incorrect attempts, accuracy, and per-question outcomes. Settings can be reused for another session.

### 3. Final Exam Simulator
- Uses the Zama and Abdulkareem banks (Sections 3–5; **357 scorable questions**). The Compilation bank has its own dedicated Learn and Practice experiences.
- Setup options: **Both resources / Zama only / Abdulkareem only**, **Sections 3/4/5**, **10 / 20 / 30 / 40 / 50 / All**, and random question order.
- Each exam is sampled without repeating a question. Questions with disputed answer keys are excluded from the pool.
- During the exam: question number, source and section badges, original question/choices/diagram, selectable answers, Previous/Next, progress bar, elapsed timer, question navigator with answered/unanswered markers, and Save & exit. **No answers are shown until submission.**
- Every answer is auto-saved; an exam in progress resumes after a refresh.
- A confirmation dialog warns about unanswered questions before submission.
- Results show score and percentage, correct/incorrect/unanswered counts, performance by resource and by section, and a review of every missed question with your answer, the correct answer, the original explanation and the study-coach note. Missed questions are tagged as **exam mistakes** in Mistakes Review.
- **Retry missed questions** creates a retry exam containing only the missed items (and no new mistakes are recorded when the retry is perfect).

### 4. Mistakes Review
- Practice mistakes (from any of the three resources) are added automatically after the second incorrect attempt; exam mistakes (including unanswered exam questions) are tagged with an “Exam-tagged” badge.
- Dashboard counts: total, Zama, Abdulkareem, Compilation, resolved vs unresolved, and breakdown by resource + section.
- Filters: keyword, resource, section, origin (practice/exam), and status (unresolved/resolved/all).
- Each card shows the original question, source/section reference, table/diagram/image option if present, correct answer, previous incorrect attempts, source explanation, study-coach explanation, and source notes.
- **Retry Question** presents the question with no hint or answer shown, including tables and image options. Correct → resolved; incorrect → stays unresolved and the new attempt is appended.
- **Retry All Unresolved** walks through all currently filtered unresolved mistakes, with a running resolved/unresolved tally.
- Mistake history is append-only: retrying or resolving never deletes earlier attempts. Retrying an already-resolved mistake and answering incorrectly reopens it.

### 5. My Progress
- Overall completion donut and unique counts for studied, practised, mastered, first-try rate, accuracy, mistakes, and exam average/best.
- Per-resource cards for Zama, Abdulkareem and Compilation, completion-by-section chart (10 rows), and a full section breakdown table.
- Exam history with links back to every results page.
- Transparent definitions and a **Reset all progress** option with a confirmation dialog (keeps the theme preference).

### 6. Downloads & PDFs
- **Original PDFs:** direct download links and “View PDF” links for both copied source PDFs.
- **Ready-made Compilation PDFs:** the 220-question solved study pack and the 220-question unsolved practice paper, both A4 PDFs generated from the same question database used by the app.
- **26 printable packs** (solved + unsolved for every resource: full resource plus each section):
  - Zama: full + Sections 3, 4, 5 (8 packs)
  - Abdulkareem: full + Sections 3, 4, 5 (8 packs)
  - Compilation: full (Sections 5, 6, 8 & 9) + Sections 5, 6, 8, 9 (10 packs)
  - **Solved pack:** original questions, choices, embedded diagrams/tables/image options, correct answer, source explanation (cleaned ScienceGate explanation for the compilation) where available, clearly labelled study-coach note, and source notes.
  - **Unsolved pack:** original questions, choices, diagrams, tables and image options only. No answers, explanations, hints or coaching notes are included.
- HTML packs open as self-contained files in a new tab with a **Print / Save as PDF** button; A4 print CSS is built in. If the browser blocks the new tab, the same printable file is downloaded automatically instead so nothing is lost. A direct HTML download button is also provided for each pack.

### 7. Dashboard, search, shortcuts and polish
- Dashboard: overall completion, total questions (579), completed, mastered, total mistakes, three resource cards (Zama, Abdulkareem, Compilation) with section bars, recent activity, quick tools, and a context-aware **Continue / Resume** button.
- Global question search (`/` or `Ctrl/Cmd+K`) across all 579 questions with keyword matching and source/section filters (sections adapt to the chosen source); clicking a result opens it in Learn at Stage 1.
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
│   ├── themes.css        # light/dark design tokens, accent colours for 3 sources
│   ├── style.css         # shell, sidebar, dashboard, base patterns
│   ├── components.css    # buttons, cards, tables, image options, learning/practice/exam/mistakes/downloads
│   └── responsive.css    # desktop → mobile adaptation
├── js/
│   ├── utils.js          # helpers, icons, toasts, accessible modals
│   ├── storage.js        # versioned LocalStorage, validation/recovery, mistake records
│   ├── data.js           # normalised question lookup, per-source sections, source references
│   ├── progress.js       # stats engine, donut/bar charts, Dashboard, My Progress
│   ├── learning.js       # Learn landing, section lists, three-stage player
│   ├── practice.js       # two-attempt practice engine + session summary
│   ├── exam.js           # exam setup, runner, grading, results, retry-missed (Zama + Abdulkareem)
│   ├── mistakes.js       # Mistakes Review + single/Retry All modal
│   ├── downloads.js      # printable solved/unsolved HTML packs, original PDFs, Compilation PDFs
│   ├── navigation.js     # hash router, theme, sidebar, global search, shortcuts
│   └── app.js            # bootstrap
├── data/
│   ├── zama-s3.js, zama-s4.js, zama-s5.js                       # 228 Zama questions
│   ├── abdulkareem-s3.js, abdulkareem-s4.js, abdulkareem-s5.js  # 131 Abdulkareem questions
│   ├── compilation.js                                           # 220 Compilation questions (Sections 5, 6, 8, 9)
│   ├── image-data.js                                            # 33 legacy diagrams embedded as data URIs
│   └── compilation-image-data.js                                # 36 Compilation diagrams embedded as data URIs
├── assets/images/
│   ├── favicon.svg
│   ├── questions/*.png        # 33 source diagram crops
│   └── compilation/*.jpg      # 36 ScienceGate diagram images
├── resources/
│   ├── zama/zama-saat-biology.pdf
│   ├── abdulkareem/abdulkareem.pdf
│   └── compilation/
│       ├── saat-biology-compilation-questions.pdf            # solved PDF, 220 questions, 92 pages
│       └── saat-biology-compilation-questions-unsolved.pdf   # unsolved PDF, 220 questions, 44 pages
├── tools/
│   └── build-compilation-pdf.cjs   # optional developer script to regenerate the two Compilation PDFs
└── docs/
    └── SOURCE_AUDIT.md   # provenance, counts, source issues, validation
```

### Why question data is in `.js` files rather than fetched JSON

The site must work when `index.html` is opened directly from the file system. Browsers block `fetch()` of local JSON from `file://` pages, so the question banks are plain JavaScript files assigning to `window.BIO_QUESTIONS`. They are still plain data objects; no framework is involved.

### Regenerating the Compilation PDFs (optional, not needed to use the site)

The two PDFs are already committed under `resources/compilation/`. If the question data changes and you want to rebuild them, run this from the project root (requires Node.js and Microsoft Edge or Chrome installed):

```bash
node tools/build-compilation-pdf.cjs
```

It builds the same printable HTML used by the Downloads page and prints it to A4 PDF with headless Edge/Chrome. The website itself never runs this script and stays HTML/CSS/JS only.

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

- Every question, choice, answer, table and diagram comes from the source material:
  - **Zama and Abdulkareem:** transcribed from the two PDFs.
  - **Compilation:** question text, choices, answer keys, tables and images come from the ScienceGate SAAT Biology test data; every module question and section test was solved to 100% on the site.
- All 579 items are four-option multiple-choice questions. Questions are stored once in one shared database used by Learn, Practice, Exam, Mistakes, Progress and Downloads.
- Zama explanations are original PDF text. No original explanation was written for Abdulkareem or Zama Try It? items; those show an explicit “only an answer key is provided” note plus a clearly separated coach explanation.
- Compilation explanations are assembled from the ScienceGate test's “why / not the others / remember” fields. The raw site data contained OCR slips and unrelated chemistry fragments in many hint/explanation fields; 138 entries were repaired or rewritten for clarity. Original question wording, choices and keyed answers were not changed. Coach explanations and hints are written for this study app.
- Source typos and irregular numbering are preserved and documented in [`docs/SOURCE_AUDIT.md`](docs/SOURCE_AUDIT.md).
- Four items are **disputed and excluded from scored pools** because the source key cannot be used safely:
  - `abd-s4-q19`: key B says roundworms are “COELEMATES”, which is scientifically incorrect.
  - `abd-s4-q46`: key C points at the placeholder option “add text”.
  - `comp-s9-q010`: the question refers to a missing figure; keyed C is preserved and explained as the swim bladder.
  - `comp-s9-q070`: the table lists species and brain mass, but the options and key refer to brain functions; keyed D is preserved.
- One further Compilation item (`comp-s9-q011`) is flagged but **not** excluded: the ScienceGate key marks B (Excretion) for the function of gills; the note explains that gills are primarily respiratory but also excrete some nitrogenous wastes, and the keyed answer is kept for this course test.

---

## Verification summary

Tested in the Chromium-based preview browser using the local project files (no server or backend):

- **Data checks:** 579 total questions — Zama 228, Abdulkareem 131, Compilation 220 (Section 5 = 36, 6 = 16, 8 = 85, 9 = 83); 579 unique IDs; 69 images referenced/present (33 legacy + 36 Compilation, all valid); all Compilation records have 4 options, a valid answer label, hint, explanation and teaching; tables present on `comp-s6-q002` and `comp-s9-q070`; option images on `comp-s9-q071`; flagged items: `comp-s9-q010`, `comp-s9-q011`, `comp-s9-q070`; no missing/blank fields; no replacement characters or doubled spaces.
- **Original 359-question behaviour:** previously verified (Learn, Practice, Exam, Mistakes, Progress, Downloads); re-smoke-tested after the Compilation integration (Learn Zama/Abdulkareem landings and section cards, Practice Zama/Abdulkareem pool counts 228/129, Exam setup rendering, legacy printable pack generation) with zero console errors.
- **Learn Compilation:** landing with 4 section cards (2×2 grid) and Compilation PDF link; Section 5 list shows 36 rows and 2 filter chips; full Stage 1 → 2 → 3 flow on Section 5 Q1; Stage 2 “From the ScienceGate test” panel and highlighted correct option; Stage 3 source explanation and studied badge; progress saved to LocalStorage.
- **Compilation special items:** Section 6 Q2 table renders (5 rows) in Learn, Practice, Mistakes and Retry; Section 9 Q71 image options load in Learn and Practice (4 options, 2×2 grid on desktop) and are marked/answered correctly; Section 9 Q10 flag banner and coach note appear in Stage 2.
- **Practise Compilation:** landing shows 4 sections with 218 scorable questions; started a session with 218 items; correct first answer on the image-option question marks it mastered and shows the correct image option; two wrong answers on the table question show a hint after the first miss and record a mistake after the second; session/feedback progress saved.
- **Mistakes Review:** Compilation summary card shows 1 mistake; breakdown pill “Compilation · S6 1”; filters include Compilation and Sections 6, 8, 9; mistake card renders the table and ScienceGate source label; retry modal renders the table and resolves the mistake after a correct answer, with the sidebar badge updating.
- **Progress & Dashboard:** three resource cards, 10 section bars/table rows, Compilation counts and accuracy update after learning/practice; Dashboard stat meta wraps cleanly with three resources; quick tools include Practise Compilation; search modal source filter lists Compilation and section options adapt to the chosen source (4 matching questions for “swim bladder” in Compilation).
- **Downloads:** 3 resource cards including the Compilation PDF (solved + unsolved links), 3 pack groups with 26 total rows × 2 actions = 52 buttons, Compilation pack HTML builds and includes the wolf image options, answer image, both tables, embedded diagrams and source notes.
- **PDFs:** solved PDF = 92 pages, unsolved PDF = 44 pages; both contain 220 question headers (`Q n`) and 36 embedded images; solved PDF contains 220 “Correct answer:” blocks and 3 “Source note:” blocks; unsolved PDF contains 0 answer blocks/notes; visually checked pages for the opener, Section 6 table question, Section 9 brain-mass table and Section 9 Q71 wolf image options.
- **Theme & layout:** light and dark themes checked on Dashboard, Learn Compilation, Practice and downloads; no horizontal overflow at the 1296 px desktop preview.
- **Storage caveat:** LocalStorage is tied to the browser profile you use. Your progress stays on this device in that browser and is never uploaded. Clearing site data or resetting progress removes it.

---

## Credits and caveats

- Source content © their respective authors (Zama SAAT – Biology, the Abdulkareem question-bank contributors, and the ScienceGate SAAT Biology course materials). This app is a study organiser over those documents; verify disputed items with your instructor.
- The master coaching notes, hints, UI, code, printable pack generator and Compilation PDFs were produced for this project. Added content is always labelled and never alters original question text or answer choices.
