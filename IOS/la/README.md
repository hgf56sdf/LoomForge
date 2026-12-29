# Folio — Grade 12 English Language Arts Study Platform

An offline, interactive study guide and mock exam simulator built **only** from `Grade 12 Study Guide - Mock Exam.pdf` (16 pages).

Open **`index.html`** in a modern browser. No server, build step, package install, backend, or internet connection is required.

---

## What is included

| Section | What it does |
|---|---|
| **Overview** | Real progress dashboard: learning progress, topics studied, practice questions completed, practice accuracy, mock exam attempts, unresolved mistakes, and a dynamic **Continue learning** action. |
| **Learn** | All 8 study-guide topics (4 Literary Skills + 4 Grammar) as focused lessons, plus a 21-word vocabulary workspace with flip cards, search, filters, shuffle, and learned / needs-revision marks. |
| **Test Yourself** | Original practice questions: **exactly 3 per non-vocabulary topic (24)** + **21 vocabulary questions (one per word)** = **45 questions**. Modes: Topic Practice, Mixed Practice (12 questions across all 8 topics), Vocabulary Practice (all 21 words), Review Practice. |
| **Final Exam Simulator** | The original mock exam from the PDF: **26 questions** in original order, wording, options, sections, passages, numbering, and instructions, with the official answer key. Scored out of the **17 marks printed in the PDF**. |
| **Mistakes Review** | Tracks every wrong answer from Test Yourself and the Final Exam. Filter by topic, source, or status; re-attempt single mistakes; or run a shuffled **Revise My Mistakes** session. Answers stay hidden until submission. |
| **Dark theme** | Persistent light/dark theme toggle in the sidebar, mobile header, and exam header. |

Everything works directly from `file://` with classic scripts and no runtime PDF loading.

---

## Source fidelity & coverage

**Only source:** `Grade 12 Study Guide - Mock Exam.pdf` (16 pages). No external lessons, questions, or websites were used.

### Learn topics (pp. 1–2, 5)

| # | Topic | Guide page(s) |
|---|---|---|
| 1 | Author’s Purpose and Point of View (RI.11-12.6) | 1 |
| 2 | Dramatic Elements and Structure (RL.11-12.5) | 1 |
| 3 | Textual Evidence (RL/RI.11-12.1) | 2 |
| 4 | Irony, Theme, Symbol and Word Choice + *How to answer an open-ended question (1 mark)* | 2 |
| 5 | Complex and Compound-Complex Sentences | 5 |
| 6 | Run-On Sentences | 5 |
| 7 | Sentence Fragments | 5 |
| 8 | Commas | 5 |

- The guide’s **Proofreading tips** are built into the grammar lessons.
- The guide’s **Vocabulary question tips** appear on the Vocabulary page.
- Every topic has exactly **3 original practice questions** (Basic / Application / Analysis-style).

### Vocabulary (pp. 3–4)

All **21 words** across the four selections are included with the guide’s part of speech, exact definition, example sentence, a context note, and a practice question:

- *Hamlet (Scenes from Acts I, II, III)* — 5 words
- *“Hamlet and His Problems”* — 5 words
- *When the World Sleeps* — 5 words
- *Sir Gawain and the Green Knight* — 6 words

### Official mock exam (pp. 6–16)

- **Section One – Literature:** 9 questions (6 MC, 3 open-ended) · 6 marks
- **Section Two – Vocabulary:** 8 questions (6 MC, 2 open-ended) · 5 marks
- **Section Three – Grammar:** 6 questions (4 MC, 2 open-ended proofreading) · 4 marks
- **Section Five – Bonus (Challenge):** 3 questions (2 MC, 1 open-ended) · 2 marks — *“Not Yet”*
- **Total included:** 26 questions (18 MC + 8 open-ended) · **17 marks**

#### Important source limitation: Section Four – Writing

The PDF states only:

> “Writing (Section Four, 5 marks) is done on paper in the real exam.”

No Section Four questions or answer key are printed in the PDF. The simulator therefore **does not invent them**. The limitation is shown in the exam overview, the submission dialog, and the results page. Scores are out of the **17 marks present in the PDF**, not 22.

#### Answer key & self-marking

- Every multiple-choice question is auto-graded with the official Answer Key (pp. 15–16), ½ mark each.
- Every 8 open-ended questions uses the **official model answer** from the Answer Key. Because the guide awards marks for open written responses (0, ½, 1), the student self-marks these after submission; the score updates immediately and the attempt becomes **Final** once all written answers are marked or blank (blank = 0).
- Official wording is checked against the PDF; the only derived fields in the data are helper mark-breakdown criteria for model answers, which are not presented as official wording.

### Original practice vs. official exam

The 45 Test Yourself questions are **newly written for practice** from the lessons and are clearly labelled as such. None are presented as official PDF questions. The Final Exam Simulator uses only the original PDF questions.

---

## Project structure

```
.
├── index.html                  # App shell, sidebar, mobile header, script loading
├── README.md
├── Grade 12 Study Guide - Mock Exam.pdf   # original source (not read at runtime)
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css               # full design system, responsive rules, dark theme
└── js/
    ├── theme.js                # early light/dark theme bootstrap (no flash)
    ├── data-topics.js          # 8 lessons: objectives, sections, key terms, tips, misconceptions
    ├── data-vocabulary.js      # 21 words, groups, definitions, examples, context, question tips
    ├── data-exam.js            # original mock exam passages/questions/answer key/Section Four note
    ├── data-practice.js        # 45 original practice questions
    ├── data.js                 # indexes, lookups, validation and content counts
    ├── storage.js              # versioned, normalized, corruption-tolerant localStorage
    ├── ui.js                   # escapes, icons, options, context renderer, modal, toast, helpers
    ├── mistakes.js             # mistake record, single review, revision session, overview
    ├── learning.js             # home, Learn index, lesson renderer, vocabulary workspace
    ├── practice.js             # Test Yourself modes, session engine, results, history
    ├── exam.js                 # exam overview, exam-taking UI, grading, results, self-marking
    ├── navigation.js           # hash router + responsive sidebar/drawer
    └── app.js                  # bootstrap, skip link, storage banners
```

### Content is separated from interface logic

- All educational content lives in `data-topics.js`, `data-vocabulary.js`, `data-exam.js`, and `data-practice.js`.
- `data.js` exposes read-only indexes and `validationIssues` (should be empty).
- UI modules never contain lesson or exam content.

### Local persistence

Two keys are used:

| Key | Purpose |
|---|---|
| `folio.ela12.v1` | Versioned study state (`version: 1`): learning status, vocabulary marks, practice sessions/active session, exam attempts/active attempt, mistakes, active revision session. |
| `folio.ela12.theme` | `light` or `dark` theme preference (kept separate so “Reset all saved data” does not erase appearance preference). |

Storage handling includes:

- Central `load → normalize → save` flow in `storage.js`.
- Versioned schema and a `migrate()` hook for future formats.
- Corrupt/unreadable/outdated data is backed up under `folio.ela12.v1.corrupt.<timestamp>`, replaced with a clean state, and a banner is shown.
- If `localStorage` is blocked or a write fails, a clear banner explains that progress will only last for the open tab; the app remains usable.
- All active sessions, pending selections, exam answers, and revision progress are saved continuously.

---

## How grading works

### Test Yourself

- Every question has exactly one correct option; answer + explanation are stored separately.
- Wrong answers are added to Mistakes Review (or increment the missed count if already tracked).
- Results show questions answered, correct, incorrect, accuracy, and topics to revisit; all sessions are saved in Practice history.
- **Review Practice** draws unresolved Test Yourself mistakes; a correct re-attempt resolves them.
- Topic Practice best scores and mode best accuracy are shown in the overview.

### Final Exam Simulator

- Answers save automatically. You can move with Previous/Next, jump via the question overview, change answers, and leave questions blank.
- **Finish Exam** always opens a confirmation dialog showing answered/unanswered counts.
- Multiple choice is graded instantly (½ mark each). Wrong or unanswered MCQs become mistakes.
- Blank written answers automatically earn 0 and count as unanswered + mistakes.
- Written answers with text start as **Pending / self-mark**, then update to Correct (1), Partly correct (½), or Incorrect (0). Changing a self-mark:
  - records/reopens a mistake if below full credit, increments the missed count only once per exam attempt (via an event key),
  - resolves it if changed back to full credit.
- **Final score** = MC marks + self-marked written marks, out of 17. Until every written answer has been marked (or is blank), the score is labelled **Current score**.
- Each attempt is independent and kept in history; **Retake exam** starts a clean attempt without touching earlier attempts.

### Mistakes Review

- A mistake is stored once per `(source, questionId)` and records source, topic, date, last answer, correct answer/explanation, missed count, resolution status, and timestamps.
- Opening a mistake or viewing an explanation does **not** resolve it.
- A correct re-attempt (multiple choice or self-assessed written answer against the model) resolves it.
- A wrong re-attempt increments the missed count and keeps it unresolved (a resolved mistake becomes unresolved again if missed again).
- **Revise My Mistakes** shuffles all unresolved mistakes. Multiple-choice is graded automatically; written answers show the official model and ask the student to self-assess against it.

---

## Testing and verification

The project was tested by opening `index.html` directly through `file://` (no server) in Microsoft Edge/Chromium:

- **Content validation:** 8 topics, 21 vocabulary words, 24 topic practice questions (3 each), 21 vocabulary practice questions, 45 total practice questions, 26 exam questions, 17 exam marks; every practice question has 4 unique options and one correct index; every vocabulary word is tested; zero validation issues.
- **PDF fidelity:** all exam passages, prompts, options, answer keys, and the Section Four quote were compared against the extracted PDF text and matched (ignoring derived mark-breakdown criteria that are not displayed as official text).
- **Automated browser smoke test (fresh profile, real `file://`):** 28/28 checks passed, covering theme persistence, lesson completion/filtering, vocabulary interactions, practice grading and results, mistake creation and revision resolution, exam start/autosave/reload/confirmation/submission/scoring/mistakes/retake, mobile overflow, mobile drawer focus, and reset.
- **Extended manual/automated browser checks:** verified open-ended self-marking (0 / ½ / 1), changing a self-mark and re-opening/resolving mistakes, Revise My Mistakes across mixed MCQ + written mistakes, “Revise remaining mistakes”, filters, reload persistence at every active stage, confirm dialogs, unknown routes, and corrupt-storage recovery.
- **Responsive checks:** 390 px mobile full/partial-page captures for home, lesson, vocabulary front/back, practice session, exam, results, and open mobile drawer in light/dark themes; also checked 320 px overflow. No page-level horizontal overflow; wide content tables scroll inside their own wrapper.

---

## Notes & limitations

- **Section Four – Writing** is missing from the PDF itself; nothing was invented to fill it. See the in-app source limitation card.
- **Open-ended marking** relies on honest self-assessment against the official model answers, because free-form writing cannot be reliably auto-graded and the guide awards partial marks.
- **Browser storage is per browser/profile.** Progress does not sync between devices. Use *Reset all saved data* on the Overview page to start fresh.
- Tables wider than a phone screen scroll horizontally inside their card so the page itself never overflows.
- Requires a modern browser with ES6, CSS `:has`, and `localStorage` (current Edge, Chrome, Firefox, Safari).
