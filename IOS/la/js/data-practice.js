/* Grade 12 English Language Arts — original practice questions
 * These questions are newly written for Test Yourself from the study-guide lessons.
 * They are NOT official mock exam questions. The official mock exam lives in data-exam.js.
 *
 * Bank layout:
 *   8 topic lessons × exactly 3 questions = 24 topic questions
 *   Vocabulary × 21 questions (one for every word) = 21 questions
 *   Total = 45 questions
 */
(function () {
  'use strict';

  window.StudyContent = window.StudyContent || {};

  window.StudyContent.practiceQuestions = [
    /* ------------------------- LITERARY SKILLS ------------------------- */
    {
      id: 'p-purpose-1', topicId: 'purpose-point-of-view', difficulty: 'Basic', sourcePages: [1],
      prompt: 'Which statement best distinguishes an author’s purpose from the author’s point of view?',
      options: [
        'Purpose is the author’s goal in writing; point of view is what the author believes about the topic.',
        'Purpose is what the author believes about the topic; point of view is the author’s goal in writing.',
        'Purpose is the author’s job or experience; point of view is the order of the paragraphs.',
        'Purpose is the main topic of a text; point of view is the number of examples the author uses.'
      ],
      correct: 0,
      explanation: 'The guide defines author’s purpose as WHY the author writes and point of view as what the author BELIEVES about the topic. Background is the writer’s job or experience, not purpose.'
    },
    {
      id: 'p-purpose-2', topicId: 'purpose-point-of-view', difficulty: 'Application', sourcePages: [1],
      prompt: 'A doctor writes: “I believe the new clinic schedule is unsafe. Critics are right that change is overdue, but this plan moves too quickly.” How does the author’s background most likely shape the passage?',
      options: [
        'As a doctor, the author’s professional experience makes patient safety a central concern.',
        'As a doctor, the author writes mainly to entertain readers with a humorous story about a clinic.',
        'The author’s background shows that the author has no opinion about the schedule.',
        'The author’s background proves that the critics are wrong about every issue.'
      ],
      correct: 0,
      explanation: 'An author’s background—a writer’s job or experience—often explains why the author holds a view. Here the doctor’s experience makes safety central, and the opinion words “I believe… unsafe” reveal the point of view. The passage is argumentative, not entertaining or neutral, and the background alone does not prove the critics wrong about everything.'
    },
    {
      id: 'p-purpose-3', topicId: 'purpose-point-of-view', difficulty: 'Analysis', sourcePages: [1],
      prompt: 'A student council candidate writes: “Some students are right that the library’s current hours are inconvenient. But closing an hour earlier would leave athletes with nowhere to study after practice.” What is the candidate doing?',
      options: [
        'Conceding a point to opponents, then rebutting their position with “but.”',
        'Agreeing completely with the students and abandoning the original claim.',
        'Describing the library schedule objectively without giving an opinion.',
        'Changing the purpose of the passage from persuasion to entertainment.'
      ],
      correct: 0,
      explanation: '“Some students are right that…” is a concession: the candidate admits the other side has a point. “But” signals the rebuttal, where the candidate answers the concern. The guide says authors do this to sound fair and credible.'
    },
    {
      id: 'p-drama-1', topicId: 'dramatic-elements', difficulty: 'Basic', sourcePages: [1],
      prompt: 'Which statement correctly distinguishes an aside from a soliloquy?',
      options: [
        'An aside is a short line other characters cannot hear; a soliloquy is a speech by a character alone on stage.',
        'An aside is spoken by a character alone; a soliloquy is spoken to other characters who answer back.',
        'An aside is a conversation between two characters; a soliloquy is a stage direction.',
        'An aside and a soliloquy are both long speeches delivered to other characters on stage.'
      ],
      correct: 0,
      explanation: 'The guide defines an aside as a short line spoken to the audience that other characters cannot hear; it often reveals a secret plan. A soliloquy is a speech by a character alone on stage, revealing private thoughts and feelings. A long speech to other characters is a monologue.'
    },
    {
      id: 'p-drama-2', topicId: 'dramatic-elements', difficulty: 'Application', sourcePages: [1],
      prompt: '[MIRA stands alone in the courtyard.]\nMIRA. If I warn the queen, I betray my father; if I keep silent, I betray the kingdom.\nWhich choice best identifies the dramatic element and the conflict shown?',
      options: [
        'A soliloquy revealing Mira’s internal conflict.',
        'A dialogue revealing an external conflict with the queen.',
        'An aside revealing a secret plan while other characters listen.',
        'A monologue revealing that Mira has already resolved her conflict.'
      ],
      correct: 0,
      explanation: 'The stage direction puts Mira alone, and her speech reveals private thoughts and feelings: that makes it a soliloquy. “If I warn… if I keep silent” shows a struggle inside her mind, which is internal conflict. She is not speaking to another character, and no one else is on stage.'
    },
    {
      id: 'p-drama-3', topicId: 'dramatic-elements', difficulty: 'Analysis', sourcePages: [1],
      prompt: '[LINA and OMAR stand together by the gate.]\nOMAR. [Aside] The bridge has collapsed; Lina will ride straight into the river.\nLINA. The road to the bridge is clear, so I will leave at once.\nWhat does Omar’s aside create for the audience?',
      options: [
        'Dramatic irony, because the audience knows the bridge has collapsed while Lina does not.',
        'Dramatic irony, because Lina knows about the bridge while Omar does not.',
        'A soliloquy, because Omar is alone on stage when he speaks.',
        'External conflict, because Lina openly argues with Omar about the bridge.'
      ],
      correct: 0,
      explanation: 'An aside is heard by the audience but not by the other characters on stage. Omar’s aside tells the audience the bridge has collapsed, while Lina believes the road is clear. That gap—audience knows, character does not—is dramatic irony. Omar is not alone, so this is not a soliloquy, and Lina does not argue with him.'
    },
    {
      id: 'p-evidence-1', topicId: 'textual-evidence', difficulty: 'Basic', sourcePages: [2],
      prompt: 'Read this sentence: “Maya checked the clock twice and pulled on her coat before the bell rang.” Which statement is an inference rather than an explicit detail?',
      options: [
        'Maya checked the clock twice.',
        'Maya pulled on her coat before the bell rang.',
        'Maya was eager to leave.',
        'The bell rang after Maya put on her coat.'
      ],
      correct: 2,
      explanation: 'Explicit details are stated directly: Maya checked the clock twice, she pulled on her coat, and she did this before the bell rang. “Maya was eager to leave” is not stated; it is a logical conclusion from the clues (checking the clock, putting on her coat early). That makes it an inference.'
    },
    {
      id: 'p-evidence-2', topicId: 'textual-evidence', difficulty: 'Application', sourcePages: [2],
      prompt: 'Claim: “The writer believes a summary loses the heart of a book.” Evidence: “A summary keeps the events, but it leaves out the silence before a confession and the echo of a word repeated a hundred pages later.” Which statement best explains why this evidence proves the claim?',
      options: [
        'It defines what a summary is and lists its main parts.',
        'It names specific things a summary leaves out, showing that the events survive while the details that give them meaning do not.',
        'It proves that summaries are popular with busy readers.',
        'It shows that the writer dislikes every novel with a long plot.'
      ],
      correct: 1,
      explanation: 'The exact claim is that a summary loses the heart of a book. The evidence proves it by contrasting what the summary keeps (events) with what it leaves out (the silence before a confession, the echo of a repeated word)—the very details that carry meaning. Option A only describes a summary; options C and D are not established by the sentence.'
    },
    {
      id: 'p-evidence-3', topicId: 'textual-evidence', difficulty: 'Analysis', sourcePages: [2],
      prompt: 'A student wants to prove the claim “The narrator respects her old coach.” She quotes, “Coach Ali coached at the school for twenty years.” Why is this quotation weak evidence?',
      options: [
        'It is too short to include quotation marks.',
        'It states a fact about the coach’s career but says nothing about the narrator’s respect.',
        'It is a logical inference rather than an explicit detail.',
        'It proves the opposite claim: that the narrator dislikes the coach.'
      ],
      correct: 1,
      explanation: 'The BEST evidence must prove the exact claim. The length of a quotation is not the issue; a short quotation can work if it proves the point. This sentence tells us how long Coach Ali worked at the school, but it does not show the narrator’s attitude toward him, so it is only on the same topic.'
    },
    {
      id: 'p-irony-1', topicId: 'irony-theme-symbol', difficulty: 'Basic', sourcePages: [2],
      prompt: 'Which statement is a theme rather than a topic, detail, or symbol?',
      options: [
        'Pride',
        'A cracked compass',
        'Pride can blind a person to the truth.',
        'A sailor argues with a captain.'
      ],
      correct: 2,
      explanation: 'A theme is a message about life stated as a full sentence. “Pride” is only a one-word topic, “A cracked compass” is an object, and “A sailor argues with a captain” is a plot detail. Only “Pride can blind a person to the truth” states a message about life in a full sentence.'
    },
    {
      id: 'p-irony-2', topicId: 'irony-theme-symbol', difficulty: 'Application', sourcePages: [2],
      prompt: 'Which pair correctly identifies both examples?\n1. During a thunderstorm, a character looks outside and says, “What lovely weather.”\n2. The audience knows the letter is forged, but the character reading it on stage does not.',
      options: [
        '1 situational irony; 2 verbal irony',
        '1 verbal irony; 2 dramatic irony',
        '1 dramatic irony; 2 situational irony',
        '1 verbal irony; 2 situational irony'
      ],
      correct: 1,
      explanation: 'In example 1, the character says the opposite of what is meant—verbal irony. In example 2, the audience knows something the character does not—dramatic irony. Situational irony would require the opposite of what is expected to happen.'
    },
    {
      id: 'p-irony-3', topicId: 'irony-theme-symbol', difficulty: 'Analysis', sourcePages: [2],
      prompt: 'A student answers a 1-mark open-ended question. She writes a complete sentence answering the question and includes a short quotation in quotation marks, but she never explains how the quotation proves her answer. Using the guide’s method, what is the best next step?',
      options: [
        'Replace the quotation with a longer summary of the whole passage.',
        'Add one sentence explaining how the quotation proves the answer.',
        'Remove the quotation marks so the evidence reads more smoothly.',
        'Restate the question in different words and stop.'
      ],
      correct: 1,
      explanation: 'The guide’s method is: ½ mark for answering the exact question in a complete sentence, ½ mark for supporting it with a short quotation or specific detail in quotation marks, and then one sentence explaining how the evidence proves the answer. The missing move is that explanation sentence.'
    },

    /* ------------------------------ GRAMMAR ------------------------------ */
    {
      id: 'p-complex-1', topicId: 'complex-sentences', difficulty: 'Basic', sourcePages: [5],
      prompt: 'What type of sentence is “The rain stopped, so we opened the windows.”?',
      options: ['simple', 'compound', 'complex', 'compound-complex'],
      correct: 1,
      explanation: 'There are two independent clauses—“The rain stopped” and “we opened the windows”—joined by a comma and the FANBOYS conjunction “so.” There is no dependent clause, so the sentence is compound.'
    },
    {
      id: 'p-complex-2', topicId: 'complex-sentences', difficulty: 'Application', sourcePages: [5],
      prompt: 'Which sentence is compound-complex?',
      options: [
        'The wind howled through the empty streets.',
        'The wind howled, and the shutters rattled.',
        'When the storm finally passed, the neighbors checked their roofs.',
        'When the storm finally passed, the neighbors checked their roofs, and the children cleared the path.'
      ],
      correct: 3,
      explanation: 'A compound-complex sentence needs at least two independent clauses and at least one dependent clause. The last option has two independent clauses (“the neighbors checked their roofs” / “the children cleared the path”) plus the dependent clause “When the storm finally passed.” The first is simple, the second is compound, and the third is complex.'
    },
    {
      id: 'p-complex-3', topicId: 'complex-sentences', difficulty: 'Analysis', sourcePages: [5],
      prompt: 'Why is “Because the road was icy, the travelers left early.” a complex sentence rather than a compound sentence?',
      options: [
        'It has two independent clauses joined by a semicolon.',
        'It has one independent clause and one dependent clause beginning with a subordinator.',
        'It has no subject or verb in either clause.',
        'It has two dependent clauses and no independent clause.'
      ],
      correct: 1,
      explanation: '“Because the road was icy” begins with the subordinator “because” and cannot stand alone, so it is dependent. “The travelers left early” is independent. One independent clause plus one dependent clause makes the sentence complex. A compound sentence would need two independent clauses.'
    },
    {
      id: 'p-runon-1', topicId: 'run-on-sentences', difficulty: 'Basic', sourcePages: [5],
      prompt: 'Which sentence is a fused sentence?',
      options: [
        'The lights flickered, and the audience went silent.',
        'The lights flickered; the audience went silent.',
        'The lights flickered the audience went silent.',
        'When the lights flickered, the audience went silent.'
      ],
      correct: 2,
      explanation: 'A fused sentence joins two complete sentences with no punctuation at all: “The lights flickered the audience went silent.” The first option joins two independent clauses with a comma + FANBOYS correctly; the second uses a semicolon correctly; the fourth is a complex sentence with a dependent clause.'
    },
    {
      id: 'p-runon-2', topicId: 'run-on-sentences', difficulty: 'Application', sourcePages: [5],
      prompt: 'Which revision correctly fixes the comma splice “The library closed early, the students went to the café.”?',
      options: [
        'The library closed early the students went to the café.',
        'The library closed early, so the students went to the café.',
        'The library closed early, the students went to the café.',
        'Because the library closed early. The students went to the café.'
      ],
      correct: 1,
      explanation: 'The original is a comma splice because it joins two complete sentences with only a comma. Option B fixes it with the guide’s comma + FANBOYS method: the comma is paired with “so.” Option A is fused (no punctuation), C is unchanged, and D leaves “Because the library closed early” as a fragment.'
    },
    {
      id: 'p-runon-3', topicId: 'run-on-sentences', difficulty: 'Analysis', sourcePages: [5],
      prompt: 'Which sentence is punctuated correctly?',
      options: [
        'The storm ended, the sailors cheered.',
        'The storm ended, and the sailors cheered.',
        'The storm ended the sailors cheered.',
        'The storm ended and, the sailors cheered.'
      ],
      correct: 1,
      explanation: '“The storm ended” and “the sailors cheered” are both independent clauses. A compound sentence needs a comma before the FANBOYS conjunction “and,” so B is correct. A is a comma splice, C is a fused sentence, and D puts the comma in the wrong place.'
    },
    {
      id: 'p-fragments-1', topicId: 'sentence-fragments', difficulty: 'Basic', sourcePages: [5],
      prompt: 'Which group of words is a sentence fragment?',
      options: [
        'The kettle boiled slowly.',
        'While the kettle boiled.',
        'The kettle boiled, and steam filled the kitchen.',
        'When the kettle boiled, steam filled the kitchen.'
      ],
      correct: 1,
      explanation: '“While the kettle boiled” begins with the subordinator “while” and cannot stand alone, so it is a dependent clause fragment. The first option is a complete simple sentence; the third is complete with two independent clauses; the fourth attaches the dependent clause to an independent clause.'
    },
    {
      id: 'p-fragments-2', topicId: 'sentence-fragments', difficulty: 'Application', sourcePages: [5],
      prompt: 'Which revision correctly fixes the fragment? “After the final bell rang. The students hurried to the buses.”',
      options: [
        'After the final bell rang, and the students hurried to the buses.',
        'After the final bell rang, the students hurried to the buses.',
        'After the final bell rang. The students hurried to the buses.',
        'The students hurried to the buses after. The final bell rang.'
      ],
      correct: 1,
      explanation: '“After the final bell rang” is a dependent clause, so it cannot stand alone. Attaching it to the independent clause gives one complete sentence: “After the final bell rang, the students hurried to the buses.” The first option adds “and” but still has no independent clause before it; the third leaves the fragment; the fourth leaves “after” stranded.'
    },
    {
      id: 'p-fragments-3', topicId: 'sentence-fragments', difficulty: 'Analysis', sourcePages: [5],
      prompt: 'A student wrote: “Hoping to catch the early train.” Which note best explains the problem and the fix?',
      options: [
        'It is a complete sentence because it has a verb; no change is needed.',
        'It is a phrase alone, so attach it to a complete sentence: “Hoping to catch the early train, Maya left at dawn.”',
        'It is a comma splice; replace the comma with a semicolon.',
        'It is a dependent clause; add a period to make it complete.'
      ],
      correct: 1,
      explanation: '“Hoping to catch the early train” is a phrase alone—it does not express a complete thought. The guide’s fix is to attach it to the sentence before or after, as in “Hoping to catch the early train, Maya left at dawn.” A period or semicolon cannot supply the missing complete thought.'
    },
    {
      id: 'p-commas-1', topicId: 'commas', difficulty: 'Basic', sourcePages: [5],
      prompt: 'Which sentence correctly uses a comma after an introductory element?',
      options: [
        'Before sunrise the campers packed their tents.',
        'Before sunrise, the campers packed their tents.',
        'Before sunrise the campers, packed their tents.',
        'Before, sunrise the campers packed their tents.'
      ],
      correct: 1,
      explanation: 'An introductory phrase (“Before sunrise”) is followed by a comma before the main clause: “Before sunrise, the campers packed their tents.” A has no comma, C puts the comma between the subject and verb, and D splits the introductory phrase itself.'
    },
    {
      id: 'p-commas-2', topicId: 'commas', difficulty: 'Application', sourcePages: [5],
      prompt: 'Which sentence correctly punctuates the nonessential clause?',
      options: [
        'The old lighthouse which stood on the cliff, guided ships safely.',
        'The old lighthouse, which stood on the cliff guided ships safely.',
        'The old lighthouse, which stood on the cliff, guided ships safely.',
        'The old lighthouse which stood, on the cliff, guided ships safely.'
      ],
      correct: 2,
      explanation: '“Which stood on the cliff” is extra (nonessential) information, so it must be set off by commas on both sides. Only the third option places one comma before the clause and one after it.'
    },
    {
      id: 'p-commas-3', topicId: 'commas', difficulty: 'Analysis', sourcePages: [5],
      prompt: 'Why is “The wind died down, the crew lowered the sails.” incorrect, and which revision fixes it?',
      options: [
        'It is a fragment; add a subject: “The wind died down, and the crew lowered the sails.”',
        'It is a comma splice; write “The wind died down, so the crew lowered the sails.”',
        'It is correct because the comma separates two actions; no change is needed.',
        'It is a fused sentence; remove the comma: “The wind died down the crew lowered the sails.”'
      ],
      correct: 1,
      explanation: 'Both sides of the comma are complete sentences, so the comma alone creates a comma splice. Option B fixes it with the guide’s comma + FANBOYS method, using “so.” Option A misnames the problem (the added “and” would fix it, but it is not a fragment). Option C is wrong, and D would turn it into a fused sentence.'
    },

    /* ----------------------------- VOCABULARY ----------------------------- */
    {
      id: 'p-vocab-boisterous', topicId: 'vocabulary', vocabId: 'vocab-boisterous', difficulty: 'Application', sourcePages: [3],
      prompt: 'Which sentence uses boisterous correctly?',
      options: [
        'The boisterous library was so silent that we could hear a page turn.',
        'The boisterous crowd shouted, laughed, and cheered until midnight.',
        'The boisterous student sat quietly and avoided every question.',
        'The boisterous meal consisted of one small bowl of soup.'
      ],
      correct: 1,
      explanation: 'Boisterous means loud and chaotic. Only the crowd shouting, laughing, and cheering shows that meaning; the other options describe quiet or tiny things.'
    },
    {
      id: 'p-vocab-filial', topicId: 'vocabulary', vocabId: 'vocab-filial', difficulty: 'Application', sourcePages: [3],
      prompt: 'Which situation best shows filial behavior?',
      options: [
        'A son visits his elderly father every evening and helps him with his medicine.',
        'A player follows the coach’s instructions during practice.',
        'A neighbor feeds a friend’s cat while the friend is away.',
        'A student returns a borrowed book to the school library.'
      ],
      correct: 0,
      explanation: 'Filial relates to appropriate behavior from a son or daughter. Only the first situation involves a child caring for a parent. The others are helpful or responsible, but they are not filial.'
    },
    {
      id: 'p-vocab-insolence', topicId: 'vocabulary', vocabId: 'vocab-insolence', difficulty: 'Basic', sourcePages: [3],
      prompt: 'Speaking to the judge in a rude, disrespectful tone was an act of pure ___.',
      options: ['insolence', 'fortitude', 'delicacy', 'progress'],
      correct: 0,
      explanation: 'Insolence is an attitude of rudeness or disrespect. The guide’s example is “His insolence toward the judge cost him the case.” Fortitude is courage in difficulty, delicacy is an expensive or rare food item, and progress is movement toward a goal.'
    },
    {
      id: 'p-vocab-retrograde', topicId: 'vocabulary', vocabId: 'vocab-retrograde', difficulty: 'Application', sourcePages: [3],
      prompt: 'Which situation best illustrates a retrograde step?',
      options: [
        'A school replaces its online gradebook with paper records, moving backward from current practice.',
        'A student improves from a C to an A after extra tutoring.',
        'A town builds a new library that is larger than the old one.',
        'A runner finishes a marathon faster than last year.'
      ],
      correct: 0,
      explanation: 'Retrograde means contrary to the norm by moving backward. Replacing an online system with paper records is a step backward from current practice. The other options show improvement or growth.'
    },
    {
      id: 'p-vocab-trappings', topicId: 'vocabulary', vocabId: 'vocab-trappings', difficulty: 'Basic', sourcePages: [3],
      prompt: 'In the guide’s example, robes, guards, and a crown are examples of the ___ of power.',
      options: ['trappings', 'stratification', 'insolence', 'ruses'],
      correct: 0,
      explanation: 'Trappings means clothing or other exterior characteristics. The guide’s example is “He enjoyed the trappings of power: the robes, the guards, the crown.” Stratification means layers in a system, insolence is rudeness, and ruses are tricks.'
    },
    {
      id: 'p-vocab-intractable', topicId: 'vocabulary', vocabId: 'vocab-intractable', difficulty: 'Application', sourcePages: [3],
      prompt: 'Which problem is most clearly intractable?',
      options: [
        'A water leak that returns every winter despite repeated repairs.',
        'A lost key found in a coat pocket after a short search.',
        'A disagreement between friends settled after one calm conversation.',
        'A broken lamp replaced in a few minutes.'
      ],
      correct: 0,
      explanation: 'Intractable means difficult to control; stubborn. A leak that keeps returning despite repeated repairs fits. The other problems are resolved quickly and easily.'
    },
    {
      id: 'p-vocab-ruse', topicId: 'vocabulary', vocabId: 'vocab-ruse', difficulty: 'Basic', sourcePages: [3],
      prompt: 'Which word names a trick or ploy intended to deceive someone?',
      options: ['ruse', 'stratification', 'trappings', 'fortitude'],
      correct: 0,
      explanation: 'A ruse is a trick or ploy intended to deceive someone. The guide’s example is “Hamlet’s madness may be a ruse to fool the king.” Stratification is a layered system, trappings are exterior characteristics, and fortitude is courage in difficulty.'
    },
    {
      id: 'p-vocab-stratification', topicId: 'vocabulary', vocabId: 'vocab-stratification', difficulty: 'Application', sourcePages: [3],
      prompt: 'A society organized into clear levels—rulers at the top, nobles beneath them, and servants at the bottom—is an example of ___.',
      options: ['stratification', 'a ruse', 'trappings', 'fortitude'],
      correct: 0,
      explanation: 'Stratification is a system or classification consisting of various layers. The levels in the society are those layers. A ruse is a trick, trappings are exterior characteristics, and fortitude is courage in difficulty.'
    },
    {
      id: 'p-vocab-superfluous', topicId: 'vocabulary', vocabId: 'vocab-superfluous', difficulty: 'Application', sourcePages: [3],
      prompt: 'Which sentence uses superfluous correctly?',
      options: [
        'The fourth coat of paint was superfluous; the wall already looked finished after two.',
        'Water was superfluous during the drought, so every family stored as much as possible.',
        'The teacher said the missing page was superfluous and asked every student to complete it.',
        'The bridge was superfluous, so engineers closed it because no one could cross.'
      ],
      correct: 0,
      explanation: 'Superfluous means more than is needed or wanted; extra and unnecessary. The fourth coat is extra because two coats already finished the wall. The other sentences describe something necessary, missing, or unusable—not extra.'
    },
    {
      id: 'p-vocab-vicarious', topicId: 'vocabulary', vocabId: 'vocab-vicarious', difficulty: 'Application', sourcePages: [3],
      prompt: 'Which situation best describes a vicarious experience?',
      options: [
        'A homebound grandfather feels the thrill of a mountain climb while watching his granddaughter’s summit video.',
        'A hiker trains for months and reaches the summit herself.',
        'A student reads a map of the mountains before class.',
        'A boy climbs a mountain and forgets to bring water.'
      ],
      correct: 0,
      explanation: 'Vicarious means felt or imagined through the experiences of someone else. The grandfather feels the thrill through his granddaughter’s climb, not by climbing himself. The hiker and the boy have direct experiences; reading a map is not experiencing someone else’s adventure.'
    },
    {
      id: 'p-vocab-always', topicId: 'vocabulary', vocabId: 'vocab-always', difficulty: 'Basic', sourcePages: [4],
      prompt: 'Which word best completes the sentence? “The family ___ prayed together before a journey.”',
      options: ['always', 'suddenly', 'progress', 'aware'],
      correct: 0,
      explanation: 'Always means happening at all times; the family prayed together before every journey. Suddenly means unexpectedly, progress is a noun meaning movement toward a goal, and aware is an adjective meaning having knowledge of something.'
    },
    {
      id: 'p-vocab-aware', topicId: 'vocabulary', vocabId: 'vocab-aware', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which sentence uses aware correctly?',
      options: [
        'Before setting out, the climbers were aware that the weather could change quickly.',
        'The climbers were aware up the mountain before sunrise.',
        'The climbers packed aware for the long journey.',
        'The climbers moved aware to reach the top before noon.'
      ],
      correct: 0,
      explanation: 'Aware is an adjective meaning having knowledge or understanding of something, especially a fact, situation, or possible danger. Only the first sentence uses it to say the climbers knew the weather might change. The other options use aware where a different word is needed.'
    },
    {
      id: 'p-vocab-progress', topicId: 'vocabulary', vocabId: 'vocab-progress', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which situation best shows progress?',
      options: [
        'A runner finishes a 5K in 28 minutes after finishing it in 32 minutes the month before.',
        'A runner stays in bed all day and skips training.',
        'A student rereads the same page for a week without moving forward.',
        'A traveler walks in a circle back to the starting point.'
      ],
      correct: 0,
      explanation: 'Progress means movement toward a goal; improvement. The runner’s faster time is improvement toward a goal. The other options show no movement toward a goal.'
    },
    {
      id: 'p-vocab-suddenly', topicId: 'vocabulary', vocabId: 'vocab-suddenly', difficulty: 'Basic', sourcePages: [4],
      prompt: 'Which word best completes the sentence? “___ the lights went out, leaving the hall in darkness.”',
      options: ['Suddenly', 'Always', 'Progress', 'Aware'],
      correct: 0,
      explanation: 'Suddenly means happening unexpectedly; the lights going out happens without warning. Always means at all times, progress is a noun, and aware is an adjective.'
    },
    {
      id: 'p-vocab-wear', topicId: 'vocabulary', vocabId: 'vocab-wear', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which sentence uses wear correctly?',
      options: [
        'She chose to wear her grandmother’s shawl to the ceremony.',
        'She decided to wear the heavy box up the stairs.',
        'He likes to wear his favorite song while he studies.',
        'They wear their bicycles to school every morning.'
      ],
      correct: 0,
      explanation: 'In the guide, wear means to have something on a part of one’s body—like a shawl. The other sentences use wear where English needs a different verb: carry, play, and ride.'
    },
    {
      id: 'p-vocab-courteous', topicId: 'vocabulary', vocabId: 'vocab-courteous', difficulty: 'Basic', sourcePages: [4],
      prompt: 'Which behavior is most clearly courteous?',
      options: [
        'A guest thanks the host and waits politely for others to be served.',
        'A guest interrupts the host and complains about the meal.',
        'A visitor ignores the host’s greeting and looks at a phone.',
        'A visitor leaves without thanking anyone or saying goodbye.'
      ],
      correct: 0,
      explanation: 'Courteous means polite or respectful. Only the first behavior shows politeness and respect; the others are rude.'
    },
    {
      id: 'p-vocab-delicacy', topicId: 'vocabulary', vocabId: 'vocab-delicacy', difficulty: 'Application', sourcePages: [4],
      prompt: 'In the sentence “The feast included every delicacy of the season,” what does delicacy mean?',
      options: [
        'An expensive or rare food item.',
        'A polite or respectful remark.',
        'A gentle and careful touch.',
        'A trick intended to deceive someone.'
      ],
      correct: 0,
      explanation: 'In the guide’s definition and feast example, delicacy means an expensive or rare food item. A polite remark is closer to courtesy, a careful touch is not the food sense, and a trick describes a ruse.'
    },
    {
      id: 'p-vocab-fortitude', topicId: 'vocabulary', vocabId: 'vocab-fortitude', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which situation best shows fortitude?',
      options: [
        'After a serious injury, a dancer completes months of painful rehabilitation with courage and determination.',
        'A student gives up on a difficult project after the first setback.',
        'A player boasts loudly after winning an easy game.',
        'A hiker turns back at the first drop of rain and never tries again.'
      ],
      correct: 0,
      explanation: 'Fortitude is mental and emotional strength that helps someone face difficulty, pain, or danger with courage. Only the first situation shows courage through a hard recovery. The others show giving up or boasting after something easy.'
    },
    {
      id: 'p-vocab-graceful', topicId: 'vocabulary', vocabId: 'vocab-graceful', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which sentence uses graceful correctly?',
      options: [
        'The dancer’s graceful movements drew quiet applause from the audience.',
        'The graceful traffic jam lasted two hours.',
        'He packed a graceful suitcase for the trip.',
        'The graceful exam was postponed until Friday.'
      ],
      correct: 0,
      explanation: 'Graceful means having elegance and beauty of movement or expression. Only the first sentence describes elegant movement; the other sentences use graceful where it does not make sense.'
    },
    {
      id: 'p-vocab-malice', topicId: 'vocabulary', vocabId: 'vocab-malice', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which situation best shows malice?',
      options: [
        'Hoping to ruin his rival’s reputation, a man spreads a false rumor about him.',
        'A friend returns a lost wallet to its owner.',
        'A player congratulates an opponent after a close match.',
        'A teacher stays late to help a student revise.'
      ],
      correct: 0,
      explanation: 'Malice is ill will; the intention or desire to do evil. Spreading a false rumor to ruin someone’s reputation shows ill will. The other options are kind or fair actions.'
    },
    {
      id: 'p-vocab-sovereign', topicId: 'vocabulary', vocabId: 'vocab-sovereign', difficulty: 'Application', sourcePages: [4],
      prompt: 'Which sentence uses sovereign correctly?',
      options: [
        'As a sovereign state, the country makes its own laws and answers to no foreign power.',
        'The committee remained sovereign, so it had to ask the national government for permission before every decision.',
        'The sovereign student borrowed notes from three classmates before the test.',
        'The sovereign dinner was served in under ten minutes.'
      ],
      correct: 0,
      explanation: 'Sovereign means possessing the highest power or authority to govern, make decisions, or enforce laws. The first sentence describes a state that governs itself. The second contradicts the meaning by saying the committee needed permission; the last two do not describe governing authority.'
    }
  ];
})();
