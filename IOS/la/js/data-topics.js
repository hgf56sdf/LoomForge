/* Grade 12 English Language Arts — study topics
 * Source: Grade 12 Study Guide - Mock Exam.pdf (Literary Skills pp. 1–2; Grammar p. 5)
 * Content is intentionally kept separate from the interface logic.
 */
(function () {
  'use strict';

  window.StudyContent = window.StudyContent || {};

  window.StudyContent.topics = [
    /* ------------------------------------------------------------------ */
    /* LITERARY SKILLS                                                     */
    /* ------------------------------------------------------------------ */
    {
      id: 'purpose-point-of-view',
      order: 1,
      strand: 'literary',
      strandLabel: 'Literary Skills',
      numberLabel: 'Literary Skill 1',
      title: 'Author’s Purpose and Point of View',
      standard: 'RI.11-12.6',
      sourcePages: [1],
      summary: 'Why writers write, what they believe, and how they answer the other side.',
      intro: 'When an author writes about a topic, two things are happening at once. The author is trying to achieve something—that is the purpose—and asking you to see the topic in a particular way—that is the point of view. The guide tests both, and it often tests them together.',
      objectives: [
        'Distinguish an author’s purpose from the author’s point of view.',
        'Find purpose clues in the main claim and conclusion, and point-of-view clues in strong opinion words.',
        'Explain how a writer’s background can shape a perspective.',
        'Recognise a concession and rebuttal, and explain why an author uses them.'
      ],
      sections: [
        {
          type: 'text',
          heading: 'Purpose: why the author writes',
          paragraphs: [
            '<strong>Author’s purpose</strong> is <em>why</em> the author writes. The guide lists six common purposes: <strong>to persuade, inform, explain, describe, criticize, or entertain</strong>.',
            'To find the purpose, look at the <strong>main claim</strong> and the <strong>conclusion</strong>. The last paragraph often states what the author wants the reader to do, believe, or understand.'
          ]
        },
        {
          type: 'text',
          heading: 'Point of view: what the author believes',
          paragraphs: [
            '<strong>Point of view</strong> is what the author <em>believes</em> about the topic. It is the author’s stance, not the author’s goal.',
            'Look for strong opinion words. The guide’s examples are “I fear,” “I believe,” and “the solution is…”.'
          ]
        },
        {
          type: 'table',
          heading: 'Purpose and point of view side by side',
          columns: ['Question', 'Author’s purpose', 'Point of view'],
          rows: [
            ['What is it?', 'The author’s goal in writing.', 'What the author believes about the topic.'],
            ['Where do I look?', 'The main claim and conclusion; the last paragraph often states what the author wants.', 'Strong opinion words such as “I fear,” “I believe,” or “the solution is…”.'],
            ['Example from “Against the Summary”', 'To persuade teachers to assign fewer books and have students read them fully.', 'Summaries discard nearly everything that makes reading matter, so close attention is being lost.']
          ],
          caption: 'The example is drawn from Passage 1 and its official Answer Key (p. 15).'
        },
        {
          type: 'text',
          heading: 'Background shapes perspective',
          paragraphs: [
            'An author’s <strong>background</strong> is the writer’s job or experience—for example, a scientist, a translator, or a doctor. That experience often explains <em>why</em> the author holds the view expressed in the text.',
            'In “Against the Summary,” the narrator’s twelve years as a translator of literary novels explain why he notices what summaries leave out: small details of language that carry a book’s meaning.'
          ]
        },
        {
          type: 'steps',
          heading: 'Concession and rebuttal',
          intro: 'The author admits that the other side has a point, then answers it. The guide says authors do this to sound <strong>fair and credible</strong>.',
          items: [
            {
              title: 'Concede',
              text: 'Admit the part of the other side that has a point. Signal phrases include “Critics are right that…” and “This concern is fair…”.'
            },
            {
              title: 'Turn',
              text: 'Signal the shift with a contrast word: <em>but</em>, <em>yet</em>, <em>still</em>, or <em>nevertheless</em>.'
            },
            {
              title: 'Rebuttal',
              text: 'Answer the concern and return to your own position. The concession does not mean the author has given up the argument.'
            }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          heading: 'What the exam asks',
          toc: false,
          items: [
            'What is the author’s primary purpose?',
            'How does the author respond to critics?',
            'How does his experience shape his point of view?'
          ]
        }
      ],
      keyTerms: [
        { term: 'Author’s purpose', definition: 'Why the author writes: to persuade, inform, explain, describe, criticize, or entertain.' },
        { term: 'Point of view', definition: 'What the author believes about the topic, often revealed through strong opinion words.' },
        { term: 'Author’s background', definition: 'The writer’s job or experience, which often explains why the writer holds a view.' },
        { term: 'Concession', definition: 'Admitting that the other side has a point.' },
        { term: 'Rebuttal', definition: 'Answering the opposing concern, often after but, yet, still, or nevertheless, so the author sounds fair and credible.' }
      ],
      examTips: [
        'For purpose, check the main claim and the conclusion; the last paragraph often states what the author wants.',
        'For point of view, look for strong opinion words such as “I fear,” “I believe,” and “the solution is…”.',
        'If a question asks how the author responds to critics, look for a concession followed by a rebuttal.',
        'If a question asks about the author’s job or experience, explain how it shapes the view—not just what the job is.'
      ],
      misconceptions: [
        {
          myth: 'Purpose and point of view mean the same thing.',
          correction: 'Purpose is the author’s goal in writing. Point of view is what the author believes about the topic.'
        },
        {
          myth: 'Conceding a point means the author has abandoned the argument.',
          correction: 'A concession admits one fair point. The rebuttal then answers it, which helps the author sound fair and credible.'
        },
        {
          myth: 'An author’s background is just a biography fact.',
          correction: 'Background matters because the writer’s job or experience often explains why the writer holds that view.'
        }
      ],
      sourceNote: 'Study Guide p. 1, Literary Skills 1. Examples from “Against the Summary” and its Answer Key, pp. 6 and 15.'
    },

    {
      id: 'dramatic-elements',
      order: 2,
      strand: 'literary',
      strandLabel: 'Literary Skills',
      numberLabel: 'Literary Skill 2',
      title: 'Dramatic Elements and Structure',
      standard: 'RL.11-12.5',
      sourcePages: [1],
      summary: 'Stage directions, asides, soliloquies, conflict, and the shape of a tragedy.',
      intro: 'A play tells its story through what characters say, what they do, and what only the audience knows. The guide gathers the dramatic terms you need to read a scene accurately—and to explain how its structure creates tension.',
      objectives: [
        'Identify stage directions, dialogue, monologue, aside, and soliloquy.',
        'Explain how an aside or a soliloquy can create dramatic irony.',
        'Distinguish internal conflict from external conflict.',
        'Trace the five-act structure of a tragedy and explain how a scene ending can create suspense or an ominous mood.'
      ],
      sections: [
        {
          type: 'definitions',
          heading: 'The basic parts of a play',
          items: [
            { term: 'Stage directions', definition: 'Directions in brackets and italics that tell the setting, actions, tone, and who is on stage.' },
            { term: 'Dialogue', definition: 'Conversation between characters.' },
            { term: 'Monologue', definition: 'A long speech delivered to other characters.' },
            { term: 'Aside', definition: 'A short line spoken to the audience that other characters <strong>cannot hear</strong>; it often reveals a secret plan.' },
            { term: 'Soliloquy', definition: 'A speech by a character <strong>alone on stage</strong>, revealing private thoughts and feelings. The guide’s example is Hamlet’s “To be, or not to be.”' },
            { term: 'Dramatic irony', definition: 'The audience knows something a character does not. It can be created by asides, overheard plans, and similar devices.' }
          ]
        },
        {
          type: 'table',
          heading: 'Aside vs. soliloquy: the high-value distinction',
          columns: ['', 'Aside', 'Soliloquy'],
          rows: [
            ['Who hears it?', 'The audience hears it; other characters on stage cannot.', 'The character is alone on stage; the speech reveals private thoughts and feelings.'],
            ['What to look for', 'A short line such as [Aside]; often reveals a secret plan.', 'A stage direction showing that the character is alone.'],
            ['Quick test', 'Are other characters present but unable to hear the line?', 'Is the character alone?']
          ]
        },
        {
          type: 'text',
          heading: 'Dramatic irony: the knowledge gap',
          paragraphs: [
            '<strong>Dramatic irony</strong> is created when the audience knows something a character does not. The guide names <strong>asides</strong> and <strong>overheard plans</strong> as ways a playwright creates it.',
            'When an aside tells the audience about a secret plan, the audience now knows something the other characters on stage do not. That gap between the audience’s knowledge and the character’s knowledge is what makes the moment dramatically ironic.'
          ]
        },
        {
          type: 'table',
          heading: 'Internal and external conflict',
          columns: ['', 'Internal conflict', 'External conflict'],
          rows: [
            ['Definition', 'A struggle inside a character’s mind.', 'A struggle against another person, society, or nature.'],
            ['Clue in the text', 'A choice or debate within one character, such as “If I speak… if I stay silent…”.', 'An opposing force outside the character.'],
            ['Type of question', 'What is the character torn between?', 'Who or what is the character struggling against?']
          ]
        },
        {
          type: 'steps',
          heading: 'The shape of a five-act tragedy',
          intro: 'The guide gives the structure in this order:',
          flow: true,
          items: [
            { title: 'Exposition' },
            { title: 'Rising action' },
            { title: 'Climax' },
            { title: 'Falling action' },
            { title: 'Resolution' }
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          heading: 'How a scene ends matters',
          toc: false,
          paragraphs: [
            'A scene that ends in <strong>darkness, silence, or a sudden sound</strong> creates <strong>suspense</strong> or an <strong>ominous mood</strong>. When a question asks about mood or suspense, check the ending of the scene and its stage directions.'
          ]
        }
      ],
      keyTerms: [
        { term: 'Stage directions', definition: 'Bracketed, italicised directions telling setting, actions, tone, and who is on stage.' },
        { term: 'Dialogue', definition: 'Conversation between characters.' },
        { term: 'Monologue', definition: 'A long speech to other characters.' },
        { term: 'Aside', definition: 'A short line spoken to the audience that other characters cannot hear.' },
        { term: 'Soliloquy', definition: 'A speech by a character alone on stage, revealing private thoughts and feelings.' },
        { term: 'Dramatic irony', definition: 'The audience knows something a character does not.' },
        { term: 'Internal conflict', definition: 'A struggle inside a character’s mind.' },
        { term: 'External conflict', definition: 'A struggle against another person, society, or nature.' },
        { term: 'Five-act structure', definition: 'Exposition → rising action → climax → falling action → resolution.' }
      ],
      examTips: [
        'For a soliloquy question, find the stage direction that shows the character is alone.',
        'For an aside, remember that only the audience hears it—other characters cannot.',
        'Dramatic irony depends on a gap: the audience knows something the character does not.',
        'Check both halves of a conflict question: inside the mind means internal; another person, society, or nature means external.',
        'If a question asks about suspense or mood, look at how the scene ends—darkness, silence, or a sudden sound.'
      ],
      misconceptions: [
        {
          myth: 'An aside and a soliloquy are the same because both can reveal private information.',
          correction: 'An aside is a short line other characters on stage cannot hear. A soliloquy is a speech delivered by a character who is alone on stage.'
        },
        {
          myth: 'A long speech to other characters is a soliloquy.',
          correction: 'A long speech to other characters is a monologue. A soliloquy requires the character to be alone.'
        },
        {
          myth: 'Stage directions only tell where the scene takes place.',
          correction: 'Stage directions also tell actions, tone, and who is on stage—clues that questions often depend on.'
        },
        {
          myth: 'Dramatic irony is just a surprising moment.',
          correction: 'Dramatic irony depends on knowledge: the audience knows something a character does not.'
        }
      ],
      sourceNote: 'Study Guide p. 1, Literary Skills 2. The guide’s dramatic terms are applied in “What Songs Conceal,” pp. 7–8 and the Answer Key, p. 15.'
    },

    {
      id: 'textual-evidence',
      order: 3,
      strand: 'literary',
      strandLabel: 'Literary Skills',
      numberLabel: 'Literary Skill 3',
      title: 'Textual Evidence',
      standard: 'RL/RI.11-12.1',
      sourcePages: [2],
      summary: 'Find the sentence that proves the exact claim—not just a sentence on the same topic.',
      intro: 'Strong readers do not simply find a sentence that feels related. They find the sentence that proves the exact claim in front of them. This skill sits behind both multiple-choice evidence questions and written answers that earn full marks.',
      objectives: [
        'Tell the difference between an explicit statement and a valid inference.',
        'Apply the “only this sentence” test to choose the BEST evidence.',
        'Avoid the same-topic trap.',
        'Quote briefly and explain how a quotation proves a point in a written answer.'
      ],
      sections: [
        {
          type: 'table',
          heading: 'Explicit vs. inference',
          columns: ['', 'Explicit', 'Inference'],
          rows: [
            ['Definition', 'Stated directly in the text.', 'A logical conclusion from clues in the text plus what you know.'],
            ['What you can say', 'Point to the exact words that say it.', 'Explain which clues led to the conclusion.'],
            ['Watch out', 'Do not call an inference “stated” if you had to add a step.', 'An inference must still be supported by clues; it is not a random guess.']
          ]
        },
        {
          type: 'steps',
          heading: 'The “only this sentence” test',
          intro: 'Use the guide’s question on every answer choice: <em>“If I read only this sentence, would it prove the claim?”</em>',
          items: [
            {
              title: 'Read the claim precisely',
              text: 'Identify exactly what must be proved. Do not settle for the general topic.'
            },
            {
              title: 'Read each option by itself',
              text: 'Imagine the sentence is the only evidence you have.'
            },
            {
              title: 'Reject same-topic sentences',
              text: 'A sentence that is only on the same topic is not enough. The BEST evidence proves the exact claim.'
            },
            {
              title: 'Choose the sentence that proves it',
              text: 'The right answer may not be the longest or most dramatic sentence—it is the one that establishes the claim.'
            }
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          heading: 'The same-topic trap',
          toc: false,
          paragraphs: [
            'A sentence about summaries is not automatically evidence that summaries are harmful. A sentence about a character’s job is not automatically evidence that the character is respected. Ask whether the sentence proves the <strong>exact claim</strong> in the question.'
          ]
        },
        {
          type: 'list',
          heading: 'Evidence in written answers',
          intro: 'The guide gives three moves for using evidence in writing:',
          items: [
            '<strong>Quote briefly.</strong> Use only the words that prove your point.',
            '<strong>Use quotation marks.</strong> Make clear which words come directly from the text.',
            '<strong>Explain how the quotation proves your point.</strong> Do not leave the quotation to speak for itself.'
          ]
        },
        {
          type: 'callout',
          variant: 'example',
          heading: 'Worked example: quote + explanation',
          toc: false,
          paragraphs: [
            '<span class="example-label">Original learning example, using a quotation from Passage 1</span>',
            '<strong>Claim:</strong> The narrator believes a summary loses what makes a book meaningful.<br><strong>Quotation:</strong> “A summary preserves the events; it discards nearly everything that made them matter.”<br><strong>Explanation:</strong> By contrasting what a summary keeps with what it throws away, the quotation shows that the narrator sees summaries as a loss, not merely a shortcut.'
          ]
        }
      ],
      keyTerms: [
        { term: 'Explicit', definition: 'Stated directly in the text.' },
        { term: 'Inference', definition: 'A logical conclusion from clues plus what you know.' },
        { term: 'BEST evidence', definition: 'The sentence that proves the exact claim in the question—not just a sentence on the same topic.' },
        { term: 'The “only this sentence” test', definition: 'Ask: “If I read only this sentence, would it prove the claim?”' },
        { term: 'Quotation', definition: 'Brief words from the text placed in quotation marks and explained so they prove the point.' }
      ],
      examTips: [
        'Use the “If I read only this sentence…” test on every evidence option.',
        'Eliminate options that are true but only on the same topic.',
        'In written answers, quote briefly, use quotation marks, and explain how the quotation proves your point.'
      ],
      misconceptions: [
        {
          myth: 'Any sentence about the same topic is good evidence.',
          correction: 'The BEST evidence proves the exact claim. Same-topic is not enough.'
        },
        {
          myth: 'An inference is just a guess.',
          correction: 'An inference is a logical conclusion built from clues in the text plus what you know.'
        },
        {
          myth: 'A quotation explains itself.',
          correction: 'In a written answer, follow the quotation with an explanation of how it proves your point.'
        }
      ],
      sourceNote: 'Study Guide p. 2, Literary Skills 3. The worked example uses a quotation from Passage 1 (p. 6); the explanation is an original learning example.'
    },

    {
      id: 'irony-theme-symbol',
      order: 4,
      strand: 'literary',
      strandLabel: 'Literary Skills',
      numberLabel: 'Literary Skill 4',
      title: 'Irony, Theme, Symbol and Word Choice',
      standard: '',
      sourcePages: [2],
      summary: 'Three kinds of irony, theme as a full sentence, symbols, word choice, and the 1-mark answer method.',
      intro: 'This lesson moves from what a text says to what it suggests. You will separate three kinds of irony, state a theme as a full sentence, recognise symbols and revealing word choices, and learn the guide’s exact method for earning both half marks on open-ended questions.',
      objectives: [
        'Distinguish situational, verbal, and dramatic irony.',
        'Write a theme as a full sentence about life rather than a single word.',
        'Explain what a symbol is and how word choice can reveal tone or hint at a character’s misjudgment.',
        'Answer a 1-mark open-ended question with an answer, evidence, and an explanation sentence.'
      ],
      sections: [
        {
          type: 'table',
          heading: 'Three kinds of irony',
          columns: ['Type', 'Definition', 'Ask yourself'],
          rows: [
            ['Situational irony', 'The opposite of what is expected happens.', 'What would I expect here—and what actually happens?'],
            ['Verbal irony', 'Saying the opposite of what is meant.', 'Do the speaker’s words contradict what they really mean?'],
            ['Dramatic irony', 'The audience knows something a character does not.', 'Who knows more: the audience or the character?']
          ]
        },
        {
          type: 'callout',
          variant: 'example',
          heading: 'Original learning examples',
          toc: false,
          items: [
            '<strong>Situational irony:</strong> A lifeguard who cannot swim.',
            '<strong>Verbal irony:</strong> After dropping her books in the rain, Maya says, “Perfect timing.”',
            '<strong>Dramatic irony:</strong> The audience sees a servant swap the letter, but the character who reads it does not.'
          ]
        },
        {
          type: 'text',
          heading: 'Theme is a message, not a label',
          paragraphs: [
            '<strong>Theme</strong> is the message about life that a story suggests. State it as a <strong>full sentence</strong>, not one word.',
            'A single word such as <em>courage</em> names a topic or idea. A theme makes a claim about life—for example, “True courage can mean speaking up even when silence is safer.”'
          ]
        },
        {
          type: 'table',
          heading: 'Topic vs. theme',
          columns: ['Statement', 'Why it is or is not a theme'],
          rows: [
            ['Courage', 'Only one word—a topic, not a full-sentence message about life.'],
            ['A young soldier returns home from war.', 'A plot summary, not a message about life.'],
            ['True courage can mean speaking up even when silence is safer.', 'A full sentence that states a message about life—a theme.']
          ],
          caption: 'The examples in this table are original learning examples.'
        },
        {
          type: 'text',
          heading: 'Symbol: an object with a bigger idea',
          paragraphs: [
            'A <strong>symbol</strong> is an object that stands for a bigger idea. The guide’s examples are <strong>a key, a road, and a lamp</strong>.',
            'When a question asks what an object represents, move from the concrete object to the larger idea it stands for—and look for details in the text that support that idea.'
          ]
        },
        {
          type: 'text',
          heading: 'Word choice and tone: small words, big clues',
          paragraphs: [
            'A single word can reveal a narrator’s attitude or hint that a character’s judgment is wrong. The guide gives <em>proudly</em> and <em>assumed</em> as examples.',
            'For example, if a narrator says a character “assumed” something, the word choice can suggest that the belief is only the character’s perspective—not an established fact. Always ask why the writer chose that exact word.'
          ]
        },
        {
          type: 'steps',
          heading: 'How to answer a 1-mark open-ended question',
          intro: 'The guide divides the mark into two halves and adds an explanation sentence:',
          items: [
            {
              title: '½ mark — Answer',
              text: 'Answer the exact question in a complete sentence, using the words of the question.'
            },
            {
              title: '½ mark — Evidence',
              text: 'Support your answer with a short quotation or a specific detail, in quotation marks.'
            },
            {
              title: 'Then — Explain',
              text: 'Explain in one sentence how the evidence proves your answer.'
            }
          ]
        },
        {
          type: 'callout',
          variant: 'rule',
          heading: 'Open-ended checklist',
          toc: false,
          items: [
            'Did I answer the exact question?',
            'Is my answer a complete sentence that uses the words of the question?',
            'Did I include a short quotation or specific detail in quotation marks?',
            'Did I add one sentence explaining how the evidence proves my answer?'
          ]
        }
      ],
      keyTerms: [
        { term: 'Situational irony', definition: 'The opposite of what is expected happens.' },
        { term: 'Verbal irony', definition: 'Saying the opposite of what is meant.' },
        { term: 'Dramatic irony', definition: 'The audience knows something a character does not.' },
        { term: 'Theme', definition: 'The message about life the story suggests, stated as a full sentence—not one word.' },
        { term: 'Symbol', definition: 'An object that stands for a bigger idea, such as a key, a road, or a lamp.' },
        { term: 'Word choice / tone', definition: 'A single word that can reveal a narrator’s attitude or hint that a judgment is wrong.' },
        { term: 'Open-ended answer method', definition: '½ mark for answering the exact question in a complete sentence; ½ mark for evidence in quotation marks; then one sentence explaining how the evidence proves the answer.' }
      ],
      examTips: [
        'For irony, name the type and then explain the gap or reversal in the specific example.',
        'If an answer choice is one word like “Courage,” it is a topic—not a theme.',
        'A symbol is an object; a theme is a message about life. Keep the two separate.',
        'For a 1-mark open-ended question, answer first, then quote or cite a detail, then explain how it proves your answer.'
      ],
      misconceptions: [
        {
          myth: 'A theme can be one word such as “friendship.”',
          correction: 'One word is only a topic. A theme is a full sentence stating a message about life.'
        },
        {
          myth: 'A symbol and a theme are the same thing.',
          correction: 'A symbol is an object that stands for a bigger idea. A theme is the message about life suggested by the story.'
        },
        {
          myth: 'Quoting a line is enough for the evidence half of the mark.',
          correction: 'The guide asks for a short quotation or specific detail in quotation marks, then one sentence explaining how it proves your answer.'
        },
        {
          myth: 'Dramatic irony and situational irony are interchangeable.',
          correction: 'Dramatic irony depends on the audience knowing something a character does not. Situational irony depends on the opposite of what is expected happening.'
        }
      ],
      sourceNote: 'Study Guide p. 2, Literary Skills 4 and “How to answer an open-ended question (1 mark).” Original learning examples are labelled where used.'
    },

    /* ------------------------------------------------------------------ */
    /* GRAMMAR                                                             */
    /* ------------------------------------------------------------------ */
    {
      id: 'complex-sentences',
      order: 5,
      strand: 'grammar',
      strandLabel: 'Grammar',
      numberLabel: 'Grammar 1',
      title: 'Complex and Compound-Complex Sentences',
      standard: '',
      sourcePages: [5],
      summary: 'Count independent and dependent clauses to name any sentence type.',
      intro: 'Sentence-type questions look complicated until you count clauses. The guide’s four patterns—simple, compound, complex, and compound-complex—are built from just two ingredients: independent clauses and dependent clauses.',
      objectives: [
        'Define and identify independent and dependent clauses.',
        'Recognise common subordinators that begin dependent clauses.',
        'Distinguish simple, compound, complex, and compound-complex sentences.',
        'Explain why a sentence belongs to one type rather than another.'
      ],
      sections: [
        {
          type: 'definitions',
          heading: 'Start with clauses',
          items: [
            { term: 'Independent clause', definition: 'A group with a subject + verb and a complete thought. Example from the guide: “the hall fell silent.” It can stand alone.' },
            { term: 'Dependent clause', definition: 'A clause that starts with a subordinator and cannot stand alone. Subordinators in the guide: <em>because, although, when, after, until, who, which</em>.' }
          ]
        },
        {
          type: 'callout',
          variant: 'rule',
          heading: 'FANBOYS reminder',
          toc: false,
          paragraphs: [
            '<strong>FANBOYS</strong> is the guide’s shorthand for the coordinating conjunctions used to join independent clauses: <strong>for, and, nor, but, or, yet, so</strong>. A semicolon ( ; ) can also join two independent clauses without a conjunction.'
          ]
        },
        {
          type: 'table',
          heading: 'The four sentence types',
          columns: ['Type', 'Clause recipe', 'Guide example'],
          rows: [
            ['Simple', '1 independent clause', '<em>The knight rode north.</em>'],
            ['Compound', '2+ independent clauses joined by FANBOYS or “;”', '<em>The knight rode north, and the snow fell.</em>'],
            ['Complex', '1 independent + 1+ dependent', '<em>When winter came, the knight rode north.</em>'],
            ['Compound-complex', '2+ independent + 1+ dependent', '<em>When winter came, the knight rode north, and the snow fell.</em>']
          ]
        },
        {
          type: 'steps',
          heading: 'How to name a sentence type',
          items: [
            {
              title: 'Find the subject + verb in each clause',
              text: 'Split the sentence into its clause-sized pieces before you name it.'
            },
            {
              title: 'Label each clause independent or dependent',
              text: 'A clause beginning with a subordinator such as because, although, when, after, until, who, or which is dependent.'
            },
            {
              title: 'Count',
              text: '1 independent and no dependent = simple. 2+ independent and no dependent = compound. 1 independent + 1+ dependent = complex. 2+ independent + 1+ dependent = compound-complex.'
            }
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          heading: 'Length is not the test',
          toc: false,
          paragraphs: [
            'A sentence is not compound-complex just because it is long. It needs <strong>at least two independent clauses</strong> and <strong>at least one dependent clause</strong>. Count clauses, not words.'
          ]
        }
      ],
      keyTerms: [
        { term: 'Independent clause', definition: 'Subject + verb, complete thought; can stand alone.' },
        { term: 'Dependent clause', definition: 'Starts with a subordinator and cannot stand alone.' },
        { term: 'Subordinator', definition: 'A word such as because, although, when, after, until, who, or which that begins a dependent clause.' },
        { term: 'Simple sentence', definition: 'One independent clause.' },
        { term: 'Compound sentence', definition: 'Two or more independent clauses joined by FANBOYS or a semicolon.' },
        { term: 'Complex sentence', definition: 'One independent clause plus one or more dependent clauses.' },
        { term: 'Compound-complex sentence', definition: 'Two or more independent clauses plus one or more dependent clauses.' }
      ],
      examTips: [
        'Count independent clauses first, then check for a dependent clause.',
        'If a clause starts with because, although, when, after, until, who, or which, treat it as dependent.',
        'A compound sentence needs a conjunction (FANBOYS) or a semicolon between the independent clauses—not just a comma.'
      ],
      misconceptions: [
        {
          myth: 'A long sentence is automatically complex.',
          correction: 'Type depends on clauses, not length. A long simple sentence still has only one independent clause.'
        },
        {
          myth: 'Any sentence with a comma is compound.',
          correction: 'Compound sentences join two or more independent clauses with FANBOYS or a semicolon. A comma alone is not enough.'
        },
        {
          myth: 'A dependent clause counts as an independent clause if it has a subject and verb.',
          correction: 'A dependent clause cannot stand alone because it begins with a subordinator and does not express a complete thought.'
        }
      ],
      sourceNote: 'Study Guide p. 5, Grammar 1. The FANBOYS expansion is a clarification of the guide’s abbreviation.'
    },

    {
      id: 'run-on-sentences',
      order: 6,
      strand: 'grammar',
      strandLabel: 'Grammar',
      numberLabel: 'Grammar 2',
      title: 'Run-On Sentences',
      standard: '',
      sourcePages: [5],
      summary: 'Spot fused sentences and comma splices, then repair them in four reliable ways.',
      intro: 'A run-on happens when two complete sentences are joined incorrectly. The guide names two forms—fused sentences and comma splices—and gives four fixes that work every time.',
      objectives: [
        'Identify a fused sentence and a comma splice.',
        'Explain why a comma alone cannot join two complete sentences.',
        'Repair run-ons with a period, semicolon, comma + FANBOYS, or subordinator.',
        'Proofread by finding the subject and verb in each clause.'
      ],
      sections: [
        {
          type: 'table',
          heading: 'Two kinds of run-on',
          columns: ['Type', 'What happens', 'Guide example'],
          rows: [
            ['Fused sentence', 'Two sentences with no punctuation between them.', '<span class="x-mark">✗</span> <em>The bell rang we ran outside.</em>'],
            ['Comma splice', 'Two sentences joined by a comma only.', '<span class="x-mark">✗</span> <em>The bell rang, we ran outside.</em>']
          ]
        },
        {
          type: 'table',
          heading: 'Four fixes that work',
          columns: ['Fix', 'What to add', 'Guide example'],
          rows: [
            ['Period', 'End the first sentence, then start the second.', '<em>The bell rang. We ran outside.</em>'],
            ['Semicolon', 'Join the two complete sentences with a semicolon.', '<em>The bell rang; we ran outside.</em>'],
            ['Comma + FANBOYS', 'Add a comma and a coordinating conjunction.', '<em>The bell rang, so we ran outside.</em>'],
            ['Subordinator', 'Turn one clause into a dependent clause.', '<em>When the bell rang, we ran outside.</em>']
          ]
        },
        {
          type: 'text',
          heading: 'Correct compound sentence vs. comma splice',
          paragraphs: [
            '<em>The bell rang, so we ran outside.</em> is correct: the comma is paired with the FANBOYS conjunction <strong>so</strong> to join two independent clauses.',
            '<em>The bell rang, we ran outside.</em> is a comma splice: the comma appears alone between two complete sentences. The same words need a stronger boundary or a conjunction.'
          ]
        },
        {
          type: 'callout',
          variant: 'rule',
          heading: 'Proofreading check',
          toc: false,
          items: [
            'Find the subject + verb in each clause.',
            'Two complete sentences need more than a comma.',
            'Choose one of the four fixes: period, semicolon, comma + FANBOYS, or subordinator.'
          ]
        }
      ],
      keyTerms: [
        { term: 'Run-on sentence', definition: 'Two or more complete sentences joined incorrectly.' },
        { term: 'Fused sentence', definition: 'Two sentences with no punctuation between them.' },
        { term: 'Comma splice', definition: 'Two sentences joined by a comma only.' },
        { term: 'FANBOYS', definition: 'For, and, nor, but, or, yet, so—coordinating conjunctions that can join independent clauses after a comma.' },
        { term: 'Subordinator', definition: 'A word such as when, because, or although that turns a clause into a dependent one.' }
      ],
      examTips: [
        'If two complete sentences meet with only a comma, that is a comma splice.',
        'If two complete sentences meet with nothing, that is a fused sentence.',
        'Any of the guide’s four fixes can work: period, semicolon, comma + FANBOYS, or subordinator.',
        'Read each sentence and locate the subject + verb before deciding.'
      ],
      misconceptions: [
        {
          myth: 'A comma is enough to join two complete sentences.',
          correction: 'A comma alone creates a comma splice. Add a period, a semicolon, a FANBOYS conjunction after the comma, or a subordinator.'
        },
        {
          myth: 'A run-on has to be long.',
          correction: 'Even a short pair of complete sentences is a run-on if they are joined with no punctuation or with a comma only.'
        },
        {
          myth: 'A semicolon is the only way to fix a run-on.',
          correction: 'The guide gives four fixes: period, semicolon, comma + FANBOYS, or subordinator.'
        }
      ],
      sourceNote: 'Study Guide p. 5, Grammar 2, with the proofreading tips at the foot of the same page.'
    },

    {
      id: 'sentence-fragments',
      order: 7,
      strand: 'grammar',
      strandLabel: 'Grammar',
      numberLabel: 'Grammar 3',
      title: 'Sentence Fragments',
      standard: '',
      sourcePages: [5],
      summary: 'Recognise a group of words that cannot stand alone—and attach or complete it.',
      intro: 'A fragment looks like a sentence on the page, but it is missing something essential: a subject, a verb, or a complete thought. Because fragments often begin with a capital letter and end with a period, you have to check structure rather than punctuation.',
      objectives: [
        'Define a sentence fragment.',
        'Recognise a dependent clause alone and a phrase alone.',
        'Fix fragments by attaching them to a sentence or adding the missing part.',
        'Use the guide’s proofreading clues to catch fragments.'
      ],
      sections: [
        {
          type: 'text',
          heading: 'What is a fragment?',
          paragraphs: [
            'A <strong>fragment</strong> is missing a <strong>subject</strong>, a <strong>verb</strong>, or a <strong>complete thought</strong>. Even if it begins with a capital letter and ends with a period, it cannot stand alone as a sentence.'
          ]
        },
        {
          type: 'table',
          heading: 'Two common fragments',
          columns: ['Kind', 'Guide example', 'Why it is a fragment'],
          rows: [
            ['Dependent clause alone', '<span class="x-mark">✗</span> <em>Because the road was closed.</em>', 'It begins with the subordinator <strong>because</strong> and cannot stand alone.'],
            ['Phrase alone', '<span class="x-mark">✗</span> <em>Hoping to arrive before dark.</em>', 'It does not express a complete thought and cannot stand alone.']
          ]
        },
        {
          type: 'steps',
          heading: 'Two ways to fix a fragment',
          items: [
            {
              title: 'Attach it to the sentence before or after',
              text: 'Guide example: <em>Hoping to arrive before dark, they left early.</em> The phrase now attaches to a complete sentence.'
            },
            {
              title: 'Add the missing part',
              text: 'Original learning example: <em>Because the road was closed</em> becomes <em>Because the road was closed, we took another route.</em>'
            }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          heading: 'Proofreading clue from the guide',
          toc: false,
          items: [
            'A group of words starting with <em>because, when, hoping, carrying…</em> that ends in a period is probably a fragment.',
            'Rewrite the <strong>whole</strong> sentence neatly; do not just add marks above the line.',
            'Check that the finished version has a subject, a verb, and a complete thought.'
          ]
        }
      ],
      keyTerms: [
        { term: 'Sentence fragment', definition: 'A group of words missing a subject, a verb, or a complete thought.' },
        { term: 'Dependent clause fragment', definition: 'A dependent clause standing alone, e.g., “Because the road was closed.”' },
        { term: 'Phrase fragment', definition: 'A phrase standing alone, e.g., “Hoping to arrive before dark.”' }
      ],
      examTips: [
        'A capital letter and a period do not make a fragment a sentence.',
        'Check groups beginning with because, when, hoping, or carrying: they may be fragments.',
        'To fix a fragment, attach it to the sentence before or after, or add the missing subject, verb, or complete thought.',
        'When rewriting, write the whole sentence neatly.'
      ],
      misconceptions: [
        {
          myth: 'A fragment is always short.',
          correction: 'A fragment can be long. A dependent clause with many words is still a fragment if it cannot stand alone.'
        },
        {
          myth: 'Adding a period makes a dependent clause a sentence.',
          correction: 'Punctuation does not add the missing complete thought. Attach the clause to an independent clause or add the missing part.'
        },
        {
          myth: 'Adding “and” at the start fixes any fragment.',
          correction: 'A fragment needs a complete thought. Attach it to a sentence before or after, or add the missing part.'
        }
      ],
      sourceNote: 'Study Guide p. 5, Grammar 3, with the Proofreading tips. The “road was closed” completion is an original learning example.'
    },

    {
      id: 'commas',
      order: 8,
      strand: 'grammar',
      strandLabel: 'Grammar',
      numberLabel: 'Grammar 4',
      title: 'Commas',
      standard: '',
      sourcePages: [5],
      summary: 'Three comma situations to use—and one comma mistake to avoid.',
      intro: 'Comma questions reward precision. The guide gives three situations that need commas—introductory elements, nonessential clauses, and compound sentences—and one rule that never changes: a comma alone cannot join two complete sentences.',
      objectives: [
        'Place a comma after an introductory word, phrase, or dependent clause.',
        'Set off a nonessential clause with commas on both sides.',
        'Use a comma before FANBOYS when it joins two independent clauses.',
        'Avoid the comma splice and proofread the whole sentence.'
      ],
      sections: [
        {
          type: 'table',
          heading: 'The three comma situations',
          columns: ['Situation', 'Rule', 'Guide example'],
          rows: [
            ['Introductory element', 'Use a comma after an opening word, phrase, or dependent clause.', '<em>After the storm passed, the sailors returned to the deck.</em>'],
            ['Nonessential clause', 'Use commas on <strong>BOTH sides</strong> of extra information.', '<em>Gertrude, who was Hamlet’s mother, married Claudius.</em>'],
            ['Compound sentence', 'Use a comma before FANBOYS joining two independent clauses.', '<em>The storm ended, and the sailors cheered.</em>']
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          heading: 'Both sides—or it is not set off',
          toc: false,
          paragraphs: [
            'A nonessential clause needs a pair of commas. In <em>Gertrude, who was Hamlet’s mother, married Claudius,</em> the comma after “mother” closes the extra information that the comma after “Gertrude” opened. Leaving one comma out breaks the pair.'
          ]
        },
        {
          type: 'text',
          heading: 'Never use a comma alone between two complete sentences',
          paragraphs: [
            'A comma by itself cannot join two complete sentences. That mistake is a <strong>comma splice</strong>: <em>The storm ended, the sailors cheered.</em>',
            'Fix a comma splice the same way you fix any run-on: use a period, a semicolon, a comma + FANBOYS, or a subordinator. For example: <em>The storm ended, and the sailors cheered.</em>'
          ]
        },
        {
          type: 'steps',
          heading: 'Proofreading commas',
          items: [
            {
              title: 'Find the subject + verb',
              text: 'Read each sentence and locate the subject and verb of every clause.'
            },
            {
              title: 'Check clausal boundaries',
              text: 'Two complete sentences need more than a comma. If they are joined by FANBOYS, the comma belongs before the conjunction.'
            },
            {
              title: 'Look for openers and insertions',
              text: 'Put a comma after an introductory element, and put commas on both sides of a nonessential clause.'
            },
            {
              title: 'Rewrite the whole sentence neatly',
              text: 'The guide’s proofreading tip: rewrite the whole sentence rather than adding marks above the line.'
            }
          ]
        },
        {
          type: 'callout',
          variant: 'example',
          heading: 'Three commas in one sentence',
          toc: false,
          paragraphs: [
            '<span class="example-label">Original learning example</span>',
            '<em>Before the bell rang, Mr. Ali, who coached the team, checked the nets.</em>',
            'One comma closes the introductory dependent clause (“Before the bell rang”). Two more commas surround the nonessential clause (“who coached the team”).'
          ]
        }
      ],
      keyTerms: [
        { term: 'Introductory element', definition: 'An opening word, phrase, or dependent clause; a comma follows it.' },
        { term: 'Nonessential clause', definition: 'Extra information set off by commas on both sides.' },
        { term: 'Compound sentence comma', definition: 'A comma before FANBOYS when it joins two independent clauses.' },
        { term: 'Comma splice', definition: 'Two complete sentences joined by a comma only—never correct.' }
      ],
      examTips: [
        'A nonessential clause needs commas on both sides, not just one.',
        'Put the comma before FANBOYS when it joins two independent clauses.',
        'If both sides of a comma could be complete sentences, a comma alone is a comma splice.',
        'When proofreading, rewrite the whole sentence neatly; do not just add marks above the line.'
      ],
      misconceptions: [
        {
          myth: 'Extra information needs a comma only before it.',
          correction: 'A nonessential clause is set off by commas on both sides.'
        },
        {
          myth: 'A comma is enough to join two complete sentences.',
          correction: 'Never use a comma alone between two complete sentences. That is a comma splice.'
        },
        {
          myth: 'Commas only matter in long sentences.',
          correction: 'Short sentences can be comma splices too. The test is grammatical: are two complete sentences joined by only a comma?'
        }
      ],
      sourceNote: 'Study Guide p. 5, Grammar 4, with the Proofreading tips. The “Mr. Ali” sentence is an original learning example.'
    }
  ];
})();
