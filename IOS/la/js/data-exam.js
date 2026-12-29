/* Grade 12 English Language Arts — official mock exam
 * Source: Grade 12 Study Guide - Mock Exam.pdf pp. 6–16.
 * Questions, options, order, numbering, passages, and Answer Key content are preserved
 * from the PDF. Section Four (Writing) is not printed in the PDF and is documented below.
 */
(function () {
  'use strict';

  window.StudyContent = window.StudyContent || {};

  window.StudyContent.mockExam = {
    title: 'Mock Exam',
    subtitle: 'Grade 12 · First Term · English Language Arts',
    sourceDocument: 'Grade 12 Study Guide - Mock Exam.pdf',
    intro: 'Same structure, marks and question types as the First Term Exam. Answer every question first, then check the answer key at the end.',
    sourcePages: 'pp. 6–16',
    marksIncluded: 17,
    totalQuestions: 26,
    mcCount: 18,
    openCount: 8,
    answerKeyIntro: 'Multiple choice: ½ mark each. Open-ended: 1 mark each; the model answers show how each half mark is earned.',
    omitted: {
      id: 'section-four-writing',
      label: 'Section Four – Writing',
      marks: 5,
      quote: 'Writing (Section Four, 5 marks) is done on paper in the real exam.',
      note: 'The PDF prints only that note—no Section Four questions or answer key appear in it. To avoid inventing exam content, this simulator includes Sections One, Two, Three, and Five exactly as printed. The score is therefore out of the 17 marks included in the PDF, not the full exam including the 5-mark Writing section.'
    },
    sections: [
      {
        id: 'section-1',
        ordinal: 'One',
        label: 'Section One – Literature',
        shortLabel: 'Section One',
        marks: 6,
        sourcePage: 6,
        instructions: 'Read each passage carefully. Choose the ONE best answer, and answer open-ended questions in complete sentences.',
        parts: [
          {
            id: 'passage-1',
            label: 'Passage 1: Against the Summary',
            sourcePage: 6,
            context: {
              type: 'prose',
              paragraphs: [
                'There is now a summary for everything. A novel that took its author a decade to write can be reduced, in less time than it takes to boil water, to six bullet points and a list of “key themes.” Students who rely on these digests are not lazy; they are efficient, responding rationally to a world that rewards speed. Yet I fear that in mastering the art of the shortcut, they are losing the far rarer art of attention.',
                'For twelve years I worked as a translator of literary novels, and the work taught me something no summary could. The meaning of a book rarely lives in its plot. It lives in a pause before a character answers, in a word repeated three pages apart, in a sentence that seems unremarkable until, much later, it returns transformed. A summary preserves the events; it discards nearly everything that made them matter.',
                'Critics will object that students are overwhelmed—that with five subjects, standardized tests, and university applications, they cannot afford to read every assigned page slowly. The pressure is genuine, and I do not dismiss it. But the solution to too little time is not to read everything badly; it is to read fewer things well. A student who has truly inhabited one novel has learned more about how language works than one who has skimmed the summaries of twenty.',
                'I would therefore ask teachers to assign less and to demand more: fewer titles, read completely, discussed slowly. The goal is not to make reading harder. It is to make it, once again, an experience rather than a transaction.'
              ]
            }
          },
          {
            id: 'passage-2',
            label: 'Passage 2: What Songs Conceal (Drama Excerpt)',
            sourcePage: 7,
            context: {
              type: 'drama',
              blocks: [
                { type: 'stage', text: '[A garden outside the governor’s palace. Moonlight. GENERAL SAIF, newly returned from war, walks with his old friend, the merchant KAREEM.]' },
                { type: 'line', speaker: 'KAREEM', text: 'Welcome home, my friend. The city sings your name;\nthey say no soldier fought as you have fought.' },
                { type: 'line', speaker: 'SAIF', text: 'The city sings too loudly. Songs are cheap\nwhen those who paid for victory lie unburied.' },
                { type: 'line', speaker: 'KAREEM', stage: '[Aside]', text: 'Sing on, proud general, while the governor listens;\nby dawn I’ll tell him whom your anger blames.' },
                { type: 'line', speaker: 'SAIF', text: 'The governor withheld our grain for weeks;\nmy soldiers starved, and still the city cheers.' },
                { type: 'line', speaker: 'KAREEM', stage: '[Warmly, taking his arm]', text: 'Speak softly, brother. Even gardens have ears.' },
                { type: 'stage', text: '[KAREEM bows and exits. SAIF remains alone beneath the trees.]' },
                { type: 'line', speaker: 'SAIF', text: 'He calls me brother, yet he flinched to hear\nthe governor’s name upon my angry tongue.\nIf I stay silent, I betray the dead\nwho trusted me to carry home their story;\nif I speak out, I hand my enemies\na sword already sharpened for my neck.\nA soldier’s courage is a simple thing;\nit is the truth that asks a harder bravery.\nTomorrow, when the council meets, I’ll speak—\nand let the city learn what songs conceal.' },
                { type: 'stage', text: '[Somewhere in the dark, a door closes softly. SAIF looks up, then walks slowly into the palace.]' },
                { type: 'glossary', text: 'Glossary: withheld – kept back, refused to give; council – a group of leaders who meet to make decisions.' }
              ]
            }
          },
          {
            id: 'passage-3',
            label: 'Passage 3: Why We Return to Tragedy',
            sourcePage: 9,
            context: {
              type: 'prose',
              paragraphs: [
                'It is one of the oldest puzzles in criticism: why do audiences willingly pay to watch suffering? We leave a comedy cheerful and forget it by morning; we leave a tragedy shaken, and it follows us for years. If drama existed merely to please, tragedy would have vanished long ago.',
                'The answer, I believe, lies in a kind of rehearsal. In the theater we confront losses we have not yet suffered—betrayal, grief, the collapse of everything we trusted—at a safe distance. We watch a king lose his kingdom and quietly measure our own small kingdoms against his. When the lights rise, we return to our lives not defeated but strangely steadied, as though we had practiced for a storm.',
                'Some critics insist that modern audiences need hope more than they need sorrow, and that tragedy, with its fallen heroes and ruined families, merely deepens despair in an anxious age. Their concern deserves a hearing; a steady diet of catastrophe can numb rather than strengthen.',
                'Yet tragedy has never been the same as despair. Its heroes fall, but they fall while asking the largest questions a human being can ask, and the dignity of that asking is itself a kind of hope. A culture that cannot bear to watch tragedy has not grown more hopeful; it has merely grown less brave.'
              ]
            }
          }
        ]
      },
      {
        id: 'section-2',
        ordinal: 'Two',
        label: 'Section Two – Vocabulary',
        shortLabel: 'Section Two',
        marks: 5,
        sourcePage: 10,
        instructions: '',
        parts: [
          {
            id: 'part-a',
            label: 'Part A: Choose the situation that BEST describes each word.',
            sourcePage: 10,
            context: null
          },
          {
            id: 'part-b',
            label: 'Part B: Read each sentence. Decide whether the word is used correctly, and choose the answer with the correct explanation.',
            sourcePage: 11,
            context: null
          },
          {
            id: 'part-c',
            label: 'Part C: Open-ended. Answer in complete sentences.',
            sourcePage: 11,
            context: null
          }
        ]
      },
      {
        id: 'section-3',
        ordinal: 'Three',
        label: 'Section Three – Grammar',
        shortLabel: 'Section Three',
        marks: 4,
        sourcePage: 12,
        instructions: '',
        parts: [
          {
            id: 'grammar-complex',
            label: 'Complex and Compound-Complex Sentences',
            sourcePage: 12,
            context: null
          },
          {
            id: 'grammar-run-on',
            label: 'Run-On Sentences',
            sourcePage: 12,
            context: null
          },
          {
            id: 'grammar-commas',
            label: 'Commas',
            sourcePage: 13,
            context: null
          },
          {
            id: 'grammar-proofreading',
            label: 'Proofreading',
            sourcePage: 13,
            context: null
          }
        ]
      },
      {
        id: 'section-5',
        ordinal: 'Five',
        label: 'Section Five – Bonus (Challenge)',
        shortLabel: 'Section Five',
        marks: 2,
        sourcePage: 14,
        instructions: '',
        note: 'Writing (Section Four, 5 marks) is done on paper in the real exam.',
        parts: [
          {
            id: 'not-yet',
            label: 'Not Yet',
            sourcePage: 14,
            context: {
              type: 'prose',
              paragraphs: [
                'For three years, Hamza swept the floor of old Idris’s watch shop and waited to be taught. Idris, he had concluded, was either jealous of his secrets or too proud to share them; each time Hamza asked to open a watch, the old man handed him the broom instead and said only, “Not yet.”',
                'When Idris fell ill, Hamza was left alone with the shop and a customer’s grandfather clock that had stopped. He opened its case with trembling hands, certain he would fail. Yet his fingers seemed to know the work before he did: he had watched every repair from behind his broom, and three years of sweeping had placed him, day after day, at precisely the angle from which the old man’s hands were clearest.',
                'He repaired the clock before noon. That evening he carried his triumph to Idris’s bedside, ready at last to accuse him of wasting three years.',
                'The old man listened, smiled, and pointed to the corner of the room, where a broom leaned against the wall. “Not yet,” he said. “Tomorrow you will teach the new boy to sweep.”'
              ]
            }
          }
        ]
      }
    ],
    questions: [
      /* ----------------------------- SECTION ONE ----------------------------- */
      {
        id: 'exam-s1-q1',
        sectionId: 'section-1',
        partId: 'passage-1',
        numberLabel: 'Q1',
        globalNumber: 1,
        type: 'mcq',
        marks: 0.5,
        standard: 'RI.11-12.6',
        prompt: 'What is the author’s primary purpose in the passage?',
        options: [
          'To explain how professional translators turn novels into other languages.',
          'To persuade teachers to assign fewer books and have students read them fully.',
          'To criticize students who are too lazy to finish their assigned reading.',
          'To describe the history of book summaries and how they became popular.'
        ],
        correct: 1,
        topicIds: ['purpose-point-of-view'],
        primaryTopicId: 'purpose-point-of-view',
        answerKey: {
          type: 'choice',
          letter: 'B',
          rationale: 'Paragraph 4 states the call to action — “assign less and … demand more” — which the whole essay builds toward. He says students are “not lazy,” so the criticism option is wrong.',
          text: 'B. Paragraph 4 states the call to action — “assign less and … demand more” — which the whole essay builds toward. He says students are “not lazy,” so the criticism option is wrong.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q2',
        sectionId: 'section-1',
        partId: 'passage-1',
        numberLabel: 'Q2',
        globalNumber: 2,
        type: 'mcq',
        marks: 0.5,
        standard: 'RI.11-12.6',
        prompt: 'How does the author respond to the critics in paragraph 3?',
        options: [
          'He claims that students actually have more free time than the critics believe.',
          'He agrees with the critics and decides that summaries are acceptable after all.',
          'He admits the pressure is real, then argues that reading fewer books well solves it.',
          'He ignores their concern and returns to describing his career as a translator.'
        ],
        correct: 2,
        topicIds: ['purpose-point-of-view'],
        primaryTopicId: 'purpose-point-of-view',
        answerKey: {
          type: 'choice',
          letter: 'C',
          rationale: 'Concession (“The pressure is genuine, and I do not dismiss it”) followed by a rebuttal (“But the solution … is to read fewer things well”).',
          text: 'C. Concession (“The pressure is genuine, and I do not dismiss it”) followed by a rebuttal (“But the solution … is to read fewer things well”).',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q3',
        sectionId: 'section-1',
        partId: 'passage-1',
        numberLabel: 'Q3',
        globalNumber: 3,
        type: 'open',
        marks: 1,
        standard: 'RI.11-12.6 / RI.11-12.1',
        prompt: 'In paragraph 2, the author describes his work as a translator. Explain how this experience shapes his point of view about summaries. Support your answer with one quotation from the passage.',
        topicIds: ['purpose-point-of-view', 'textual-evidence'],
        primaryTopicId: 'purpose-point-of-view',
        answerKey: {
          type: 'model',
          text: 'Model answer. 0.5: Translating taught him that a book’s meaning lives in small details of language, not in its plot, so he believes summaries lose what matters. 0.5: a quotation such as “The meaning of a book rarely lives in its plot” or “A summary preserves the events; it discards nearly everything that made them matter.”',
          criteria: [
            { mark: 0.5, text: 'Explains that translating taught him a book’s meaning lives in small details of language, not in its plot, so he believes summaries lose what matters.' },
            { mark: 0.5, text: 'Supports the answer with a quotation such as “The meaning of a book rarely lives in its plot” or “A summary preserves the events; it discards nearly everything that made them matter.”' }
          ],
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q4',
        sectionId: 'section-1',
        partId: 'passage-2',
        numberLabel: 'Q4',
        globalNumber: 4,
        type: 'mcq',
        marks: 0.5,
        standard: 'RL.11-12.5',
        prompt: 'Kareem’s line marked [Aside] creates dramatic irony because —',
        options: [
          'the audience knows he plans to betray Saif, while Saif still calls him brother.',
          'Saif hears Kareem’s words clearly and decides to leave the city at once.',
          'the governor enters the garden and openly arrests Saif for his words.',
          'Kareem repeats the city’s songs so that Saif will feel proud of his victory.'
        ],
        correct: 0,
        topicIds: ['dramatic-elements'],
        primaryTopicId: 'dramatic-elements',
        answerKey: {
          type: 'choice',
          letter: 'A',
          rationale: 'An aside is heard only by the audience; we learn Kareem is a traitor while Saif trusts him.',
          text: 'A. An aside is heard only by the audience; we learn Kareem is a traitor while Saif trusts him.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q5',
        sectionId: 'section-1',
        partId: 'passage-2',
        numberLabel: 'Q5',
        globalNumber: 5,
        type: 'mcq',
        marks: 0.5,
        standard: 'RL.11-12.1',
        prompt: 'Which stage direction BEST supports the idea that Saif’s final speech is a soliloquy?',
        options: [
          '[Warmly, taking his arm]',
          '[Moonlight.]',
          '[SAIF looks up, then walks slowly into the palace.]',
          '[SAIF remains alone beneath the trees.]'
        ],
        correct: 3,
        topicIds: ['dramatic-elements'],
        primaryTopicId: 'dramatic-elements',
        answerKey: {
          type: 'choice',
          letter: 'D',
          rationale: 'A soliloquy is spoken by a character alone on stage; this direction shows that no one else is present.',
          text: 'D. A soliloquy is spoken by a character alone on stage; this direction shows that no one else is present.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q6',
        sectionId: 'section-1',
        partId: 'passage-2',
        numberLabel: 'Q6',
        globalNumber: 6,
        type: 'open',
        marks: 1,
        standard: 'RL.11-12.5 / RL.11-12.3',
        prompt: 'Saif’s final speech is a soliloquy. Explain the internal conflict that the soliloquy reveals, and quote one line from the speech that shows it.',
        topicIds: ['dramatic-elements'],
        primaryTopicId: 'dramatic-elements',
        answerKey: {
          type: 'model',
          text: 'Model answer. 0.5: Saif is torn between speaking the truth about the governor (and putting his own life in danger) and staying silent (and betraying his dead soldiers). 0.5: a line such as “If I stay silent, I betray the dead” or “if I speak out, I hand my enemies / a sword already sharpened for my neck.”',
          criteria: [
            { mark: 0.5, text: 'Saif is torn between speaking the truth about the governor (and putting his own life in danger) and staying silent (and betraying his dead soldiers).' },
            { mark: 0.5, text: 'A line such as “If I stay silent, I betray the dead” or “if I speak out, I hand my enemies / a sword already sharpened for my neck.”' }
          ],
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q7',
        sectionId: 'section-1',
        partId: 'passage-3',
        numberLabel: 'Q7',
        globalNumber: 7,
        type: 'mcq',
        marks: 0.5,
        standard: 'RI.11-12.6',
        prompt: 'Which choice BEST describes the author’s point of view about tragedy?',
        options: [
          'It should be replaced by comedy because modern audiences need more hope.',
          'It is popular mainly because audiences enjoy watching other people suffer.',
          'It strengthens audiences by preparing them to face real loss with courage.',
          'It matters less than comedy because audiences forget it by the next morning.'
        ],
        correct: 2,
        topicIds: ['purpose-point-of-view'],
        primaryTopicId: 'purpose-point-of-view',
        answerKey: {
          type: 'choice',
          letter: 'C',
          rationale: 'Paragraphs 2 and 4: tragedy is a “rehearsal” that leaves us “steadied,” and avoiding it makes a culture “less brave.”',
          text: 'C. Paragraphs 2 and 4: tragedy is a “rehearsal” that leaves us “steadied,” and avoiding it makes a culture “less brave.”',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q8',
        sectionId: 'section-1',
        partId: 'passage-3',
        numberLabel: 'Q8',
        globalNumber: 8,
        type: 'mcq',
        marks: 0.5,
        standard: 'RI.11-12.1',
        prompt: 'Which sentence BEST supports the claim that tragedy prepares audiences for real-life hardship?',
        options: [
          '“When the lights rise, we return to our lives not defeated but strangely steadied.”',
          '“We leave a comedy cheerful and forget it by morning; we leave a tragedy shaken.”',
          '“Their concern deserves a hearing; a steady diet of catastrophe can numb.”',
          '“If drama existed merely to please, tragedy would have vanished long ago.”'
        ],
        correct: 0,
        topicIds: ['textual-evidence'],
        primaryTopicId: 'textual-evidence',
        answerKey: {
          type: 'choice',
          letter: 'A',
          rationale: 'The image of having “practiced for a storm” directly shows tragedy preparing us for hardship.',
          text: 'A. The image of having “practiced for a storm” directly shows tragedy preparing us for hardship.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s1-q9',
        sectionId: 'section-1',
        partId: 'passage-3',
        numberLabel: 'Q9',
        globalNumber: 9,
        type: 'open',
        marks: 1,
        standard: 'RI.11-12.6 / RI.11-12.1',
        prompt: 'Why does the author include the critics’ view in paragraph 3, and how does he respond to it in paragraph 4? Use evidence from the passage in your answer.',
        topicIds: ['purpose-point-of-view', 'textual-evidence'],
        primaryTopicId: 'purpose-point-of-view',
        answerKey: {
          type: 'model',
          text: 'Model answer. 0.5: He acknowledges a fair opposing view (“Their concern deserves a hearing”) to appear balanced and credible. 0.5: He responds that tragedy is not despair — its heroes ask great questions, and “the dignity of that asking is itself a kind of hope”; a culture that avoids tragedy “has merely grown less brave.”',
          criteria: [
            { mark: 0.5, text: 'He acknowledges a fair opposing view (“Their concern deserves a hearing”) to appear balanced and credible.' },
            { mark: 0.5, text: 'He responds that tragedy is not despair — its heroes ask great questions, and “the dignity of that asking is itself a kind of hope”; a culture that avoids tragedy “has merely grown less brave.”' }
          ],
          sourcePage: 15
        }
      },

      /* ----------------------------- SECTION TWO ----------------------------- */
      {
        id: 'exam-s2-q1',
        sectionId: 'section-2',
        partId: 'part-a',
        numberLabel: 'Q1',
        globalNumber: 10,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.4a',
        prompt: 'Which situation BEST describes a vicarious experience?',
        options: [
          'A runner trains every morning and finally finishes his first marathon himself.',
          'A student refuses to read travel books because he dislikes long descriptions.',
          'A fan who cannot travel enjoys the World Cup through his cousin’s videos.',
          'A boy forgets his friend’s birthday and apologizes the next morning.'
        ],
        correct: 2,
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-vicarious',
        answerKey: {
          type: 'choice',
          letter: 'C',
          rationale: 'Vicarious = felt or imagined through the experiences of someone else.',
          text: 'C. Vicarious = felt or imagined through the experiences of someone else.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s2-q2',
        sectionId: 'section-2',
        partId: 'part-a',
        numberLabel: 'Q2',
        globalNumber: 11,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.4a',
        prompt: 'Which situation BEST describes an intractable problem?',
        options: [
          'A traffic jam on the main road returns every day despite years of new plans.',
          'A lost phone is found under the sofa after a quick search of the room.',
          'A misunderstanding between friends ends after one honest conversation.',
          'A flat tire is changed in fifteen minutes on the side of the highway.'
        ],
        correct: 0,
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-intractable',
        answerKey: {
          type: 'choice',
          letter: 'A',
          rationale: 'Intractable = difficult to control or solve; stubborn.',
          text: 'A. Intractable = difficult to control or solve; stubborn.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s2-q3',
        sectionId: 'section-2',
        partId: 'part-a',
        numberLabel: 'Q3',
        globalNumber: 12,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.4a',
        prompt: 'Which situation BEST shows fortitude?',
        options: [
          'Badr leaves the team as soon as the coach criticizes his performance.',
          'After failing twice, Khalid studies calmly and passes on his third try.',
          'Mazen blames his teammates loudly for every goal the team concedes.',
          'Yasser hides at home rather than face the friends he disappointed.'
        ],
        correct: 1,
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-fortitude',
        answerKey: {
          type: 'choice',
          letter: 'B',
          rationale: 'Fortitude = mental and emotional strength to face difficulty with courage.',
          text: 'B. Fortitude = mental and emotional strength to face difficulty with courage.',
          sourcePage: 15
        }
      },
      {
        id: 'exam-s2-q4',
        sectionId: 'section-2',
        partId: 'part-b',
        numberLabel: 'Q4',
        globalNumber: 13,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.4a',
        prompt: '“The extra chairs were superfluous because every guest arrived, and there were not enough seats for everyone.” Is the word superfluous used correctly?',
        options: [
          'Yes, because superfluous means “necessary and useful.”',
          'Yes, because the guests arrived at the party on time.',
          'No, because superfluous can only describe words in a piece of writing.',
          'No, because superfluous means extra, yet these chairs were needed.'
        ],
        correct: 3,
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-superfluous',
        answerKey: {
          type: 'choice',
          letter: 'D',
          rationale: 'Superfluous = more than is needed. Chairs that were too few cannot be extra.',
          text: 'D. Superfluous = more than is needed. Chairs that were too few cannot be extra.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s2-q5',
        sectionId: 'section-2',
        partId: 'part-b',
        numberLabel: 'Q5',
        globalNumber: 14,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.4a',
        prompt: '“The kingdom remained sovereign, making its own laws without answering to any foreign power.” Is the word sovereign used correctly?',
        options: [
          'Yes, because sovereign means possessing the highest power to govern.',
          'Yes, because sovereign means “very small and weak.”',
          'No, because sovereign can only describe a person, never a kingdom.',
          'No, because a sovereign kingdom must obey foreign laws.'
        ],
        correct: 0,
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-sovereign',
        answerKey: {
          type: 'choice',
          letter: 'A',
          rationale: 'Sovereign = possessing the highest power or authority to govern.',
          text: 'A. Sovereign = possessing the highest power or authority to govern.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s2-q6',
        sectionId: 'section-2',
        partId: 'part-b',
        numberLabel: 'Q6',
        globalNumber: 15,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.4a',
        prompt: '“The baby was so boisterous during the long flight that the passengers barely noticed she was there.” Is the word boisterous used correctly?',
        options: [
          'Yes, because boisterous means calm and quiet.',
          'Yes, because the flight was long and tiring.',
          'No, because boisterous means loud and chaotic, but the baby was quiet.',
          'No, because boisterous can only describe large crowds.'
        ],
        correct: 2,
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-boisterous',
        answerKey: {
          type: 'choice',
          letter: 'C',
          rationale: 'Boisterous = loud and chaotic; a baby nobody noticed was quiet, not boisterous.',
          text: 'C. Boisterous = loud and chaotic; a baby nobody noticed was quiet, not boisterous.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s2-q7',
        sectionId: 'section-2',
        partId: 'part-c',
        numberLabel: 'Q7',
        globalNumber: 16,
        type: 'open',
        marks: 1,
        standard: 'L.11-12.6',
        prompt: 'Use the word ruse in a sentence of your own that clearly shows its meaning.',
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-ruse',
        answerKey: {
          type: 'model',
          text: 'Model answer. Any original sentence showing ruse = a trick meant to deceive, e.g. “Calling his brother outside to ‘see the moon’ was a ruse to get him away from the TV.” 1 mark if meaning is clear from context; 0.5 if correct but unclear.',
          criteria: [
            { mark: 1, text: 'Any original sentence showing ruse = a trick meant to deceive, with the meaning clear from context.' },
            { mark: 0.5, text: 'Correct but unclear.' }
          ],
          sourcePage: 16
        }
      },
      {
        id: 'exam-s2-q8',
        sectionId: 'section-2',
        partId: 'part-c',
        numberLabel: 'Q8',
        globalNumber: 17,
        type: 'open',
        marks: 1,
        standard: 'L.11-12.6',
        prompt: 'Explain why this is wrong: “The filial puppy followed its owner everywhere around the house.” Explain why filial is used incorrectly, then rewrite the sentence so the word is used correctly.',
        topicIds: ['vocabulary'],
        primaryTopicId: 'vocabulary',
        vocabId: 'vocab-filial',
        answerKey: {
          type: 'model',
          text: 'Model answer. 0.5: Filial describes the duty or behavior of a son or daughter toward a parent, not a pet toward its owner. 0.5: correct rewrite, e.g. “Out of filial duty, the young man visited his mother every evening.”',
          criteria: [
            { mark: 0.5, text: 'Filial describes the duty or behavior of a son or daughter toward a parent, not a pet toward its owner.' },
            { mark: 0.5, text: 'Correct rewrite, e.g. “Out of filial duty, the young man visited his mother every evening.”' }
          ],
          sourcePage: 16
        }
      },

      /* ---------------------------- SECTION THREE ---------------------------- */
      {
        id: 'exam-s3-q1',
        sectionId: 'section-3',
        partId: 'grammar-complex',
        numberLabel: 'Q1',
        globalNumber: 18,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.1',
        prompt: 'Which sentence is compound-complex?',
        options: [
          'The knight accepted the challenge, and the hall fell silent.',
          'Because the knight accepted the challenge, the hall fell silent.',
          'The silent hall waited for the knight’s answer.',
          'After the knight accepted the challenge, the hall fell silent, and the king stood up.'
        ],
        correct: 3,
        topicIds: ['complex-sentences'],
        primaryTopicId: 'complex-sentences',
        answerKey: {
          type: 'choice',
          letter: 'D',
          rationale: 'Two independent clauses (the hall fell silent / the king stood up) + one dependent clause (After the knight accepted the challenge).',
          text: 'D. Two independent clauses (the hall fell silent / the king stood up) + one dependent clause (After the knight accepted the challenge).',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s3-q2',
        sectionId: 'section-3',
        partId: 'grammar-complex',
        numberLabel: 'Q2',
        globalNumber: 19,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.1',
        prompt: 'What type of sentence is this? “The queen smiled, but the prince looked away.”',
        options: ['simple', 'compound', 'complex', 'compound-complex'],
        correct: 1,
        topicIds: ['complex-sentences'],
        primaryTopicId: 'complex-sentences',
        answerKey: {
          type: 'choice',
          letter: 'B',
          rationale: 'Two independent clauses joined by the coordinating conjunction “but”; no dependent clause.',
          text: 'B. Two independent clauses joined by the coordinating conjunction “but”; no dependent clause.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s3-q3',
        sectionId: 'section-3',
        partId: 'grammar-run-on',
        numberLabel: 'Q3',
        globalNumber: 20,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.2',
        prompt: 'Which sentence contains a comma splice?',
        options: [
          'The train was late, the passengers grew angry.',
          'The train was late, so the passengers grew angry.',
          'Because the train was late, the passengers grew angry.',
          'The train was late; the passengers grew angry.'
        ],
        correct: 0,
        topicIds: ['run-on-sentences'],
        primaryTopicId: 'run-on-sentences',
        answerKey: {
          type: 'choice',
          letter: 'A',
          rationale: 'Two independent clauses joined by only a comma.',
          text: 'A. Two independent clauses joined by only a comma.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s3-q4',
        sectionId: 'section-3',
        partId: 'grammar-commas',
        numberLabel: 'Q4',
        globalNumber: 21,
        type: 'mcq',
        marks: 0.5,
        standard: 'L.11-12.2',
        prompt: 'Which sentence is punctuated correctly?',
        options: [
          'Sir Gawain who was the youngest knight, accepted the Green Knight’s challenge.',
          'Sir Gawain, who was the youngest knight accepted the Green Knight’s challenge.',
          'Sir Gawain, who was the youngest knight, accepted the Green Knight’s challenge.',
          'Sir Gawain who was, the youngest knight, accepted the Green Knight’s challenge.'
        ],
        correct: 2,
        topicIds: ['commas'],
        primaryTopicId: 'commas',
        answerKey: {
          type: 'choice',
          letter: 'C',
          rationale: 'A nonessential clause is set off by a comma on both sides.',
          text: 'C. A nonessential clause is set off by a comma on both sides.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s3-q5',
        sectionId: 'section-3',
        partId: 'grammar-proofreading',
        numberLabel: 'Q5',
        globalNumber: 22,
        type: 'open',
        marks: 1,
        standard: 'L.11-12.1 / L.11-12.2',
        prompt: 'Proofread the passage. It contains one run-on sentence and one sentence fragment. Rewrite the passage correctly.',
        quotedText: '“The family left Kasur before sunrise they hoped to reach Lahore by night. Carrying only what they could hold.”',
        topicIds: ['run-on-sentences', 'sentence-fragments'],
        primaryTopicId: 'run-on-sentences',
        answerKey: {
          type: 'model',
          text: 'Model answer. 0.5 run-on fixed, e.g. “The family left Kasur before sunrise; they hoped to reach Lahore by night.” 0.5 fragment attached, e.g. “…by night, carrying only what they could hold.”',
          criteria: [
            { mark: 0.5, text: 'Run-on fixed, e.g. “The family left Kasur before sunrise; they hoped to reach Lahore by night.”' },
            { mark: 0.5, text: 'Fragment attached, e.g. “…by night, carrying only what they could hold.”' }
          ],
          sourcePage: 16
        }
      },
      {
        id: 'exam-s3-q6',
        sectionId: 'section-3',
        partId: 'grammar-proofreading',
        numberLabel: 'Q6',
        globalNumber: 23,
        type: 'open',
        marks: 1,
        standard: 'L.11-12.2',
        prompt: 'Proofread the sentence. It is missing three commas. Rewrite it with correct punctuation.',
        quotedText: '“Before the guests arrived Ms. Noura who planned the event checked every table.”',
        topicIds: ['commas'],
        primaryTopicId: 'commas',
        answerKey: {
          type: 'model',
          text: 'Model answer. “Before the guests arrived, Ms. Noura, who planned the event, checked every table.” 0.5 introductory comma; 0.5 both commas around the nonessential clause.',
          criteria: [
            { mark: 0.5, text: 'Introductory comma after “Before the guests arrived”.' },
            { mark: 0.5, text: 'Both commas around the nonessential clause “who planned the event”.' }
          ],
          sourcePage: 16
        }
      },

      /* ----------------------------- SECTION FIVE ----------------------------- */
      {
        id: 'exam-s5-q1',
        sectionId: 'section-5',
        partId: 'not-yet',
        numberLabel: 'Q1',
        globalNumber: 24,
        type: 'mcq',
        marks: 0.5,
        standard: 'RL.11-12.6',
        prompt: 'Which choice BEST explains the irony in the story?',
        options: [
          'Idris is jealous of Hamza and secretly hopes the clock will not be fixed.',
          'The customer refuses to pay because the clock was repaired too quickly.',
          'Hamza believes he was denied lessons, but the sweeping itself was his lesson.',
          'Hamza decides to stop repairing watches after he fixes the clock.'
        ],
        correct: 2,
        topicIds: ['irony-theme-symbol'],
        primaryTopicId: 'irony-theme-symbol',
        answerKey: {
          type: 'choice',
          letter: 'C',
          rationale: 'Situational irony: the task Hamza saw as a waste of time is exactly what taught him the craft.',
          text: 'C. Situational irony: the task Hamza saw as a waste of time is exactly what taught him the craft.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s5-q2',
        sectionId: 'section-5',
        partId: 'not-yet',
        numberLabel: 'Q2',
        globalNumber: 25,
        type: 'mcq',
        marks: 0.5,
        standard: 'RL.11-12.4',
        prompt: 'In paragraph 1, the narrator says Hamza “had concluded” that Idris was jealous or proud. This word choice MOST likely —',
        options: [
          'hints that Hamza’s judgment was hasty and will later prove mistaken.',
          'proves that Idris truly was jealous of his apprentice’s talent.',
          'shows that Hamza and Idris had argued about this many times.',
          'suggests that Hamza had already learned everything about watches.'
        ],
        correct: 0,
        topicIds: ['irony-theme-symbol'],
        primaryTopicId: 'irony-theme-symbol',
        answerKey: {
          type: 'choice',
          letter: 'A',
          rationale: '“Concluded” presents Hamza’s opinion as his own interpretation — one the ending overturns.',
          text: 'A. “Concluded” presents Hamza’s opinion as his own interpretation — one the ending overturns.',
          sourcePage: 16
        }
      },
      {
        id: 'exam-s5-q3',
        sectionId: 'section-5',
        partId: 'not-yet',
        numberLabel: 'Q3',
        globalNumber: 26,
        type: 'open',
        marks: 1,
        standard: 'RL.11-12.2 / RL.11-12.1',
        prompt: 'At the end of the story, Idris points to the broom and says, “Not yet.” Explain what the broom comes to represent and what the ending suggests about learning. Support your answer with evidence from the story.',
        topicIds: ['irony-theme-symbol'],
        primaryTopicId: 'irony-theme-symbol',
        answerKey: {
          type: 'model',
          text: 'Model answer. 0.5: The broom represents patient, hidden learning — the humble work that taught Hamza by placing him where he could watch. 0.5: The ending suggests that true learning often comes through patience and observation, and that it is passed on (Hamza will now “teach the new boy to sweep”). Evidence: “he had watched every repair from behind his broom.”',
          criteria: [
            { mark: 0.5, text: 'The broom represents patient, hidden learning — the humble work that taught Hamza by placing him where he could watch.' },
            { mark: 0.5, text: 'The ending suggests that true learning often comes through patience and observation, and that it is passed on; evidence: “he had watched every repair from behind his broom.”' }
          ],
          sourcePage: 16
        }
      }
    ]
  };
})();
