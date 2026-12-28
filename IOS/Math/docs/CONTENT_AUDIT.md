# Content Audit — Grade 12 Mathematics Final Exam Platform

Audit date: 28 December 2026. Every number in this document was counted from the structured data files and cross-checked against the supplied PDFs.

---

## 1. Source inventory (all four PDFs inspected)

| Source file | Pages | What it actually contains | Used for |
|---|---:|---|---|
| `quizzes/All AssessG12.pdf` | 9 | Five separate assessments, plus one blank page | Chapter 4 Quiz (p. 6); Chapter 5 Quiz (p. 7); Chapter 4 Test (pp. 8–9); Chapter 5 Test (pp. 1–2; p. 3 blank); Chapter 7 Test (pp. 4–5) |
| `saat/Chapter 4&5 Trig.pdf` | 10 | Scanned SAAT book pages 91–98. Cover (p. 1), blank note (p. 2), then four question/solution spreads | 35 questions (Sections 1–4) + printed answer keys, rules and worked solutions; 5 diagram crops |
| `saat/Chapter7 Conic.pdf` | 6 | Scanned SAAT book pages 83–88. Three question/theory spreads | 28 questions (Parabola 9, Ellipses & Circles 10, Hyperbola & Classification 9) + printed keys, rules and solutions |
| `final-model1/finalteacher.pdf` | 7 | “Final Test Mode” cover/instructions (p. 1) + 32 questions in four sections (pp. 2–7) | Model 1 reconstruction. No answer key printed. No diagrams. |

### 1.1 `All AssessG12.pdf` — exact page map

| Pages | Assessment as printed | Header/date | Items extracted |
|---:|---|---|---:|
| 1–2 (p. 3 blank) | Chapter 5 · Precalculus · Lesson All · Test No. 7 | 10/12/2026 | Q1–10 multiple choice; Q11 (a, b identities); Q12–14 written response; Bonus = **15 items** |
| 4–5 | Chapter 7 · Pre-Calculus · SAAT Conic Sections · Test No. 7 | 24/12/2026 | Q1–20 multiple choice; Bonus = **21 items** |
| 6 | Chapter 4 · Math · Lessons **1, 2, and 3** · Quiz No. 4 | 05/11/2026 | Q1–8 multiple choice; Q9–10 written response; Bonus = **11 items** |
| 7 | Chapter 5 · Math · Lessons **1, 2, and 3** · Quiz No. 5 | 03/12/2026 | Q1–6 multiple choice; Q7–10 written response; Bonus = **11 items** |
| 8–9 | Chapter 4 · Precalculus · Lesson All · Test No. 5 | 19/11/2026 | Q1–20 multiple choice; Bonus 1–2 = **22 items** |

**Key finding:** the source does **not** contain separate Chapter 4 Lesson 1 / Lesson 2 / Lesson 3 quizzes or separate Chapter 5 Lesson 1 / Lesson 2 / Lesson 3 quizzes. Each chapter has one combined quiz that explicitly names Lessons 1, 2 and 3, plus one chapter test. The platform presents the five real assessments and states this on the quiz pages; no separate lesson papers were invented.

**No answer key is printed in `All AssessG12.pdf`.** All 80 keys and solutions were independently worked and verified for this platform.

### 1.2 `Chapter 4&5 Trig.pdf` — SAAT section map

| SAAT section | Source question page | Printed solutions page | SAAT book pages | Questions | Printed key checked |
|---|---:|---:|---|---:|---|
| Section 1 — Trigonometric Functions in Right Triangles | 3 | 4 | 91–92 | 10 | 10/10 match |
| Section 2 — Law of Cosines, Law of Sines and Area of Triangle | 5 | 6 | 93–94 | 6 (Q2–Q6 carry diagrams) | 6/6 match |
| Section 3 — Trigonometric Identities | 7 | 8 | 95–96 | 10 | 10/10 match |
| Section 4 — Follow Identities and Trigonometric Equations | 9 | 10 | 97–98 | 9 | 9/9 match |
| **Total** | | | | **35** | **35/35** |

Section 4 has 9 questions in the source, not 10. Printed answers, full solutions and rules on pp. 4, 6, 8 and 10 were transcribed and used as the basis for hints/solutions (with wording lightly edited for clarity only).

### 1.3 `Chapter7 Conic.pdf` — SAAT section map

| SAAT section | Source question page | Printed solutions page | SAAT book pages | Questions | Printed key checked |
|---|---:|---:|---|---:|---|
| Section 12 — Parabola | 1 | 2 | 83–84 | 9 | 9/9 match |
| Section 13 — Ellipses and Circles | 3 | 4 | 85–86 | 10 | 10/10 match |
| Section 14 — Hyperbola and Classifications of Conic Sections | 5 | 6 | 87–88 | 9 | 9/9 match |
| **Total** | | | | **28** | **28/28** |

No question in this file has a question-specific diagram; theory/reference figures on pp. 2, 4 and 6 were used to write rules, not attached to questions.

### 1.4 `finalteacher.pdf` — Model 1 page map

| PDF page | Content | Questions |
|---:|---|---|
| 1 | Cover, instructions, paper overview, answer sheet | — |
| 2 | Section 1 · Multiple Choice | 1–6 |
| 3 | Section 1 ends; Section 2 · Complete the Sentence begins | 7–12 |
| 4 | Section 2 continues | 13–18 |
| 5 | Section 3 · True / False | 19–24 |
| 6 | Section 4 · Open-Ended Problems (multiple choice as printed) | 25–29 |
| 7 | Section 4 continues | 30–32 |

- 32 questions, 4 sections, 1 mark each. No diagrams. No answer key printed; all keys/solutions independently verified.
- **Source wording conflict:** cover/footers say “Chapters 4, 5 & 6”, while the actual conic questions are Chapter 7 material (consistent with the other sources). The app shows this note on Model 1. The 32 questions are unchanged in wording, order and choices; only typesetting (LaTeX) and the platform’s Answer/True–False controls were added around them.

### 1.5 Extracted totals

| Data file | Collection | Items |
|---|---|---:|
| `data/quizzes.js` | `a4-quiz`, `a4-test`, `a5-quiz`, `a5-test`, `a7-test` | 11 + 22 + 11 + 15 + 21 = **80** |
| `data/saat45.js` | `s45` | **35** |
| `data/saat7.js` | `s7` | **28** |
| `data/final-model1.js` | `m1` | **32** |
| `data/final-model2.js` | `m2` | **34** |
| **Platform total** | | **209** |

- Global unique question IDs: **209 of 209** (verified).
- Questions with a preserved original diagram: **15** (all image files exist and load).
- Rule cards: **34** — 24 explicitly printed as rules/tables in the SAAT PDFs; 10 standard rules marked **Applied in source** (the formula is required by source questions and is stated in standard form; not claimed as a printed rule). No rule is labelled supplementary.
- SAAT printed keys verified: **63 of 63**.

---

## 2. Original diagram register

Every diagram below is a direct crop rendered from the source PDF page at 6× scale, with white background and no geometric redrawing. Crops were visually checked for complete labels, no stray neighbouring text and no coloured sidebar tabs.

| Asset file | Source PDF | Page | Question | What it shows |
|---|---|---:|---|---|
| `assets/diagrams/a4_quiz_q05_triangle.png` | `All AssessG12.pdf` | 6 | Chapter 4 Quiz Q5 | Right triangle; top leg 18, left leg x, 48° at bottom-left |
| `assets/diagrams/a4_quiz_q06_triangle.png` | `All AssessG12.pdf` | 6 | Chapter 4 Quiz Q6 | Right triangle; adjacent 7, opposite 3, angle θ |
| `assets/diagrams/a4_quiz_q07_sector.png` | `All AssessG12.pdf` | 6 | Chapter 4 Quiz Q7 | Circle radius 8 ft; shaded 235° sector |
| `assets/diagrams/a4_quiz_q10_triangle.png` | `All AssessG12.pdf` | 6 | Chapter 4 Quiz Q10 | Right triangle; legs 9 and unknown, hypotenuse 11, θ at top |
| `assets/diagrams/a4_test_q01_triangle.png` | `All AssessG12.pdf` | 8 | Chapter 4 Test Q1 | Right triangle; legs 3, 4, hypotenuse 5, angle θ |
| `assets/diagrams/a4_test_q02_triangle.png` | `All AssessG12.pdf` | 8 | Chapter 4 Test Q2 | Right triangle DFE; DF horizontal, EF vertical, DE = 10, angle D |
| `assets/diagrams/a4_test_q11_triangle.png` | `All AssessG12.pdf` | 8 | Chapter 4 Test Q11 | Triangle ABC; AC = 150, AB = 75√2, angle C = 30° |
| `assets/diagrams/a4_test_q12_triangle.png` | `All AssessG12.pdf` | 9 | Chapter 4 Test Q12 | Triangle ABC; A = 30°, B = 45°, BC = 8 |
| `assets/diagrams/a4_test_q13_triangle.png` | `All AssessG12.pdf` | 9 | Chapter 4 Test Q13 | Triangle ABC; AC = 11, AB = 8, BC = 5 |
| `assets/diagrams/a4_test_q15_graph.png` | `All AssessG12.pdf` | 9 | Chapter 4 Test Q15 | Triangular wave; maxima/minima 1/−1; labels π, 2π, 3π, 4π |
| `assets/diagrams/saat45_s2_q02_triangle.png` | `Chapter 4&5 Trig.pdf` | 5 | SAAT Section 2 Q2 | Triangle sides 8, 7, 5; θ between 8 and 5 |
| `assets/diagrams/saat45_s2_q03_triangle.png` | `Chapter 4&5 Trig.pdf` | 5 | SAAT Section 2 Q3 | Triangle; side 12 opposite θ, side 6 opposite 30° |
| `assets/diagrams/saat45_s2_q04_triangle.png` | `Chapter 4&5 Trig.pdf` | 5 | SAAT Section 2 Q4 | Triangle LMN; LN = 6 cm, MN = 3√2 cm, angle N = 45° |
| `assets/diagrams/saat45_s2_q05_triangle.png` | `Chapter 4&5 Trig.pdf` | 5 | SAAT Section 2 Q5 | Right triangle; x, 60°, hypotenuse 14 |
| `assets/diagrams/saat45_s2_q06_triangle.png` | `Chapter 4&5 Trig.pdf` | 5 | SAAT Section 2 Q6 | Triangle ABC; AC = 4, BC = 8, angle C = 60° |

No question in `All AssessG12.pdf` outside Chapter 4 Quiz/Test, and no question in the other two source PDFs, has a question diagram. Diagrams are never reused on unrelated questions.

**Diagram interpretation checks used in solutions**
- Ch4 Quiz Q5: 18 is opposite the 48° angle and x is adjacent (right angle at top-left), so x = 18/tan 48° ≈ 16.2.
- Ch4 Quiz Q10: θ is at the top vertex; the bottom side 9 is opposite θ, so sin θ = 9/11 and cos θ = 2√10/11.
- Ch4 Test Q2: DE = 10 is the hypotenuse; scaling the 3–4–5 triangle by 2 gives legs 6 and 8, so EF (opposite D) = 6.
- Ch4 Test Q11: 150 is opposite B and 75√2 is opposite C = 30° (the earlier reading of 75√2 as BC would make the triangle impossible). The diagram was re-checked before keying C = 45°.
- SAAT Section 2 Q4: source text prints “mLN = 45°”; the diagram labels angle N = 45°, so the question text uses m∠N = 45° (flagged below).

---

## 3. Rules audit (`data/rules.js`)

34 cards: Chapter 4 = 14, Chapter 5 = 10, Chapter 7 = 10. Each card carries name, formula, explanation, when-to-use, conditions, example, common mistake, source type, source references and an `id` referenced by question solutions.

| ID | Chapter | Rule | Source type |
|---|---:|---|---|
| r4-01 | 4 | Signs of the trigonometric functions by quadrant | Explicit (SAAT p. 92 diagram) |
| r4-02 | 4 | Degree–radian conversion | Explicit (SAAT p. 92) |
| r4-03 | 4 | Coterminal angles | Applied |
| r4-04 | 4 | Reference angle in each quadrant | Explicit (SAAT p. 92 table) |
| r4-05 | 4 | Right-triangle ratios (SOH–CAH–TOA) | Explicit (SAAT p. 92) |
| r4-06 | 4 | Exact values at special angles | Explicit (SAAT pp. 92–93) |
| r4-07 | 4 | Trigonometric functions from a point on the terminal side | Applied |
| r4-08 | 4 | Arc length and sector area | Explicit (SAAT p. 92) |
| r4-09 | 4 | Law of Sines | Explicit (SAAT p. 94) |
| r4-10 | 4 | Law of Cosines | Explicit (SAAT p. 94) |
| r4-11 | 4 | Area of a triangle using sine | Explicit (SAAT p. 94) |
| r4-12 | 4 | Angles of elevation and depression | Applied |
| r4-13 | 4 | Amplitude and period of a sinusoid | Applied |
| r4-14 | 4 | Inverse sine, cosine and tangent | Applied |
| r5-01 | 5 | Reciprocal and quotient identities | Explicit (SAAT p. 92) |
| r5-02 | 5 | Pythagorean identities | Explicit (SAAT p. 96) |
| r5-03 | 5 | Cofunction identities | Explicit (SAAT p. 96) |
| r5-04 | 5 | Even–odd identities | Explicit (SAAT p. 96) |
| r5-05 | 5 | How to simplify and verify an identity | Applied |
| r5-06 | 5 | Sum and difference identities | Explicit (SAAT p. 96) |
| r5-07 | 5 | Double-angle identities | Explicit (SAAT p. 98) |
| r5-08 | 5 | Half-angle identities | Explicit (SAAT p. 98) |
| r5-09 | 5 | Product-to-sum identities | Applied |
| r5-10 | 5 | Solving trigonometric equations on an interval | Applied |
| r7-01 | 7 | Parabola: standard forms and direction of opening | Explicit (SAAT p. 84) |
| r7-02 | 7 | Parabola: focus, directrix, axis and latus rectum | Explicit (SAAT p. 84) |
| r7-03 | 7 | Circle: center-radius equation | Explicit (SAAT p. 86) |
| r7-04 | 7 | Ellipse: center, axes and vertices | Explicit (SAAT p. 86) |
| r7-05 | 7 | Ellipse: foci and eccentricity | Explicit (SAAT p. 86) |
| r7-06 | 7 | Hyperbola: axes, vertices and asymptotes | Explicit (SAAT p. 88) |
| r7-07 | 7 | Hyperbola: foci and eccentricity | Explicit (SAAT p. 88) |
| r7-08 | 7 | Classifying a conic with the discriminant | Explicit (SAAT p. 88) |
| r7-09 | 7 | Completing the square for conic equations | Applied |
| r7-10 | 7 | Eliminating a parameter; making a circle | Applied |

**Source-type meaning shown in the UI**
- *Printed in source* — the rule/formula appears in a supplied PDF (page references listed).
- *Applied in source* — the standard rule is required by supplied questions, even though its formula was not printed as a separate rule box; not claimed as printed.
- *Supplementary* — available in the badge system for completeness; no rule currently needs this label.

Every rule links to source references (SAAT pages, quiz/test question numbers, Model 1 questions). The app also verifies at data load that every `ruleId` used by a question exists in `rules.js` (0 broken references).

---

## 4. Answer-key verification

### 4.1 SAAT keys — matched to printed answer pages
- `Chapter 4&5 Trig.pdf`: 35/35 question keys match the printed answer pages (p. 4: 10, p. 6: 6, p. 8: 10, p. 10: 9).
- `Chapter7 Conic.pdf`: 28/28 keys match the printed answer pages (p. 2: 9; p. 4: 10; p. 6: 9).
- Worked steps and “why” notes follow the printed solutions; the printed key is explicitly cited in the collection metadata, solution source line and solved paper header.

### 4.2 Independently worked keys (no printed key exists)
- All 80 items in `All AssessG12.pdf` and all 32 items in `finalteacher.pdf` were solved independently and cross-checked (some by a second arithmetic route).
- All 34 Model 2 items were solved and checked; accepted answers were tested through the app’s grader.
- Every auto-graded field has at least one accepted canonical value; every question has a hint, steps, a “why” explanation and at least one rule reference. Structural validation reported 0 errors.
- All 3,364 TeX snippets in data files parsed and rendered via bundled KaTeX 0.16.11 with 0 errors.

### 4.3 Items with special verification notes
These notes are also shown in the relevant solution panels where helpful.

| Item | Issue found | Handling |
|---|---|---|
| Chapter 4 Quiz Q4 | `sin A = 3/5`, find `cos A`; no acute/quadrant condition printed. Without it cos A could be ±4/5. | Keyed **B = 4/5** because all options are positive and the item is in the right-triangle/lesson context. `verificationNote` stored and displayed. |
| Chapter 5 Quiz Q3 | “Which is **not** equal to sec θ?” Option D `√(1+tan²θ)` equals `|sec θ|`, so strictly it can differ from sec θ where sec θ < 0. Option C `−tan θ` is structurally not secant. | Keyed **C** as intended; solution explains the absolute-value nuance and the validation note records it. |
| Chapter 7 Test Q4 (and repeated SAAT Ch. 7 Section 14 Q4) | Option C is printed “Hypresents.” (misprint). | Preserved with clarification in the choice text: “Hypresents. (printed misprint; intended: Hyperbola)”. Key is unaffected (A = Parabola). |
| SAAT Ch. 4&5 Section 2 Q4 | Source prints `mLN = 45°`; diagram labels angle N = 45°. | Text uses `m∠N = 45°`; mathematics and answer unchanged (B = 9 cm²). |
| SAAT Ch. 4&5 Section 1 Q10 | Uses π ≈ 22/7 in printed solution: 7·(22/7)/2 = 11 cm. Exact value is 7π/2 ≈ 10.996 cm. | Keyed **A = 11 cm**; solution states the printed approximation and exact value. |
| Chapter 4 Test Q14 | Arc length `rθ = 21·π/3 = 7π ≈ 21.99`; choices are integers. | Keyed **B = 22** using π ≈ 22/7; note shows approximation. |
| Ch4 Quiz Q7 | Shaded 235° sector radius 8 ft; area = 3760π/90 ≈ 131.2 ft². Option D 201.1 is the whole circle. | Keyed **B = 131.2 ft²**; solution explains fraction of circle. |
| Ch4 Test Q11 | Diagram reading crucial: side 150 is AC opposite B; side 75√2 is AB opposite C = 30°. | Re-inspected diagram; keyed **C = 45°**; impossible alternate reading rejected. |
| Ch4 Quiz Q10 | θ at top of right triangle; bottom leg 9 is opposite θ, not adjacent. | Keyed sin = 9/11, cos = 2√10/11, tan = 9√10/20. |
| SAAT Ch. 4&5 Section 2 Q5 | Printed solution calls it a 30–60–90 triangle and gets x = 7. | x = 14 cos 60° = 7 (or opposite 30° = half hypotenuse). |
| Ch4 Quiz Bonus wording | The scan’s radical reads `√(1 − cos²θ)` (positive) for θ ∈ (90°, 180°), which is correct because sine is positive in QII. | Text uses the positive radical; solution explains choosing the positive sign. |
| Final Model 1 cover | Says “Chapters 4, 5 & 6” while content includes Chapter 7 conics. | Source cover wording preserved in a note; performance breakdown uses actual chapters 4, 5, 7. |
| Final Model 1 Q28 | All values positive: sin θ = 5/13 acute → 2θ in QI; option D is 120/169, 119/169, 120/119. | Keyed **D**; “why” explains quadrant. |
| Model 2 Q19 | Required leaked question: statement says vertex = focus. | Answer **False**; steps define vertex as midpoint between focus and directrix. |

---

## 5. Model 2 design audit

### 5.1 Structure (exact match to requested blueprint)

| Section | Question type | Count | Question numbers | Input in simulator | Marking |
|---|---|---:|---|---|---|
| Section 1 | Multiple Choice | 10 | 1–10 | Radio choices A–D | Auto |
| Section 2 | Complete the Sentence | 8 | 11–18 | Short text entry (word / number / expression, equivalent forms accepted) | Auto |
| Section 3 | True / False | 6 | 19–24 | True / False | Auto |
| Section 4 | Open-Ended Problems | 8 | 25–32 | Structured final-answer boxes + written reasoning workspace | Final boxes auto; reasoning saved, not auto-graded |
| Section 5 | Bonus | 2 | 33–34 | Multiple choice A–D | Auto |
| **Total** | | **34** | | | |

**Chapter coverage:** Chapter 4 = 11 items (Q1, 2, 3, 10, 12, 13, 20, 21, 25, 26, 32); Chapter 5 = 11 items (Q4, 5, 6, 14, 15, 16, 22, 23, 27, 28, 33); Chapter 7 = 12 items (Q7, 8, 9, 11, 17, 18, 19, 24, 29, 30, 31, 34). Compared with Model 1 (12 / 8 / 12), Model 2 is slightly more balanced and remains dominated by no single chapter.

**Leaked-clue compliance:**
- True/False Q19 tests vertex vs focus: “The vertex of a parabola is the same point as its focus.” Correct answer: **False**.
- Open-Ended Q29 requires classifying `4x² + 9y² − 16x + 18y − 11 = 0` as circle / ellipse / parabola / hyperbola, showing the completing-the-square and/or discriminant steps, and stating the center. Answer: **ellipse**, center **(2, −1)**; completed form `(x−2)²/9 + (y+1)²/4 = 1`.

### 5.2 Full item provenance map

Legend: *Adapted* = based on a supplied question with changed numbers, structure, context, sign/quadrant, or answer format; *Reused* = same task and choices as a source question; *Newly composed* = a new item grounded in a source definition/pattern (required by the brief).

| Q | Section | Ch | Input / format | Topic | Origin | Source basis |
|---|---|---:|---|---|---|---|
| 1 | Multiple Choice | 4 | Multiple Choice | Degree–radian conversion | Adapted | Model 1 Q1; Ch 4 Quiz Q1–Q2; SAAT 4&5 S1 Q9 |
| 2 | Multiple Choice | 4 | Multiple Choice | Right-triangle ratios | Adapted | Ch 4 Quiz Q4; Ch 5 Test Q3; SAAT 4&5 S1 Q3 |
| 3 | Multiple Choice | 4 | Multiple Choice | Period of a sinusoid | Adapted | Model 1 Q4; Ch 4 Test Q16, Bonus 2 |
| 4 | Multiple Choice | 5 | Multiple Choice | Pythagorean identities | Adapted | SAAT 4&5 S1 Q4; Model 1 Q5; Ch 4 Test Q5 |
| 5 | Multiple Choice | 5 | Multiple Choice | Sum/difference identities | Adapted | SAAT 4&5 S3 Q7; Ch 5 Test Q9; Model 1 Q6 |
| 6 | Multiple Choice | 5 | Multiple Choice | Double-angle identities | Adapted | SAAT 4&5 S4 Q1; Ch 5 Test Q14 (sign/quadrant changed) |
| 7 | Multiple Choice | 7 | Multiple Choice | Parabola vertex | Adapted | Model 1 Q7; SAAT 7 Parabola Q4; Ch 7 Test Q1–Q4 |
| 8 | Multiple Choice | 7 | Multiple Choice | Ellipse major axis | Adapted | SAAT 7 Ellipses Q1; Model 1 Q8 |
| 9 | Multiple Choice | 7 | Multiple Choice | Hyperbola asymptotes | Adapted | Model 1 Q32; Ch 7 Test Q14; SAAT 7 Hyperbola Q5 |
| 10 | Multiple Choice | 4 | Multiple Choice | Quadrant signs + 5–12–13 | Adapted | Ch 4 Test Q19; SAAT 4&5 S1 Q2; Ch 4 Test Q9 |
| 11 | Complete the Sentence | 7 | Short answer | Parabola definition (directrix) | Adapted | SAAT 7 p. 84 printed property; links to Q19 |
| 12 | Complete the Sentence | 4 | Short answer | Degree–radian conversion (240°) | Adapted | Ch 5 Test Q5; Ch 4 Quiz Q1; Model 1 Q1 (angle changed) |
| 13 | Complete the Sentence | 4 | Short answer | Exact value sin 330° | Adapted | SAAT 4&5 S1 Q6; Ch 4 Quiz Q8 (angle changed) |
| 14 | Complete the Sentence | 5 | Short answer | 2 sin 15° cos 15° | Adapted | Ch 5 Test Q10; SAAT 4&5 S4 Q3 (angle changed) |
| 15 | Complete the Sentence | 5 | Short answer | cos 2θ from sin θ = 3/5 | Adapted | SAAT 4&5 S4 Q2/Q1; Ch 5 Test Q14 |
| 16 | Complete the Sentence | 5 | Short answer | Least positive solution of 2 sin x − 1 = 0 | Adapted | Model 1 Q27; Ch 5 Test Q12; SAAT 4&5 S4 Q8 |
| 17 | Complete the Sentence | 7 | Short answer | Parabola vertex–focus distance | Adapted | SAAT 7 Parabola Q3; Ch 7 Test Q3; Model 1 Q30 |
| 18 | Complete the Sentence | 7 | Short answer | Circle radius | Adapted | Ch 7 Test Q18; Model 1 Q9; SAAT 7 Ellipses Q10 |
| 19 | True / False | 7 | True/False | Vertex vs focus | Newly composed | Required leaked-clue item; SAAT 7 p. 84 definition |
| 20 | True / False | 4 | True/False | Definition of coterminal angles | Newly composed | Definition applied in Ch 4 Quiz Q3, Ch 4 Test Q6, Model 1 Q11 |
| 21 | True / False | 4 | True/False | Period of y = 3 sin 2x is 2π (false) | Adapted | Model 1 Q4, Q22; Ch 4 Test Q16; SAAT-style period statements |
| 22 | True / False | 5 | True/False | sin(α+β) ≠ sin α + sin β (false) | Newly composed | SAAT 4&5 p. 96 sum formulas; S3 Q8–Q10; Ch 5 Test Q8–Q9 |
| 23 | True / False | 5 | True/False | cos θ = 1/2 has exactly two solutions on [0°, 360°) (true) | Adapted | SAAT 4&5 S4 Q7–Q9; Ch 5 Quiz Q1–Q2; Ch 5 Test Q12 |
| 24 | True / False | 7 | True/False | Hyperbola eccentricity > 1 (true) | Adapted | SAAT 7 Hyperbola Q8; p. 88 property; Model 1 Q24 counterpart |
| 25 | Open-Ended | 4 | Structured (3 boxes + work) | Trig functions from (−5, 12) | Adapted | Ch 4 Quiz Q9; Ch 4 Test Q9 (point changed) |
| 26 | Open-Ended | 4 | Short answer + work | Triangle area, A = 30°, b = 12, c = 8 | Adapted | Ch 4 Test Q5; Model 1 Q26 (numbers changed) |
| 27 | Open-Ended | 5 | Multi-value + work | Solve 2 sin x − √3 = 0 on [0, 2π) | Adapted | Model 1 Q27; Ch 5 Test Q12; SAAT 4&5 S4 Q7–Q9 (coefficients changed) |
| 28 | Open-Ended | 5 | Structured (3 boxes + work) | Double-angle values from sin θ = 4/5 | Adapted | Ch 5 Test Q14 (3/5 → 4/5); SAAT 4&5 S4 Q1–Q2 |
| 29 | Open-Ended | 7 | Select + center + work | Classify conic & show steps | Newly composed | Required leaked-question pattern; SAAT 7 p. 88 discriminant/completing square; Ch 7 Test Q17, Q20 |
| 30 | Open-Ended | 7 | 4p box + equation + work | Parabola equation from vertex and focus | Adapted | Model 1 Q30; Ch 7 Test Q1–Q4; SAAT 7 Parabola Q8 (points changed) |
| 31 | Open-Ended | 7 | Structured (3 boxes + work) | Hyperbola center, transverse axis, eccentricity | Adapted | SAAT 7 Hyperbola Q1–Q3, Q6; Ch 7 Test Q10–Q14; Model 1 Q18, Q31 |
| 32 | Open-Ended | 4 | Short answer + work | Law of Sines, A = 30°, B = 45°, BC = 10 | Adapted | Ch 4 Test Q12; SAAT 4&5 S2 Q3; Model 1 Q26 (data changed) |
| 33 | Bonus | 5 | Multiple choice | sin 4θ from cos θ = −4/5 in QII | Adapted | Ch 5 Quiz Bonus (same task; converted to MC) |
| 34 | Bonus | 7 | Multiple choice | Hyperbola eccentricity from product form | Reused | Ch 7 Test Bonus (same question and choices) |

### 5.3 Model 2 answer summary (for audit)

1 B; 2 A; 3 C; 4 B; 5 B; 6 A; 7 B; 8 C; 9 B; 10 A; 11 directrix; 12 4π/3; 13 −1/2; 14 1/2; 15 7/25; 16 π/6; 17 4; 18 7; 19 False; 20 True; 21 False; 22 False; 23 True; 24 True; 25 sin = 12/13, cos = −5/13, tan = −12/5; 26 24 cm²; 27 π/3 and 2π/3; 28 sin 2θ = 24/25, cos 2θ = −7/25, tan 2θ = −24/7; 29 Ellipse, center (2, −1); 30 4p = 20, (x − 1)² = 20(y + 2); 31 center (1, −2), transverse axis 8, eccentricity 5/4; 32 10√2 cm; 33 B (−336/625); 34 B (√13/3).

Mixed-attempt verification run: 31/34 (91%) with Q7 and Q22 wrong and Q34 blank → 2 mistakes recorded (Q7, Q22), 1 unanswered not recorded; section scores 9/10, 8/8, 5/6, 8/8, 1/2; chapter scores 11/11, 10/11, 10/12. Clean all-correct run: 34/34 (100%), 0 mistakes. This matches the answer summary exactly.

---

## 6. Source extraction uncertainties and manual-verification flags

1. **Combined lesson quizzes (structural).** Requested standalone Lesson 1/2/3 quizzes do not exist in `All AssessG12.pdf`; the source ships combined Lessons 1–3 quizzes. No artificial split was made.
2. **No printed keys for `All AssessG12.pdf` or `finalteacher.pdf`.** All keys/solutions are independent. Confidence is high, with the nuanced items flagged below.
3. **Chapter 4 Quiz Q4 (missing quadrant).** Keyed B (4/5) under the standard acute-angle/right-triangle intent. A rigorous reading would require `±4/5`. Flagged in the solution.
4. **Chapter 5 Quiz Q3 (absolute-value nuance in option D).** Keyed C as the intended non-equivalent expression; D equals `|sec θ|`, not `sec θ` globally. Flagged in the solution.
5. **Misprint “Hypresents.”** Ch 7 Test Q4 and SAAT Ch. 7 Section 14 Q4: choice text appends “(printed misprint; intended: Hyperbola)” for clarity.
6. **`mLN = 45°` in SAAT Ch. 4&5 Section 2 Q4.** Normalised to `m∠N = 45°` from the diagram.
7. **Approximation-based answer choices.** SAAT Ch. 4&5 S1 Q10 and Ch. 4 Test Q14 expect 11 cm and 22 cm using π ≈ 22/7; solutions state both exact and approximate values.
8. **Typographical/wording normalisation only.** A few prompts were lightly punctuated or LaTeX-typeset (e.g. “Cos 135 = …” → `\cos135^\circ=\ldots`; “Find accurate value” → “Find the exact value”); numbers, expressions, choices, answers and question order are unchanged.
9. **Model 1 chapter label.** The teacher PDF says “Chapters 4, 5 & 6” on its cover; the app treats conics as Chapter 7 for chapter analytics and notes the source wording.
10. **Model 1 section 4 is multiple-choice.** “Open-Ended Problems” in the source instructs “choose the best complete answer”; kept as multiple choice and scored automatically.
11. **Model 2 depends on prompt-supplied patterns.** Its structure (34 questions with 5 sections), fill-in Complete-the-Sentence format, structured Open-Ended format and two leaked question clues come from the build brief, not from `finalteacher.pdf`. It is clearly labelled as a practice prediction, not official.
12. **Written-response grading.** Proofs, explanations and “show your work” items are self-marked; Model 2 Open-Ended written reasoning is not auto-graded. This is intentional, not an extraction gap.
13. **No official marking schemes for written items.** Step-by-step solutions are model answers; alternate valid methods may exist.
14. **Diagrams are crops of scanned pages.** Minor scan texture/rotation from the source remains; no geometry or labels were altered. Crop boxes were chosen to exclude neighbouring questions and coloured tab strips; all labels were inspected visually.
15. **Printed-paper pagination** depends on the browser/print engine; content and print CSS were verified in Chromium/Edge, not on every printer.
16. **Per-question lesson mapping is not identifiable for the combined quizzes.** `All AssessG12.pdf` labels only the quiz header (“Lessons 1, 2, and 3”); it does not print a lesson number beside each question, and the topic sequence does not reliably match lesson boundaries. Questions therefore carry chapter + topic + source question number, and the quiz itself carries the combined `Lesson 1`, `Lesson 2`, `Lesson 3` coverage tags. SAAT sections provide the lesson-level grouping for those collections.

---

## 7. Final content checklist

- [x] All four PDFs inspected (32 pages total including covers/blanks).
- [x] Every extractable question accounted for: 80 assessment items + 35 SAAT 4&5 + 28 SAAT 7 + 32 Model 1 + 34 Model 2 = 209.
- [x] No accidental duplicates (209 unique global IDs).
- [x] Every MC/TF question has complete choices and one keyed answer.
- [x] Every auto-graded non-MC item has accepted answers and a display answer; equivalence tested.
- [x] Every question has hint, solution steps, “why”, rule IDs and source reference.
- [x] Every diagram path exists, loads, and is attached only to its verified question (15/15).
- [x] All printed SAAT keys matched (63/63).
- [x] Model 1 preserves 32 questions, order, choices, sections, phrasing (with cover wording note).
- [x] Model 2 has exactly 10 + 8 + 6 + 8 + 2 = 34 questions, all source-mapped.
- [x] Every downloadable paper (9 collections × solved/unsolved) builds complete items, solutions, diagrams and correct markers.
