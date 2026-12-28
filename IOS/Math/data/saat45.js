/* SAAT — Chapter 4 & 5 Trigonometry.
 * Source: saat/Chapter 4&5 Trig.pdf (scanned book pages 91–98).
 * Questions: pp. 3, 5, 7, 9. Printed answers and solutions: pp. 4, 6, 8, 10.
 * 35 questions total (10 + 6 + 10 + 9). Five questions carry a cropped original diagram.
 */
(function () {
  window.APP_DATA = window.APP_DATA || {};

  var s45 = {
    id: 's45',
    type: 'saat',
    title: 'Chapter 4 & 5 SAAT',
    subtitle: 'Trigonometry · Sections 1–4',
    chapters: [4, 5],
    chapterLabel: 'Chapters 4 & 5',
    sourceFile: 'saat/Chapter 4&5 Trig.pdf',
    sourceLabel: 'Chapter 4&5 Trig.pdf',
    pages: 'pp. 3–10 (SAAT book pp. 91–98)',
    answerKeySource: 'Printed answer key and worked solutions in the SAAT PDF (pp. 4, 6, 8, 10).',
    downloadName: 'saat-chapter-4-5-trig',
    sections: [
      { id: 's1', label: 'Section 1', title: 'Trigonometric Functions in Right Triangles', pages: [3, 4], bookPages: '91–92' },
      { id: 's2', label: 'Section 2', title: 'Law of Cosines, Law of Sines and Area of Triangle', pages: [5, 6], bookPages: '93–94' },
      { id: 's3', label: 'Section 3', title: 'Trigonometric Identities', pages: [7, 8], bookPages: '95–96' },
      { id: 's4', label: 'Section 4', title: 'Follow Identities and Trigonometric Equations', pages: [9, 10], bookPages: '97–98' }
    ],
    questions: []
  };

  function add(q) {
    q.collectionId = 's45';
    q.type = 'mcq';
    q.sourceFile = 'saat/Chapter 4&5 Trig.pdf';
    s45.questions.push(q);
  }

  /* ───────── Section 1 · Trigonometric Functions in Right Triangles (p. 3 → p. 4) ───────── */
  add({
    id: 's45-01', sectionId: 's1', sourceNo: '1', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Signs by quadrant', difficulty: 'easy',
    text: 'Suppose that $\\theta$ is an angle in the standard position such that $\\cos\\theta > 0$. In which quadrant does the terminal side of the angle $\\theta$ lie?',
    choices: [
      { key: 'A', text: 'The first or the second quadrant.' },
      { key: 'B', text: 'The second or the third quadrant.' },
      { key: 'C', text: 'The first or the third quadrant.' },
      { key: 'D', text: 'The first or the fourth quadrant.' }
    ],
    answer: 'D',
    hint: 'On the unit circle, $\\cos\\theta$ is the $x$-coordinate. Which quadrants have a positive $x$-coordinate?',
    steps: [
      'For a point $(x,y)$ on the terminal side, $\\cos\\theta=\\dfrac{x}{r}$ with $r>0$.',
      'Thus $\\cos\\theta>0$ requires $x>0$.',
      'The $x$-coordinate is positive in Quadrant I and Quadrant IV.',
      'Therefore the terminal side can lie in the first or the fourth quadrant.'
    ],
    why: 'The source solution uses the quadrant-sign diagram: $\\cos\\theta>0$ in Quadrants I and IV.',
    ruleIds: ['r4-01', 'r4-06']
  });
  add({
    id: 's45-02', sectionId: 's1', sourceNo: '2', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Exact values from identities', difficulty: 'medium',
    text: 'What is the exact value of $\\sin\\theta$ if $\\cos\\theta=-\\dfrac{3}{5}$, $90^\\circ<\\theta<180^\\circ$?',
    choices: [
      { key: 'A', text: '$-\\dfrac{4}{5}$' },
      { key: 'B', text: '$\\dfrac{\\sqrt{34}}{8}$' },
      { key: 'C', text: '$\\dfrac{4}{5}$' },
      { key: 'D', text: '$\\dfrac{5}{4}$' }
    ],
    answer: 'C',
    hint: 'Use $\\sin^2\\theta+\\cos^2\\theta=1$, then choose the sign from Quadrant II.',
    steps: [
      'Use the Pythagorean identity: $\\sin^2\\theta+\\cos^2\\theta=1$.',
      '$\\sin^2\\theta=1-\\left(-\\dfrac35\\right)^2=1-\\dfrac9{25}=\\dfrac{16}{25}$.',
      '$\\sin\\theta=\\pm\\dfrac45$.',
      'Because $90^\\circ<\\theta<180^\\circ$, $\\theta$ is in Quadrant II, where sine is positive.',
      'Therefore $\\sin\\theta=\\dfrac45$.'
    ],
    why: 'In Quadrant II the sine is positive, so the positive root is required.',
    ruleIds: ['r5-02', 'r4-01']
  });
  add({
    id: 's45-03', sectionId: 's1', sourceNo: '3', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Right-triangle ratios', difficulty: 'easy',
    text: 'If $\\angle B$ is an acute angle in a right-angled triangle and $\\sin B=\\dfrac{5}{13}$, then find the value of $\\tan B$.',
    choices: [
      { key: 'A', text: '$\\dfrac{5}{12}$' },
      { key: 'B', text: '$\\dfrac{12}{13}$' },
      { key: 'C', text: '$\\dfrac{5}{6}$' },
      { key: 'D', text: '$\\dfrac{25}{12}$' }
    ],
    answer: 'A',
    hint: 'Take opposite $=5$ and hypotenuse $=13$. Use Pythagoras to find the adjacent side, then form opposite/adjacent.',
    steps: [
      'From $\\sin B=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}=\\dfrac5{13}$, take opposite $=5$ and hypotenuse $=13$.',
      'By Pythagoras, adjacent $=\\sqrt{13^2-5^2}=\\sqrt{169-25}=\\sqrt{144}=12$.',
      '$\\tan B=\\dfrac{\\text{opposite}}{\\text{adjacent}}=\\dfrac5{12}$.'
    ],
    why: 'The 5–12–13 right triangle gives $\\tan B=5/12$ for the acute angle $B$.',
    ruleIds: ['r4-05']
  });
  add({
    id: 's45-04', sectionId: 's1', sourceNo: '4', sourcePage: 3, solutionPage: 4,
    chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
    text: 'Which of the following is equivalent to the expression $\\dfrac{\\cos\\theta}{1-\\sin^2\\theta}$?',
    choices: [
      { key: 'A', text: '$\\cos\\theta$' },
      { key: 'B', text: '$\\sec\\theta$' },
      { key: 'C', text: '$\\tan\\theta$' },
      { key: 'D', text: '$\\csc\\theta$' }
    ],
    answer: 'B',
    hint: 'Replace $1-\\sin^2\\theta$ using the Pythagorean identity, then write the result as a reciprocal function.',
    steps: [
      'Use $\\sin^2\\theta+\\cos^2\\theta=1$, so $1-\\sin^2\\theta=\\cos^2\\theta$.',
      'Substitute: $\\dfrac{\\cos\\theta}{1-\\sin^2\\theta}=\\dfrac{\\cos\\theta}{\\cos^2\\theta}$.',
      'Simplify to $\\dfrac1{\\cos\\theta}=\\sec\\theta$ (where $\\cos\\theta\\ne0$).'
    ],
    why: 'The denominator is $\\cos^2\\theta$; one factor of cosine cancels and the reciprocal of cosine is secant.',
    ruleIds: ['r5-02', 'r5-01']
  });
  add({
    id: 's45-05', sectionId: 's1', sourceNo: '5', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Exact values using reference angles', difficulty: 'easy',
    text: 'Find the exact value of $\\cos 135^\\circ$.',
    choices: [
      { key: 'A', text: '$\\sqrt2$' },
      { key: 'B', text: '$\\dfrac{\\sqrt3}{2}$' },
      { key: 'C', text: '$-\\dfrac{\\sqrt2}{2}$' },
      { key: 'D', text: '$-\\sqrt2$' }
    ],
    answer: 'C',
    hint: 'Find the reference angle for $135^\\circ$ and the sign of cosine in Quadrant II.',
    steps: [
      '$135^\\circ$ is in Quadrant II, where cosine is negative.',
      'Reference angle: $180^\\circ-135^\\circ=45^\\circ$.',
      '$\\cos135^\\circ=-\\cos45^\\circ=-\\dfrac1{\\sqrt2}=-\\dfrac{\\sqrt2}{2}$.'
    ],
    why: 'The cosine of $135^\\circ$ is negative and has magnitude $\\cos45^\\circ=\\sqrt2/2$.',
    ruleIds: ['r4-04', 'r4-06']
  });
  add({
    id: 's45-06', sectionId: 's1', sourceNo: '6', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Exact values using reference angles', difficulty: 'easy',
    text: 'What is the exact value of $\\sin 240^\\circ$?',
    choices: [
      { key: 'A', text: '$-\\dfrac{\\sqrt3}{2}$' },
      { key: 'B', text: '$-\\dfrac12$' },
      { key: 'C', text: '$\\dfrac{\\sqrt2}{3}$' },
      { key: 'D', text: '$\\dfrac{\\sqrt3}{2}$' }
    ],
    answer: 'A',
    hint: 'Write $240^\\circ=180^\\circ+60^\\circ$ and decide the sign of sine in Quadrant III.',
    steps: [
      '$240^\\circ$ is in Quadrant III, where sine is negative.',
      '$\\sin240^\\circ=\\sin(180^\\circ+60^\\circ)=-\\sin60^\\circ$.',
      '$-\\sin60^\\circ=-\\dfrac{\\sqrt3}{2}$.'
    ],
    why: 'Sine is negative in Quadrant III, and the reference angle is $60^\\circ$.',
    ruleIds: ['r4-04', 'r4-06']
  });
  add({
    id: 's45-07', sectionId: 's1', sourceNo: '7', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Reference angles', difficulty: 'easy',
    text: 'The reference angle for the angle with measure $150^\\circ$ equals:',
    choices: [{ key: 'A', text: '$15^\\circ$' }, { key: 'B', text: '$30^\\circ$' }, { key: 'C', text: '$45^\\circ$' }, { key: 'D', text: '$60^\\circ$' }],
    answer: 'B',
    hint: '$150^\\circ$ lies in Quadrant II; measure its angle from the negative $x$-axis.',
    steps: [
      '$150^\\circ$ lies in Quadrant II.',
      'For Quadrant II, the reference angle is $180^\\circ-\\theta$.',
      '$\\theta\'=180^\\circ-150^\\circ=30^\\circ$.'
    ],
    why: 'The terminal side is $30^\\circ$ above the negative $x$-axis, so the reference angle is $30^\\circ$.',
    ruleIds: ['r4-04']
  });
  add({
    id: 's45-08', sectionId: 's1', sourceNo: '8', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
    text: 'Find the degree measure of the angle with radian measure $\\dfrac{3\\pi}{2}$.',
    choices: [{ key: 'A', text: '$120^\\circ$' }, { key: 'B', text: '$180^\\circ$' }, { key: 'C', text: '$245^\\circ$' }, { key: 'D', text: '$270^\\circ$' }],
    answer: 'D',
    hint: 'Multiply by $\\dfrac{180^\\circ}{\\pi}$ so that $\\pi$ cancels.',
    steps: [
      'Use $\\theta_{\\text{deg}}=\\theta_{\\text{rad}}\\cdot\\dfrac{180^\\circ}{\\pi}$.',
      '$\\dfrac{3\\pi}{2}\\cdot\\dfrac{180^\\circ}{\\pi}=\\dfrac{3\\cdot180^\\circ}{2}=270^\\circ$.'
    ],
    why: '$3\\pi/2$ radians is three quarter-turns, which is $270^\\circ$.',
    ruleIds: ['r4-02']
  });
  add({
    id: 's45-09', sectionId: 's1', sourceNo: '9', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
    text: 'The angle $60^\\circ$ in radians equals:',
    choices: [{ key: 'A', text: '$\\pi$' }, { key: 'B', text: '$\\dfrac{\\pi}{2}$' }, { key: 'C', text: '$\\dfrac{\\pi}{3}$' }, { key: 'D', text: '$\\dfrac{\\pi}{6}$' }],
    answer: 'C',
    hint: 'Multiply $60^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and reduce the fraction.',
    steps: [
      '$60^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{60\\pi}{180}$.',
      'Reduce: $\\dfrac{60}{180}=\\dfrac13$, so the measure is $\\dfrac{\\pi}{3}$.'
    ],
    why: '$180^\\circ=\\pi$ radians, and $60^\\circ$ is one third of $180^\\circ$.',
    ruleIds: ['r4-02']
  });
  add({
    id: 's45-10', sectionId: 's1', sourceNo: '10', sourcePage: 3, solutionPage: 4,
    chapter: 4, topic: 'Arc length', difficulty: 'medium',
    text: 'Find the length of the arc in a circle of radius $7\\text{ cm}$, if you know that the measure of the angle of its sector is $90^\\circ$?',
    choices: [{ key: 'A', text: '$11\\text{ cm}$' }, { key: 'B', text: '$12\\text{ cm}$' }, { key: 'C', text: '$13\\text{ cm}$' }, { key: 'D', text: '$14\\text{ cm}$' }],
    answer: 'A',
    hint: 'A $90^\\circ$ sector is one quarter of the circle. Use $s=r\\theta$ with $\\theta$ in radians, or the printed approximation $\\pi\\approx\\frac{22}{7}$.',
    steps: [
      'Convert the angle: $\\theta=90^\\circ=\\dfrac{\\pi}{2}$ radians.',
      'Use $s=r\\theta$ with $r=7$: $s=7\\cdot\\dfrac{\\pi}{2}$.',
      'The printed solution uses $\\pi\\approx\\dfrac{22}{7}$: $s=\\dfrac{7}{2}\\cdot\\dfrac{22}{7}=\\dfrac{22}{2}=11\\text{ cm}$.',
      'The exact value is $\\dfrac{7\\pi}{2}\\approx10.996\\text{ cm}$, so $11\\text{ cm}$ is the correct choice.'
    ],
    why: 'The radius is $7$, not $14$, and the radian angle is $\\pi/2$; with the source approximation $\\pi\\approx22/7$ the length is $11$ cm.',
    ruleIds: ['r4-08', 'r4-02']
  });

  /* ───────── Section 2 · Law of Cosines, Law of Sines and Area of Triangle (p. 5 → p. 6) ───────── */
  add({
    id: 's45-11', sectionId: 's2', sourceNo: '1', sourcePage: 5, solutionPage: 6,
    chapter: 4, topic: 'Area of a triangle', difficulty: 'easy',
    text: '$ABC$ is a triangle in which $BC=4\\text{ cm}$, $AC=3\\text{ cm}$ and the measure of the angle between them is $30^\\circ$. Find the area of the triangle.',
    choices: [{ key: 'A', text: '$3\\text{ cm}^2$' }, { key: 'B', text: '$4\\text{ cm}^2$' }, { key: 'C', text: '$6\\text{ cm}^2$' }, { key: 'D', text: '$12\\text{ cm}^2$' }],
    answer: 'A',
    hint: 'Two sides and the included angle are known: use $K=\\frac12 ab\\sin C$.',
    steps: [
      'The sides are $BC=4$ and $AC=3$; the included angle is $C=30^\\circ$.',
      '$K=\\dfrac12(BC)(AC)\\sin30^\\circ=\\dfrac12(4)(3)\\left(\\dfrac12\\right)$.',
      '$K=\\dfrac{12}{4}=3\\text{ cm}^2$.'
    ],
    why: 'The area is half the product of the two sides times the sine of the angle between them.',
    ruleIds: ['r4-11']
  });
  add({
    id: 's45-12', sectionId: 's2', sourceNo: '2', sourcePage: 5, solutionPage: 6,
    chapter: 4, topic: 'Law of Cosines', difficulty: 'medium',
    text: 'In the opposite figure, the measure of angle $\\theta$ equals:',
    choices: [{ key: 'A', text: '$15^\\circ$' }, { key: 'B', text: '$30^\\circ$' }, { key: 'C', text: '$60^\\circ$' }, { key: 'D', text: '$12^\\circ$' }],
    answer: 'C',
    diagram: 'assets/diagrams/saat45_s2_q02_triangle.png',
    diagramAlt: 'Triangle with side lengths 8, 7, and 5; angle theta lies between the sides of length 8 and 5, opposite the side of length 7.',
    hint: 'All three sides are known and $\\theta$ is between the sides of length $8$ and $5$. Use the cosine form of the Law of Cosines with $7$ opposite $\\theta$.',
    steps: [
      'The side opposite $\\theta$ is $7$; the sides forming $\\theta$ are $8$ and $5$.',
      '$\\cos\\theta=\\dfrac{8^2+5^2-7^2}{2(8)(5)}$.',
      '$\\cos\\theta=\\dfrac{64+25-49}{80}=\\dfrac{40}{80}=\\dfrac12$.',
      'Since $0^\\circ<\\theta<180^\\circ$, $\\theta=60^\\circ$.'
    ],
    why: 'The Law of Cosines gives $\\cos\\theta=1/2$, and the angle in a triangle with that cosine is $60^\\circ$.',
    ruleIds: ['r4-10']
  });
  add({
    id: 's45-13', sectionId: 's2', sourceNo: '3', sourcePage: 5, solutionPage: 6,
    chapter: 4, topic: 'Law of Sines', difficulty: 'medium',
    text: 'In the opposite figure, the measure of angle $\\theta$ equals:',
    choices: [{ key: 'A', text: '$40^\\circ$' }, { key: 'B', text: '$65^\\circ$' }, { key: 'C', text: '$80^\\circ$' }, { key: 'D', text: '$90^\\circ$' }],
    answer: 'D',
    diagram: 'assets/diagrams/saat45_s2_q03_triangle.png',
    diagramAlt: 'Triangle with side 12 opposite angle theta and side 6 opposite a 30 degree angle.',
    hint: 'Pair each side with its opposite angle and use the Law of Sines: $\\dfrac{12}{\\sin\\theta}=\\dfrac{6}{\\sin30^\\circ}$.',
    steps: [
      'In the figure, side $12$ is opposite $\\theta$ and side $6$ is opposite $30^\\circ$.',
      'Law of Sines: $\\dfrac{12}{\\sin\\theta}=\\dfrac{6}{\\sin30^\\circ}$.',
      '$\\sin\\theta=\\dfrac{12\\sin30^\\circ}{6}=\\dfrac{12\\cdot\\frac12}{6}=1$.',
      'For a triangle angle, $\\sin\\theta=1$ gives $\\theta=90^\\circ$.'
    ],
    why: 'The ratio of a side to the sine of its opposite angle is constant; here that constant forces $\\sin\\theta=1$.',
    ruleIds: ['r4-09']
  });
  add({
    id: 's45-14', sectionId: 's2', sourceNo: '4', sourcePage: 5, solutionPage: 6,
    chapter: 4, topic: 'Area of a triangle', difficulty: 'medium',
    text: 'Find the area of $\\triangle LMN$ in which: $m\\angle N=45^\\circ$, $MN=3\\sqrt2\\text{ cm}$, $LN=6\\text{ cm}$.',
    choices: [{ key: 'A', text: '$6\\text{ cm}^2$' }, { key: 'B', text: '$9\\text{ cm}^2$' }, { key: 'C', text: '$6\\sqrt2\\text{ cm}^2$' }, { key: 'D', text: '$18\\text{ cm}^2$' }],
    answer: 'B',
    diagram: 'assets/diagrams/saat45_s2_q04_triangle.png',
    diagramAlt: 'Triangle LMN with LN = 6 cm, MN = 3 square root of 2 cm, and angle N = 45 degrees.',
    hint: 'The angle $45^\\circ$ is included between $LN$ and $MN$. Use $K=\\frac12(LN)(MN)\\sin45^\\circ$.',
    steps: [
      'The two sides forming angle $N$ are $LN=6$ and $MN=3\\sqrt2$.',
      '$K=\\dfrac12(LN)(MN)\\sin45^\\circ=\\dfrac12(6)(3\\sqrt2)\\left(\\dfrac{\\sqrt2}{2}\\right)$.',
      'The radicals multiply to $2$: $\\dfrac12\\cdot6\\cdot3\\cdot\\dfrac{2}{2}=9\\text{ cm}^2$.'
    ],
    why: 'The two sides around the $45^\\circ$ angle are known, so the sine-area formula applies directly.',
    ruleIds: ['r4-11']
  });
  add({
    id: 's45-15', sectionId: 's2', sourceNo: '5', sourcePage: 5, solutionPage: 6,
    chapter: 4, topic: 'Right-triangle trigonometry', difficulty: 'easy',
    text: 'From the opposite figure, the value of $x$ equals:',
    choices: [{ key: 'A', text: '$7\\sqrt3$' }, { key: 'B', text: '$7\\sqrt2$' }, { key: 'C', text: '$7$' }, { key: 'D', text: '$6$' }],
    answer: 'C',
    diagram: 'assets/diagrams/saat45_s2_q05_triangle.png',
    diagramAlt: 'Right triangle with hypotenuse 14, a 60 degree acute angle, and the opposite leg labeled x.',
    hint: 'The triangle is a 30°–60°–90° triangle with hypotenuse $14$. The leg opposite the $30^\\circ$ angle is half the hypotenuse.',
    steps: [
      'The right triangle has acute angles $60^\\circ$ and $30^\\circ$, with hypotenuse $14$.',
      'The side $x$ is opposite the $30^\\circ$ angle (equivalently, $x=14\\cos60^\\circ$).',
      '$x=\\dfrac12(14)=7$.'
    ],
    why: 'In a 30°–60°–90° triangle, the side opposite $30^\\circ$ is half the hypotenuse.',
    ruleIds: ['r4-05', 'r4-06']
  });
  add({
    id: 's45-16', sectionId: 's2', sourceNo: '6', sourcePage: 5, solutionPage: 6,
    chapter: 4, topic: 'Law of Cosines', difficulty: 'medium',
    text: 'From the opposite figure, $AB$ equals:',
    choices: [{ key: 'A', text: '$4\\sqrt3$' }, { key: 'B', text: '$6$' }, { key: 'C', text: '$6\\sqrt2$' }, { key: 'D', text: '$8\\sqrt2$' }],
    answer: 'A',
    diagram: 'assets/diagrams/saat45_s2_q06_triangle.png',
    diagramAlt: 'Triangle ABC with side AC = 4, side BC = 8, and included angle C = 60 degrees.',
    hint: 'Use the Law of Cosines with $AB$ opposite the $60^\\circ$ angle and the two adjacent sides equal to $4$ and $8$.',
    steps: [
      'In $\\triangle ABC$, $AC=4$, $BC=8$, and the included angle $C=60^\\circ$.',
      '$AB^2=AC^2+BC^2-2(AC)(BC)\\cos60^\\circ$.',
      '$AB^2=4^2+8^2-2(4)(8)\\left(\\dfrac12\\right)=16+64-32=48$.',
      '$AB=\\sqrt{48}=\\sqrt{16\\cdot3}=4\\sqrt3$.'
    ],
    why: 'Two sides and the included angle are known, so the Law of Cosines finds the third side.',
    ruleIds: ['r4-10']
  });

  /* ───────── Section 3 · Trigonometric Identities (p. 7 → p. 8) ───────── */
  add({
    id: 's45-17', sectionId: 's3', sourceNo: '1', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
    text: 'Find the exact value of $\\cos\\theta$ if $\\sin\\theta=\\dfrac14$, $90^\\circ<\\theta<180^\\circ$:',
    choices: [
      { key: 'A', text: '$\\pm\\dfrac{\\sqrt{15}}{4}$' },
      { key: 'B', text: '$\\dfrac{\\sqrt{15}}{4}$' },
      { key: 'C', text: '$-\\dfrac{\\sqrt{15}}{4}$' },
      { key: 'D', text: '$-\\dfrac34$' }
    ],
    answer: 'C',
    hint: 'Find $\\cos^2\\theta$ from $\\sin^2\\theta+\\cos^2\\theta=1$, then use the fact that cosine is negative in Quadrant II.',
    steps: [
      '$\\cos^2\\theta=1-\\sin^2\\theta=1-\\left(\\dfrac14\\right)^2=1-\\dfrac1{16}=\\dfrac{15}{16}$.',
      '$\\cos\\theta=\\pm\\dfrac{\\sqrt{15}}{4}$.',
      'Since $90^\\circ<\\theta<180^\\circ$, $\\theta$ is in Quadrant II, where cosine is negative.',
      'Therefore $\\cos\\theta=-\\dfrac{\\sqrt{15}}{4}$.'
    ],
    why: 'The magnitude comes from the Pythagorean identity; the Quadrant II sign makes the cosine negative.',
    ruleIds: ['r5-02', 'r4-01']
  });
  add({
    id: 's45-18', sectionId: 's3', sourceNo: '2', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Reciprocal identities', difficulty: 'easy',
    text: 'Simplification of the expression $\\dfrac{\\sin\\theta\\csc\\theta}{\\cot\\theta}$ is ......',
    choices: [
      { key: 'A', text: '$\\tan\\theta$' },
      { key: 'B', text: '$\\cos^2\\theta$' },
      { key: 'C', text: '$\\sin^2\\theta$' },
      { key: 'D', text: '$\\dfrac1{\\tan\\theta}$' }
    ],
    answer: 'A',
    hint: 'Use $\\csc\\theta=\\dfrac1{\\sin\\theta}$ and then replace $\\dfrac1{\\cot\\theta}$.',
    steps: [
      '$\\sin\\theta\\csc\\theta=\\sin\\theta\\cdot\\dfrac1{\\sin\\theta}=1$.',
      'So the expression becomes $\\dfrac1{\\cot\\theta}$.',
      'Since $\\cot\\theta=\\dfrac1{\\tan\\theta}$, $\\dfrac1{\\cot\\theta}=\\tan\\theta$.'
    ],
    why: 'Sine and cosecant cancel to $1$, and the reciprocal of cotangent is tangent. Note that option D, $1/\\tan\\theta$, equals $\\cot\\theta$, not $\\tan\\theta$.',
    ruleIds: ['r5-01']
  });
  add({
    id: 's45-19', sectionId: 's3', sourceNo: '3', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Pythagorean identities', difficulty: 'medium',
    text: 'If $\\sin x=m$ and $0<x<90^\\circ$, then $\\tan x$ equals:',
    choices: [
      { key: 'A', text: '$\\dfrac1{m^2}$' },
      { key: 'B', text: '$\\dfrac{m\\sqrt{1-m^2}}{1-m^2}$' },
      { key: 'C', text: '$\\dfrac{1-m^2}{m}$' },
      { key: 'D', text: '$\\dfrac{m}{1-m^2}$' }
    ],
    answer: 'B',
    hint: 'Find $\\cos x$ from $\\sin^2x+\\cos^2x=1$; since $x$ is acute, take the positive root. Then use $\\tan x=\\dfrac{\\sin x}{\\cos x}$ and rationalise.',
    steps: [
      '$\\cos^2x=1-\\sin^2x=1-m^2$.',
      'Because $0<x<90^\\circ$, $\\cos x>0$, so $\\cos x=\\sqrt{1-m^2}$.',
      '$\\tan x=\\dfrac{\\sin x}{\\cos x}=\\dfrac{m}{\\sqrt{1-m^2}}$.',
      'Multiply numerator and denominator by $\\sqrt{1-m^2}$:',
      '$\\tan x=\\dfrac{m\\sqrt{1-m^2}}{1-m^2}$.'
    ],
    why: 'The acute-angle condition selects the positive cosine, and rationalising the denominator gives the form in option B.',
    ruleIds: ['r5-02', 'r4-05']
  });
  add({
    id: 's45-20', sectionId: 's3', sourceNo: '4', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Simplifying identities', difficulty: 'medium',
    text: 'Which of the following is equivalent to the expression $\\dfrac{\\cos\\theta\\csc\\theta}{\\tan\\theta}$?',
    choices: [
      { key: 'A', text: '$\\cot\\theta$' },
      { key: 'B', text: '$\\cos\\theta$' },
      { key: 'C', text: '$\\csc^2\\theta$' },
      { key: 'D', text: '$\\cot^2\\theta$' }
    ],
    answer: 'D',
    hint: 'Write every function in terms of sine and cosine before simplifying.',
    steps: [
      'Use $\\csc\\theta=\\dfrac1{\\sin\\theta}$ and $\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$.',
      '$\\dfrac{\\cos\\theta\\csc\\theta}{\\tan\\theta}=\\cos\\theta\\cdot\\dfrac1{\\sin\\theta}\\cdot\\dfrac{\\cos\\theta}{\\sin\\theta}$.',
      '$=\\dfrac{\\cos^2\\theta}{\\sin^2\\theta}=\\left(\\dfrac{\\cos\\theta}{\\sin\\theta}\\right)^2=\\cot^2\\theta$.'
    ],
    why: 'Converting all functions to sine and cosine gives a square of the cotangent ratio.',
    ruleIds: ['r5-01', 'r5-05']
  });
  add({
    id: 's45-21', sectionId: 's3', sourceNo: '5', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
    text: 'The expression $\\csc^2\\theta-\\cot^2\\theta$ equals:',
    choices: [{ key: 'A', text: '$1$' }, { key: 'B', text: '$-1$' }, { key: 'C', text: '$\\sin\\theta$' }, { key: 'D', text: '$\\sin^2\\theta$' }],
    answer: 'A',
    hint: 'Rearrange the Pythagorean identity $1+\\cot^2\\theta=\\csc^2\\theta$.',
    steps: [
      'Start with $1+\\cot^2\\theta=\\csc^2\\theta$.',
      'Subtract $\\cot^2\\theta$ from both sides:',
      '$\\csc^2\\theta-\\cot^2\\theta=1$.'
    ],
    why: 'This is the Pythagorean identity in rearranged form.',
    ruleIds: ['r5-02']
  });
  add({
    id: 's45-22', sectionId: 's3', sourceNo: '6', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Recognising identities', difficulty: 'easy',
    text: 'Which of the following is not an identity?',
    choices: [
      { key: 'A', text: '$\\sin^2\\theta+\\cos^2\\theta=1$' },
      { key: 'B', text: '$1+\\cot^2\\theta=\\csc^2\\theta$' },
      { key: 'C', text: '$\\sin^2\\theta-\\cos^2\\theta=2\\sin^2\\theta$' },
      { key: 'D', text: '$\\tan^2\\theta+1=\\sec^2\\theta$' }
    ],
    answer: 'C',
    hint: 'Test each equation by rewriting the left side. For option C, replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.',
    steps: [
      'A, B and D are the three Pythagorean identities.',
      'For C, substitute $\\cos^2\\theta=1-\\sin^2\\theta$:',
      '$\\sin^2\\theta-\\cos^2\\theta=\\sin^2\\theta-(1-\\sin^2\\theta)=2\\sin^2\\theta-1$.',
      'This is not equal to $2\\sin^2\\theta$ (they differ by $1$ for every $\\theta$).',
      'Therefore C is not an identity.'
    ],
    why: 'The correct double-angle rearrangement is $\\sin^2\\theta-\\cos^2\\theta=-\\cos2\\theta=2\\sin^2\\theta-1$, not $2\\sin^2\\theta$.',
    ruleIds: ['r5-02', 'r5-07']
  });
  add({
    id: 's45-23', sectionId: 's3', sourceNo: '7', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Sum and difference identities', difficulty: 'medium',
    text: 'The exact value of $\\sin105^\\circ$ equals:',
    choices: [
      { key: 'A', text: '$\\dfrac{\\sqrt6-\\sqrt2}{4}$' },
      { key: 'B', text: '$\\dfrac{\\sqrt6+\\sqrt2}{4}$' },
      { key: 'C', text: '$\\dfrac{\\sqrt6+\\sqrt2}{2}$' },
      { key: 'D', text: '$\\dfrac{\\sqrt6-\\sqrt2}{2}$' }
    ],
    answer: 'B',
    hint: 'Write $105^\\circ=60^\\circ+45^\\circ$ and use $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$.',
    steps: [
      '$\\sin105^\\circ=\\sin(60^\\circ+45^\\circ)$.',
      '$=\\sin60^\\circ\\cos45^\\circ+\\cos60^\\circ\\sin45^\\circ$.',
      '$=\\left(\\dfrac{\\sqrt3}{2}\\right)\\left(\\dfrac{\\sqrt2}{2}\\right)+\\left(\\dfrac12\\right)\\left(\\dfrac{\\sqrt2}{2}\\right)$.',
      '$=\\dfrac{\\sqrt6}{4}+\\dfrac{\\sqrt2}{4}=\\dfrac{\\sqrt6+\\sqrt2}{4}$.'
    ],
    why: '$105^\\circ$ is in Quadrant II where sine is positive, and the sum formula gives $\\dfrac{\\sqrt6+\\sqrt2}{4}$.',
    ruleIds: ['r5-06', 'r4-06']
  });
  add({
    id: 's45-24', sectionId: 's3', sourceNo: '8', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Sum and difference identities', difficulty: 'medium',
    text: 'What is the exact value of the expression: $\\sin(60^\\circ+\\theta)\\cos\\theta-\\cos(60^\\circ+\\theta)\\sin\\theta$?',
    choices: [
      { key: 'A', text: '$\\dfrac12$' },
      { key: 'B', text: '$\\dfrac2{\\sqrt3}$' },
      { key: 'C', text: '$\\dfrac{\\sqrt3}{2}$' },
      { key: 'D', text: '$\\sqrt3$' }
    ],
    answer: 'C',
    hint: 'The expression matches $\\sin A\\cos B-\\cos A\\sin B$ with $A=60^\\circ+\\theta$ and $B=\\theta$.',
    steps: [
      'Recall $\\sin(A-B)=\\sin A\\cos B-\\cos A\\sin B$.',
      'Let $A=60^\\circ+\\theta$ and $B=\\theta$:',
      '$\\sin(60^\\circ+\\theta)\\cos\\theta-\\cos(60^\\circ+\\theta)\\sin\\theta=\\sin((60^\\circ+\\theta)-\\theta)$.',
      '$=\\sin60^\\circ=\\dfrac{\\sqrt3}{2}$.'
    ],
    why: 'The expression is the expanded form of $\\sin(60^\\circ)$, which is $\\sqrt3/2$.',
    ruleIds: ['r5-06', 'r4-06']
  });
  add({
    id: 's45-25', sectionId: 's3', sourceNo: '9', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Sum and difference identities', difficulty: 'easy',
    text: 'The exact value for the expression $\\dfrac{\\tan30^\\circ+\\tan15^\\circ}{1-\\tan30^\\circ\\tan15^\\circ}$ equals:',
    choices: [{ key: 'A', text: '$1$' }, { key: 'B', text: '$\\dfrac1{\\sqrt3}$' }, { key: 'C', text: '$\\dfrac{\\sqrt3}{2}$' }, { key: 'D', text: '$\\sqrt3$' }],
    answer: 'A',
    hint: 'Recognise the tangent addition formula $\\tan(A+B)=\\dfrac{\\tan A+\\tan B}{1-\\tan A\\tan B}$.',
    steps: [
      'The expression is $\\tan(30^\\circ+15^\\circ)$ by the tangent sum identity.',
      '$30^\\circ+15^\\circ=45^\\circ$.',
      '$\\tan45^\\circ=1$.'
    ],
    why: 'The pattern is exactly the tangent of a sum; the sum of the angles is $45^\\circ$.',
    ruleIds: ['r5-06', 'r4-06']
  });
  add({
    id: 's45-26', sectionId: 's3', sourceNo: '10', sourcePage: 7, solutionPage: 8,
    chapter: 5, topic: 'Sum and difference identities', difficulty: 'medium',
    text: 'What is the exact value of $\\cos75^\\circ$?',
    choices: [
      { key: 'A', text: '$\\dfrac{\\sqrt6+\\sqrt2}{4}$' },
      { key: 'B', text: '$\\dfrac{\\sqrt6-\\sqrt2}{4}$' },
      { key: 'C', text: '$\\dfrac{\\sqrt6+\\sqrt2}{2}$' },
      { key: 'D', text: '$\\dfrac{\\sqrt6-\\sqrt2}{2}$' }
    ],
    answer: 'B',
    hint: 'Write $75^\\circ=45^\\circ+30^\\circ$ and use $\\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B$.',
    steps: [
      '$\\cos75^\\circ=\\cos(45^\\circ+30^\\circ)$.',
      '$=\\cos45^\\circ\\cos30^\\circ-\\sin45^\\circ\\sin30^\\circ$.',
      '$=\\left(\\dfrac{\\sqrt2}{2}\\right)\\left(\\dfrac{\\sqrt3}{2}\\right)-\\left(\\dfrac{\\sqrt2}{2}\\right)\\left(\\dfrac12\\right)$.',
      '$=\\dfrac{\\sqrt6}{4}-\\dfrac{\\sqrt2}{4}=\\dfrac{\\sqrt6-\\sqrt2}{4}$.'
    ],
    why: 'Cosine uses a minus sign in its addition formula, and $75^\\circ$ is positive and less than $1$, matching the decimal value of option B.',
    ruleIds: ['r5-06', 'r4-06']
  });

  /* ───────── Section 4 · Follow Identities and Trigonometric Equations (p. 9 → p. 10) ───────── */
  add({
    id: 's45-27', sectionId: 's4', sourceNo: '1', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Double-angle identities', difficulty: 'medium',
    text: 'If $\\sin\\theta=\\dfrac23$, $0^\\circ<\\theta<90^\\circ$, then $\\sin2\\theta$ equals:',
    choices: [
      { key: 'A', text: '$\\dfrac{4\\sqrt5}{3}$' },
      { key: 'B', text: '$\\pm\\dfrac{\\sqrt5}{3}$' },
      { key: 'C', text: '$\\dfrac{4\\sqrt5}{9}$' },
      { key: 'D', text: '$-\\dfrac{4\\sqrt5}{9}$' }
    ],
    answer: 'C',
    hint: 'First find $\\cos\\theta$ using $\\sin^2\\theta+\\cos^2\\theta=1$ and the first-quadrant condition. Then use $\\sin2\\theta=2\\sin\\theta\\cos\\theta$.',
    steps: [
      '$\\cos^2\\theta=1-\\left(\\dfrac23\\right)^2=1-\\dfrac49=\\dfrac59$.',
      'Since $\\theta$ is in Quadrant I, $\\cos\\theta=\\dfrac{\\sqrt5}{3}$.',
      '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\left(\\dfrac23\\right)\\left(\\dfrac{\\sqrt5}{3}\\right)$.',
      '$\\sin2\\theta=\\dfrac{4\\sqrt5}{9}$.'
    ],
    why: 'Both sine and cosine are positive in Quadrant I, so the double-angle sine is positive: $4\\sqrt5/9$.',
    ruleIds: ['r5-07', 'r5-02']
  });
  add({
    id: 's45-28', sectionId: 's4', sourceNo: '2', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Double-angle identities', difficulty: 'easy',
    text: 'Find the exact value of $\\cos2\\theta$ if $\\sin\\theta=\\dfrac23$, $0^\\circ<\\theta<90^\\circ$.',
    choices: [{ key: 'A', text: '$\\dfrac49$' }, { key: 'B', text: '$\\dfrac39$' }, { key: 'C', text: '$\\dfrac46$' }, { key: 'D', text: '$\\dfrac19$' }],
    answer: 'D',
    hint: 'Use the form $\\cos2\\theta=1-2\\sin^2\\theta$, which needs only $\\sin\\theta$.',
    steps: [
      '$\\cos2\\theta=1-2\\sin^2\\theta$.',
      '$=1-2\\left(\\dfrac23\\right)^2=1-2\\cdot\\dfrac49=1-\\dfrac89$.',
      '$=\\dfrac19$.'
    ],
    why: 'The identity $\\cos2\\theta=1-2\\sin^2\\theta$ avoids finding $\\cos\\theta$ first.',
    ruleIds: ['r5-07']
  });
  add({
    id: 's45-29', sectionId: 's4', sourceNo: '3', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Double-angle identities', difficulty: 'easy',
    text: 'What is the value of $2\\sin15^\\circ\\cdot\\cos15^\\circ$?',
    choices: [{ key: 'A', text: '$\\dfrac34$' }, { key: 'B', text: '$\\dfrac12$' }, { key: 'C', text: '$\\dfrac13$' }, { key: 'D', text: '$\\dfrac14$' }],
    answer: 'B',
    hint: 'Recognise $2\\sin\\theta\\cos\\theta=\\sin2\\theta$ with $\\theta=15^\\circ$.',
    steps: [
      '$2\\sin15^\\circ\\cos15^\\circ=\\sin(2\\cdot15^\\circ)$.',
      '$=\\sin30^\\circ=\\dfrac12$.'
    ],
    why: 'The double-angle sine identity turns the product into $\\sin30^\\circ$.',
    ruleIds: ['r5-07', 'r4-06']
  });
  add({
    id: 's45-30', sectionId: 's4', sourceNo: '4', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Half-angle identities', difficulty: 'medium',
    text: 'Find the exact value of $\\sin\\dfrac{\\theta}{2}$ if $\\cos\\theta=-\\dfrac35$; $90^\\circ<\\theta<180^\\circ$.',
    choices: [
      { key: 'A', text: '$\\dfrac{2\\sqrt5}{5}$' },
      { key: 'B', text: '$\\pm\\dfrac{2\\sqrt5}{5}$' },
      { key: 'C', text: '$\\dfrac54$' },
      { key: 'D', text: '$\\dfrac{\\sqrt5}{4}$' }
    ],
    answer: 'A',
    hint: 'Use $\\sin\\dfrac\\theta2=\\pm\\sqrt{\\dfrac{1-\\cos\\theta}{2}}$. Since $90^\\circ<\\theta<180^\\circ$, the half-angle $\\theta/2$ is in Quadrant I.',
    steps: [
      'Because $90^\\circ<\\theta<180^\\circ$, we have $45^\\circ<\\dfrac\\theta2<90^\\circ$, so $\\sin\\dfrac\\theta2$ is positive.',
      '$\\sin\\dfrac\\theta2=+\\sqrt{\\dfrac{1-\\cos\\theta}{2}}=\\sqrt{\\dfrac{1-(-\\frac35)}{2}}$.',
      '$=\\sqrt{\\dfrac{1+\\frac35}{2}}=\\sqrt{\\dfrac{8/5}{2}}=\\sqrt{\\dfrac45}$.',
      '$=\\dfrac2{\\sqrt5}=\\dfrac{2\\sqrt5}{5}$.'
    ],
    why: 'The half-angle lies in Quadrant I, so the positive root is correct; rationalising gives $2\\sqrt5/5$.',
    ruleIds: ['r5-08']
  });
  add({
    id: 's45-31', sectionId: 's4', sourceNo: '5', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Half-angle identities', difficulty: 'easy',
    text: 'If $0^\\circ<\\theta<90^\\circ$ and $\\cos\\theta=\\dfrac12$, then the exact value of $\\cos\\dfrac\\theta2$ equals:',
    choices: [
      { key: 'A', text: '$\\dfrac{\\sqrt2}{2}$' },
      { key: 'B', text: '$\\dfrac{\\sqrt2}{3}$' },
      { key: 'C', text: '$\\dfrac{\\sqrt3}{3}$' },
      { key: 'D', text: '$\\dfrac{\\sqrt3}{2}$' }
    ],
    answer: 'D',
    hint: 'Use $\\cos\\dfrac\\theta2=\\sqrt{\\dfrac{1+\\cos\\theta}{2}}$; the half-angle is positive in Quadrant I.',
    steps: [
      'Since $0^\\circ<\\theta<90^\\circ$, the half-angle is also in Quadrant I, so cosine is positive.',
      '$\\cos\\dfrac\\theta2=\\sqrt{\\dfrac{1+\\cos\\theta}{2}}=\\sqrt{\\dfrac{1+\\frac12}{2}}$.',
      '$=\\sqrt{\\dfrac{3/2}{2}}=\\sqrt{\\dfrac34}=\\dfrac{\\sqrt3}{2}$.'
    ],
    why: 'Note that $\\theta=60^\\circ$, so $\\theta/2=30^\\circ$ and $\\cos30^\\circ=\\sqrt3/2$.',
    ruleIds: ['r5-08']
  });
  add({
    id: 's45-32', sectionId: 's4', sourceNo: '6', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Half-angle identities', difficulty: 'medium',
    text: 'If you know that $0^\\circ<\\theta<90^\\circ$ and $\\cos\\theta=\\dfrac14$, then $\\tan\\dfrac\\theta2$ equals:',
    choices: [
      { key: 'A', text: '$-\\sqrt{\\dfrac25}$' },
      { key: 'B', text: '$\\sqrt{\\dfrac35}$' },
      { key: 'C', text: '$\\dfrac25$' },
      { key: 'D', text: '$\\dfrac35$' }
    ],
    answer: 'B',
    hint: 'Use $\\tan\\dfrac\\theta2=\\sqrt{\\dfrac{1-\\cos\\theta}{1+\\cos\\theta}}$ and remember that $\\theta/2$ is acute.',
    steps: [
      'Since $\\theta$ is acute, $\\theta/2$ is acute, so $\\tan\\dfrac\\theta2$ is positive.',
      '$\\tan\\dfrac\\theta2=\\sqrt{\\dfrac{1-\\cos\\theta}{1+\\cos\\theta}}=\\sqrt{\\dfrac{1-\\frac14}{1+\\frac14}}$.',
      '$=\\sqrt{\\dfrac{3/4}{5/4}}=\\sqrt{\\dfrac35}$.',
      'This matches option B.'
    ],
    why: 'The tangent half-angle identity gives $\\sqrt{3/5}$; no rationalising is needed to match the printed choice.',
    ruleIds: ['r5-08']
  });
  add({
    id: 's45-33', sectionId: 's4', sourceNo: '7', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium',
    text: 'The solution of the equation $\\cos\\theta\\cdot\\sin\\theta=3\\cos\\theta$ where $0^\\circ<\\theta<180^\\circ$ equals:',
    choices: [{ key: 'A', text: '$\\theta=60^\\circ$' }, { key: 'B', text: '$\\theta=90^\\circ$' }, { key: 'C', text: '$\\theta=180^\\circ$' }, { key: 'D', text: '$\\theta=360^\\circ$' }],
    answer: 'B',
    hint: 'Bring all terms to one side and factor out $\\cos\\theta$. Do not divide by $\\cos\\theta$.',
    steps: [
      '$\\cos\\theta\\sin\\theta-3\\cos\\theta=0$.',
      '$\\cos\\theta(\\sin\\theta-3)=0$.',
      'So $\\cos\\theta=0$ or $\\sin\\theta=3$.',
      '$\\sin\\theta=3$ has no solution because $-1\\le\\sin\\theta\\le1$.',
      '$\\cos\\theta=0$ gives $\\theta=90^\\circ$ or $270^\\circ$; only $90^\\circ$ lies in $(0^\\circ,180^\\circ)$.'
    ],
    why: 'Dividing by $\\cos\\theta$ would lose the solution $\\cos\\theta=0$; factoring keeps it, and $\\theta=90^\\circ$ is the only valid solution in the interval.',
    ruleIds: ['r5-10', 'r5-01']
  });
  add({
    id: 's45-34', sectionId: 's4', sourceNo: '8', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'easy',
    text: 'The solution of the equation $2\\cos\\theta-\\sqrt2=0$ where $0^\\circ<\\theta<90^\\circ$ equals:',
    choices: [{ key: 'A', text: '$180^\\circ$' }, { key: 'B', text: '$90^\\circ$' }, { key: 'C', text: '$60^\\circ$' }, { key: 'D', text: '$45^\\circ$' }],
    answer: 'D',
    hint: 'Isolate $\\cos\\theta$ first, then recall the exact cosine value that gives $\\sqrt2/2$.',
    steps: [
      '$2\\cos\\theta-\\sqrt2=0\\implies2\\cos\\theta=\\sqrt2$.',
      '$\\cos\\theta=\\dfrac{\\sqrt2}{2}$.',
      'In Quadrant I, $\\theta=45^\\circ$.',
      'The other general solution $315^\\circ$ is not in $(0^\\circ,90^\\circ)$.'
    ],
    why: 'The angle in the first quadrant whose cosine is $\\sqrt2/2$ is $45^\\circ$.',
    ruleIds: ['r5-10', 'r4-06']
  });
  add({
    id: 's45-35', sectionId: 's4', sourceNo: '9', sourcePage: 9, solutionPage: 10,
    chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium',
    text: 'The solution of the equation $\\sin2\\theta=\\cos\\theta$ where $0^\\circ<\\theta<90^\\circ$ equals:',
    choices: [{ key: 'A', text: '$270^\\circ$' }, { key: 'B', text: '$90^\\circ$' }, { key: 'C', text: '$30^\\circ$' }, { key: 'D', text: '$0^\\circ$' }],
    answer: 'C',
    hint: 'Replace $\\sin2\\theta$ by $2\\sin\\theta\\cos\\theta$, move everything to one side, and factor $\\cos\\theta$.',
    steps: [
      'Use the double-angle identity: $2\\sin\\theta\\cos\\theta=\\cos\\theta$.',
      '$2\\sin\\theta\\cos\\theta-\\cos\\theta=0$.',
      '$\\cos\\theta(2\\sin\\theta-1)=0$.',
      'So $\\cos\\theta=0$ (giving $90^\\circ$ or $270^\\circ$, not in the open interval $0^\\circ<\\theta<90^\\circ$) or $\\sin\\theta=\\dfrac12$.',
      'In Quadrant I, $\\sin\\theta=\\dfrac12$ gives $\\theta=30^\\circ$.'
    ],
    why: 'The interval $(0^\\circ,90^\\circ)$ excludes the $\\cos\\theta=0$ solution, leaving $\\theta=30^\\circ$.',
    ruleIds: ['r5-10', 'r5-07']
  });

  window.APP_DATA.saat = window.APP_DATA.saat || [];
  window.APP_DATA.saat.push(s45);
})();
