/* Previous assessments from quizzes/All AssessG12.pdf.
 * Five original papers are present in the combined 9-page source:
 *   1. Chapter 4 Quiz (Lessons 1, 2, 3) — p. 6
 *   2. Chapter 4 Test (All lessons)     — pp. 8–9
 *   3. Chapter 5 Quiz (Lessons 1, 2, 3) — p. 7
 *   4. Chapter 5 Test (All lessons)     — pp. 1–2
 *   5. Chapter 7 SAAT Test (Conic Sections) — pp. 4–5
 * The source does not contain separate Lesson 1 / Lesson 2 / Lesson 3 papers.
 * Answer keys are not printed in this PDF; every key and solution below was
 * independently worked and checked for this platform.
 */
(function () {
  window.APP_DATA = window.APP_DATA || {};

  function q(prefix, n) { return prefix + String(n).padStart(2, '0'); }
  function mcq(prefix, n, extra) {
    return Object.assign({
      id: q(prefix, n), sourceNo: String(n), type: 'mcq', format: 'Multiple Choice', marks: 1
    }, extra);
  }
  function work(prefix, n, extra) {
    return Object.assign({
      id: q(prefix, n), sourceNo: String(n), type: 'work', format: 'Show Your Work', marks: 1,
      workPrompt: 'Show your work clearly. Write your final answer or explanation in the workspace.'
    }, extra);
  }

  var assessments = [];

  /* ═══════════════════════════════════════════════════════════════════
   * 1. CHAPTER 4 QUIZ — Lessons 1, 2 & 3  (All AssessG12.pdf, p. 6)
   * ═══════════════════════════════════════════════════════════════════ */
  var a4q = {
    id: 'a4-quiz', type: 'quiz', chapter: 4, chapterLabel: 'Chapter 4',
    title: 'Chapter 4 Quiz', subtitle: 'Lessons 1, 2 & 3 · Quiz No. 4',
    date: '05/11/2026', metaSubject: 'Math', metaLesson: '1, 2, and 3', metaQuizNo: '4',
    sourceFile: 'quizzes/All AssessG12.pdf', sourcePages: 'p. 6', sourceLabel: 'All AssessG12.pdf · p. 6',
    answerKeySource: 'No key printed in the source PDF. Keys and solutions independently verified for this platform.',
    downloadName: 'chapter-4-quiz-lessons-1-3',
    coverage: ['Lesson 1', 'Lesson 2', 'Lesson 3'],
    sections: [
      { id: 'mc', label: 'Part A', title: 'Multiple Choice', instruction: 'Choose the correct answer for each question.' },
      { id: 'written', label: 'Part B', title: 'Show Your Work', instruction: 'Answer the following questions. Show your work.' },
      { id: 'bonus', label: 'Bonus', title: 'Bonus', instruction: 'Optional challenge question.' }
    ],
    questions: [
      mcq('a4q', 1, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
        text: 'Rewrite $75^\\circ$ in radian measure.',
        choices: [{ key: 'A', text: '$\\dfrac{5\\pi}{6}$' }, { key: 'B', text: '$\\dfrac{5\\pi}{12}$' }, { key: 'C', text: '$\\dfrac{5}{12}$' }, { key: 'D', text: '$\\dfrac{\\pi}{5}$' }],
        answer: 'B',
        hint: 'Multiply $75^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and reduce the fraction.',
        steps: ['$75^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{75\\pi}{180}$.', 'Divide numerator and denominator by $15$: $\\dfrac{75}{180}=\\dfrac{5}{12}$.', 'So the radian measure is $\\dfrac{5\\pi}{12}$.'],
        why: '$75^\\circ$ is $\\dfrac{5}{12}$ of $180^\\circ$, so its radian measure is $\\dfrac{5\\pi}{12}$.',
        ruleIds: ['r4-02']
      }),
      mcq('a4q', 2, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
        text: 'Rewrite $\\dfrac{3\\pi}{4}$ radians in degree measure.',
        choices: [{ key: 'A', text: '$135^\\circ$' }, { key: 'B', text: '$540^\\circ$' }, { key: 'C', text: '$270^\\circ$' }, { key: 'D', text: '$240^\\circ$' }],
        answer: 'A',
        hint: 'Multiply by $\\dfrac{180^\\circ}{\\pi}$ so that $\\pi$ cancels.',
        steps: ['$\\dfrac{3\\pi}{4}\\cdot\\dfrac{180^\\circ}{\\pi}=\\dfrac{3\\cdot180^\\circ}{4}$.', '$=\\dfrac{540^\\circ}{4}=135^\\circ$.'],
        why: '$\\dfrac{3\\pi}{4}$ is three quarters of $\\pi=180^\\circ$, which is $135^\\circ$.',
        ruleIds: ['r4-02']
      }),
      mcq('a4q', 3, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Coterminal angles', difficulty: 'easy',
        text: 'Which angle is coterminal with $590^\\circ$?',
        choices: [{ key: 'A', text: '$130^\\circ$' }, { key: 'B', text: '$50^\\circ$' }, { key: 'C', text: '$230^\\circ$' }, { key: 'D', text: '$-140^\\circ$' }],
        answer: 'C',
        hint: 'Subtract one full turn, $360^\\circ$, from $590^\\circ$.',
        steps: ['Coterminal angles differ by a multiple of $360^\\circ$.', '$590^\\circ-360^\\circ=230^\\circ$.', 'Thus $230^\\circ$ is coterminal with $590^\\circ$.'],
        why: 'Subtracting exactly one full revolution keeps the same terminal side.',
        ruleIds: ['r4-03']
      }),
      mcq('a4q', 4, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle ratios', difficulty: 'easy',
        text: 'If $\\sin A=\\dfrac35$, find $\\cos A$.',
        choices: [{ key: 'A', text: '$\\dfrac34$' }, { key: 'B', text: '$\\dfrac45$' }, { key: 'C', text: '$\\dfrac53$' }, { key: 'D', text: '$\\dfrac43$' }],
        answer: 'B',
        hint: 'Take opposite $=3$ and hypotenuse $=5$, then use Pythagoras to find the adjacent side.',
        steps: ['From $\\sin A=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}=\\dfrac35$, take opposite $=3$ and hypotenuse $=5$.', 'Adjacent $=\\sqrt{5^2-3^2}=\\sqrt{25-9}=4$.', '$\\cos A=\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}=\\dfrac45$.'],
        why: 'The 3–4–5 right triangle gives $\\cos A=\\dfrac45$ for the acute angle $A$ implied by the choices. (Without an acute-angle condition, $\\cos A$ could also be $-\\dfrac45$; only $\\dfrac45$ is offered.)',
        ruleIds: ['r4-05'],
        verificationNote: 'The source does not state that A is acute. Keyed B because all choices are positive and the 3–4–5 triangle is intended.'
      }),
      mcq('a4q', 5, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle trigonometry', difficulty: 'easy',
        text: 'Which of the following is the approximate value of $x$?',
        choices: [{ key: 'A', text: '$16.2$' }, { key: 'B', text: '$24.2$' }, { key: 'C', text: '$20.0$' }, { key: 'D', text: '$26.9$' }],
        answer: 'A',
        diagram: 'assets/diagrams/a4_quiz_q05_triangle.png',
        diagramAlt: 'Right triangle with a right angle at the top left. The top leg is 18, the left vertical leg is x, and the angle between the leg x and the hypotenuse at the bottom is 48 degrees.',
        hint: 'Relative to the $48^\\circ$ angle, $18$ is the opposite leg and $x$ is the adjacent leg. Which tangent ratio connects opposite and adjacent?',
        steps: ['The right angle is at the top left, so relative to $48^\\circ$, $18$ is opposite and $x$ is adjacent.', '$\\tan48^\\circ=\\dfrac{18}{x}$.', '$x=\\dfrac{18}{\\tan48^\\circ}\\approx\\dfrac{18}{1.1106}\\approx16.2$.', 'The approximate value is $16.2$.'],
        why: 'Tangent equals opposite over adjacent, so divide $18$ by $\\tan48^\\circ$.',
        ruleIds: ['r4-05', 'r4-06']
      }),
      mcq('a4q', 6, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle trigonometry', difficulty: 'easy',
        text: 'Find the degree measure for $\\theta$. Round to the nearest degree if necessary.',
        choices: [{ key: 'A', text: '$23^\\circ$' }, { key: 'B', text: '$27^\\circ$' }, { key: 'C', text: '$25^\\circ$' }, { key: 'D', text: '$65^\\circ$' }],
        answer: 'A',
        diagram: 'assets/diagrams/a4_quiz_q06_triangle.png',
        diagramAlt: 'Right triangle with horizontal leg 7, vertical leg 3, and angle theta at the left vertex between the leg of length 7 and the hypotenuse.',
        hint: 'Relative to $\\theta$, the side of length $3$ is opposite and the side of length $7$ is adjacent. Use tangent.',
        steps: ['$\\tan\\theta=\\dfrac{\\text{opposite}}{\\text{adjacent}}=\\dfrac37$.', '$\\theta=\\tan^{-1}\\left(\\dfrac37\\right)\\approx23.198^\\circ$.', 'Rounded to the nearest degree, $\\theta\\approx23^\\circ$.'],
        why: 'The tangent ratio is $3/7$; the inverse tangent gives about $23.2^\\circ$, which rounds to $23^\\circ$.',
        ruleIds: ['r4-05', 'r4-14']
      }),
      mcq('a4q', 7, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Sector area', difficulty: 'medium',
        text: 'Find the approximate area of the shaded region.',
        choices: [{ key: 'A', text: '$22.2\\text{ ft}^2$' }, { key: 'B', text: '$131.2\\text{ ft}^2$' }, { key: 'C', text: '$69.8\\text{ ft}^2$' }, { key: 'D', text: '$201.1\\text{ ft}^2$' }],
        answer: 'B',
        diagram: 'assets/diagrams/a4_quiz_q07_sector.png',
        diagramAlt: 'Circle of radius 8 feet. The shaded major sector has central angle 235 degrees; the unshaded sector is 125 degrees.',
        hint: 'The shaded region is a sector of a circle with radius $8$ ft and central angle $235^\\circ$. Its area is $\\dfrac{235}{360}\\pi r^2$.',
        steps: ['Sector area $=\\dfrac{\\theta}{360^\\circ}\\pi r^2$ with $\\theta=235^\\circ$ and $r=8$.', '$A=\\dfrac{235}{360}\\pi(8)^2=\\dfrac{235}{360}\\cdot64\\pi$.', '$A=\\dfrac{235\\cdot16\\pi}{90}=\\dfrac{3760\\pi}{90}\\approx131.2\\text{ ft}^2$.'],
        why: 'The shaded sector is $\\dfrac{235}{360}$ of the circle’s area $\\pi(8)^2=64\\pi\\approx201.1$; taking the $235^\\circ$ fraction gives about $131.2\\text{ ft}^2$.',
        ruleIds: ['r4-08']
      }),
      mcq('a4q', 8, {
        sectionId: 'mc', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Exact trigonometric values', difficulty: 'easy',
        text: 'Find $\\sin300^\\circ$.',
        choices: [{ key: 'A', text: '$\\dfrac{\\sqrt3}{2}$' }, { key: 'B', text: '$-\\dfrac12$' }, { key: 'C', text: '$\\dfrac{\\sqrt2}{2}$' }, { key: 'D', text: '$-\\dfrac{\\sqrt3}{2}$' }],
        answer: 'D',
        hint: '$300^\\circ$ lies in Quadrant IV. Find its reference angle and the sign of sine in Quadrant IV.',
        steps: ['$300^\\circ$ is in Quadrant IV, where sine is negative.', 'Reference angle $=360^\\circ-300^\\circ=60^\\circ$.', '$\\sin300^\\circ=-\\sin60^\\circ=-\\dfrac{\\sqrt3}{2}$.'],
        why: 'Sine is negative in Quadrant IV and the reference angle is $60^\\circ$.',
        ruleIds: ['r4-04', 'r4-06']
      }),
      {
        id: 'a4q-09', sourceNo: '9', type: 'multi', format: 'Show Your Work', marks: 1,
        sectionId: 'written', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Trigonometric functions from a point', difficulty: 'medium',
        text: 'Let $(-3,-5)$ be a point on the terminal side of an angle $\\theta$ in standard position. Find the exact values of the six trigonometric functions of $\\theta$.',
        fields: [
          { id: 'sin', label: '$\\sin\\theta$', accepted: ['-5/sqrt(34)'], answerDisplay: '$-\\dfrac{5}{\\sqrt{34}}=-\\dfrac{5\\sqrt{34}}{34}$', placeholder: 'exact value' },
          { id: 'cos', label: '$\\cos\\theta$', accepted: ['-3/sqrt(34)'], answerDisplay: '$-\\dfrac{3}{\\sqrt{34}}=-\\dfrac{3\\sqrt{34}}{34}$', placeholder: 'exact value' },
          { id: 'tan', label: '$\\tan\\theta$', accepted: ['5/3'], answerDisplay: '$\\dfrac53$', placeholder: 'exact value' },
          { id: 'csc', label: '$\\csc\\theta$', accepted: ['-sqrt(34)/5'], answerDisplay: '$-\\dfrac{\\sqrt{34}}{5}$', placeholder: 'exact value' },
          { id: 'sec', label: '$\\sec\\theta$', accepted: ['-sqrt(34)/3'], answerDisplay: '$-\\dfrac{\\sqrt{34}}{3}$', placeholder: 'exact value' },
          { id: 'cot', label: '$\\cot\\theta$', accepted: ['3/5'], answerDisplay: '$\\dfrac35$', placeholder: 'exact value' }
        ],
        hint: 'First compute $r=\\sqrt{x^2+y^2}$. Then use $\\sin\\theta=y/r$, $\\cos\\theta=x/r$, $\\tan\\theta=y/x$ and take reciprocals.',
        steps: ['Here $x=-3$ and $y=-5$, so $r=\\sqrt{(-3)^2+(-5)^2}=\\sqrt{9+25}=\\sqrt{34}$.', '$\\sin\\theta=\\dfrac{y}{r}=-\\dfrac{5}{\\sqrt{34}}=-\\dfrac{5\\sqrt{34}}{34}$.', '$\\cos\\theta=\\dfrac{x}{r}=-\\dfrac{3}{\\sqrt{34}}=-\\dfrac{3\\sqrt{34}}{34}$.', '$\\tan\\theta=\\dfrac{y}{x}=\\dfrac{-5}{-3}=\\dfrac53$.', 'Reciprocals: $\\csc\\theta=-\\dfrac{\\sqrt{34}}{5}$, $\\sec\\theta=-\\dfrac{\\sqrt{34}}{3}$, $\\cot\\theta=\\dfrac35$.'],
        why: 'Both coordinates are negative, so the point lies in Quadrant III. There sine and cosine are negative, tangent and cotangent are positive, and secant and cosecant are negative.',
        ruleIds: ['r4-07', 'r4-01']
      },
      {
        id: 'a4q-10', sourceNo: '10', type: 'multi', format: 'Show Your Work', marks: 1,
        sectionId: 'written', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle ratios', difficulty: 'medium',
        text: 'Find the exact values of the three $(\\sin,\\cos,\\tan)$ trigonometric functions of $\\theta$.',
        diagram: 'assets/diagrams/a4_quiz_q10_triangle.png',
        diagramAlt: 'Right triangle with horizontal leg 9, vertical right leg, hypotenuse 11, and angle theta at the top vertex between the vertical leg and the hypotenuse.',
        fields: [
          { id: 'sin', label: '$\\sin\\theta$', accepted: ['9/11'], answerDisplay: '$\\dfrac9{11}$', placeholder: 'exact value' },
          { id: 'cos', label: '$\\cos\\theta$', accepted: ['2sqrt(10)/11'], answerDisplay: '$\\dfrac{2\\sqrt{10}}{11}$', placeholder: 'exact value' },
          { id: 'tan', label: '$\\tan\\theta$', accepted: ['9/(2sqrt(10))'], answerDisplay: '$\\dfrac{9\\sqrt{10}}{20}$', placeholder: 'exact value' }
        ],
        hint: 'The hypotenuse is $11$. Find the missing vertical leg with Pythagoras, then use SOH–CAH–TOA from the top angle $\\theta$.',
        steps: ['Missing leg $=\\sqrt{11^2-9^2}=\\sqrt{121-81}=\\sqrt{40}=2\\sqrt{10}$.', 'The side opposite $\\theta$ is the bottom side, $9$; the side adjacent to $\\theta$ is the vertical side, $2\\sqrt{10}$.', '$\\sin\\theta=\\dfrac{9}{11}$.', '$\\cos\\theta=\\dfrac{2\\sqrt{10}}{11}$.', '$\\tan\\theta=\\dfrac{9}{2\\sqrt{10}}=\\dfrac{9\\sqrt{10}}{20}$.'],
        why: 'The right angle is at the bottom right, so $\\theta$ is at the top right. The bottom leg $9$ is opposite $\\theta$ and the vertical leg is adjacent.',
        ruleIds: ['r4-05', 'r4-06']
      },
      {
        id: 'a4q-b1', sourceNo: 'Bonus', type: 'short', format: 'Bonus', marks: 1,
        sectionId: 'bonus', sourcePage: 6, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Arc length', difficulty: 'medium',
        text: 'A circular pizza box logo has a sector with a central angle of $40^\\circ$ and a diameter of $24$ inches. Find the length of the arc.',
        accepted: ['8pi/3'], answerDisplay: '$\\dfrac{8\\pi}{3}\\text{ in}\\approx8.38\\text{ in}$', placeholder: 'exact value in inches', unit: 'in',
        hint: 'First halve the diameter to get the radius. Convert $40^\\circ$ to radians, then use $s=r\\theta$.',
        steps: ['Radius $r=\\dfrac{24}{2}=12$ inches.', 'Convert the angle: $40^\\circ=40\\cdot\\dfrac{\\pi}{180}=\\dfrac{2\\pi}{9}$ radians.', '$s=r\\theta=12\\cdot\\dfrac{2\\pi}{9}=\\dfrac{24\\pi}{9}=\\dfrac{8\\pi}{3}$ inches $\\approx8.38$ inches.'],
        why: 'The diameter is $24$, so the radius is $12$; arc length is radius times the radian angle, giving $8\\pi/3$ inches.',
        ruleIds: ['r4-08', 'r4-02']
      }
    ]
  };
  assessments.push(a4q);

  /* ═══════════════════════════════════════════════════════════════════
   * 2. CHAPTER 4 TEST  (All AssessG12.pdf, pp. 8–9)
   * ═══════════════════════════════════════════════════════════════════ */
  var a4t = {
    id: 'a4-test', type: 'quiz', chapter: 4, chapterLabel: 'Chapter 4',
    title: 'Chapter 4 Test', subtitle: 'All Lessons · Test No. 5',
    date: '19/11/2026', metaSubject: 'Precalculus', metaLesson: 'All', metaTestNo: '5',
    sourceFile: 'quizzes/All AssessG12.pdf', sourcePages: 'pp. 8–9', sourceLabel: 'All AssessG12.pdf · pp. 8–9',
    answerKeySource: 'No key printed in the source PDF. Keys and solutions independently verified for this platform.',
    downloadName: 'chapter-4-test',
    coverage: ['All Chapter 4 lessons'],
    sections: [
      { id: 'mc', label: 'Part A', title: 'Multiple Choice', instruction: 'Choose the correct answer for each question.' },
      { id: 'bonus', label: 'Bonus', title: 'Bonus', instruction: 'Optional challenge questions.' }
    ],
    questions: [
      mcq('a4t', 1, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle ratios', difficulty: 'easy',
        text: '$\\cos\\theta=\\ldots$ (Use the opposite figure)',
        choices: [{ key: 'A', text: '$\\dfrac35$' }, { key: 'B', text: '$\\dfrac45$' }, { key: 'C', text: '$\\dfrac34$' }, { key: 'D', text: '$\\dfrac53$' }],
        answer: 'B',
        diagram: 'assets/diagrams/a4_test_q01_triangle.png',
        diagramAlt: 'Right triangle with vertical leg 3, horizontal leg 4, hypotenuse 5, and angle theta at the bottom right between the side of length 4 and the hypotenuse.',
        hint: 'Cosine is adjacent over hypotenuse. From the position of $\\theta$, identify the adjacent leg.',
        steps: ['The angle $\\theta$ is at the right end between the horizontal leg of length $4$ and the hypotenuse of length $5$.', 'Adjacent $=4$ and hypotenuse $=5$.', '$\\cos\\theta=\\dfrac45$.'],
        why: 'Using CAH from the given position of $\\theta$, cosine is $4/5$.',
        ruleIds: ['r4-05']
      }),
      mcq('a4t', 2, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle ratios', difficulty: 'medium',
        text: 'If $\\tan D=\\dfrac34$ then $EF=\\ldots$',
        choices: [{ key: 'A', text: '$3$' }, { key: 'B', text: '$4$' }, { key: 'C', text: '$6$' }, { key: 'D', text: '$10$' }],
        answer: 'C',
        diagram: 'assets/diagrams/a4_test_q02_triangle.png',
        diagramAlt: 'Right triangle DFE with the right angle at F. DF is the horizontal leg, EF is the vertical leg, hypotenuse DE = 10, and angle D is at the left vertex.',
        hint: 'In $\\triangle DFE$, $\\tan D=\\dfrac{EF}{DF}=\\dfrac34$. With hypotenuse $DE=10$, what multiple of the 3–4–5 triangle is this?',
        steps: ['The right angle is at $F$, so $DE=10$ is the hypotenuse and $\\tan D=\\dfrac{\\text{opposite}}{\\text{adjacent}}=\\dfrac{EF}{DF}=\\dfrac34$.', 'A 3–4–5 triangle scaled by $k$ has legs $3k,4k$ and hypotenuse $5k$.', '$5k=10\\Rightarrow k=2$.', '$EF=3k=3(2)=6$.'],
        why: 'Scaling the 3–4–5 triangle to hypotenuse $10$ multiplies each leg by $2$, so the side opposite $D$ is $6$.',
        ruleIds: ['r4-05', 'r4-06']
      }),
      mcq('a4t', 3, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Inverse trigonometric functions', difficulty: 'easy',
        text: 'If $\\cos\\theta=\\dfrac12$ then $m(\\angle\\theta)=\\ldots\\quad 0<\\theta<90^\\circ$',
        choices: [{ key: 'A', text: '$15^\\circ$' }, { key: 'B', text: '$30^\\circ$' }, { key: 'C', text: '$45^\\circ$' }, { key: 'D', text: '$60^\\circ$' }],
        answer: 'D',
        hint: 'Which first-quadrant special angle has cosine $\\dfrac12$? Recall $\\cos60^\\circ=\\dfrac12$.',
        steps: ['For $0<\\theta<90^\\circ$, $\\theta=\\cos^{-1}\\left(\\dfrac12\\right)$.', 'The angle in the first quadrant with cosine $\\dfrac12$ is $60^\\circ$.'],
        why: 'From the special-angle table, $\\cos60^\\circ=1/2$, so $\\theta=60^\\circ$.',
        ruleIds: ['r4-06', 'r4-14']
      }),
      mcq('a4t', 4, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Angles of elevation', difficulty: 'easy',
        text: 'A man is standing $200\\text{ m}$ from the base of a tower; the elevation angle of the top of a building is $60^\\circ$. What is the height of the tower?',
        choices: [{ key: 'A', text: '$100$' }, { key: 'B', text: '$200\\sqrt2$' }, { key: 'C', text: '$200\\sqrt3$' }, { key: 'D', text: '$400$' }],
        answer: 'C',
        hint: 'The ground distance $200$ m is the leg adjacent to the $60^\\circ$ elevation angle; the height is the opposite leg.',
        steps: ['$\\tan60^\\circ=\\dfrac{\\text{height}}{\\text{horizontal distance}}=\\dfrac{h}{200}$.', '$h=200\\tan60^\\circ$.', '$\\tan60^\\circ=\\sqrt3$, so $h=200\\sqrt3$ m.'],
        why: 'Tangent is opposite over adjacent. With the angle at the observer, the tower height is opposite the $60^\\circ$ angle.',
        ruleIds: ['r4-12', 'r4-06']
      }),
      mcq('a4t', 5, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Area of a triangle', difficulty: 'easy',
        text: 'In the $\\triangle ABC$, $m(\\angle A)=30^\\circ$, $c=5\\text{ cm}$, $b=8\\text{ cm}$, then the area of $\\triangle ABC=\\ldots$',
        choices: [{ key: 'A', text: '$8$' }, { key: 'B', text: '$10$' }, { key: 'C', text: '$20$' }, { key: 'D', text: '$40$' }],
        answer: 'B',
        hint: 'Sides $b$ and $c$ meet at angle $A$. Use $K=\\frac12 bc\\sin A$.',
        steps: ['$K=\\dfrac12 bc\\sin A$.', '$K=\\dfrac12(8)(5)\\sin30^\\circ=20\\left(\\dfrac12\\right)$.', '$K=10\\text{ cm}^2$.'],
        why: 'The area is half the product of the two given sides times the sine of the included angle.',
        ruleIds: ['r4-11']
      }),
      mcq('a4t', 6, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Coterminal angles', difficulty: 'easy',
        text: 'Which of the following angles is coterminal with $420^\\circ$?',
        choices: [{ key: 'A', text: '$30^\\circ$' }, { key: 'B', text: '$45^\\circ$' }, { key: 'C', text: '$60^\\circ$' }, { key: 'D', text: '$120^\\circ$' }],
        answer: 'C',
        hint: 'Subtract $360^\\circ$ once from $420^\\circ$.',
        steps: ['$420^\\circ-360^\\circ=60^\\circ$.', 'Since the difference is one full turn, $60^\\circ$ is coterminal with $420^\\circ$.'],
        why: 'One full rotation is $360^\\circ$, leaving $60^\\circ$.',
        ruleIds: ['r4-03']
      }),
      mcq('a4t', 7, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
        text: 'The radian measure of $30^\\circ$ is ...',
        choices: [{ key: 'A', text: '$\\dfrac{\\pi}{6}\\text{ rad}$' }, { key: 'B', text: '$\\dfrac{\\pi}{3}\\text{ rad}$' }, { key: 'C', text: '$\\dfrac{2\\pi}{3}\\text{ rad}$' }, { key: 'D', text: '$\\pi\\text{ rad}$' }],
        answer: 'A',
        hint: 'Multiply $30^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and simplify.',
        steps: ['$30^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{30\\pi}{180}$', '$=\\dfrac{\\pi}{6}$ radian.'],
        why: '$30^\\circ$ is one sixth of $180^\\circ=\\pi$, so it is $\\pi/6$ radians.',
        ruleIds: ['r4-02']
      }),
      mcq('a4t', 8, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
        text: 'What is $\\dfrac{3\\pi}{2}$ in degree measure?',
        choices: [{ key: 'A', text: '$90^\\circ$' }, { key: 'B', text: '$180^\\circ$' }, { key: 'C', text: '$270^\\circ$' }, { key: 'D', text: '$360^\\circ$' }],
        answer: 'C',
        hint: 'Multiply by $\\dfrac{180^\\circ}{\\pi}$: $\\dfrac{3\\pi}{2}\\cdot\\dfrac{180^\\circ}{\\pi}$.',
        steps: ['$\\dfrac{3\\pi}{2}\\cdot\\dfrac{180^\\circ}{\\pi}=\\dfrac{3\\cdot180^\\circ}{2}$', '$=3\\cdot90^\\circ=270^\\circ$.'],
        why: '$\\dfrac{3\\pi}{2}$ radians is one and a half half-turns: $90^\\circ\\cdot3=270^\\circ$.',
        ruleIds: ['r4-02']
      }),
      mcq('a4t', 9, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Trigonometric functions from a point', difficulty: 'easy',
        text: 'Let $(-3,4)$ be a point on the terminal side of an angle $\\theta$ in standard position. Find the exact value of $\\cos\\theta$.',
        choices: [{ key: 'A', text: '$-\\dfrac45$' }, { key: 'B', text: '$-\\dfrac35$' }, { key: 'C', text: '$\\dfrac35$' }, { key: 'D', text: '$\\dfrac45$' }],
        answer: 'B',
        hint: 'For a point $(x,y)$ on the terminal side, first find $r=\\sqrt{x^2+y^2}$, then use $\\cos\\theta=x/r$.',
        steps: ['$x=-3$, $y=4$, so $r=\\sqrt{(-3)^2+4^2}=\\sqrt{9+16}=5$.', '$\\cos\\theta=\\dfrac{x}{r}=\\dfrac{-3}{5}=-\\dfrac35$.'],
        why: 'The point is in Quadrant II, so $x$ (and therefore cosine) is negative; the magnitude is $3/5$.',
        ruleIds: ['r4-07', 'r4-01']
      }),
      mcq('a4t', 10, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Reference angles', difficulty: 'easy',
        text: 'The reference angle for the angle with measure $300^\\circ$ is:',
        choices: [{ key: 'A', text: '$15^\\circ$' }, { key: 'B', text: '$30^\\circ$' }, { key: 'C', text: '$45^\\circ$' }, { key: 'D', text: '$60^\\circ$' }],
        answer: 'D',
        hint: '$300^\\circ$ is in Quadrant IV. Measure its angle from the positive $x$-axis.',
        steps: ['$300^\\circ$ lies in Quadrant IV.', 'Reference angle $=360^\\circ-300^\\circ=60^\\circ$.'],
        why: 'The terminal side is $60^\\circ$ below the positive $x$-axis.',
        ruleIds: ['r4-04']
      }),
      mcq('a4t', 11, {
        sectionId: 'mc', sourcePage: 8, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Law of Sines', difficulty: 'medium',
        text: '$m(\\angle B)=\\ldots$ (Use the opposite figure)',
        choices: [{ key: 'A', text: '$15^\\circ$' }, { key: 'B', text: '$30^\\circ$' }, { key: 'C', text: '$45^\\circ$' }, { key: 'D', text: '$60^\\circ$' }],
        answer: 'C',
        diagram: 'assets/diagrams/a4_test_q11_triangle.png',
        diagramAlt: 'Triangle ABC with side AC = 150, side AB = 75 square root of 2, and angle C = 30 degrees. Angle B is at the lower right vertex.',
        hint: 'Side $AC=150$ is opposite angle $B$, and side $AB=75\\sqrt2$ is opposite angle $C=30^\\circ$. Pair opposites in the Law of Sines.',
        steps: ['In the figure, $AC=150$ is opposite $\\angle B$ and $AB=75\\sqrt2$ is opposite $\\angle C=30^\\circ$.', 'Law of Sines: $\\dfrac{150}{\\sin B}=\\dfrac{75\\sqrt2}{\\sin30^\\circ}$.', '$\\sin B=\\dfrac{150\\sin30^\\circ}{75\\sqrt2}=\\dfrac{150\\cdot\\frac12}{75\\sqrt2}=\\dfrac{75}{75\\sqrt2}=\\dfrac1{\\sqrt2}$.', 'So $B=45^\\circ$ or $135^\\circ$. The figure and angle sum show $B$ is acute, hence $B=45^\\circ$.'],
        why: 'The side opposite $B$ is $150$ and the side opposite $30^\\circ$ is $75\\sqrt2$; their ratio gives $\\sin B=1/\\sqrt2$, and the acute angle is $45^\\circ$.',
        ruleIds: ['r4-09', 'r4-06']
      }),
      mcq('a4t', 12, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Law of Sines', difficulty: 'medium',
        text: 'From the opposite figure, $AC=\\ldots$',
        choices: [{ key: 'A', text: '$8\\sqrt3$' }, { key: 'B', text: '$9$' }, { key: 'C', text: '$8$' }, { key: 'D', text: '$8\\sqrt2$' }],
        answer: 'D',
        diagram: 'assets/diagrams/a4_test_q12_triangle.png',
        diagramAlt: 'Triangle ABC with angle A = 30 degrees, angle B = 45 degrees, and side BC = 8.',
        hint: 'Side $BC=8$ is opposite angle $A=30^\\circ$. Side $AC$ is opposite angle $B=45^\\circ$. Set up $\\dfrac{AC}{\\sin45^\\circ}=\\dfrac{8}{\\sin30^\\circ}$.',
        steps: ['$AC$ is opposite $B=45^\\circ$; $BC=8$ is opposite $A=30^\\circ$.', '$\\dfrac{AC}{\\sin45^\\circ}=\\dfrac{8}{\\sin30^\\circ}$.', '$AC=\\dfrac{8\\sin45^\\circ}{\\sin30^\\circ}=\\dfrac{8(\\sqrt2/2)}{1/2}$.', '$AC=8\\sqrt2$.'],
        why: 'The Law of Sines gives $AC=8\\sin45^\\circ/\\sin30^\\circ=8\\sqrt2$.',
        ruleIds: ['r4-09', 'r4-06']
      }),
      mcq('a4t', 13, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Law of Cosines', difficulty: 'medium',
        text: '$\\cos B=\\ldots$',
        choices: [{ key: 'A', text: '$-\\dfrac{3}{80}$' }, { key: 'B', text: '$-\\dfrac{22}{80}$' }, { key: 'C', text: '$-\\dfrac{32}{80}$' }, { key: 'D', text: '$\\dfrac{32}{80}$' }],
        answer: 'C',
        diagram: 'assets/diagrams/a4_test_q13_triangle.png',
        diagramAlt: 'Triangle ABC with AC = 11, AB = 8, and CB = 5. Angle B is between sides AB and CB, opposite AC.',
        hint: 'At vertex $B$, the adjacent sides are $AB=8$ and $CB=5$; the side opposite $B$ is $AC=11$. Use $\\cos B=\\dfrac{AB^2+BC^2-AC^2}{2(AB)(BC)}$.',
        steps: ['The sides adjacent to angle $B$ are $AB=8$ and $CB=5$; the opposite side is $AC=11$.', '$\\cos B=\\dfrac{AB^2+CB^2-AC^2}{2(AB)(CB)}$.', '$\\cos B=\\dfrac{8^2+5^2-11^2}{2(8)(5)}=\\dfrac{64+25-121}{80}$.', '$\\cos B=\\dfrac{-32}{80}$.'],
        why: 'Because $11^2>8^2+5^2$, angle $B$ is obtuse and its cosine is negative; the Law of Cosines gives $-32/80$.',
        ruleIds: ['r4-10']
      }),
      mcq('a4t', 14, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Arc length', difficulty: 'easy',
        text: 'The length of the arc which is opposite to the central angle $\\dfrac{\\pi}{3}$ in a circle with radius $21\\text{ cm}\\simeq$',
        choices: [{ key: 'A', text: '$20$' }, { key: 'B', text: '$22$' }, { key: 'C', text: '$33$' }, { key: 'D', text: '$44$' }],
        answer: 'B',
        hint: 'Use $s=r\\theta$ with $r=21$ and $\\theta=\\dfrac{\\pi}{3}$. Approximate $\\pi$ by $\\dfrac{22}{7}$ as the choices suggest.',
        steps: ['$s=r\\theta=21\\cdot\\dfrac{\\pi}{3}=7\\pi$.', 'Using $\\pi\\approx\\dfrac{22}{7}$: $s\\approx7\\cdot\\dfrac{22}{7}=22$.', 'So the arc length is approximately $22$ cm.'],
        why: 'The exact arc length is $7\\pi\\approx21.99$, which is closest to $22$.',
        ruleIds: ['r4-08']
      }),
      mcq('a4t', 15, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Period from a graph', difficulty: 'medium',
        text: 'The period of the opposite function is:',
        choices: [{ key: 'A', text: '$\\pi$' }, { key: 'B', text: '$2\\pi$' }, { key: 'C', text: '$3\\pi$' }, { key: 'D', text: '$4\\pi$' }],
        answer: 'D',
        diagram: 'assets/diagrams/a4_test_q15_graph.png',
        diagramAlt: 'Periodic triangular graph. The graph has a maximum of 1 at pi, crosses the horizontal axis at 2 pi, reaches a minimum of minus 1 at 3 pi, crosses at 4 pi, and rises again.',
        hint: 'Find the horizontal distance from one peak to the next peak (or one trough to the next trough).',
        steps: ['From the graph, a maximum occurs at $\\theta=\\pi$ (value $1$).', 'The next maximum occurs one full cycle later at $\\theta=5\\pi$.', 'Period $=5\\pi-\\pi=4\\pi$.', 'Equivalently, the troughs are at $3\\pi$ and $7\\pi$, also a distance of $4\\pi$ apart.'],
        why: 'A full cycle runs from peak to peak; the graph peaks at $\\pi$ and again at $5\\pi$, so the period is $4\\pi$.',
        ruleIds: ['r4-13']
      }),
      mcq('a4t', 16, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Amplitude', difficulty: 'easy',
        text: 'The amplitude of the function $y=2\\sin4\\theta$ is ...',
        choices: [{ key: 'A', text: '$1$' }, { key: 'B', text: '$2$' }, { key: 'C', text: '$4$' }, { key: 'D', text: '$8$' }],
        answer: 'B',
        hint: 'For $y=A\\sin(B\\theta)$, the amplitude is $|A|$; the $4$ affects the period, not the amplitude.',
        steps: ['Compare $y=2\\sin4\\theta$ with $y=A\\sin(B\\theta)$.', '$A=2$ and $B=4$.', 'Amplitude $=|A|=2$.'],
        why: 'The coefficient in front of sine is $2$, so the maximum displacement from the midline is $2$.',
        ruleIds: ['r4-13']
      }),
      mcq('a4t', 17, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Inverse trigonometric functions', difficulty: 'easy',
        text: 'The measure of the angle $\\sin^{-1}\\left(\\dfrac{\\sqrt2}{2}\\right)$ is ...',
        choices: [{ key: 'A', text: '$-54^\\circ$' }, { key: 'B', text: '$45^\\circ$' }, { key: 'C', text: '$90^\\circ$' }, { key: 'D', text: '$180^\\circ$' }],
        answer: 'B',
        hint: 'The range of $\\sin^{-1}$ is $[-90^\\circ,90^\\circ]$. Find the angle in that range whose sine is $\\dfrac{\\sqrt2}{2}$.',
        steps: ['Let $\\theta=\\sin^{-1}\\left(\\dfrac{\\sqrt2}{2}\\right)$; then $\\sin\\theta=\\dfrac{\\sqrt2}{2}$ with $-90^\\circ\\le\\theta\\le90^\\circ$.', 'The angle in that range is $45^\\circ$.'],
        why: '$135^\\circ$ also has sine $\\sqrt2/2$, but it is outside the range of the inverse sine; the principal value is $45^\\circ$.',
        ruleIds: ['r4-14', 'r4-06']
      }),
      mcq('a4t', 18, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Inverse trigonometric functions', difficulty: 'medium',
        text: '$\\tan^{-1}\\left(\\tan\\dfrac12\\right)=\\ldots$',
        choices: [{ key: 'A', text: '$\\dfrac14$' }, { key: 'B', text: '$\\dfrac12$' }, { key: 'C', text: '$\\dfrac13$' }, { key: 'D', text: '$1$' }],
        answer: 'B',
        hint: 'Use radians. Is $x=\\dfrac12$ inside the principal interval $\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$ for inverse tangent?',
        steps: ['The number $\\dfrac12$ is in radians, and $-\\dfrac{\\pi}{2}<\\dfrac12<\\dfrac{\\pi}{2}$ because $\\pi/2\\approx1.57$.', 'For $x$ in the principal interval, $\\tan^{-1}(\\tan x)=x$.', 'Therefore $\\tan^{-1}\\left(\\tan\\dfrac12\\right)=\\dfrac12$.'],
        why: 'No interval adjustment is needed because $1/2$ radian lies inside the principal range of inverse tangent.',
        ruleIds: ['r4-14']
      }),
      mcq('a4t', 19, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Signs by quadrant', difficulty: 'easy',
        text: 'If $\\tan\\theta=-2$, $\\cos\\theta=\\dfrac1{\\sqrt5}$ then the angle $\\theta$ lies in ... quadrant.',
        choices: [{ key: 'A', text: '1st' }, { key: 'B', text: '2nd' }, { key: 'C', text: '3rd' }, { key: 'D', text: '4th' }],
        answer: 'D',
        hint: '$\\cos\\theta>0$ and $\\tan\\theta<0$. In which quadrant is cosine positive but tangent negative?',
        steps: ['$\\cos\\theta=\\dfrac1{\\sqrt5}>0$, so $\\theta$ is in Quadrant I or IV.', '$\\tan\\theta=-2<0$, so $\\theta$ is in Quadrant II or IV.', 'The quadrant that satisfies both is Quadrant IV.'],
        why: 'Cosine is positive on the right side of the unit circle, and tangent is negative where sine and cosine have opposite signs; that is Quadrant IV.',
        ruleIds: ['r4-01']
      }),
      mcq('a4t', 20, {
        sectionId: 'mc', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Exact trigonometric values', difficulty: 'easy',
        text: '$\\cos135^\\circ=\\ldots$',
        choices: [{ key: 'A', text: '$-\\dfrac{\\sqrt3}{2}$' }, { key: 'B', text: '$\\dfrac{\\sqrt2}{2}$' }, { key: 'C', text: '$-\\dfrac{\\sqrt2}{2}$' }, { key: 'D', text: '$-\\dfrac12$' }],
        answer: 'C',
        hint: '$135^\\circ$ is in Quadrant II. Its reference angle is $45^\\circ$, and cosine is negative there.',
        steps: ['Reference angle $=180^\\circ-135^\\circ=45^\\circ$.', '$\\cos135^\\circ=-\\cos45^\\circ$.', '$=-\\dfrac{\\sqrt2}{2}$.'],
        why: 'Cosine is negative in Quadrant II, and the reference angle $45^\\circ$ has cosine $\\sqrt2/2$.',
        ruleIds: ['r4-04', 'r4-06']
      }),
      mcq('a4t', 'b1', {
        sourceNo: 'Bonus 1', sectionId: 'bonus', format: 'Bonus', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Reciprocal identities', difficulty: 'medium',
        text: 'If $P=\\log(\\cos\\theta)$ then $\\log(\\sec\\theta)=\\ldots$',
        choices: [{ key: 'A', text: '$-P$' }, { key: 'B', text: '$1-P$' }, { key: 'C', text: '$\\dfrac1P$' }, { key: 'D', text: '$-\\dfrac1P$' }],
        answer: 'A',
        hint: 'Write $\\sec\\theta$ as a reciprocal of $\\cos\\theta$, then use the logarithm rule $\\log\\left(\\dfrac1u\\right)=-\\log u$.',
        steps: ['$\\sec\\theta=\\dfrac1{\\cos\\theta}$.', '$\\log(\\sec\\theta)=\\log\\left((\\cos\\theta)^{-1}\\right)=-\\log(\\cos\\theta)$.', 'Since $P=\\log(\\cos\\theta)$, $\\log(\\sec\\theta)=-P$.'],
        why: 'The reciprocal inside a logarithm produces a negative sign outside; the result is $-P$, not $1-P$ or $1/P$.',
        ruleIds: ['r5-01']
      }),
      mcq('a4t', 'b2', {
        sourceNo: 'Bonus 2', sectionId: 'bonus', format: 'Bonus', sourcePage: 9, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Amplitude and period', difficulty: 'medium',
        text: 'If the period of the function $F(x)=k\\cos kx$ is $\\dfrac{\\pi}{2}$ then the amplitude of $F(x)=\\ldots$',
        choices: [{ key: 'A', text: '$1$' }, { key: 'B', text: '$2$' }, { key: 'C', text: '$4$' }, { key: 'D', text: '$8$' }],
        answer: 'C',
        hint: 'Use period $=\\dfrac{2\\pi}{|k|}$ to solve for $|k|$. Then recall that the amplitude of $k\\cos kx$ is $|k|$.',
        steps: ['For $F(x)=k\\cos(kx)$, the period is $\\dfrac{2\\pi}{|k|}$.', '$\\dfrac{2\\pi}{|k|}=\\dfrac{\\pi}{2}\\Rightarrow |k|=4$.', 'The amplitude is $|k|=4$.'],
        why: 'The same number $|k|$ is both the amplitude and the frequency coefficient in this special function, and the period condition gives $|k|=4$.',
        ruleIds: ['r4-13']
      })
    ]
  };
  // Give the two bonus questions cleaner IDs.
  a4t.questions.forEach(function (qq) {
    if (qq.sourceNo === 'Bonus 1') qq.id = 'a4t-b1';
    if (qq.sourceNo === 'Bonus 2') qq.id = 'a4t-b2';
  });
  assessments.push(a4t);

  /* ═══════════════════════════════════════════════════════════════════
   * 3. CHAPTER 5 QUIZ — Lessons 1, 2 & 3  (All AssessG12.pdf, p. 7)
   * ═══════════════════════════════════════════════════════════════════ */
  var a5q = {
    id: 'a5-quiz', type: 'quiz', chapter: 5, chapterLabel: 'Chapter 5',
    title: 'Chapter 5 Quiz', subtitle: 'Lessons 1, 2 & 3 · Quiz No. 5',
    date: '03/12/2026', metaSubject: 'Math', metaLesson: '1, 2, and 3', metaQuizNo: '5',
    sourceFile: 'quizzes/All AssessG12.pdf', sourcePages: 'p. 7', sourceLabel: 'All AssessG12.pdf · p. 7',
    answerKeySource: 'No key printed in the source PDF. Keys and solutions independently verified for this platform.',
    downloadName: 'chapter-5-quiz-lessons-1-3',
    coverage: ['Lesson 1', 'Lesson 2', 'Lesson 3'],
    sections: [
      { id: 'mc', label: 'Part A', title: 'Multiple Choice', instruction: 'Choose the correct answer for each question.' },
      { id: 'written', label: 'Part B', title: 'Show Your Work', instruction: 'Answer the following questions. Show your work.' },
      { id: 'bonus', label: 'Bonus', title: 'Bonus', instruction: 'Optional challenge question.' }
    ],
    questions: [
      mcq('a5q', 1, {
        sectionId: 'mc', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'easy',
        text: 'Solve the equation $5+2\\sin x-7=0$ on the interval $[0,2\\pi)$.',
        choices: [{ key: 'A', text: '$\\dfrac{2\\pi}{3}$' }, { key: 'B', text: '$0,\\ \\dfrac{4\\pi}{3}$' }, { key: 'C', text: '$\\dfrac{\\pi}{2}$' }, { key: 'D', text: '$0,\\ \\dfrac{\\pi}{2}$' }],
        answer: 'C',
        hint: 'Combine the constants first, then isolate $\\sin x$. What is the only angle on $[0,2\\pi)$ whose sine is $1$?',
        steps: ['$5+2\\sin x-7=0\\Rightarrow2\\sin x-2=0$.', '$2\\sin x=2\\Rightarrow\\sin x=1$.', 'On $[0,2\\pi)$, $\\sin x=1$ only at $x=\\dfrac{\\pi}{2}$.'],
        why: 'The maximum value of sine is $1$, reached once on $[0,2\\pi)$ at $\\pi/2$.',
        ruleIds: ['r5-10', 'r4-06']
      }),
      mcq('a5q', 2, {
        sectionId: 'mc', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium',
        text: 'Which of the following is a solution for the equation $\\tan x\\cos x=\\dfrac12$?',
        choices: [
          { key: 'A', text: '$0+\\dfrac{\\pi}{3}n$, where $n$ is an integer' },
          { key: 'B', text: '$0+\\dfrac{\\pi}{6}n$, where $n$ is an integer' },
          { key: 'C', text: '$\\dfrac{\\pi}{6}+2n\\pi$, where $n$ is an integer' },
          { key: 'D', text: '$\\dfrac{\\pi}{3}+\\dfrac{\\pi}{2}n$, where $n$ is an integer' }
        ],
        answer: 'C',
        hint: 'Write $\\tan x$ as $\\dfrac{\\sin x}{\\cos x}$; the $\\cos x$ cancels but must be nonzero. What equation in $\\sin x$ remains?',
        steps: ['Where $\\cos x\\ne0$, $\\tan x\\cos x=\\dfrac{\\sin x}{\\cos x}\\cdot\\cos x=\\sin x$.', 'So $\\sin x=\\dfrac12$.', 'The solutions are $x=\\dfrac{\\pi}{6}+2n\\pi$ or $x=\\dfrac{5\\pi}{6}+2n\\pi$, $n\\in\\mathbb{Z}$.', 'Only $\\dfrac{\\pi}{6}+2n\\pi$ is listed (option C).'],
        why: 'Option C is exactly the Quadrant I family for $\\sin x=1/2$. Options A, B and D produce other sines or do not describe the full periodic solution correctly.',
        ruleIds: ['r5-10', 'r5-01']
      }),
      mcq('a5q', 3, {
        sectionId: 'mc', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Reciprocal, cofunction and even–odd identities', difficulty: 'medium',
        text: 'Which of the following is not equal to $\\sec\\theta$?',
        choices: [{ key: 'A', text: '$\\csc(90^\\circ-\\theta)$' }, { key: 'B', text: '$\\sec(-\\theta)$' }, { key: 'C', text: '$-\\tan\\theta$' }, { key: 'D', text: '$\\sqrt{1+\\tan^2\\theta}$' }],
        answer: 'C',
        hint: 'Test each option with the cofunction, even–odd and Pythagorean identities. Which option is a completely different function?',
        steps: ['A: $\\csc(90^\\circ-\\theta)=\\sec\\theta$ by the cofunction identity.', 'B: $\\sec(-\\theta)=\\sec\\theta$ because secant is even.', 'D: $1+\\tan^2\\theta=\\sec^2\\theta$, so $\\sqrt{1+\\tan^2\\theta}=|\\sec\\theta|$, which equals $\\sec\\theta$ wherever $\\sec\\theta\\ge0$.', 'C: $-\\tan\\theta$ is not secant; for example at $\\theta=0$, $-\\tan0=0$ while $\\sec0=1$.'],
        why: 'Option C is the intended non-equivalent expression. Strictly, option D equals $|\\sec\\theta|$ and fails to equal $\\sec\\theta$ where $\\sec\\theta<0$; the source treats D as the standard positive identity in its working domain.',
        ruleIds: ['r5-01', 'r5-03', 'r5-04', 'r5-02'],
        verificationNote: 'Option D has a sign subtlety: √(1+tan²θ)=|secθ|, equal to secθ only where secθ≥0. C is the intended answer.'
      }),
      mcq('a5q', 4, {
        sectionId: 'mc', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Verifying identities', difficulty: 'medium',
        text: 'Which of the following is an identity?',
        choices: [
          { key: 'A', text: '$\\dfrac{\\tan^2x}{1+\\sec x}=\\sec x+1$' },
          { key: 'B', text: '$\\sin^2x-2=-\\sin x$' },
          { key: 'C', text: '$\\tan x+\\cot x=\\csc x$' },
          { key: 'D', text: '$2\\sin^2x-1=1-2\\cos^2x$' }
        ],
        answer: 'D',
        hint: 'Simplify each side. For option D, use $\\sin^2x=1-\\cos^2x$. For option A, factor $\\tan^2x=\\sec^2x-1$.',
        steps: ['A: $\\tan^2x=\\sec^2x-1=(\\sec x-1)(\\sec x+1)$, so $\\dfrac{\\tan^2x}{1+\\sec x}=\\sec x-1$, not $\\sec x+1$.', 'B: A counterexample such as $x=\\pi/2$ gives $1-2=-1$ on both sides, but $x=\\pi/4$ gives $-3/2\\ne-\\sqrt2/2$; it is not an identity.', 'C: $\\tan x+\\cot x=\\dfrac{\\sin x}{\\cos x}+\\dfrac{\\cos x}{\\sin x}=\\dfrac{1}{\\sin x\\cos x}=\\sec x\\csc x$, not $\\csc x$.', 'D: $2\\sin^2x-1=2(1-\\cos^2x)-1=1-2\\cos^2x$, so this is an identity.'],
        why: 'Substituting $\\sin^2x=1-\\cos^2x$ turns the left side of D into the right side for every $x$.',
        ruleIds: ['r5-05', 'r5-02', 'r5-07']
      }),
      mcq('a5q', 5, {
        sectionId: 'mc', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Quotient identities', difficulty: 'easy',
        text: 'Simplify $\\dfrac{\\cos\\theta}{\\sin\\theta}$.',
        choices: [{ key: 'A', text: '$\\tan\\theta$' }, { key: 'B', text: '$\\cot\\theta$' }, { key: 'C', text: '$\\sec\\theta$' }, { key: 'D', text: '$\\csc\\theta$' }],
        answer: 'B',
        hint: 'Which quotient identity has cosine on top and sine on the bottom?',
        steps: ['By definition, $\\dfrac{\\cos\\theta}{\\sin\\theta}=\\cot\\theta$.'],
        why: 'Cotangent is cosine divided by sine; tangent is the reverse ratio.',
        ruleIds: ['r5-01']
      }),
      mcq('a5q', 6, {
        sectionId: 'mc', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Cofunction identities', difficulty: 'easy',
        text: 'If $\\cos\\theta=-0.8$, find $\\sin\\left(\\dfrac{\\pi}{2}-\\theta\\right)$.',
        choices: [{ key: 'A', text: '$-0.8$' }, { key: 'B', text: '$-0.2$' }, { key: 'C', text: '$0.2$' }, { key: 'D', text: '$0.8$' }],
        answer: 'A',
        hint: 'Use the cofunction identity $\\sin\\left(\\dfrac{\\pi}{2}-\\theta\\right)=\\cos\\theta$.',
        steps: ['$\\sin\\left(\\dfrac{\\pi}{2}-\\theta\\right)=\\cos\\theta$ by the cofunction identity.', 'Substitute $\\cos\\theta=-0.8$: the expression equals $-0.8$.'],
        why: 'The sine of the complement is the cosine of the original angle, so the value is unchanged.',
        ruleIds: ['r5-03']
      }),
      {
        id: 'a5q-07', sourceNo: '7', type: 'short', format: 'Show Your Work', marks: 1,
        sectionId: 'written', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Trigonometric functions from a quadrant', difficulty: 'medium',
        text: 'If $\\tan\\theta=-\\dfrac32$ and $90^\\circ<\\theta<180^\\circ$, find $\\cos\\theta$.',
        accepted: ['-2/sqrt(13)'], answerDisplay: '$-\\dfrac{2}{\\sqrt{13}}=-\\dfrac{2\\sqrt{13}}{13}$', placeholder: 'exact value',
        hint: 'In Quadrant II, tangent is negative and cosine is negative. Use $1+\\tan^2\\theta=\\sec^2\\theta$ and choose the correct sign.',
        steps: ['$\\sec^2\\theta=1+\\tan^2\\theta=1+\\left(-\\dfrac32\\right)^2=1+\\dfrac94=\\dfrac{13}{4}$.', 'So $\\sec\\theta=\\pm\\dfrac{\\sqrt{13}}{2}$. In Quadrant II, $\\cos\\theta<0$, so $\\sec\\theta=-\\dfrac{\\sqrt{13}}{2}$.', '$\\cos\\theta=\\dfrac1{\\sec\\theta}=-\\dfrac{2}{\\sqrt{13}}=-\\dfrac{2\\sqrt{13}}{13}$.'],
        why: 'The tangent ratio gives opposite $3$ and adjacent $2$ in magnitude, so hypotenuse $\\sqrt{13}$. In Quadrant II cosine is negative: $-2/\\sqrt{13}$.',
        ruleIds: ['r5-02', 'r4-01', 'r5-01']
      },
      {
        id: 'a5q-08', sourceNo: '8', type: 'short', format: 'Show Your Work', marks: 1,
        sectionId: 'written', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Simplifying identities', difficulty: 'medium',
        text: 'Simplify $\\csc x-\\cos x\\cot x$.',
        accepted: ['sin x', 'sin(x)', 'sinx'], kind: 'expression', answerDisplay: '$\\sin x$', placeholder: 'simplified expression',
        hint: 'Rewrite $\\csc x$ and $\\cot x$ in terms of sine and cosine, combine over the common denominator $\\sin x$, then use a Pythagorean identity.',
        steps: ['$\\csc x-\\cos x\\cot x=\\dfrac1{\\sin x}-\\cos x\\cdot\\dfrac{\\cos x}{\\sin x}$.', '$=\\dfrac{1-\\cos^2x}{\\sin x}$.', 'Use $1-\\cos^2x=\\sin^2x$: $=\\dfrac{\\sin^2x}{\\sin x}$.', '$=\\sin x$ (for $\\sin x\\ne0$).'],
        why: 'Combining over $\\sin x$ produces $1-\\cos^2x=\\sin^2x$, and one factor of $\\sin x$ cancels.',
        ruleIds: ['r5-01', 'r5-02', 'r5-05']
      },
      work('a5q', 9, {
        sectionId: 'written', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium',
        text: 'Solve $\\tan x\\csc x=2$.',
        modelAnswer: '$x=\\dfrac{\\pi}{3}+2n\\pi$ or $x=\\dfrac{5\\pi}{3}+2n\\pi$, $n\\in\\mathbb{Z}$',
        hint: 'Write $\\tan x$ and $\\csc x$ in terms of sine and cosine. Simplify the left side to a single reciprocal function.',
        steps: ['Where $\\sin x\\ne0$ and $\\cos x\\ne0$: $\\tan x\\csc x=\\dfrac{\\sin x}{\\cos x}\\cdot\\dfrac1{\\sin x}=\\dfrac1{\\cos x}=\\sec x$.', 'So $\\sec x=2\\Rightarrow\\cos x=\\dfrac12$.', '$\\cos x=\\dfrac12$ gives $x=\\dfrac{\\pi}{3}+2n\\pi$ or $x=-\\dfrac{\\pi}{3}+2n\\pi=\\dfrac{5\\pi}{3}+2n\\pi$, $n\\in\\mathbb{Z}$.', 'At these angles $\\sin x\\ne0$ and $\\cos x\\ne0$, so the original equation is defined.'],
        why: 'The left side simplifies to $\\sec x$; solving $\\sec x=2$ is equivalent to $\\cos x=1/2$, giving two families of solutions.',
        ruleIds: ['r5-10', 'r5-01']
      }),
      work('a5q', 10, {
        sectionId: 'written', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Verifying identities', difficulty: 'medium',
        text: 'Verify that $\\dfrac{\\csc\\theta\\tan\\theta}{1+\\tan^2\\theta}=\\cos\\theta$.',
        modelAnswer: 'Simplify the left side to $\\cos\\theta$ using reciprocal, quotient and Pythagorean identities.',
        hint: 'Simplify the numerator first: $\\csc\\theta\\tan\\theta$. Replace the denominator using $1+\\tan^2\\theta=\\sec^2\\theta$.',
        steps: ['Left side $=\\dfrac{\\csc\\theta\\tan\\theta}{1+\\tan^2\\theta}$.', 'Numerator: $\\csc\\theta\\tan\\theta=\\dfrac1{\\sin\\theta}\\cdot\\dfrac{\\sin\\theta}{\\cos\\theta}=\\dfrac1{\\cos\\theta}=\\sec\\theta$.', 'Denominator: $1+\\tan^2\\theta=\\sec^2\\theta$.', 'Therefore LHS $=\\dfrac{\\sec\\theta}{\\sec^2\\theta}=\\dfrac1{\\sec\\theta}=\\cos\\theta=$ RHS, where $\\cos\\theta\\ne0$.'],
        why: 'Both the numerator and denominator collapse to powers of $\\sec\\theta$, leaving $\\cos\\theta$.',
        ruleIds: ['r5-05', 'r5-01', 'r5-02']
      }),
      work('a5q', 'b1', {
        sourceNo: 'Bonus', sectionId: 'bonus', format: 'Bonus', sourcePage: 7, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Pythagorean identities and signs', difficulty: 'medium',
        text: 'Explain how you could use a Pythagorean identity to express $\\sin\\theta$ as $\\sqrt{1-\\cos^2\\theta}$ if $\\theta$ is on the interval $(90^\\circ,180^\\circ)$.',
        modelAnswer: '$\\sin\\theta=\\sqrt{1-\\cos^2\\theta}$ because $\\sin\\theta>0$ in Quadrant II.',
        hint: 'Start from $\\sin^2\\theta+\\cos^2\\theta=1$. After taking a square root, ask whether $\\sin\\theta$ is positive or negative on $(90^\\circ,180^\\circ)$.',
        steps: ['Start with the Pythagorean identity $\\sin^2\\theta+\\cos^2\\theta=1$.', 'Isolate $\\sin^2\\theta$: $\\sin^2\\theta=1-\\cos^2\\theta$.', 'Take square roots: $|\\sin\\theta|=\\sqrt{1-\\cos^2\\theta}$.', 'For $90^\\circ<\\theta<180^\\circ$, $\\theta$ is in Quadrant II, where sine is positive. Hence $|\\sin\\theta|=\\sin\\theta$.', 'Therefore $\\sin\\theta=\\sqrt{1-\\cos^2\\theta}$ on $(90^\\circ,180^\\circ)$.'],
        why: 'The plus sign is required because sine is positive in Quadrant II; the Pythagorean identity gives the magnitude and the quadrant gives the sign.',
        ruleIds: ['r5-02', 'r4-01']
      })
    ]
  };
  a5q.questions[a5q.questions.length - 1].id = 'a5q-b1';
  assessments.push(a5q);

  /* ═══════════════════════════════════════════════════════════════════
   * 4. CHAPTER 5 TEST  (All AssessG12.pdf, pp. 1–2)
   * ═══════════════════════════════════════════════════════════════════ */
  var a5t = {
    id: 'a5-test', type: 'quiz', chapter: 5, chapterLabel: 'Chapter 5',
    title: 'Chapter 5 Test', subtitle: 'All Lessons · Test No. 7',
    date: '10/12/2026', metaSubject: 'Precalculus', metaLesson: 'All', metaTestNo: '7',
    sourceFile: 'quizzes/All AssessG12.pdf', sourcePages: 'pp. 1–2', sourceLabel: 'All AssessG12.pdf · pp. 1–2',
    answerKeySource: 'No key printed in the source PDF. Keys and solutions independently verified for this platform.',
    downloadName: 'chapter-5-test',
    coverage: ['All Chapter 5 lessons'],
    sections: [
      { id: 'mc', label: 'Part A', title: 'Multiple Choice', instruction: 'Choose the correct answer for each question.' },
      { id: 'written', label: 'Part B', title: 'Written Response', instruction: 'Show all your work clearly.' },
      { id: 'bonus', label: 'Bonus', title: 'Bonus', instruction: 'Optional challenge question.' }
    ],
    questions: [
      mcq('a5t', 1, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Signs by quadrant', difficulty: 'easy',
        text: 'Suppose that $\\theta$ is an angle in standard position such that $\\cos\\theta>0$. In which quadrants can the terminal side of $\\theta$ lie?',
        choices: [{ key: 'A', text: 'The first or the second quadrant.' }, { key: 'B', text: 'The second or the third quadrant.' }, { key: 'C', text: 'The first or the third quadrant.' }, { key: 'D', text: 'The first or the fourth quadrant.' }],
        answer: 'D',
        hint: '$\\cos\\theta=x/r$; since $r>0$, cosine has the sign of the $x$-coordinate. Which quadrants have $x>0$?',
        steps: ['$\\cos\\theta=\\dfrac{x}{r}$ with $r>0$, so $\\cos\\theta>0$ means $x>0$.', 'The $x$-coordinate is positive in Quadrants I and IV.', 'Therefore the terminal side lies in the first or the fourth quadrant.'],
        why: 'Cosine is positive in the two right-hand quadrants, I and IV.',
        ruleIds: ['r4-01']
      }),
      mcq('a5t', 2, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
        text: 'Find the degree measure of the angle with radian measure $\\dfrac{3\\pi}{2}$.',
        choices: [{ key: 'A', text: '$120^\\circ$' }, { key: 'B', text: '$180^\\circ$' }, { key: 'C', text: '$245^\\circ$' }, { key: 'D', text: '$270^\\circ$' }],
        answer: 'D',
        hint: 'Multiply $\\dfrac{3\\pi}{2}$ by $\\dfrac{180^\\circ}{\\pi}$.',
        steps: ['$\\dfrac{3\\pi}{2}\\cdot\\dfrac{180^\\circ}{\\pi}=\\dfrac{3\\cdot180^\\circ}{2}$', '$=270^\\circ$.'],
        why: '$\\dfrac{3}{2}$ of a half-turn is $1.5\\times180^\\circ=270^\\circ$.',
        ruleIds: ['r4-02']
      }),
      mcq('a5t', 3, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Right-triangle ratios', difficulty: 'easy',
        text: 'If $\\angle B$ is an acute angle in a right triangle and $\\sin B=\\dfrac5{13}$, find $\\tan B$.',
        choices: [{ key: 'A', text: '$\\dfrac5{12}$' }, { key: 'B', text: '$\\dfrac{12}{13}$' }, { key: 'C', text: '$\\dfrac56$' }, { key: 'D', text: '$\\dfrac{25}{12}$' }],
        answer: 'A',
        hint: 'Sine $=5/13$ gives opposite $=5$ and hypotenuse $=13$. Find the adjacent leg with Pythagoras.',
        steps: ['Opposite $=5$, hypotenuse $=13$.', 'Adjacent $=\\sqrt{13^2-5^2}=\\sqrt{144}=12$.', '$\\tan B=\\dfrac{\\text{opposite}}{\\text{adjacent}}=\\dfrac5{12}$.'],
        why: 'The 5–12–13 triangle gives tangent equal to $5/12$.',
        ruleIds: ['r4-05']
      }),
      mcq('a5t', 4, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Exact trigonometric values', difficulty: 'easy',
        text: 'What is the exact value of $\\sin240^\\circ$?',
        choices: [{ key: 'A', text: '$-\\dfrac{\\sqrt3}{2}$' }, { key: 'B', text: '$-\\dfrac12$' }, { key: 'C', text: '$\\dfrac{\\sqrt2}{3}$' }, { key: 'D', text: '$\\dfrac{\\sqrt3}{2}$' }],
        answer: 'A',
        hint: '$240^\\circ$ is $180^\\circ+60^\\circ$ in Quadrant III, where sine is negative.',
        steps: ['$\\sin240^\\circ=\\sin(180^\\circ+60^\\circ)$.', '$=-\\sin60^\\circ=-\\dfrac{\\sqrt3}{2}$.'],
        why: 'Sine is negative in Quadrant III, and the reference angle is $60^\\circ$.',
        ruleIds: ['r4-04', 'r4-06']
      }),
      mcq('a5t', 5, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
        text: 'The angle $60^\\circ$ in radians equals:',
        choices: [{ key: 'A', text: '$\\pi$' }, { key: 'B', text: '$\\dfrac{\\pi}{2}$' }, { key: 'C', text: '$\\dfrac{\\pi}{3}$' }, { key: 'D', text: '$\\dfrac{\\pi}{6}$' }],
        answer: 'C',
        hint: 'Multiply $60^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and simplify.',
        steps: ['$60^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{60\\pi}{180}$', '$=\\dfrac{\\pi}{3}$.'],
        why: '$60^\\circ$ is one third of $180^\\circ$, hence $\\pi/3$ radians.',
        ruleIds: ['r4-02']
      }),
      mcq('a5t', 6, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Pythagorean identities', difficulty: 'medium',
        text: 'Find the exact value of $\\cos\\theta$ if $\\sin\\theta=\\dfrac14$ and $90^\\circ<\\theta<180^\\circ$.',
        choices: [{ key: 'A', text: '$\\pm\\dfrac{\\sqrt{15}}{4}$' }, { key: 'B', text: '$\\dfrac{\\sqrt{15}}{4}$' }, { key: 'C', text: '$-\\dfrac{\\sqrt{15}}{4}$' }, { key: 'D', text: '$-\\dfrac34$' }],
        answer: 'C',
        hint: 'Use $\\cos^2\\theta=1-\\sin^2\\theta$ and choose the sign for Quadrant II.',
        steps: ['$\\cos^2\\theta=1-\\left(\\dfrac14\\right)^2=1-\\dfrac1{16}=\\dfrac{15}{16}$.', '$\\cos\\theta=\\pm\\dfrac{\\sqrt{15}}{4}$.', 'In Quadrant II, cosine is negative, so $\\cos\\theta=-\\dfrac{\\sqrt{15}}{4}$.'],
        why: 'The Pythagorean identity gives the magnitude $\\sqrt{15}/4$; the Quadrant II condition makes it negative.',
        ruleIds: ['r5-02', 'r4-01']
      }),
      mcq('a5t', 7, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
        text: 'The expression $\\csc^2\\theta-\\cot^2\\theta$ equals:',
        choices: [{ key: 'A', text: '$1$' }, { key: 'B', text: '$-1$' }, { key: 'C', text: '$\\sin\\theta$' }, { key: 'D', text: '$\\sin^2\\theta$' }],
        answer: 'A',
        hint: 'Use the Pythagorean identity relating $\\cot^2\\theta$ and $\\csc^2\\theta$.',
        steps: ['$1+\\cot^2\\theta=\\csc^2\\theta$.', 'Subtract $\\cot^2\\theta$: $\\csc^2\\theta-\\cot^2\\theta=1$.'],
        why: 'This is a direct rearrangement of $1+\\cot^2\\theta=\\csc^2\\theta$.',
        ruleIds: ['r5-02']
      }),
      mcq('a5t', 8, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Sum and difference identities', difficulty: 'easy',
        text: 'The exact value of $\\dfrac{\\tan30^\\circ+\\tan15^\\circ}{1-\\tan30^\\circ\\tan15^\\circ}$ equals:',
        choices: [{ key: 'A', text: '$1$' }, { key: 'B', text: '$\\dfrac1{\\sqrt3}$' }, { key: 'C', text: '$\\dfrac{\\sqrt3}{2}$' }, { key: 'D', text: '$\\sqrt3$' }],
        answer: 'A',
        hint: 'Match the pattern to $\\tan(A+B)=\\dfrac{\\tan A+\\tan B}{1-\\tan A\\tan B}$.',
        steps: ['The expression equals $\\tan(30^\\circ+15^\\circ)$.', '$=\\tan45^\\circ=1$.'],
        why: 'The tangent sum formula reduces the fraction to $\\tan45^\\circ$, which is $1$.',
        ruleIds: ['r5-06']
      }),
      mcq('a5t', 9, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Sum and difference identities', difficulty: 'medium',
        text: 'The exact value of $\\sin105^\\circ$ equals:',
        choices: [{ key: 'A', text: '$\\dfrac{\\sqrt6-\\sqrt2}{4}$' }, { key: 'B', text: '$\\dfrac{\\sqrt6+\\sqrt2}{4}$' }, { key: 'C', text: '$\\dfrac{\\sqrt6+\\sqrt2}{2}$' }, { key: 'D', text: '$\\dfrac{\\sqrt6-\\sqrt2}{2}$' }],
        answer: 'B',
        hint: 'Write $105^\\circ=60^\\circ+45^\\circ$ and use the sine addition formula.',
        steps: ['$\\sin105^\\circ=\\sin(60^\\circ+45^\\circ)$.', '$=\\sin60^\\circ\\cos45^\\circ+\\cos60^\\circ\\sin45^\\circ$.', '$=\\dfrac{\\sqrt3}{2}\\cdot\\dfrac{\\sqrt2}{2}+\\dfrac12\\cdot\\dfrac{\\sqrt2}{2}$', '$=\\dfrac{\\sqrt6}{4}+\\dfrac{\\sqrt2}{4}=\\dfrac{\\sqrt6+\\sqrt2}{4}$.'],
        why: 'Both terms are positive in the sine addition formula, and $105^\\circ$ is in Quadrant II where sine is positive.',
        ruleIds: ['r5-06', 'r4-06']
      }),
      mcq('a5t', 10, {
        sectionId: 'mc', sourcePage: 1, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Double-angle identities', difficulty: 'easy',
        text: 'What is the value of $2\\sin15^\\circ\\cdot\\cos15^\\circ$?',
        choices: [{ key: 'A', text: '$\\dfrac34$' }, { key: 'B', text: '$\\dfrac12$' }, { key: 'C', text: '$\\dfrac13$' }, { key: 'D', text: '$\\dfrac14$' }],
        answer: 'B',
        hint: 'Use $2\\sin\\theta\\cos\\theta=\\sin2\\theta$ with $\\theta=15^\\circ$.',
        steps: ['$2\\sin15^\\circ\\cos15^\\circ=\\sin30^\\circ$.', '$\\sin30^\\circ=\\dfrac12$.'],
        why: 'The double-angle identity reduces the product to the sine of $30^\\circ$.',
        ruleIds: ['r5-07']
      }),
      work('a5t', 11, {
        sectionId: 'written', sourcePage: 2, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Verifying identities', difficulty: 'medium',
        text: 'Verify each identity.  a) $\\tan\\theta\\csc\\theta\\cos\\theta=1$   b) $\\dfrac{\\csc^2\\theta-\\cot^2\\theta}{1-\\sin^2\\theta}=\\sec^2\\theta$',
        modelAnswer: 'a) $\\tan\\theta\\csc\\theta\\cos\\theta=1$  b) $\\dfrac{\\csc^2\\theta-\\cot^2\\theta}{1-\\sin^2\\theta}=\\sec^2\\theta$',
        hint: 'For (a), write tangent and cosecant in sine and cosine. For (b), replace $\\csc^2\\theta-\\cot^2\\theta$ by $1$ and $1-\\sin^2\\theta$ by $\\cos^2\\theta$.',
        steps: ['a) $\\tan\\theta\\csc\\theta\\cos\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}\\cdot\\dfrac1{\\sin\\theta}\\cdot\\cos\\theta$.', 'Cancel $\\sin\\theta$ and $\\cos\\theta$: the product is $1$.', 'b) Numerator: $\\csc^2\\theta-\\cot^2\\theta=1$ (Pythagorean identity).', 'Denominator: $1-\\sin^2\\theta=\\cos^2\\theta$.', 'Therefore the left side is $\\dfrac1{\\cos^2\\theta}=\\sec^2\\theta$, equal to the right side.'],
        why: 'Part (a) collapses by direct cancellation; part (b) uses the Pythagorean identities for both numerator and denominator.',
        ruleIds: ['r5-05', 'r5-01', 'r5-02']
      }),
      {
        id: 'a5t-12', sourceNo: '12', type: 'short', format: 'Written Response', marks: 1,
        sectionId: 'written', sourcePage: 2, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'easy',
        text: 'Find all solutions of the equation on the interval $[0,2\\pi)$: $2\\sin x+1=3$.',
        accepted: ['pi/2'], answerDisplay: '$x=\\dfrac{\\pi}{2}$', placeholder: 'solution(s) in [0, 2π)',
        hint: 'Subtract $1$ from both sides, then divide by $2$. Which angle has sine equal to $1$?',
        steps: ['$2\\sin x+1=3\\Rightarrow2\\sin x=2$.', '$\\sin x=1$.', 'On $[0,2\\pi)$, sine equals $1$ only at $x=\\dfrac{\\pi}{2}$.'],
        why: 'After isolating sine, the only angle in the interval with sine $1$ is $\\pi/2$.',
        ruleIds: ['r5-10']
      },
      work('a5t', 13, {
        sectionId: 'written', sourcePage: 2, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Product-to-sum identities', difficulty: 'medium',
        text: 'Rewrite $\\cos6\\theta\\cos2\\theta$ as a sum or difference.',
        modelAnswer: '$\\cos6\\theta\\cos2\\theta=\\dfrac12\\left[\\cos8\\theta+\\cos4\\theta\\right]$',
        hint: 'Use $\\cos A\\cos B=\\dfrac12[\\cos(A+B)+\\cos(A-B)]$ with $A=6\\theta$ and $B=2\\theta$.',
        steps: ['$\\cos A\\cos B=\\dfrac12[\\cos(A+B)+\\cos(A-B)]$.', 'With $A=6\\theta$ and $B=2\\theta$: $A+B=8\\theta$ and $A-B=4\\theta$.', '$\\cos6\\theta\\cos2\\theta=\\dfrac12[\\cos8\\theta+\\cos4\\theta]$.'],
        why: 'The product of two cosines becomes half the sum of the cosine of the sum and the cosine of the difference.',
        ruleIds: ['r5-09']
      }),
      {
        id: 'a5t-14', sourceNo: '14', type: 'multi', format: 'Written Response', marks: 1,
        sectionId: 'written', sourcePage: 2, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Double-angle identities', difficulty: 'medium',
        text: 'Find the values of $\\sin2\\theta$, $\\cos2\\theta$, and $\\tan2\\theta$ if $\\sin\\theta=\\dfrac35$ and $0^\\circ<\\theta<90^\\circ$.',
        fields: [
          { id: 'sin2', label: '$\\sin2\\theta=$', accepted: ['24/25'], answerDisplay: '$\\dfrac{24}{25}$', placeholder: 'value' },
          { id: 'cos2', label: '$\\cos2\\theta=$', accepted: ['7/25'], answerDisplay: '$\\dfrac{7}{25}$', placeholder: 'value' },
          { id: 'tan2', label: '$\\tan2\\theta=$', accepted: ['24/7'], answerDisplay: '$\\dfrac{24}{7}$', placeholder: 'value' }
        ],
        hint: 'The angle is in Quadrant I, so $\\cos\\theta$ is positive. Use the 3–4–5 triangle to find $\\cos\\theta$, then apply the double-angle formulas.',
        steps: ['$\\sin\\theta=\\dfrac35$ and $0^\\circ<\\theta<90^\\circ$ give $\\cos\\theta=\\dfrac45$.', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\left(\\dfrac35\\right)\\left(\\dfrac45\\right)=\\dfrac{24}{25}$.', '$\\cos2\\theta=1-2\\sin^2\\theta=1-2\\left(\\dfrac9{25}\\right)=\\dfrac{7}{25}$.', '$\\tan2\\theta=\\dfrac{\\sin2\\theta}{\\cos2\\theta}=\\dfrac{24/25}{7/25}=\\dfrac{24}{7}$.'],
        why: 'With $\\sin\\theta=3/5$ and $\\cos\\theta=4/5$, the double-angle formulas give $24/25$, $7/25$, and $24/7$.',
        ruleIds: ['r5-07', 'r5-02']
      },
      {
        id: 'a5t-b1', sourceNo: 'Bonus', type: 'short', format: 'Bonus', marks: 1,
        sectionId: 'bonus', sourcePage: 2, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 5, topic: 'Double-angle identities', difficulty: 'hard',
        text: 'If $\\cos\\theta=-\\dfrac45$ on the interval $(90^\\circ,180^\\circ)$, find $\\sin4\\theta$.',
        accepted: ['-336/625'], answerDisplay: '$-\\dfrac{336}{625}$', placeholder: 'exact value',
        hint: 'On $(90^\\circ,180^\\circ)$, $\\sin\\theta$ is positive. Find $\\sin2\\theta$ and $\\cos2\\theta$ first, then use $\\sin4\\theta=2\\sin2\\theta\\cos2\\theta$.',
        steps: ['In Quadrant II, $\\sin\\theta>0$: $\\sin\\theta=\\sqrt{1-\\left(-\\dfrac45\\right)^2}=\\dfrac35$.', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\left(\\dfrac35\\right)\\left(-\\dfrac45\\right)=-\\dfrac{24}{25}$.', '$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=\\dfrac{16}{25}-\\dfrac9{25}=\\dfrac7{25}$.', '$\\sin4\\theta=2\\sin2\\theta\\cos2\\theta=2\\left(-\\dfrac{24}{25}\\right)\\left(\\dfrac7{25}\\right)=-\\dfrac{336}{625}$.'],
        why: 'The sign of $\\sin\\theta$ fixes $\\sin2\\theta$ as negative; $\\cos2\\theta$ is positive; doubling again gives $-336/625$.',
        ruleIds: ['r5-07', 'r5-02']
      }
    ]
  };
  assessments.push(a5t);

  /* ═══════════════════════════════════════════════════════════════════
   * 5. CHAPTER 7 TEST — SAAT Conic Sections  (All AssessG12.pdf, pp. 4–5)
   * ═══════════════════════════════════════════════════════════════════ */
  var a7t = {
    id: 'a7-test', type: 'quiz', chapter: 7, chapterLabel: 'Chapter 7',
    title: 'Chapter 7 Test', subtitle: 'SAAT · Conic Sections · Test No. 7',
    date: '24/12/2026', metaSubject: 'Pre-Calculus', metaLesson: 'Conic Sections', metaTestNo: '7',
    sourceFile: 'quizzes/All AssessG12.pdf', sourcePages: 'pp. 4–5', sourceLabel: 'All AssessG12.pdf · pp. 4–5',
    answerKeySource: 'No key printed in the source PDF. Keys and solutions independently verified for this platform.',
    downloadName: 'chapter-7-test-conic-sections',
    coverage: ['All Chapter 7 lessons'],
    sections: [
      { id: 'mc', label: 'Multiple Choice', title: 'Multiple Choice', instruction: 'Choose the correct answer for each question.' },
      { id: 'bonus', label: 'Bonus', title: 'Bonus', instruction: 'Optional challenge question.' }
    ],
    questions: [
      mcq('a7t', 1, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Parabola latus rectum', difficulty: 'easy',
        text: 'The length of the latus rectum for the parabola $(y-5)^2=8(x-3)$ is ...',
        choices: [{ key: 'A', text: '3 units' }, { key: 'B', text: '5 units' }, { key: 'C', text: '8 units' }, { key: 'D', text: '10 units' }],
        answer: 'C',
        hint: 'The latus rectum length is $|4c|$. Compare $(y-5)^2=8(x-3)$ with $(y-k)^2=4c(x-h)$ and read $4c$.',
        steps: ['The equation is $(y-5)^2=8(x-3)$, of the form $(y-k)^2=4c(x-h)$.', 'Here $4c=8$, so $|4c|=8$.', 'The latus rectum length is $8$ units.'],
        why: 'The coefficient $8$ is already $4c$, and the latus rectum length is $|4c|=8$.',
        ruleIds: ['r7-01', 'r7-02']
      }),
      mcq('a7t', 2, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Parabola axis of symmetry', difficulty: 'easy',
        text: 'The equation of the axis of symmetry of the parabola $(y-6)^2=-5(x-3)$ is ...',
        choices: [{ key: 'A', text: '$y=-6$' }, { key: 'B', text: '$y=6$' }, { key: 'C', text: '$x=-3$' }, { key: 'D', text: '$x=3$' }],
        answer: 'B',
        hint: 'Since $y$ is squared, the parabola opens horizontally and its axis is the horizontal line through the vertex $(h,k)$.',
        steps: ['Compare with $(y-k)^2=4c(x-h)$: the vertex is $(h,k)=(3,6)$.', 'A horizontal parabola has axis of symmetry $y=k$.', 'Therefore the axis is $y=6$.'],
        why: 'The vertex is $(3,6)$ and the parabola is symmetric about the horizontal line through it, $y=6$.',
        ruleIds: ['r7-02']
      }),
      mcq('a7t', 3, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Parabola focus distance', difficulty: 'easy',
        text: 'The distance between the vertex and the focus of the parabola $(x+1)^2=12(y+3)$ is ...',
        choices: [{ key: 'A', text: '3' }, { key: 'B', text: '4' }, { key: 'C', text: '8' }, { key: 'D', text: '9' }],
        answer: 'A',
        hint: 'For $(x-h)^2=4c(y-k)$, the vertex–focus distance is $|c|$. Solve $4c=12$.',
        steps: ['Here $4c=12\\Rightarrow c=3$.', 'The distance between vertex and focus is $|c|=3$.'],
        why: 'The coefficient is $4c=12$, so $c=3$; the focus is $3$ units from the vertex.',
        ruleIds: ['r7-01', 'r7-02']
      }),
      mcq('a7t', 4, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Parabola directrix', difficulty: 'easy',
        text: 'The equation of the directrix of the parabola $y^2=40x$ is ...',
        choices: [{ key: 'A', text: '$x=-10$' }, { key: 'B', text: '$x=10$' }, { key: 'C', text: '$y=-10$' }, { key: 'D', text: '$y=10$' }],
        answer: 'A',
        hint: 'This is a horizontal parabola with vertex $(0,0)$. Find $c$ from $4c=40$ and use directrix $x=h-c$.',
        steps: ['$y^2=40x$ has the form $(y-k)^2=4c(x-h)$ with vertex $(0,0)$ and $4c=40$.', 'So $c=10$ and the parabola opens right.', 'Directrix: $x=h-c=0-10=-10$.'],
        why: 'The focus is $(10,0)$ and the directrix is the vertical line $10$ units to the left of the vertex: $x=-10$.',
        ruleIds: ['r7-02']
      }),
      mcq('a7t', 5, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Parabola from focus and directrix', difficulty: 'medium',
        text: 'The vertex of the parabola whose focus is $(2,2)$ and whose directrix is the $x$-axis is ...',
        choices: [{ key: 'A', text: '$(-1,2)$' }, { key: 'B', text: '$(2,1)$' }, { key: 'C', text: '$(1,3)$' }, { key: 'D', text: '$(0,1)$' }],
        answer: 'B',
        hint: 'The directrix is the $x$-axis, $y=0$. The vertex is the midpoint of the perpendicular segment from the focus $(2,2)$ to the directrix.',
        steps: ['The directrix is $y=0$; the focus is $(2,2)$.', 'The perpendicular from the focus to the directrix is vertical, meeting the directrix at $(2,0)$.', 'The vertex is the midpoint of $(2,2)$ and $(2,0)$: $\\left(\\dfrac{2+2}{2},\\dfrac{2+0}{2}\\right)=(2,1)$.', 'So the vertex is $(2,1)$ and $c=1$, giving $(x-2)^2=4(y-1)$.'],
        why: 'The vertex is always the midpoint between the focus and the directrix, which puts it at $(2,1)$.',
        ruleIds: ['r7-02', 'r7-01']
      }),
      mcq('a7t', 6, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Ellipse center', difficulty: 'easy',
        text: 'The center of the ellipse is $(3,1)$ for ...',
        choices: [
          { key: 'A', text: '$\\dfrac{(x-3)^2}{9}+\\dfrac{(y-1)^2}{6}=1$' },
          { key: 'B', text: '$\\dfrac{(x-1)^2}{9}+\\dfrac{(y+3)^2}{6}=1$' },
          { key: 'C', text: '$\\dfrac{(x-3)^2}{9}+\\dfrac{(y+1)^2}{6}=1$' },
          { key: 'D', text: '$\\dfrac{(x+3)^2}{9}+\\dfrac{(y-1)^2}{3}=1$' }
        ],
        answer: 'A',
        hint: 'For center $(3,1)$, the numerators must be $(x-3)^2$ and $(y-1)^2$.',
        steps: ['An ellipse with center $(h,k)$ has numerators $(x-h)^2$ and $(y-k)^2$.', 'For $(h,k)=(3,1)$, we need $(x-3)^2$ and $(y-1)^2$.', 'Only option A has both.'],
        why: 'Option A matches the signed shifts inside both squared terms; the other options have different centers.',
        ruleIds: ['r7-04']
      }),
      mcq('a7t', 7, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Ellipse vertex distance', difficulty: 'medium',
        text: 'The distance between the vertex and the center of the ellipse $\\dfrac{(x+2)^2}{16}+\\dfrac{(y-3)^2}{4}=1$ is ...',
        choices: [{ key: 'A', text: '2 units' }, { key: 'B', text: '4 units' }, { key: 'C', text: '8 units' }, { key: 'D', text: '16 units' }],
        answer: 'B',
        hint: 'The larger denominator is $a^2=16$, so the semi-major axis is $a=4$. The vertex is $a$ units from the center.',
        steps: ['Here $a^2=16$, so $a=4$.', 'The major axis is horizontal, with vertices $4$ units left and right of the center.', 'The distance from the center to either vertex is $4$ units.'],
        why: 'The vertex–center distance is the semi-major axis $a=\\sqrt{16}=4$.',
        ruleIds: ['r7-04']
      }),
      mcq('a7t', 8, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Ellipse major axis line', difficulty: 'medium',
        text: 'The major axis of the ellipse $\\dfrac{(x-5)^2}{12}+\\dfrac{(y-7)^2}{8}=1$ lies on the line ...',
        choices: [{ key: 'A', text: '$x=-5$' }, { key: 'B', text: '$x=5$' }, { key: 'C', text: '$y=-7$' }, { key: 'D', text: '$y=7$' }],
        answer: 'D',
        hint: 'Compare the denominators: $12>8$ and $12$ is under $(x-5)^2$, so the major axis is horizontal through the center.',
        steps: ['The larger denominator $12$ is under the $x$-term, so the major axis is horizontal.', 'The center is $(h,k)=(5,7)$.', 'A horizontal line through the center has equation $y=7$.'],
        why: 'A horizontal major axis passes through the center $(5,7)$ along the line $y=7$.',
        ruleIds: ['r7-04']
      }),
      mcq('a7t', 9, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Ellipse minor axis', difficulty: 'easy',
        text: 'The length of the minor axis of the ellipse $\\dfrac{x^2}{9}+\\dfrac{(y-1)^2}{25}=1$ is ...',
        choices: [{ key: 'A', text: '3' }, { key: 'B', text: '5' }, { key: 'C', text: '6' }, { key: 'D', text: '10' }],
        answer: 'C',
        hint: 'The major axis is vertical because $25>9$. Then $b^2=9$ and the minor axis length is $2b$.',
        steps: ['Since $25>9$, $a^2=25$ (under $y$) and $b^2=9$ (under $x$).', 'Thus $b=3$.', 'The minor axis length is $2b=2(3)=6$.'],
        why: 'The minor axis is horizontal and extends $3$ units on each side of the center, giving total length $6$.',
        ruleIds: ['r7-04']
      }),
      mcq('a7t', 10, {
        sectionId: 'mc', sourcePage: 4, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Hyperbola center', difficulty: 'easy',
        text: 'The center of the hyperbola $\\dfrac{(x-2)^2}{5}-\\dfrac{(y-1)^2}{4}=1$ is ...',
        choices: [{ key: 'A', text: '$(1,4)$' }, { key: 'B', text: '$(2,5)$' }, { key: 'C', text: '$(-2,-1)$' }, { key: 'D', text: '$(2,1)$' }],
        answer: 'D',
        hint: 'Read $h$ and $k$ from $(x-h)^2$ and $(y-k)^2$ in the standard form.',
        steps: ['Compare with $\\dfrac{(x-h)^2}{a^2}-\\dfrac{(y-k)^2}{b^2}=1$.', 'Here $h=2$ and $k=1$.', 'The center is $(2,1)$.'],
        why: 'The center of a hyperbola is the point $(h,k)$ at the intersection of its asymptotes.',
        ruleIds: ['r7-06']
      }),
      mcq('a7t', 11, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Hyperbola transverse axis', difficulty: 'easy',
        text: 'The length of the transverse axis of the hyperbola $\\dfrac{x^2}{16}-\\dfrac{y^2}{9}=1$ is ...',
        choices: [{ key: 'A', text: '3' }, { key: 'B', text: '4' }, { key: 'C', text: '6' }, { key: 'D', text: '8' }],
        answer: 'D',
        hint: 'The positive term is $x^2/16$, so $a^2=16$. The transverse axis length is $2a$.',
        steps: ['$a^2=16\\Rightarrow a=4$.', 'Transverse axis length $=2a=2(4)=8$.'],
        why: 'The vertices are $4$ units left and right of the origin, so the transverse axis is $8$ units long.',
        ruleIds: ['r7-06']
      }),
      mcq('a7t', 12, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Hyperbola asymptote intersection', difficulty: 'easy',
        text: 'The intersection point of the two asymptotes of the hyperbola $\\dfrac{(y-2)^2}{9}-\\dfrac{x^2}{16}=1$ is ...',
        choices: [{ key: 'A', text: '$(0,0)$' }, { key: 'B', text: '$(0,2)$' }, { key: 'C', text: '$(2,0)$' }, { key: 'D', text: '$(0,-2)$' }],
        answer: 'B',
        hint: 'The asymptotes of a hyperbola intersect at its center. Read the center from $(y-2)^2/9 - x^2/16=1$.',
        steps: ['The equation is centered at $(h,k)$ with $h=0$ (since $x^2=(x-0)^2$) and $k=2$.', 'The asymptotes of any hyperbola intersect at its center.', 'The intersection point is $(0,2)$.'],
        why: 'The vertical shift $y-2$ places the center at $(0,2)$; both asymptotes pass through the center.',
        ruleIds: ['r7-06']
      }),
      mcq('a7t', 13, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Hyperbola conjugate axis', difficulty: 'medium',
        text: 'Which of the following conic sections has a conjugate axis of length $10$ units?',
        choices: [
          { key: 'A', text: '$\\dfrac{y^2}{9}-\\dfrac{(x-1)^2}{25}=1$' },
          { key: 'B', text: '$\\dfrac{y^2}{25}-\\dfrac{(x-1)^2}{9}=1$' },
          { key: 'C', text: '$\\dfrac{y^2}{9}-\\dfrac{(x-1)^2}{10}=1$' },
          { key: 'D', text: '$\\dfrac{y^2}{10}-\\dfrac{(x-1)^2}{5}=1$' }
        ],
        answer: 'A',
        hint: 'For each vertical hyperbola $\\dfrac{y^2}{a^2}-\\dfrac{(x-1)^2}{b^2}=1$, the conjugate axis length is $2b$. You need $b^2=25$.',
        steps: ['All four equations are vertical hyperbolas with the positive term in $y^2$.', 'In $\\dfrac{y^2}{a^2}-\\dfrac{(x-1)^2}{b^2}=1$, the conjugate axis length is $2b$.', 'We need $2b=10\\Rightarrow b=5\\Rightarrow b^2=25$.', 'Only option A has $25$ as the denominator of the negative $(x-1)^2$ term:', 'For A, $b^2=25$, so $2b=10$.'],
        why: 'The conjugate axis uses the denominator under the negative term. Option A has $b^2=25$ under $(x-1)^2$, giving length $2(5)=10$.',
        ruleIds: ['r7-06']
      }),
      mcq('a7t', 14, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Hyperbola asymptotes', difficulty: 'medium',
        text: 'The equations of the asymptotes of the hyperbola $\\dfrac{(y-1)^2}{9}-\\dfrac{(x+2)^2}{16}=1$ are ...',
        choices: [
          { key: 'A', text: '$y-1=\\pm\\dfrac{16}{9}(x+2)$' },
          { key: 'B', text: '$y-1=\\pm\\dfrac{9}{16}(x+2)$' },
          { key: 'C', text: '$y-1=\\pm\\dfrac43(x+2)$' },
          { key: 'D', text: '$y-1=\\pm\\dfrac34(x+2)$' }
        ],
        answer: 'D',
        hint: 'The positive term is in $y^2$, so the transverse axis is vertical. For a vertical hyperbola, the slopes are $\\pm\\dfrac ab$, not $\\pm\\dfrac ba$.',
        steps: ['The positive term is $(y-1)^2/9$, so the transverse axis is vertical with $a^2=9\\Rightarrow a=3$.', 'The negative term gives $b^2=16\\Rightarrow b=4$.', 'The center is $(-2,1)$.', 'For a vertical hyperbola, asymptotes are $y-k=\\pm\\dfrac ab(x-h)$.', 'So $y-1=\\pm\\dfrac34(x+2)$ (option D).'],
        why: 'A vertical hyperbola’s asymptotes have slope $\\pm a/b=\\pm3/4$. Option C uses $b/a$, the horizontal case.',
        ruleIds: ['r7-06']
      }),
      mcq('a7t', 15, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Ellipse eccentricity', difficulty: 'medium',
        text: 'The distance between the two foci of an ellipse is $10$ units and the major axis is $16$ units. Its eccentricity is ...',
        choices: [{ key: 'A', text: '$\\dfrac58$' }, { key: 'B', text: '$\\dfrac85$' }, { key: 'C', text: '$6$' }, { key: 'D', text: '$10$' }],
        answer: 'A',
        hint: 'The distance between foci is $2c=10$; the major axis is $2a=16$. Find $c$, $a$, then $e=c/a$.',
        steps: ['Distance between foci $=2c=10\\Rightarrow c=5$.', 'Major axis $=2a=16\\Rightarrow a=8$.', '$e=\\dfrac ca=\\dfrac58$.'],
        why: 'Eccentricity is $c/a$; halving the given lengths before dividing gives $5/8$, which is less than $1$ as required for an ellipse.',
        ruleIds: ['r7-05']
      }),
      mcq('a7t', 16, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Ellipse eccentricity', difficulty: 'easy',
        text: 'If the eccentricity $e$ of an ellipse becomes $0$, then it is a ...',
        choices: [{ key: 'A', text: 'parabola' }, { key: 'B', text: 'hyperbola' }, { key: 'C', text: 'circle' }, { key: 'D', text: 'square' }],
        answer: 'C',
        hint: 'If $e=c/a=0$, then $c=0$. What does $c=0$ imply about $a$ and $b$ in $c^2=a^2-b^2$?',
        steps: ['$e=0\\Rightarrow c=0$.', '$c^2=a^2-b^2\\Rightarrow 0=a^2-b^2\\Rightarrow a=b$.', 'An ellipse with equal semi-axes is a circle.'],
        why: 'When both foci coincide at the center, the ellipse has equal axes and becomes a circle.',
        ruleIds: ['r7-05']
      }),
      mcq('a7t', 17, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Classifying conics', difficulty: 'easy',
        text: 'The equation $2y^2-x^2-4=0$ represents a ...',
        choices: [{ key: 'A', text: 'parabola' }, { key: 'B', text: 'ellipse' }, { key: 'C', text: 'hyperbola' }, { key: 'D', text: 'circle' }],
        answer: 'C',
        hint: 'Rewrite as $2y^2-x^2=4$ and divide by $4$. The squared terms have opposite signs.',
        steps: ['$2y^2-x^2=4$.', 'Divide by $4$: $\\dfrac{y^2}{2}-\\dfrac{x^2}{4}=1$.', 'This has the form of a vertical hyperbola with $a^2=2$, $b^2=4$.', 'Therefore it is a hyperbola.'],
        why: 'The two squared terms have opposite signs, which is the signature of a hyperbola.',
        ruleIds: ['r7-06', 'r7-08']
      }),
      mcq('a7t', 18, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Circle radius', difficulty: 'easy',
        text: 'The radius of the circle whose equation is $(x-3)^2+(y+4)^2=16$ is ...',
        choices: [{ key: 'A', text: '3 units' }, { key: 'B', text: '4 units' }, { key: 'C', text: '6 units' }, { key: 'D', text: '16 units' }],
        answer: 'B',
        hint: 'Compare $(x-3)^2+(y+4)^2=16$ with $(x-h)^2+(y-k)^2=r^2$ and take the square root of $16$.',
        steps: ['The equation is in center-radius form with $r^2=16$.', '$r=\\sqrt{16}=4$.', 'The radius is $4$ units.'],
        why: 'The right side is $r^2$, not $r$; $\\sqrt{16}=4$.',
        ruleIds: ['r7-03']
      }),
      mcq('a7t', 19, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Parametric equations', difficulty: 'medium',
        text: 'Which of the following represents $x=-4+2t$ and $y=5-t$ in rectangular form?',
        choices: [
          { key: 'A', text: '$y=-\\dfrac12x+3$' },
          { key: 'B', text: '$y=-2x-3$' },
          { key: 'C', text: '$y=-\\dfrac12x+7$' },
          { key: 'D', text: '$y=-2x+9$' }
        ],
        answer: 'A',
        hint: 'Solve $y=5-t$ for $t$, then substitute that expression into $x=-4+2t$ and solve for $y$.',
        steps: ['From $y=5-t$, get $t=5-y$.', 'Substitute into $x=-4+2t$: $x=-4+2(5-y)$.', '$x=-4+10-2y=6-2y$.', 'Solve for $y$: $2y=6-x\\Rightarrow y=-\\dfrac12x+3$.', 'Check with $t=0$: $(-4,5)$ satisfies $5=-\\frac12(-4)+3=5$.'],
        why: 'Eliminating $t$ gives the line $y=-\\frac12x+3$, and the check point confirms it.',
        ruleIds: ['r7-10']
      }),
      mcq('a7t', 20, {
        sectionId: 'mc', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Circle coefficients', difficulty: 'medium',
        text: 'The equation $4x^2+cy^2+2x-2y-18=0$ becomes a circle when the value of $c$ is ...',
        choices: [{ key: 'A', text: '$-8$' }, { key: 'B', text: '$-4$' }, { key: 'C', text: '4' }, { key: 'D', text: '8' }],
        answer: 'C',
        hint: 'For a circle, the coefficients of $x^2$ and $y^2$ must be equal (with no $xy$ term).',
        steps: ['A second-degree equation with no $xy$ term is a circle when the coefficients of $x^2$ and $y^2$ are equal.', 'The coefficient of $x^2$ is $4$, so the coefficient of $y^2$ must satisfy $c=4$.'],
        why: 'Setting $c=4$ gives $4x^2+4y^2+2x-2y-18=0$, which completes to a circle with positive radius.',
        ruleIds: ['r7-08', 'r7-10']
      }),
      mcq('a7t', 'b1', {
        sourceNo: 'Bonus', sectionId: 'bonus', format: 'Bonus', sourcePage: 5, sourceFile: 'quizzes/All AssessG12.pdf', chapter: 7, topic: 'Hyperbola eccentricity', difficulty: 'hard',
        text: 'The eccentricity of the hyperbola $\\left(\\dfrac x3-\\dfrac y2\\right)\\left(\\dfrac x3+\\dfrac y2\\right)=1$ is ...',
        choices: [{ key: 'A', text: '$\\dfrac{\\sqrt{13}}{2}$' }, { key: 'B', text: '$\\dfrac{\\sqrt{13}}{3}$' }, { key: 'C', text: '$\\dfrac2{\\sqrt{13}}$' }, { key: 'D', text: '$\\dfrac3{\\sqrt{13}}$' }],
        answer: 'B',
        hint: 'First expand the product using $(u-v)(u+v)=u^2-v^2$ to write the hyperbola in standard form. Then find $a$, $b$, $c$ and $e=c/a$.',
        steps: ['Let $u=\\dfrac x3$ and $v=\\dfrac y2$: $(u-v)(u+v)=u^2-v^2$.', '$\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$.', 'Thus $a^2=9\\Rightarrow a=3$ and $b^2=4\\Rightarrow b=2$.', '$c^2=a^2+b^2=9+4=13\\Rightarrow c=\\sqrt{13}$.', '$e=\\dfrac ca=\\dfrac{\\sqrt{13}}{3}$ (option B).'],
        why: 'Expanding the product reveals a horizontal hyperbola with $a=3$ and $b=2$, so $c=\\sqrt{13}$ and $e=\\sqrt{13}/3$.',
        ruleIds: ['r7-07', 'r7-06']
      })
    ]
  };
  a7t.questions.forEach(function (qq) { if (qq.sourceNo === 'Bonus') qq.id = 'a7t-b1'; });
  assessments.push(a7t);

  // Clean up the a4t bonus IDs in case mcq() prefixed them unexpectedly.
  a4t.questions.forEach(function (qq) {
    if (qq.sourceNo === 'Bonus 1') qq.id = 'a4t-b1';
    if (qq.sourceNo === 'Bonus 2') qq.id = 'a4t-b2';
  });
  // Clean up the a5q bonus ID.
  a5q.questions.forEach(function (qq) { if (qq.sourceNo === 'Bonus') qq.id = 'a5q-b1'; });

  window.APP_DATA.assessments = assessments;
})();
