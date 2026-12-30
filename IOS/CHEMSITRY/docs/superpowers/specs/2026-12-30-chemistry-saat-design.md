# Chemistry SAAT Preparation — Design

## Intent

Build a complete, offline, single-page study application for a student preparing for the Chemistry SAAT final examination. The only educational source is `zama SAAT chemistry.pdf`. The PDF is an image-only scan of 70 pages (book pages 358–427) containing Chapters 1–11. The user's "Part 4, Part 5, Part 6" maps to **Chapter 4 (Chemical Calculations)**, **Chapter 5 (Reaction Rate and Chemical Equilibrium)** and **Chapter 6 (Mixtures and Solutions)**: the chapter question numbers are 4.x, 5.x and 6.x, and each chapter has more than 42 questions, matching the brief's numbering and 42-question exam constraints. All other chapters are ignored.

The scan also contains a separate end-of-chapter "Try It" quiz page for each included chapter with ten additional questions numbered 1–10 inside the chapter (printed as 4.1–4.10, 5.1–5.10, 6.1–6.10) plus a printed key. To avoid skipping any source question, these are included as a clearly labelled **Try It** set (`4.t1`…, `5.t1`…, `6.t1`…). The main bank keeps the original IDs `4.1`…`4.79`, `5.1`…`5.52`, `6.1`…`6.51`.

Total: **212 questions** (Part 4: 89, Part 5: 62, Part 6: 61).

## Goals

- Preserve every numbered question and choice from Chapters 4–6, including wording, values, units and chemical notation, with diagrams cropped from the source scan.
- Provide 30 learning blocks (10 per part) teaching the source concepts before the questions.
- Teach every question through three sections: original question, step-by-step solution, and solve-it-yourself.
- Provide part/all practice with the exact two-attempt rule and automatic mistake collection.
- Provide a 42-question final exam simulator with configurable timer, navigation, auto-submit, results and full review.
- Persist all progress, mistakes and exam history in `localStorage`.
- Export solved sets, unsolved sets, mistakes reports and exam reports as standalone HTML downloads (Blob + object URL).
- Work by opening `index.html` directly, with no server, build step, framework, CDN or internet connection.
- Be responsive at 360, 390, 768, 1024 and 1440 px, with light/dark themes.

## Non-goals

- No backend, accounts, sync, database, analytics or external APIs.
- No content from chapters 1–3 or 7–11, and no invented questions.
- No unlimited-attempt practice mode.

## Approaches considered

1. **Multi-page static site** (separate HTML pages per tab). Simpler per page, but duplicates shell, theme and navigation, and complicates persistent exam/practice sessions.
2. **Single-page app with classic scripts and a data-driven renderer (chosen).** One `index.html`, CSS variables for theming, IIFE modules sharing a `CS` namespace. Classic `<script>` tags avoid `file://` ES-module CORS restrictions. Data lives in plain JS files; rendering and storage are separate modules.
3. **Framework/build app** (React/Vite). Rejected by the explicit constraints and offline/file:// requirement.

## Architecture

```
index.html
css/ themes.css, style.css, responsive.css
js/
  data.js                  shared data registry + helpers
  content/part4-bank-1.js  Q 4.1–4.40
  content/part4-bank-2.js  Q 4.41–4.79
  content/part4-try.js     Try It 4.1–4.10
  content/part5-bank.js    Q 5.1–5.52
  content/part5-try.js     Try It 5.1–5.10
  content/part6-bank.js    Q 6.1–6.51
  content/part6-try.js     Try It 6.1–6.10
  content/learning-part4.js, learning-part5.js, learning-part6.js
  content/figure-embeds.js (base64 data for offline HTML exports)
  storage.js               safe localStorage wrapper + schema migration/defaults
  progress.js              per-question outcomes, stats, completion formulas, reset
  mistakes.js              mistake collection + retry review logic
  learning.js              Learn view (material + SAAT questions)
  practice.js              Practice session state machine + two-attempt logic
  exam.js                  Exam setup, active exam, timer, scoring, results/review
  export.js                standalone HTML report builders + download helper
  app.js                   shell, navigation, theme, modal, toast, dashboard, mistakes view
assets/images/             figure crops from the PDF
README.txt
```

### Data schema

```js
{
  id: "4.1",            // unique key; Try It uses "4.t1"
  part: 4,              // 4 | 5 | 6
  set: "bank" | "try",
  number: "4.1",        // printed source number
  topic: "Mole concept & stoichiometry",
  question: "HTML with sub/sup",
  choices: [{ id: "A", text: "..." }, ...],
  correctAnswer: "A",
  hint: "Conceptual hint, no answer reveal",
  solution: {
    ask, given, concept, rule, why,
    steps: ["..."],
    final,
    others
  },
  figure: null | { src, alt, caption },
  sourceNote: null | "..."
}
```

Learning block schema: `{ id, part, title, subtitle, minutes, explanation[], definitions[], formulas[{expr, meaning, symbols}], examples[{problem, steps[], answer}], notes[], mistakes[], memorize[], summary, figure? }`.

### State schema (localStorage key `chemSaat.v1.state`)

`learning.completedBlocks{}`, `learning.mastered{}`, `questions{id: {completedAt, lastOutcome, lastActivityAt, learn, practice, exam}}`, `stats{cumulative counters, best exam}`, `practice{activeSession, lastSession}`, `mistakes{id: {...}}`, `exam{active, history[]}`. Theme is stored separately in `chemSaat.v1.theme`.

### Progress definitions

- **Total questions:** 212. **Completed:** distinct questions with any completion event (mastered in Learn, resolved in Practice, answered in a submitted Exam). **Remaining:** total − completed.
- **Correct answers / Incorrect answers:** completed questions grouped by their latest final outcome.
- **Overall completion:** (completed questions + completed learning blocks) / (212 + 30) × 100.
- **Part progress:** (completed questions in part + completed blocks in part) / (questions in part + 10) × 100.
- **Learning completion:** completed blocks / 30. **Practice completion:** distinct questions resolved in Practice / 212.
- **Exam best score:** highest final exam percentage; all exam attempts remain in history.

### Mistake rule

Practice question state: `first` → wrong gives a hint and `second` (not marked wrong). Second wrong → `incorrect`, reveal answer + full solution, upsert mistake with both wrong answers, date, attempts = 2, status = pending. First- or second-attempt success → correct (record which). Mistakes are only marked reviewed after a successful retry inside Mistakes Review.

### Exam rule

Default: All Parts, 60 minutes, 42 questions. All Parts draws 14 random unique questions from each part; a selected part draws 42 random unique questions from that part. Each part pool (89/62/61) is ≥ 42. Active exam persists with absolute `endsAt`; answers can change; no feedback before submission; timer zero auto-submits; manual submission requires confirmation; 1 mark per question with no negative marking. Review shows every question, selected answer, correct answer, status and solution.

### Theme and layout

Warm paper light theme + charcoal dark theme, deep teal accent, amber/blue/teal part colors, serif display headings with clean sans UI. Desktop header with primary tabs (Learn, Practice, Final Exam), Overview link, Mistakes button, progress pill, theme toggle. Mobile bottom navigation (Overview, Learn, Practice, Exam, Mistakes). All overlays use CSS custom properties.

## Source validation notes

- Independent verification found the printed main-bank arrows consistent with chemistry.
- Try It 4.9 (16.66% key) is retained with its printed key and flagged: it assumes 200 mL acid + 1 L water = 1200 mL total; if 1 L were total solution the answer would be 20%, which is not an option.
- 6.37 prints pressure units as Pa in the question/choices while the source explanation writes kPa; the ratio calculation gives 20 and choice A is retained, with a note.
- 4.7 (Try It) key C = 6 is explained as six directional molar ratios (three pairs × two directions).
- Source typos that do not change meaning are preserved in quoted questions (e.g., "Charl's law", "cabon", "Aluminum").

## Review focus / edge cases

- First wrong practice attempt must never create a mistake or mark the question incorrect.
- Reloading mid-practice or mid-exam must restore the active session; an expired exam resumes as auto-submitted.
- Timer reaching zero while on another tab still submits the active exam.
- Exports must contain no answers for unsolved sets and must open standalone (figures embedded).
- Reset must require explicit confirmation and must not fire from a stray click.
- All interactive controls must be keyboard reachable; no body-level horizontal overflow at 360 px.
