CHEMISTRY SAAT PREPARATION
Offline Chemistry Final Exam Learning & Practice Website
=====================================================================

WHAT THIS IS
------------
A complete offline study application for the Chemistry SAAT final exam,
built with only HTML5, CSS3 and vanilla JavaScript (ES6+).
There is no backend, no Node.js/Python runtime, no database, no framework,
no build step, no npm package and no internet requirement.

Everything runs by opening index.html in a modern browser (Chrome, Edge,
Firefox or Safari). Keep the whole folder together when moving the project.

    Double-click:  index.html
    Or open:       file:///.../CHEMSITRY/index.html


SOURCE MATERIAL AND SCOPE
-------------------------
The only educational source is:  zama SAAT chemistry.pdf

The PDF is a 70-page scanned book excerpt (book pages 358-427) containing
Chapters 1-11. It does not print the word "Part". In this project, "Part 4",
"Part 5" and "Part 6" mean the three chapters whose original question numbers
are 4.x, 5.x and 6.x:

    Part 4 - Chemical Calculations ...................... pages 381-389
    Part 5 - Reaction Rate and Chemical Equilibrium ...... pages 390-395
    Part 6 - Mixtures and Solutions ...................... pages 396-401

No content from Chapters 1-3 or 7-11 is used anywhere in the app.

Question inventory (verified by OCR cross-check and independent chemistry
verification):

    Part 4: 79 main-bank questions (4.1-4.79) + 10 Try It questions = 89
    Part 5: 52 main-bank questions (5.1-5.52) + 10 Try It questions = 62
    Part 6: 51 main-bank questions (6.1-6.51) + 10 Try It questions = 61
    TOTAL: 212 questions

About the Try It pages:
Each included chapter ends with a separate "Try It" quiz page containing ten
more questions (printed 1-10 inside the chapter, shown on the page as
4.1-4.10, 5.1-5.10, 6.1-6.10) and a printed answer key. These restart the
chapter numbering, so they cannot share the main IDs 4.1, 4.2, etc. They are
included as a clearly labelled "Try It" set with internal IDs 4.t1-4.t10,
5.t1-5.t10 and 6.t1-6.t10. In the interface they appear as "Try It 4.1",
"Try It 5.1", etc. This way no question from the three parts is skipped and
the original main numbering 4.1-4.79, 5.1-5.52 and 6.1-6.51 is preserved.

What is preserved:
- Original wording, question order/numbering, numerical values, units and all
  answer choices (apart from converting printed math/chemical notation into
  proper HTML subscripts, superscripts, arrows and symbols).
- Original diagrams relevant to questions (4.21, 4.30, 4.39, 5.5, 5.6, 5.8,
  5.9, 5.11, Try It 5.4, 6.35) were cropped from the PDF into assets/images
  and are shown in the app and embedded in downloaded HTML reports.

Minor source spelling/grammar is kept as printed (for example "Charl's law",
"cabon", "ballon", "conservatives", "disssaved", "Iron filling"). This is
intentional fidelity to the source wording.

VERIFIED ANSWERS AND FLAGGED SOURCE QUIRKS
------------------------------------------
All 212 answers were checked against the printed arrows/answer keys and
independently verified chemically. The printed keys agree with the verified
answers. The following source ambiguities/quirks are flagged inside the app
(in the worked solution and exports) rather than silently changed:

1. Try It 4.9 (200 mL H2SO4 in 1 L): printed key A = 16.66%. This treats 1 L
   as water so the total solution volume is 1200 mL. If 1 L were total
   solution volume, the answer would be 20%, which is not an option. Key A is
   kept and the assumption is explained.
2. Question 6.37: the question and choices use Pa, while the printed worked
   solution writes kPa. The ratio gives 20 and choice A is kept; units follow
   the printed question.
3. Question 6.32: the wording says "molarity" for 20 mol in 1000 g of water.
   That is actually molality = 20 mol/kg; printed key C = 20 is kept with a note.
4. Try It 4.7: printed key C = 6 is explained as six directional molar ratios
   (three pairs x two directions). Some textbooks count only the 3 pairs.
5. Question 5.17: the source treats k as temperature-dependent only. The note
   mentions that modern kinetics also treats a catalyst as changing k by
   lowering Ea; the printed key C is kept.
6. Question 4.42 and 4.45: wording follows the source; the general/combined
   gas law versus ideal gas law distinction is explained in the solutions.

No questions, choices, values or answers were invented, and no questions were
duplicated to reach the exam total.


HOW TO USE THE WEBSITE
----------------------
Top navigation (desktop):
    Overview | Learn | Practice | Final Exam
    + progress pill, Mistakes button, light/dark theme toggle

On small screens (<= 960 px) the main tabs move to a fixed bottom bar:
    Home | Learn | Practice | Exam | Mistakes
The theme toggle and compact progress pill stay in the header.

1) DASHBOARD / OVERVIEW
   - Welcome panel + overall completion ring.
   - Six live statistics: total questions (212), completed, remaining, correct
     answers, incorrect answers, and overall progress percentage.
   - Progress by part (Part 4, 5, 6) with bars and Study/Practice shortcuts.
   - Study streams: learning blocks, questions mastered in Learn, practice
     coverage, overall accuracy, best final-exam score.
   - Mistakes callout, recent exam history, Downloads & Reports, and Reset.

2) LEARN
   Two modes and a Part 4 / Part 5 / Part 6 selector.

   a) Learn the Material - 10 blocks per part (30 total)
      Each block teaches one concept and includes: simple explanation,
      important definitions, formulas with symbol explanations, step-by-step
      worked examples, important notes, common mistakes, key information to
      memorize, and a short summary.
      Use the sidebar (desktop) or "Jump to block" dropdown (tablet/mobile),
      Previous/Next, and "Mark as completed". Completion is saved at once.

   b) Learn SAAT Questions - every one of the 212 questions has three sections:
      01 ORIGINAL QUESTION
         Exact source wording, original number, choices and figure.
      02 STEP-BY-STEP SOLUTION
         What is asked, what is given, concept tested, formula/rule, why it
         applies, numbered working steps, final answer, why other choices do
         not fit, and any source/accuracy note.
      03 SOLVE IT YOURSELF
         The same question again with selectable choices, Check Answer, a
         conceptual hint and retry on a wrong answer, and a "Mastered" status
         with saved progress on a correct answer. Use Next/Previous question
         or the sidebar/dropdown to navigate.

3) PRACTICE
   - Choose ALL PARTS (212), PART 4 (89), PART 5 (62) or PART 6 (61).
   - The session shows question X of N, original label/number, the original
     question, its figure, choices, progress bar, elapsed time and live tally.
   - TWO-ATTEMPT SYSTEM (exact behaviour):
       First attempt correct  -> success; recorded as "correct on first attempt".
       First attempt wrong    -> NOT marked incorrect; no mistake is saved.
                                 A hint appears, the tried option is set aside,
                                 and one attempt remains.
       Second attempt correct -> success; recorded as "correct on second attempt".
       Second attempt wrong   -> marked incorrect; correct answer and the full
                                 worked solution are shown, and the question is
                                 added to Mistakes Review with both wrong answers.
     There is no unlimited-attempt mode in Practice.
   - Pause & exit keeps the session saved; Resume continues where you stopped.
     Refreshing the page during a session also restores it.
   - End-of-session summary: total, correct, incorrect, first-attempt correct,
     second-attempt correct, accuracy, time spent, and buttons for Retry
     incorrect, Restart session, Review solutions, and Return to part selection.

4) MISTAKES REVIEW (header Mistakes button / dashboard callout / mobile nav)
   - Every question missed after two attempts appears here automatically.
   - Saved record: original part and number, question reference, both wrong
     answers, correct answer, date, attempts when logged (= 2), times missed,
     and review status.
   - Filters: All mistakes, Part 4, Part 5, Part 6, Not yet reviewed,
     Successfully reviewed.
   - Opening a mistake does NOT remove it or mark it reviewed. You can read the
     original question, review the worked solution, and retry the question.
     Only a correct retry marks it "Understood". A wrong retry leaves it in the
     "Not yet reviewed" list so you can try again.

5) FINAL EXAM (42-question simulator)
   - Default paper: CHEMISTRY FINAL EXAM, All Parts, 42 unique questions
     (14 randomly drawn from each part), 60-minute timer.
   - Scope options: All Parts, Part 4 only, Part 5 only, Part 6 only. Each
     option still gives exactly 42 unique questions (all parts have 89/62/61
     unique questions available, so every option is valid). If a part ever had
     fewer than 42 unique questions the app refuses to duplicate questions and
     explains the shortage instead.
   - Timer choices: 30, 45, 60 (default), 90 or 120 minutes.
   - During the exam: question X of 42, original label, question, choices,
     navigation grid with answered/unanswered/current states, progress bar,
     Previous/Next, Submit Exam, and a visual timer ring that turns amber under
     5 minutes and red/pulsing in the final minute. No answers, hints or
     explanations are shown. Answers are saved instantly and can be changed.
   - Active exams survive refresh and auto-resume. A global timer keeps
     running if you switch tabs; at 00:00 the exam submits automatically even
     if you are on another tab (a toast tells you).
   - Manual submission asks for confirmation and warns about unanswered
     questions.
   - Results: total 42, correct, incorrect, unanswered, final percentage, time
     taken, best score, part-by-part performance, and a complete review of all
     42 questions with original text, figure, your answer, correct answer,
     status, and full solution. Filters: All / Incorrect / Unanswered / Correct;
     Expand all / Collapse all.
   - Scoring: 1 mark per correct answer, no negative marking, percentage =
     correct / 42 x 100. Unanswered questions count as 0.

6) DOWNLOADS & REPORTS
   Open Dashboard > Downloads & reports. Every file is generated in the browser
   and downloaded with Blob + URL.createObjectURL as a standalone HTML file
   (no server, no PDF library, no internet). Question figures are embedded as
   data URIs so the file works anywhere and prints cleanly.
   - Solved questions: choose All Parts / Part 4 / Part 5 / Part 6. Includes
     every question, correct answer, hint, full worked solution, notes on wrong
     choices and source notes.
   - Unsolved questions: choose a scope. Questions, choices and figures only;
     no answers, hints or solutions are included.
   - Mistakes report: all logged mistakes with your wrong answers, correct
     answers, explanations and review status (also works when empty).
   - Exam results: latest result (from Dashboard) or any result (from result
     screen/history). Includes summary, part-by-part table, full 42-question
     review with answers and solutions.
   All download controls in the app use the same working export engine.

7) THEME
   The header moon/sun button switches light/dark theme. The preference is
   saved in localStorage under "chemSaat.v1.theme". On a first visit with no
   saved preference the app follows the operating system light/dark setting.
   All app surfaces, buttons, cards, formulas, progress bars, inputs, modals,
   toasts and timers use theme variables. (Exported report files are neutral
   light documents for printing.)


PROGRESS, STATISTICS AND RESET
------------------------------
Progress is saved automatically in localStorage:
    chemSaat.v1.state  - progress, practice sessions, mistakes, exam history
    chemSaat.v1.theme  - light/dark theme

Definitions used by the dashboard (all computed from real activity, never
hardcoded):
- Total questions: 212.
- Questions completed: distinct questions with at least one completion event
  (mastered in Learn, resolved in Practice, or answered in a submitted Exam).
- Questions remaining: 212 - completed.
- Correct answers / Incorrect answers: completed questions grouped by their
  most recent final outcome. (An unanswered exam question does not change a
  question's outcome.)
- Overall completion: (completed questions + completed learning blocks) /
  (212 + 30) x 100.
- Part progress: (completed questions in that part + completed blocks in that
  part) / (questions in part + 10) x 100.
- Learning completion: completed blocks / 30.
- Practice completion: distinct questions resolved in Practice / 212.
- Overall accuracy: correct / (correct + incorrect) x 100 using the latest
  outcome of completed questions.
- Best exam score: highest final-exam percentage across all submitted exams.

Reset: Dashboard > Danger zone > "Reset all progress" opens a confirmation
dialog. Cancel keeps everything. Confirming erases learning blocks, mastered
questions, practice results and any paused session, all mistakes, exam history
and best score. The theme preference is kept. Reset cannot be undone.

If localStorage is blocked by the browser, the app keeps working for the
current tab using in-memory state and shows a console warning; saved progress
across reloads requires localStorage.


PROJECT STRUCTURE
------------------
CHEMSITRY/
  index.html
  README.txt
  css/
    themes.css         light & dark tokens
    style.css          layout, components, views, animations
    responsive.css     breakpoints at 1220/1060/980/960/900/780/700/640/480/380
  js/
    data.js            data registry + helpers
    ui.js              icons, modal/confirm, toasts, render helpers, formatting
    storage.js         safe localStorage wrapper + state defaults
    progress.js        outcomes, statistics, block progress, reset
    mistakes.js        mistake records, filters, review/retry view
    learning.js        Learn view (material + SAAT questions)
    practice.js        Practice sessions, two-attempt logic, summary, review
    exam.js            Final exam setup, timer, scoring, results, review
    export.js          standalone HTML report builders + Blob downloads
    app.js             router/nav, theme, header chrome, dashboard, reset
    content/
      part4-bank-1.js  Q 4.1-4.40
      part4-bank-2.js  Q 4.41-4.79
      part4-try.js     Try It 4.1-4.10
      part5-bank-1.js  Q 5.1-5.26
      part5-bank-2.js  Q 5.27-5.52
      part5-try.js     Try It 5.1-5.10
      part6-bank-1.js  Q 6.1-6.32
      part6-bank-2.js  Q 6.33-6.51
      part6-try.js     Try It 6.1-6.10
      learning-part4.js, learning-part5.js, learning-part6.js  (30 blocks)
      figure-embeds.js base64 JPEG copies of question figures for exports
  assets/images/       cropped source figures used by the app and exports
  docs/superpowers/    design note and implementation plan used during build

Files are loaded with classic <script> tags (not ES modules) on purpose so
that opening index.html directly via file:// works without CORS errors.


TESTING SUMMARY
---------------
Checks performed during development:
- Data validation: 212 unique IDs; Part counts 89/62/61; sequential main
  numbering 4.1-4.79, 5.1-5.52, 6.1-6.51; 4 choices each; valid answer key;
  complete solution fields; 30 complete learning blocks; all figure paths exist;
  OCR cross-check of stems/choices/numbers against the PDF (only known OCR
  artifacts differed).
- Logic tests (Node harness on the same vanilla modules): 16/16 passed -
  counts, fresh stats, learn outcomes, block toggles, two-attempt branches,
  mistake record/review rules, summary accuracy/time, exam building (42 unique;
  all/all subsets; insufficient-pool refusal), scoring, expiry bounds, history/
  best score, reset preserving theme.
- Browser E2E (Chromium via file://): 90/90 checks passed - dashboard, theme
  persistence, learning completion + reload, Learn solve/hint/mastery/Try It,
  Practice first/second/incorrect flows, mistakes open/retry/filters/persistence,
  42-question exam, timer countdown, refresh resume, answer changes, submit
  confirmation, scoring, review filters/expand, single-part exam, auto-submit
  on expiry, auto-submit while on another tab, all download types + content
  checks (including no answer leakage in unsolved exports), reset cancel/confirm,
  no console errors.
- Responsive E2E at 360, 390, 768, 1024 and 1440 px: 107/107 checks passed -
  no horizontal overflow on Dashboard, Learn material, Learn questions,
  Practice selection/session, Mistakes list/detail, Exam setup/active/result
  (including open review), modal fit, dropdown behaviour on tablet/mobile,
  pause/resume, system dark theme on first visit. Extra QA: 44/44 checks -
  accessible names for visible buttons/inputs, no duplicate IDs, discard/replace
  paused practice, all-parts and part counts, Empty mistakes report, Escape on
  modal. Extra edge checks (8/8) confirmed: a reviewed mistake can be reopened
  and retried again, the Dashboard shows Overall accuracy, an active-exam
  ribbon appears off-tab and resumes the exam, and timer expiry closes an open
  submit-confirmation modal before showing the result.
- Additional breakpoint sweep at 320, 900, 940, 961, 980 and 1000 px: 72/72
  checks passed (same views as above, no overflow, no console errors).
- Exported HTML reports were also opened directly in a browser to verify their
  standalone styling and embedded figures.

Breakpoints covered: 320, 360, 390, 768, 900, 940, 961, 980, 1000, 1024, 1440.

Note: test scripts lived in a temporary folder and are not required to run the
website; the website itself has no dependencies.


MANUAL CHECKLIST (QUICK)
------------------------
1. Open index.html. The Dashboard should show 212 total and 0 completed.
2. Toggle theme, reload: theme stays; with no saved theme, system preference is used.
3. Learn > Learn the Material > mark a block complete; reload: it stays complete.
4. Learn > Learn SAAT Questions > choose a wrong answer, check, then correct it.
5. Practice > Part 4 > answer one question wrong twice: it becomes a mistake
   and the full solution appears. Finish a session to see the summary.
6. Mistakes: open the mistake (status stays "Needs review"); retry it wrongly
   (still pending), then correctly (status becomes "Understood").
7. Final Exam > Start Exam: 42 questions, timer counts down, answers persist on
   refresh. Submit (confirm) and view the full review; try a second exam and let
   the timer reach 00:00 to see auto-submit (or shorten time via devtools).
8. Dashboard > Downloads: trigger solved, unsolved, mistakes and exam reports.
9. Dashboard > Reset all progress: cancel once, then confirm; progress clears
   while the theme is kept.
10. Resize to 360 px: bottom navigation appears, menus become dropdowns, and no
    horizontal scrollbar appears.
