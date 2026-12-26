/* ==========================================================================
   Physics Final Study Platform — Content and question metadata
   Counts, extraction notes, syllabus map and source flags used for auditing.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});

  PP.metadata = {
    version: '1.1.0',
    syllabus: [
      { chapter: 21, title: 'Electric Fields', sections: ['Measuring Electric Fields', 'Applications of Electric Fields'] },
      { chapter: 22, title: 'Current Electricity', sections: ['Current and Circuits', 'Using Electrical Energy'] },
      { chapter: 23, title: 'Series and Parallel Circuits', sections: ['Simple Circuits', 'Applications of Circuits'] },
      { chapter: 24, title: 'Magnetic Fields', sections: ['Understanding Magnetism', 'Applying Magnetic Forces'] },
      { chapter: 25, title: 'Electromagnetic Induction', sections: ['Inducing Currents', 'Applications of Induced Currents'] }
    ],
    counts: {
      presentationPdfs: 10,
      lessons: 10,
      learningBlocks: 79,
      mainIdeaBlocks: 28,
      definitionBlocks: 1,
      definitionItems: 3,
      formulaBlocks: 18,
      formulaCards: 28,
      workedExamples: 13,
      rememberBlocks: 2,
      comparisonTables: 7,
      examTipBlocks: 10,
      lessonTestMcqs: 30,
      saatQuestions: 111,
      saatCalculation: 47,
      saatConceptual: 64,
      saatPracticeVariations: 47,
      saatConceptualOriginalRepeats: 64,
      compilationQuestions: 105,
      compilationUnits: 4,
      compilationModules: 17,
      compilationFigures: 25,
      oldQuizFiles: 5,
      oldQuizRawEntries: 144,
      oldQuizDuplicatesRemoved: 62,
      oldQuizUniqueQuestions: 82,
      oldQuizChapter23Unique: 42,
      oldQuizGeneralUnique: 20,
      oldQuizChapter24Unique: 20,
      totalQuestionBankMcqs: 298,
      totalStudyUnits: 308
    },
    saatRange: {
      label: '7.21 – 8.29',
      sequence: '7.21–7.102 (82 questions), then 8.1–8.29 (29 questions)',
      gaps: [],
      outOfRangeSourceItems: [
        'Chapter 7 Try It questions 7.1–7.6 (separate numbering, outside 7.21–8.29)',
        'Chapter 8 questions 8.30–8.34 (after 8.29)'
      ]
    },
    flaggedForReview: [
      { id: '7.76', chapter: 'SAAT', issue: 'Printed solution ends with Ω instead of A. Answer choice 10 is unambiguous and correct (10 A). Non-blocking; source number kept.' },
      { id: '7.77', chapter: 'SAAT', issue: 'Printed solution ends with Ω instead of A. Answer choice 3.5 is unambiguous and correct (3.5 A). Non-blocking; source number kept.' },
      { id: '7.78', chapter: 'SAAT', issue: 'Printed solution ends with V instead of Ω. Answer choice 3 is unambiguous and correct (3 Ω). Non-blocking; source number kept.' },
      { id: '7.84', chapter: 'SAAT', issue: 'Question wording typo “measure the resistor in is” preserved exactly. Intended meaning “measure resistance”; answer Ohmmeter. Non-blocking.' }
    ],
    sourceQuirks: [
      { id: '7.38', note: 'SAAT figure gives a 4 m plate separation with 220 V. The field 55 N/C follows from the printed figure; the value and answer key are preserved. The practice variation uses 180 V and 3.0 m.' },
      { id: '7.62', note: 'The printed answer choices include “14” among otherwise calculated values; 45 W at choice D is correct and verified.' },
      { id: 'compilation-unit-4', note: 'The compilation contents label reads “Questions 8.1 to 8.29 · 30 questions”. The bank contains 30 questions (numbered 76–105), and all 105 compilation questions are included.' },
      { id: 'old-quiz-general-overlap', note: 'General Electricity is a separate old quiz source. Its 20 questions are kept in full; some repeat concepts from the Chapter 23 test in different wording. Duplicate removal was applied to the Model A / Model B pairs as specified.' }
    ],
    extraction: {
      presentations: 'Text extracted locally with PyMuPDF from all 10 PDFs; equations, figures and text reviewed.',
      saat: 'Scanned image PDF. All 15 pages read visually at high resolution; no embedded text layer. Originals transcribed, solutions written and practice answers recalculated.',
      compilation: 'Text, answer key and embedded figures extracted from the PDF. All 105 questions and 105 answers normalized and compared programmatically against the extracted text/key.',
      oldQuizzes: 'DOCX XML text extracted from all five files. Model A/B stems and choice sets compared programmatically; 42/42 and 20/20 matched. No answer key was present in the DOCX files, so every answer was solved and verified.'
    },
    duplicateAudit: {
      chapter23: {
        files: ['Electricity_Ch23_Test_Model_A.docx', 'Electricity_Ch23_Test_Model_B.docx'],
        rawEntries: 84,
        matchedStems: 42,
        kept: 42,
        removed: 42,
        method: 'Same 42 stems; question order shuffled and choice order shuffled. Model A wording and choice order kept as display copy.'
      },
      chapter24: {
        files: ['Magnetic_Fields_Ch24_Quiz.docx', 'Magnetic_Fields_Ch24_Quiz_Model_B.docx'],
        rawEntries: 40,
        matchedStems: 20,
        kept: 20,
        removed: 20,
        method: 'Same 20 stems; question order and most choice orders shuffled. Model A wording and choice order kept as display copy.'
      }
    },
    progressModel: {
      storageKey: 'physicsFinalPrep.v1',
      overallUnits: '10 lessons + 111 SAAT questions + 105 compilation questions + 82 old-quiz questions = 308',
      lessonRule: 'Reached end of blocks AND answered all 3 lesson-check questions',
      saatRule: 'Original studied (Steps 1–2) and practice completed (Step 3); counts once',
      quizRule: 'Finalized once: correct_first, correct_second, incorrect or skipped',
      firstAttempt: 'First answer on each question across lesson checks, SAAT practice, compilation and old quizzes',
      hints: 'Compilation and old quiz questions where a hint was shown after a first incorrect answer'
    },
    v11: {
      lessonRedesign: 'Each of the 10 lessons was condensed into short, exam-focused summary blocks using only: Main Idea, Important Definition(s), Formula, Short Example, Remember, Exam Tip and small Comparison Table. Lesson tests (30 MCQs) are unchanged so existing lesson scores stay compatible.',
      mistakeReview: {
        sources: ['Learn lesson checks', 'SAAT practice', 'Compilation', 'Old Quizzes', 'Final Exam Simulator'],
        priority: 'wrongCount descending, then lastResult === wrong, then most recent wrong',
        deletionPolicy: 'Never auto-deleted after a correct retry; correct retries increase correctRetries and keep the item saved',
        storage: 'state.mistakes',
        migration: 'Existing wrong attempts from saved progress are backfilled once (mistakeBackfillDone flag)'
      },
      examSimulator: {
        full: { questions: 40, perChapter: 8, minutes: 60 },
        short: { questions: 20, perChapter: 4, minutes: 30 },
        verifiedPoolEntries: 375,
        poolSources: ['Learn checks 30', 'SAAT originals 111', 'SAAT practice variants 47', 'Compilation 105', 'Old Quizzes 82'],
        rules: 'Unique keys and unique normalized stems within one exam; no answers shown until submission; wrong or unanswered questions feed Mistake Review; history saved (latest 25); active exam and timer persist in localStorage'
      },
      studyPlan: {
        day1Tasks: 11,
        day2BaseTasks: 8,
        totalTasks: 19,
        manualTasks: ['d2-formulas (Revise important formulas)'],
        carryOver: 'Unfinished Day 1 tasks can be moved manually to Day 2 at any time, or automatically when the date passes Day 1; carried tasks remain incomplete and are never marked done by redistribution.',
        formulaSheetCount: 28
      }
    }
  };
})();
