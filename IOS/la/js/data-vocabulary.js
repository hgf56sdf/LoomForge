/* Grade 12 English Language Arts — vocabulary
 * Source: Grade 12 Study Guide - Mock Exam.pdf pp. 3–4 ("Vocabulary – 21 words by selection")
 * Every word, definition, part of speech, and example sentence is taken from the PDF.
 */
(function () {
  'use strict';

  window.StudyContent = window.StudyContent || {};

  window.StudyContent.vocabMeta = {
    title: 'Vocabulary – 21 words by selection',
    subtitle: 'Each word with its definition and an example.',
    count: 21,
    sourcePages: [3, 4]
  };

  window.StudyContent.vocabGroups = [
    {
      id: 'hamlet',
      label: 'Hamlet (Scenes from Acts I, II, III)',
      shortLabel: 'Hamlet',
      sourcePage: 3,
      description: 'Five words from the Hamlet selection.'
    },
    {
      id: 'hamlet-problems',
      label: '“Hamlet and His Problems”',
      shortLabel: '“Hamlet and His Problems”',
      sourcePage: 3,
      description: 'Five words from “Hamlet and His Problems.”'
    },
    {
      id: 'world-sleeps',
      label: 'When the World Sleeps',
      shortLabel: 'When the World Sleeps',
      sourcePage: 4,
      description: 'Five words from When the World Sleeps.'
    },
    {
      id: 'gawain',
      label: 'Sir Gawain and the Green Knight',
      shortLabel: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      description: 'Six words from Sir Gawain and the Green Knight.'
    }
  ];

  window.StudyContent.vocabulary = [
    {
      id: 'vocab-boisterous',
      word: 'boisterous',
      partOfSpeech: 'adjective',
      definition: 'loud and chaotic',
      example: 'The boisterous crowd cheered until midnight.',
      selectionId: 'hamlet',
      selection: 'Hamlet (Scenes from Acts I, II, III)',
      sourcePage: 3,
      context: 'From the Hamlet selection. The mock exam tests boisterous in a “used correctly?” item: it means loud and chaotic, not calm and quiet.'
    },
    {
      id: 'vocab-filial',
      word: 'filial',
      partOfSpeech: 'adjective',
      definition: 'relating to appropriate behavior from a son or daughter',
      example: 'Out of filial duty, he cared for his elderly father.',
      selectionId: 'hamlet',
      selection: 'Hamlet (Scenes from Acts I, II, III)',
      sourcePage: 3,
      context: 'From the Hamlet selection. The mock exam asks you to explain why filial is wrong for a puppy: it describes the appropriate behavior or duty of a son or daughter, not a pet.'
    },
    {
      id: 'vocab-insolence',
      word: 'insolence',
      partOfSpeech: 'noun',
      definition: 'an attitude of rudeness or disrespect',
      example: 'His insolence toward the judge cost him the case.',
      selectionId: 'hamlet',
      selection: 'Hamlet (Scenes from Acts I, II, III)',
      sourcePage: 3,
      context: 'From the Hamlet selection. The guide’s example shows insolence as rudeness or disrespect directed at someone in authority—here, a judge.'
    },
    {
      id: 'vocab-retrograde',
      word: 'retrograde',
      partOfSpeech: 'adjective',
      definition: 'contrary to the norm by moving backward',
      example: 'Returning to handwritten records was a retrograde step.',
      selectionId: 'hamlet',
      selection: 'Hamlet (Scenes from Acts I, II, III)',
      sourcePage: 3,
      context: 'From the Hamlet selection. The example treats a return to handwritten records as a step backward—contrary to the normal direction of progress.'
    },
    {
      id: 'vocab-trappings',
      word: 'trappings',
      partOfSpeech: 'noun',
      definition: 'clothing or other exterior characteristics',
      example: 'He enjoyed the trappings of power: the robes, the guards, the crown.',
      selectionId: 'hamlet',
      selection: 'Hamlet (Scenes from Acts I, II, III)',
      sourcePage: 3,
      context: 'From the Hamlet selection. The example lists robes, guards, and a crown as the exterior signs of power—the trappings of power.'
    },
    {
      id: 'vocab-intractable',
      word: 'intractable',
      partOfSpeech: 'adjective',
      definition: 'difficult to control; stubborn',
      example: 'The leak proved intractable; it returned every winter.',
      selectionId: 'hamlet-problems',
      selection: '“Hamlet and His Problems”',
      sourcePage: 3,
      context: 'From “Hamlet and His Problems.” The mock exam tests intractable in a situation item: an intractable problem is stubborn and difficult to control or solve.'
    },
    {
      id: 'vocab-ruse',
      word: 'ruse',
      partOfSpeech: 'noun',
      definition: 'a trick or ploy intended to deceive someone',
      example: 'Hamlet’s madness may be a ruse to fool the king.',
      selectionId: 'hamlet-problems',
      selection: '“Hamlet and His Problems”',
      sourcePage: 3,
      context: 'From “Hamlet and His Problems.” The guide notes that Hamlet’s madness may be a ruse—a trick meant to deceive the king. The mock exam asks you to use ruse in a sentence with clear context.'
    },
    {
      id: 'vocab-stratification',
      word: 'stratification',
      partOfSpeech: 'noun',
      definition: 'a system or classification consisting of various layers',
      example: 'The play shows the stratification of the court, from king to servant.',
      selectionId: 'hamlet-problems',
      selection: '“Hamlet and His Problems”',
      sourcePage: 3,
      context: 'From “Hamlet and His Problems.” The example describes the court as layered, from king to servant—a system of levels.'
    },
    {
      id: 'vocab-superfluous',
      word: 'superfluous',
      partOfSpeech: 'adjective',
      definition: 'more than is needed or wanted; extra and unnecessary',
      example: 'Cut every superfluous word from your essay.',
      selectionId: 'hamlet-problems',
      selection: '“Hamlet and His Problems”',
      sourcePage: 3,
      context: 'From “Hamlet and His Problems.” The mock exam tests superfluous in a usage item: superfluous means extra and unnecessary, so chairs that are needed cannot be superfluous.'
    },
    {
      id: 'vocab-vicarious',
      word: 'vicarious',
      partOfSpeech: 'adjective',
      definition: 'felt or imagined through the experiences of someone else',
      example: 'Grandfather enjoyed a vicarious adventure through my travel photos.',
      selectionId: 'hamlet-problems',
      selection: '“Hamlet and His Problems”',
      sourcePage: 3,
      context: 'From “Hamlet and His Problems.” The mock exam tests vicarious in a situation item: a vicarious experience is felt through someone else’s experience, not directly.'
    },
    {
      id: 'vocab-always',
      word: 'always',
      partOfSpeech: 'adverb',
      definition: 'happening at all times',
      example: 'The family always prayed together before a journey.',
      selectionId: 'world-sleeps',
      selection: 'When the World Sleeps',
      sourcePage: 4,
      context: 'From When the World Sleeps. The example shows an action repeated on every journey—happening at all times.'
    },
    {
      id: 'vocab-aware',
      word: 'aware',
      partOfSpeech: 'adjective',
      definition: 'having knowledge or understanding of something, especially a fact, situation or possible danger',
      example: 'They were aware that the borders were still unclear.',
      selectionId: 'world-sleeps',
      selection: 'When the World Sleeps',
      sourcePage: 4,
      context: 'From When the World Sleeps. The guide’s definition includes awareness of a fact, a situation, or a possible danger; the example shows awareness that the borders were unclear.'
    },
    {
      id: 'vocab-progress',
      word: 'progress',
      partOfSpeech: 'noun',
      definition: 'movement toward a goal; improvement',
      example: 'The travelers made slow progress on the crowded road.',
      selectionId: 'world-sleeps',
      selection: 'When the World Sleeps',
      sourcePage: 4,
      context: 'From When the World Sleeps. In the example, progress is slow movement toward a goal—the travelers advancing on a crowded road.'
    },
    {
      id: 'vocab-suddenly',
      word: 'suddenly',
      partOfSpeech: 'adverb',
      definition: 'happening unexpectedly',
      example: 'Suddenly, the train stopped in the middle of the night.',
      selectionId: 'world-sleeps',
      selection: 'When the World Sleeps',
      sourcePage: 4,
      context: 'From When the World Sleeps. The example shows an unexpected event: a train stopping in the middle of the night.'
    },
    {
      id: 'vocab-wear',
      word: 'wear',
      partOfSpeech: 'verb',
      definition: 'to have something on a part of one’s body',
      example: 'She chose to wear her grandmother’s shawl for the trip.',
      selectionId: 'world-sleeps',
      selection: 'When the World Sleeps',
      sourcePage: 4,
      context: 'From When the World Sleeps. The guide defines wear as having something on a part of the body, as in wearing a grandmother’s shawl.'
    },
    {
      id: 'vocab-courteous',
      word: 'courteous',
      partOfSpeech: 'adjective',
      definition: 'polite or respectful',
      example: 'Gawain remained courteous even to his strange host.',
      selectionId: 'gawain',
      selection: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      context: 'From Sir Gawain and the Green Knight. The example shows Gawain staying polite and respectful even toward a strange host.'
    },
    {
      id: 'vocab-delicacy',
      word: 'delicacy',
      partOfSpeech: 'noun',
      definition: 'an expensive or rare food item',
      example: 'The feast included every delicacy of the season.',
      selectionId: 'gawain',
      selection: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      context: 'From Sir Gawain and the Green Knight. In this selection, delicacy means a rare or expensive food item—the seasonal dishes at a feast.'
    },
    {
      id: 'vocab-fortitude',
      word: 'fortitude',
      partOfSpeech: 'noun',
      definition: 'mental and emotional strength that helps someone face difficulty, pain or danger with courage',
      example: 'Gawain faced the axe with fortitude.',
      selectionId: 'gawain',
      selection: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      context: 'From Sir Gawain and the Green Knight. The mock exam tests fortitude in a situation item: fortitude is mental and emotional strength to face difficulty with courage.'
    },
    {
      id: 'vocab-graceful',
      word: 'graceful',
      partOfSpeech: 'adjective',
      definition: 'having elegance and beauty of movement or expression',
      example: 'The lady’s graceful words hid a test.',
      selectionId: 'gawain',
      selection: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      context: 'From Sir Gawain and the Green Knight. The example links graceful words with elegance of expression—and notes that they hid a test.'
    },
    {
      id: 'vocab-malice',
      word: 'malice',
      partOfSpeech: 'noun',
      definition: 'ill will; the intention or desire to do evil',
      example: 'The knight’s challenge seemed full of malice.',
      selectionId: 'gawain',
      selection: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      context: 'From Sir Gawain and the Green Knight. The example describes a challenge that seemed full of ill will—the desire to do evil.'
    },
    {
      id: 'vocab-sovereign',
      word: 'sovereign',
      partOfSpeech: 'adjective',
      definition: 'possessing the highest power or authority to govern, make decisions or enforce laws',
      example: 'King Arthur was the sovereign ruler of Camelot.',
      selectionId: 'gawain',
      selection: 'Sir Gawain and the Green Knight',
      sourcePage: 4,
      context: 'From Sir Gawain and the Green Knight. The mock exam tests sovereign in a usage item: sovereign means possessing the highest power or authority to govern.'
    }
  ];

  window.StudyContent.vocabTips = {
    title: 'Vocabulary question tips',
    sourcePage: 4,
    items: [
      { label: 'Situation questions', text: 'match the definition, not just the topic.' },
      { label: 'Yes / No questions', text: 'check the meaning first, then choose the option with the CORRECT reason.' },
      { label: 'Use in a sentence', text: 'add context clues so your sentence shows the meaning (not just “It was a ruse.”).' },
      { label: 'Explain why it is wrong', text: 'give the true meaning, say why it does not fit, then rewrite the sentence correctly.' }
    ]
  };
})();
