# QA Report — Grade 12 Mathematics Final Exam Platform

Tested: 28 December 2026  
App entry: `file:///C:/Users/qziz/Desktop/Math/index.html` (opened directly; no server)  
Browser engine: Microsoft Edge (Chromium) headless via Playwright, on Windows  
Viewports: 1440×1000 desktop, 1024×768 small laptop, 820×1180 tablet, 390×844 touch-phone emulation  

The app was also syntax-checked with Node (`node --check`, development tooling only — not used by the app) and its data files were validated with a Node script. Python/PyMuPDF/Pillow were used only to extract diagrams and render PDFs during QA; the shipped app contains no Python or Node dependency.

---

## 1. Data and content verification

| Check | Result |
|---|---|
| Collections parsed | 5 assessments, 2 SAAT collections, Model 1, Model 2 |
| Total questions | 209 |
| Global unique question IDs | 209 / 209 |
| Missing text / hint / steps / why / rule references | 0 |
| Broken `ruleId` references | 0 |
| Rule cards | 34 (24 explicit in SAAT, 10 applied) |
| Diagram references | 15; all files exist and load in the browser |
| TeX snippets checked through bundled KaTeX 0.16.11 | 3,364; 0 parse/render errors |
| SAAT answer keys compared to printed answer pages | 63 / 63 match (35 + 28) |
| Model 1 structure | 10 MC + 8 Complete Sentence + 6 True/False + 8 Open-Ended = 32 |
| Model 2 structure | 10 MC + 8 Complete Sentence + 6 True/False + 8 Open-Ended + 2 Bonus = 34 |
| Model 2 chapter coverage | Ch 4 = 11, Ch 5 = 11, Ch 7 = 12 |
| SAAT section counts | 10, 6, 10, 9 (Ch 4&5) and 9, 10, 9 (Ch 7) |
| Math parser / equivalence checks | Passed for integers, negatives, fractions, π forms, radicals, decimals, units, LaTeX fractions/roots, unordered multi-value answers, coordinate points, equations, words and expression variants |

### 1.1 Automated grading checks (examples that passed)
- `8.38` and `\frac{8\pi}{3}` accepted for `8π/3`; `8.3` rejected.
- `-5\sqrt{34}/34` and Unicode `−5√34/34` accepted for `−5/√34`.
- `24 cm²`, `24 cm^2`, `24` all accepted for 24.
- `10\sqrt2\text{ cm}` and `10√2 cm` accepted for `10√2`.
- `pi/3, 2pi/3`, `2π/3 or π/3`, `\frac{\pi}{3},\frac{2\pi}{3}` accepted for the two-solution equation; single-solution inputs rejected.
- `sin x`, `sin(x)`, `sinx` accepted for the simplification item; `cos x` rejected.
- `(x - 1)² = 20(y + 2)` and `20(y+2)=(x-1)^2` accepted; wrong-sign variants rejected.
- `(2,-1)`, `2,-1`, `(x, y) = (2, -1)` accepted; `(2,1)` rejected.
- Every short-answer/multi-field question was checked end-to-end through the real UI (see below), not only in isolation.

---

## 2. End-to-end feature tests

### 2.1 Learning mode
- **All 7 collections completed through the UI** (Learn Quizzes ×5, Learn SAAT ×2): 143/143 questions answered correctly.
  - Chapter 4 Quiz 11/11; Chapter 4 Test 22/22; Chapter 5 Quiz 11/11; Chapter 5 Test 15/15; Chapter 7 Test 21/21; SAAT 4&5 35/35; SAAT 7 28/28.
  - Each summary showed matching completed/correct/incorrect/accuracy stats; review items rendered for every question.
- Wrong first submission on Chapter 4 Quiz Q1 showed “Not quite — study the solution”, correct answer B, selected wrong A highlighted, 1 correct + 1 wrong choice marked, full steps, why and rule card. Next took the student to Q2.
- Reloading after Q1 and before Q2 restored Q2 and the saved Q1 answer/attempt state.
- Optional hint on Chapter 5 Quiz Q1: hint appeared, global hints-used incremented to 1, final summary showed “1 hint used”; self-marking flow then completed all 11 questions at 100%.
- SAAT diagrams: five Section 2 diagrams rendered and loaded for both Learn and Test runs.
- Answer key is hidden before submission on every checked question; solutions appear only after submit/self-mark.

### 2.2 Independent test mode — rule verification
Targeted Chapter 4 Quiz test:
- Q1 wrong → **hint visible, solution count 0, submit button changed to “Try again”, mistakes 0**.
- Q1 wrong again → **solution revealed, status “incorrect”, 1 mistake recorded**.
- Q2 correct on first attempt → **correct-first banner, no solution panel, mistake count unchanged**.
- Q3 wrong then correct → **hint after first wrong, then “Correct on your second attempt… not recorded as a mistake”; status `correct-second`, mistake count unchanged**.
- Summary: total 11, first-attempt 9, after-hint 1, incorrect 1, final accuracy 91%, time recorded; attempt stored; review opened the incorrect question and listed both Q1 attempts.
- Every assessment/SAAT collection completed in test mode (all-correct walkthrough) with 100% accuracy, verifying every question type and summary screen.

Targeted Chapter 5 Test (written-response questions):
- Q11 and Q13 are work-type: model solution + self-mark buttons appeared after submission.
- Q13 self-marked incorrect → recorded in Mistakes Review with event `self-marked-incorrect`; Q11 self-marked correct counted as first-attempt correct.
- Q14 multi-field: first attempt partial/wrong → hint without answer; second attempt correct → counted after hint, not a mistake.
- Bonus accepted `-0.5376` for `−336/625`.
- Final: 15 questions, 13 first, 1 after hint, 1 incorrect, 93%, 2 written-response questions self-marked.

Targeted Test SAAT Chapter 4&5:
- 35 questions; Q11 wrong twice (mistake), Q13 wrong then correct (after-hint), all others first-attempt correct.
- Final: 33 first, 1 after hint, 1 incorrect, 97%; 2 hints used; exactly one mistake (`s45::s45-11`); hub card then showed “Completed · best 97% · 1 attempt”.
- All five Section 2 diagrams loaded.

### 2.3 Mistakes Review
Created four genuine test-mode mistakes through the Chapter 5 Quiz (Q1, Q7, Q8, Q9 — including one self-marked written reply):
- Hub showed 4 unresolved cards; opening the first showed correct answer, full solution, rules and 1 history event.
- Retry all → 4-item session:
  - Q1 correct first → resolved immediately.
  - Q7 wrong twice → remained unresolved; failed attempts incremented 1 → 2; second wrong attempt history appended.
  - Q8 wrong once then correct → resolved; counted after hint.
  - Q9 written reply submitted and self-marked correct → resolved.
  - Retry summary: 4 attempted, 3 resolved, 1 unresolved, 2 first-attempt, 1 after-hint.
- Hub then showed Unresolved 1 / Resolved 3; resolved tab kept 3 cards with history and resolution dates.
- “Retry remaining (1)” resolved the last mistake on the first attempt; unresolved count reached 0.
- Separate filter test with 7 seeded records across 5 sources/chapters confirmed:
  - chapter, source, topic and sort filters; empty-filter state;
  - retry by chapter (Chapter 5 → 2 keys), retry by source (Chapter 7 SAAT → 1 key) and single “Retry this mistake”.
- Sidebar badge updated on record/resolve and hid at zero.

### 2.4 Final Exam Simulator — Model 1
- Start confirmation → exam; timer `1:00:00`; 32 palette buttons grouped by four sections.
- Answered Q1, flagged + answered Q2, left Q3 blank, navigated via palette to Q5 and answered it.
- Reload restored question 5, timer, 3 answered, 29 unanswered, 1 flagged, and palette markers (answered 1,2,5; flagged 2).
- Submission dialog showed 3 answered / 29 unanswered / 1 flagged / remaining time. After confirm: results `3 / 32 · 9%`, correct 3, incorrect 0, unanswered 29, mistakes recorded 0, time used recorded.
- Section breakdown: 3/10, 0/8, 0/6, 0/8. Chapter breakdown: Ch4 2/12, Ch5 1/8, Ch7 0/12.
- Review filters: All 32, Incorrect 0, Unanswered 29, Correct 3, Flagged 1.
- Auto-submit test: second attempt started, client end time moved to 1.3 s ahead; timer expired and navigated to results for a second stored attempt marked auto-submitted. Separate histories preserved (2 attempts).
- Clean full correct run: 32/32 (100%).

### 2.5 Final Exam Simulator — Model 2
- Landing page clearly banners “Practice prediction — not an official examination”.
- Mixed-attempt run: all types entered — MC, short text (including LaTeX `\frac{4\pi}{3}`, Unicode `π/6`, `24 cm²`, unordered `2π/3, π/3`, `10√2 cm`), T/F, select + point + work, equation field, and Bonus; Q7 and Q22 deliberately wrong, Q34 left blank.
- Before submit: 33 answered, 1 unanswered. Confirmation dialog showed those counts.
- Result: **31/34 (91%)**, correct 31, incorrect 2, unanswered 1; 2 mistakes recorded (Q7, Q22), unanswered Q34 not recorded.
  - Sections: 9/10, 8/8, 5/6, 8/8, 1/2.
  - Chapters: Ch4 11/11, Ch5 10/11, Ch7 10/12.
  - Review opened Q29 showing “Correct”, student answer (Ellipse, (2,−1)), saved written reasoning, model steps and provenance.
- Clean all-correct run: **34/34 (100%)**, 0 mistakes. Both runs stored as separate attempts.
- Results page displayed “Not official” labelling on Model 2.

### 2.6 Rules section
- 34 cards listed; marking understood + bookmark updated counts/bar and badges.
- Status filter “Bookmarked” → 1; search “coterminal” → 1 card while search input kept focus; nonsense search showed empty state; Clear filters restored 34.
- Chapter 7 filter → 10 cards.
- Rule detail opened, understood/bookmark toggled in place, Previous/Next pager navigated; state persisted after reload.
- Final full run marked all 34 rules understood through the UI.

### 2.7 Dashboard, progress, theme and reset
- Dashboard first load: 0% / 0 of 209 / accuracy —; Continue Studying pointed to rule cards; three chapter cards rendered real counts.
- Full activity run (all Learn + all Test + all 34 rules + both exams): overall **100%**, questions solved **209 / 209**, final exam attempts **2**, all six breakdown rows populated, chapter cards updated.
- **Bug found and fixed during QA:** chapter cards showed SAAT 0% while SAAT counts were complete because of a duplicate object key; and Chapter 7’s missing standalone quiz was dragging its chapter overall down. After the fix, seeded and real checks show SAAT 100% on all three chapters, Chapter 7 overall 100% with Quiz shown as “—” / “No standalone quiz in the source”.
- Continue Studying fallback logic tested with seeded states: prioritises rules/tests until done, then unresolved mistakes, then final-simulator review; unfinished activity timestamps choose the latest resume point.
- Dark mode toggled `data-theme="dark"`, persisted after reload, and was legible on dashboard, rules, exam and hint states.
- Reset progress modal listed what would be erased and focused Cancel; confirming cleared all progress (0%, empty activity buckets) while retaining dark theme. No console errors.

### 2.8 Printing / downloadable papers
- HTML build test for **9 collections × 2 versions = 18 papers**:
  - Every paper had the expected number of `.paper-q` blocks (11, 22, 11, 15, 21, 35, 28, 32, 34).
  - Solved papers had exactly one solution block per question and marked exactly every MCQ/TF correct choice; unsolved papers had zero solution blocks and zero correct markers.
  - Diagram count matched the source count per collection (4, 6, 0, 0, 0, 5, 0, 0, 0).
  - 0 KaTeX errors in every generated paper; solved papers included a key-provenance note; Model 2 included the predicted banner in both versions.
- Real print-preview test: Model 2 solved paper loaded in the iframe modal with 34 questions, 34 solutions, 429 KaTeX spans, 1 predicted banner, 0 KaTeX errors; unsolved Chapter 4 Quiz loaded 4/4 diagrams with `complete && naturalWidth > 0`.
- Actual PDF rendering via Chromium print CSS from the generated HTML:
  - Model 2 solved 14 A4 pages; Model 2 unsolved 7 pages; Chapter 4 Quiz unsolved 4 pages; Chapter 4 Test unsolved 6 pages; SAAT 4&5 solved 17 pages.
  - Rendered pages inspected: formulas, choices, correct highlighting, instructions, diagrams and provenance banners print cleanly.
- Limit: headless Chromium cannot display the native OS print dialog itself; the print path (`window.print()` on the iframe) and the exact print CSS/PDF output were verified, and a toolbar button reopens the dialog.

---

## 3. Responsive and layout checks

| Viewport | Routes checked | Page-level horizontal overflow | Notes |
|---|---|---|---|
| 1440×1000 | All routes + active Learn, Test, Mistake retry, Model 1 and Model 2 exam, results, print modal | None | Sidebar fixed; palette sticky beside question |
| 1024×768 | Dashboard, Learn, rule detail, all hubs, exam | None | Drawer mode (≤1080 px); single-column exam layout triggers below 980 px |
| 820×1180 | Same 10 routes | None | Drawer hidden; overall card full width; exam cards stack |
| 390×844 touch | Same routes + active test hint, revealed answer, diagram question, Mistakes hub/card, Model 2 exam Q29, submit modal | None (`scrollWidth == 390`) | Drawer opens/closes; answer inputs ≥44–46 px; palette moves above question; toolbar wraps and stays usable |

- MathML accessibility nodes can report off-screen coordinates in DOM probes; visual KaTeX output and page width have no overflow. Long display equations scroll inside their own `.katex-display` / `.math-display` containers on phones.
- Mobile drawer brand text/close-button overlap was found in a screenshot and fixed (absolute close button, adjusted brand spacing).
- Mobile topbar “Final Exam Simulat…” truncation was fixed by shorter topbar labels (“Exam Simulator” / “Exam Results”) and a wider mobile title cap.
- Score ring label clipping found in summary screenshots and fixed (wrapped smaller label).

---

## 4. Console / error monitoring

- Every E2E script attached `console.error` and `pageerror` listeners. The final runs reported **0 errors** across navigation, Learn, Test, Mistakes, exams, downloads, theme, reset and responsive checks.
- No broken image requests occurred after the final crop pass.

---

## 5. Issues found during QA and resolved

1. SAAT hub notice stated “46 original SAAT questions”; corrected to **63** (35 + 28).
2. Chapter progress object had duplicate `saat` key, zeroing SAAT row on cards; renamed counts to `saatCounts`.
3. Chapter 7 overall was penalised for the source having no standalone quiz; missing quiz is now excluded and shown as “—”.
4. First-generation diagram crops included fragments of adjacent answer choices or cut labels (e.g. SAAT triangles 5, A, 18cm²; Ch4 Test Q13/Q15); all 15 crops were tightened and re-inspected. Final register verified.
5. Mobile drawer brand wrapped; fixed.
6. Score-ring small label clipped; fixed.
7. Recommendation after finishing everything still suggested Model 1; now suggests unresolved mistakes or simulator review as appropriate.
8. Mobile topbar exam title truncated; corrected labels.
9. Learn rule cards duplicated the topic label (topic heading + card eyebrow); card eyebrow now uses lesson or rule ID.
10. “0 minutes” in fast Learn summaries changed to “under 1 minute”; retry grammar “1 unresolved mistake remains” fixed.
11. Generic confirm dialogs now focus the safe Cancel action for destructive confirmations.
12. Results page now falls back to the route’s model ID if a stored attempt lacks `modelId`, so retake/download controls remain valid for migrated or imported history.

---

## 6. Final status

All requested functional areas are implemented and exercised. No open critical bugs or console errors were observed in the final verification runs. The remaining caveats are documented in README §9 and CONTENT_AUDIT §6 (source wording/keys, self-marked written reasoning, local-only storage, browser-dependent print pagination, and no physical iOS/Android/Firefox/Safari device testing — modern browser APIs used are standard and supported by current versions).
