/* FINAL EXAM — MODEL 2: Predicted teacher-style practice exam.
 * PREDICTED PRACTICE PAPER — NOT AN OFFICIAL EXAMINATION AND NOT A GUARANTEE.
 * Structure: 10 Multiple Choice + 8 Complete the Sentence + 6 True/False
 *            + 8 Open-Ended + 2 Bonus = 34 questions, 1 mark each.
 * Every item records its origin (adapted / newly composed) and the source it
 * was grounded in. See docs/CONTENT_AUDIT.md for the full mapping.
 */
(function () {
  window.APP_DATA = window.APP_DATA || {};

  var qs = [];
  function add(n, extra) {
    qs.push(Object.assign({
      id: 'm2-' + String(n).padStart(2, '0'),
      collectionId: 'm2',
      sourceNo: String(n),
      marks: 1,
      sourceFile: 'Predicted from the supplied assessments and SAAT PDFs'
    }, extra));
  }

  /* ═══════════════════════════════════════════════════════════════════
   * SECTION 1 · MULTIPLE CHOICE (Q1–10)
   * ═══════════════════════════════════════════════════════════════════ */
  add(1, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Final Model 1 Q1; Chapter 4 Quiz Q1–Q2; SAAT Ch. 4&5 Section 1 Q9',
    text: 'Rewrite $210^\\circ$ in radian measure.',
    choices: [{ key: 'A', text: '$\\dfrac{5\\pi}{6}$' }, { key: 'B', text: '$\\dfrac{7\\pi}{6}$' }, { key: 'C', text: '$\\dfrac{4\\pi}{3}$' }, { key: 'D', text: '$\\dfrac{7\\pi}{4}$' }],
    answer: 'B',
    hint: 'Multiply $210^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and reduce. The answer lies between $\\pi$ and $\\dfrac{3\\pi}{2}$.',
    steps: ['$210^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{210\\pi}{180}$.', 'Divide numerator and denominator by $30$: $\\dfrac{210}{180}=\\dfrac76$.', 'So $210^\\circ=\\dfrac{7\\pi}{6}$ radians.'],
    why: '$210^\\circ$ is $30^\\circ$ past $180^\\circ$, so it is $\\pi+\\dfrac{\\pi}{6}=\\dfrac{7\\pi}{6}$.',
    ruleIds: ['r4-02']
  });
  add(2, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 4, topic: 'Right-triangle ratios', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Chapter 4 Quiz Q4; Chapter 5 Test Q3; SAAT Ch. 4&5 Section 1 Q3',
    text: 'If $\\angle A$ is an acute angle in a right triangle and $\\sin A=\\dfrac{5}{13}$, find $\\tan A$.',
    choices: [{ key: 'A', text: '$\\dfrac{5}{12}$' }, { key: 'B', text: '$\\dfrac{12}{13}$' }, { key: 'C', text: '$\\dfrac{5}{13}$' }, { key: 'D', text: '$\\dfrac{13}{12}$' }],
    answer: 'A',
    hint: 'Use opposite $=5$, hypotenuse $=13$, find the adjacent side with Pythagoras, then form opposite over adjacent.',
    steps: ['From $\\sin A=\\dfrac5{13}$, opposite $=5$ and hypotenuse $=13$.', 'Adjacent $=\\sqrt{13^2-5^2}=\\sqrt{144}=12$.', '$\\tan A=\\dfrac{\\text{opposite}}{\\text{adjacent}}=\\dfrac5{12}$.'],
    why: 'The 5–12–13 triangle makes the tangent ratio $5/12$.',
    ruleIds: ['r4-05']
  });
  add(3, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 4, topic: 'Period of a sinusoid', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Final Model 1 Q4; Chapter 4 Test Q16 and Bonus 2',
    text: 'What is the period of $y=4\\sin(3x)$?',
    choices: [{ key: 'A', text: '$3\\pi$' }, { key: 'B', text: '$\\dfrac{\\pi}{3}$' }, { key: 'C', text: '$\\dfrac{2\\pi}{3}$' }, { key: 'D', text: '$2\\pi$' }],
    answer: 'C',
    hint: 'For $y=A\\sin(Bx)$, period $=\\dfrac{2\\pi}{|B|}$. Identify $B$; the $4$ changes only the amplitude.',
    steps: ['Here $B=3$.', 'Period $=\\dfrac{2\\pi}{3}$.', 'The factor $4$ gives amplitude $4$ but does not affect the period.'],
    why: 'A coefficient of $3$ on $x$ compresses the usual $2\\pi$ period to $2\\pi/3$.',
    ruleIds: ['r4-13']
  });
  add(4, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'SAAT Ch. 4&5 Section 1 Q4; Final Model 1 Q5; Chapter 4 Test Q5',
    text: 'Which expression is equivalent to $\\dfrac{1-\\sin^2\\theta}{\\cos\\theta}$ where defined?',
    choices: [{ key: 'A', text: '$\\sin\\theta$' }, { key: 'B', text: '$\\cos\\theta$' }, { key: 'C', text: '$\\sec\\theta$' }, { key: 'D', text: '$\\tan\\theta$' }],
    answer: 'B',
    hint: 'Replace $1-\\sin^2\\theta$ using the Pythagorean identity, then cancel one factor of $\\cos\\theta$.',
    steps: ['$1-\\sin^2\\theta=\\cos^2\\theta$.', '$\\dfrac{1-\\sin^2\\theta}{\\cos\\theta}=\\dfrac{\\cos^2\\theta}{\\cos\\theta}$.', 'Cancel one $\\cos\\theta$ (where $\\cos\\theta\\ne0$): the result is $\\cos\\theta$.'],
    why: 'This is the cosine analogue of the teacher’s Model 1 simplification, with cosine replacing sine.',
    ruleIds: ['r5-02']
  });
  add(5, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 5, topic: 'Sum and difference identities', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'SAAT Ch. 4&5 Section 3 Q7; Chapter 5 Test Q9; Final Model 1 Q6',
    text: 'What is the exact value of $\\sin75^\\circ$?',
    choices: [{ key: 'A', text: '$\\dfrac{\\sqrt6-\\sqrt2}{4}$' }, { key: 'B', text: '$\\dfrac{\\sqrt6+\\sqrt2}{4}$' }, { key: 'C', text: '$\\dfrac{\\sqrt6+\\sqrt2}{2}$' }, { key: 'D', text: '$\\dfrac{\\sqrt6-\\sqrt2}{2}$' }],
    answer: 'B',
    hint: 'Write $75^\\circ=45^\\circ+30^\\circ$ and use $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. Both terms are positive.',
    steps: ['$\\sin75^\\circ=\\sin(45^\\circ+30^\\circ)$', '$=\\sin45^\\circ\\cos30^\\circ+\\cos45^\\circ\\sin30^\\circ$.', '$=\\dfrac{\\sqrt2}{2}\\cdot\\dfrac{\\sqrt3}{2}+\\dfrac{\\sqrt2}{2}\\cdot\\dfrac12$', '$=\\dfrac{\\sqrt6}{4}+\\dfrac{\\sqrt2}{4}=\\dfrac{\\sqrt6+\\sqrt2}{4}$.'],
    why: 'Sine uses a plus sign in its addition formula, giving $\\dfrac{\\sqrt6+\\sqrt2}{4}$.',
    ruleIds: ['r5-06', 'r4-06']
  });
  add(6, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 5, topic: 'Double-angle identities', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'SAAT Ch. 4&5 Section 4 Q1; Chapter 5 Test Q14 (sign and quadrant changed)',
    text: 'If $\\cos\\theta=-\\dfrac35$ and $90^\\circ<\\theta<180^\\circ$, what is $\\sin2\\theta$?',
    choices: [{ key: 'A', text: '$-\\dfrac{24}{25}$' }, { key: 'B', text: '$\\dfrac{24}{25}$' }, { key: 'C', text: '$-\\dfrac{7}{25}$' }, { key: 'D', text: '$\\dfrac{7}{25}$' }],
    answer: 'A',
    hint: 'In Quadrant II, sine is positive. Find $\\sin\\theta$ from $\\sin^2\\theta+\\cos^2\\theta=1$, then use $\\sin2\\theta=2\\sin\\theta\\cos\\theta$.',
    steps: ['$\\sin^2\\theta=1-\\left(-\\dfrac35\\right)^2=1-\\dfrac9{25}=\\dfrac{16}{25}$.', 'Quadrant II gives $\\sin\\theta=+\\dfrac45$.', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\left(\\dfrac45\\right)\\left(-\\dfrac35\\right)=-\\dfrac{24}{25}$.'],
    why: 'The double-angle sine is twice the product of a positive sine and a negative cosine, so it is negative: $-24/25$.',
    ruleIds: ['r5-07', 'r4-01']
  });
  add(7, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 7, topic: 'Parabola vertex', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Final Model 1 Q7; SAAT Ch. 7 Parabola Q4; Chapter 7 Test Q1–Q4',
    text: 'Find the vertex of $(x+3)^2=-12(y-2)$.',
    choices: [{ key: 'A', text: '$(3,2)$' }, { key: 'B', text: '$(-3,2)$' }, { key: 'C', text: '$(-3,-2)$' }, { key: 'D', text: '$(2,-3)$' }],
    answer: 'B',
    hint: 'Compare $(x+3)^2=-12(y-2)$ with $(x-h)^2=4c(y-k)$. Watch the signs of $h$ and $k$.',
    steps: ['Rewrite as $(x-(-3))^2=-12(y-2)$.', 'Then $h=-3$ and $k=2$.', 'The vertex is $(-3,2)$; the negative coefficient $-12$ means it opens down.'],
    why: 'The expressions inside the parentheses vanish at $x=-3$ and $y=2$, giving the vertex $(-3,2)$.',
    ruleIds: ['r7-01']
  });
  add(8, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 7, topic: 'Ellipse major axis', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'SAAT Ch. 7 Ellipses and Circles Q1; Final Model 1 Q8',
    text: 'The length of the major axis of $\\dfrac{(x+1)^2}{25}+\\dfrac{(y-2)^2}{16}=1$ is ...',
    choices: [{ key: 'A', text: '$5$' }, { key: 'B', text: '$8$' }, { key: 'C', text: '$10$' }, { key: 'D', text: '$25$' }],
    answer: 'C',
    hint: 'The larger denominator is $a^2=25$, so $a=5$. The major axis is twice the semi-major axis.',
    steps: ['$a^2=25\\Rightarrow a=5$.', 'Major axis length $=2a=10$.'],
    why: 'The full major axis is twice $a=5$, so it is $10$, not $5$ or $25$.',
    ruleIds: ['r7-04']
  });
  add(9, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 7, topic: 'Hyperbola asymptotes', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Final Model 1 Q32; Chapter 7 Test Q14; SAAT Ch. 7 Hyperbola Q5',
    text: 'The asymptotes of $\\dfrac{(x+2)^2}{16}-\\dfrac{(y-3)^2}{9}=1$ are ...',
    choices: [
      { key: 'A', text: '$y-3=\\pm\\dfrac43(x+2)$' },
      { key: 'B', text: '$y-3=\\pm\\dfrac34(x+2)$' },
      { key: 'C', text: '$y+3=\\pm\\dfrac34(x-2)$' },
      { key: 'D', text: '$y-3=\\pm\\dfrac{9}{16}(x+2)$' }
    ],
    answer: 'B',
    hint: 'The positive term is $x^2$, so the transverse axis is horizontal. Use $y-k=\\pm\\dfrac ba(x-h)$ with $a=\\sqrt{16}$ and $b=\\sqrt9$.',
    steps: ['Center $(h,k)=(-2,3)$.', '$a^2=16\\Rightarrow a=4$; $b^2=9\\Rightarrow b=3$.', 'For a horizontal hyperbola: $y-k=\\pm\\dfrac ba(x-h)$.', '$y-3=\\pm\\dfrac34(x+2)$.'],
    why: 'The asymptotes pass through $(-2,3)$ with slopes $\\pm b/a=\\pm3/4$, giving option B.',
    ruleIds: ['r7-06']
  });
  add(10, {
    sectionId: 's1', sectionName: 'Multiple Choice', type: 'mcq', format: 'Multiple Choice',
    chapter: 4, topic: 'Signs by quadrant and right-triangle ratios', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Chapter 4 Test Q19; SAAT Ch. 4&5 Section 1 Q2; Chapter 4 Test Q9',
    text: 'If $\\cos\\theta=-\\dfrac{5}{13}$ and $\\theta$ lies in Quadrant III, what is $\\tan\\theta$?',
    choices: [{ key: 'A', text: '$\\dfrac{12}{5}$' }, { key: 'B', text: '$-\\dfrac{12}{5}$' }, { key: 'C', text: '$\\dfrac{5}{12}$' }, { key: 'D', text: '$-\\dfrac{5}{12}$' }],
    answer: 'A',
    hint: 'In Quadrant III, sine is negative and tangent is positive. Use $\\sin^2\\theta=1-\\cos^2\\theta$ and then $\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$.',
    steps: ['$\\sin^2\\theta=1-\\left(-\\dfrac5{13}\\right)^2=\\dfrac{144}{169}$.', 'In Quadrant III, $\\sin\\theta=-\\dfrac{12}{13}$.', '$\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}=\\dfrac{-12/13}{-5/13}=\\dfrac{12}{5}$.'],
    why: 'Both sine and cosine are negative in Quadrant III, so their quotient is positive; the 5–12–13 triangle gives $12/5$.',
    ruleIds: ['r4-01', 'r5-02', 'r5-01']
  });

  /* ═══════════════════════════════════════════════════════════════════
   * SECTION 2 · COMPLETE THE SENTENCE (Q11–18) — independent entry
   * ═══════════════════════════════════════════════════════════════════ */
  add(11, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 7, topic: 'Parabola definition', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'SAAT Ch. 7 p. 84 printed property (“vertex is the midpoint between focus and directrix”); links to True/False Q19',
    text: 'Complete the definition: the vertex of a parabola is the midpoint between the focus and the ____.',
    accepted: ['directrix'], kind: 'word', answerDisplay: 'directrix', placeholder: 'one word',
    hint: 'A parabola is the set of points equidistant from the focus and a fixed line. What is that line called?',
    steps: ['A parabola is defined using a fixed point (the focus) and a fixed line (the directrix).', 'The vertex lies halfway between the focus and the directrix, on the axis of symmetry.', 'Therefore the missing word is “directrix”.'],
    why: 'The vertex is the midpoint of the perpendicular segment joining the focus to the directrix.',
    ruleIds: ['r7-02']
  });
  add(12, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Chapter 5 Test Q5; Chapter 4 Quiz Q1; Final Model 1 Q1 (angle changed)',
    text: 'The angle $240^\\circ$ in radians equals ____.',
    accepted: ['4pi/3'], answerDisplay: '$\\dfrac{4\\pi}{3}$', placeholder: 'multiple of π',
    hint: 'Multiply $240^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and reduce $\\dfrac{240}{180}$.',
    steps: ['$240^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{240\\pi}{180}$.', 'Divide by $60$: $\\dfrac{240}{180}=\\dfrac43$.', 'So $240^\\circ=\\dfrac{4\\pi}{3}$ radians.'],
    why: '$240^\\circ=180^\\circ+60^\\circ$, so in radians it is $\\pi+\\dfrac{\\pi}{3}=\\dfrac{4\\pi}{3}$.',
    ruleIds: ['r4-02']
  });
  add(13, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 4, topic: 'Exact trigonometric values', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'SAAT Ch. 4&5 Section 1 Q6; Chapter 4 Quiz Q8 (angle changed)',
    text: 'The exact value of $\\sin330^\\circ$ is ____.',
    accepted: ['-1/2'], answerDisplay: '$-\\dfrac12$', placeholder: 'exact value',
    hint: '$330^\\circ$ is in Quadrant IV with reference angle $30^\\circ$. What is the sign of sine in Quadrant IV?',
    steps: ['$330^\\circ=360^\\circ-30^\\circ$ lies in Quadrant IV.', 'Sine is negative in Quadrant IV.', '$\\sin330^\\circ=-\\sin30^\\circ=-\\dfrac12$.'],
    why: 'The reference angle is $30^\\circ$ and sine is negative in Quadrant IV.',
    ruleIds: ['r4-04', 'r4-06']
  });
  add(14, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 5, topic: 'Double-angle identities', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Chapter 5 Test Q10; SAAT Ch. 4&5 Section 4 Q3 (angle changed)',
    text: 'The exact value of $2\\sin15^\\circ\\cos15^\\circ$ is ____.',
    accepted: ['1/2'], answerDisplay: '$\\dfrac12$', placeholder: 'exact value',
    hint: 'Use $2\\sin\\theta\\cos\\theta=\\sin2\\theta$. With $\\theta=15^\\circ$, what is $2\\theta$?',
    steps: ['$2\\sin15^\\circ\\cos15^\\circ=\\sin(2\\cdot15^\\circ)$', '$=\\sin30^\\circ=\\dfrac12$.'],
    why: 'The product is the double-angle sine of $30^\\circ$, which equals $1/2$.',
    ruleIds: ['r5-07']
  });
  add(15, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 5, topic: 'Double-angle identities', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'SAAT Ch. 4&5 Section 4 Q2; SAAT Section 4 Q1; Chapter 5 Test Q14',
    text: 'If $\\sin\\theta=\\dfrac35$ and $0^\\circ<\\theta<90^\\circ$, then $\\cos2\\theta=$ ____.',
    accepted: ['7/25'], answerDisplay: '$\\dfrac{7}{25}$', placeholder: 'exact value',
    hint: 'Use the form $\\cos2\\theta=1-2\\sin^2\\theta$, which requires no sign choice for cosine.',
    steps: ['$\\cos2\\theta=1-2\\sin^2\\theta$.', '$=1-2\\left(\\dfrac35\\right)^2=1-\\dfrac{18}{25}$.', '$=\\dfrac{7}{25}$.'],
    why: 'The double-angle identity with $\\sin\\theta=3/5$ gives $1-18/25=7/25$.',
    ruleIds: ['r5-07']
  });
  add(16, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Final Model 1 Q27; Chapter 5 Test Q12; SAAT Ch. 4&5 Section 4 Q8 (reduced to the least positive solution)',
    text: 'The least positive solution of $2\\sin x-1=0$ is $x=$ ____ (in radians).',
    accepted: ['pi/6'], answerDisplay: '$\\dfrac{\\pi}{6}$', placeholder: 'radian value',
    hint: 'Isolate $\\sin x$ to get $\\sin x=\\dfrac12$. Which is the smallest positive angle with this sine?',
    steps: ['$2\\sin x-1=0\\Rightarrow\\sin x=\\dfrac12$.', 'On the unit circle, sine is positive in Quadrants I and II.', 'The least positive solution is the Quadrant I angle $x=\\dfrac{\\pi}{6}$.'],
    why: 'The two solutions on $[0,2\\pi)$ are $\\pi/6$ and $5\\pi/6$, and the least positive one is $\\pi/6$.',
    ruleIds: ['r5-10', 'r4-06']
  });
  add(17, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 7, topic: 'Parabola focus distance', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'SAAT Ch. 7 Parabola Q3; Chapter 7 Test Q3; Final Model 1 Q30 (numbers changed)',
    text: 'The distance between the vertex and the focus of $(y-1)^2=16(x+2)$ is ____.',
    accepted: ['4'], answerDisplay: '$4$', placeholder: 'number',
    hint: 'In $(y-k)^2=4c(x-h)$, the vertex–focus distance is $|c|$. Solve $4c=16$.',
    steps: ['Here $4c=16\\Rightarrow c=4$.', 'The distance from vertex to focus is $|c|=4$.'],
    why: 'The coefficient $16$ equals $4c$, so the focal distance is $16/4=4$.',
    ruleIds: ['r7-01', 'r7-02']
  });
  add(18, {
    sectionId: 's2', sectionName: 'Complete the Sentence', type: 'short', format: 'Complete the Sentence',
    chapter: 7, topic: 'Circle radius', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Chapter 7 Test Q18; Final Model 1 Q9; SAAT Ch. 7 Ellipses and Circles Q10',
    text: 'The radius of the circle $(x+5)^2+(y-2)^2=49$ is ____.',
    accepted: ['7'], answerDisplay: '$7$', placeholder: 'number',
    hint: 'In $(x-h)^2+(y-k)^2=r^2$, the right side is $r^2$. Take the square root of $49$.',
    steps: ['The equation is in center-radius form with $r^2=49$.', '$r=\\sqrt{49}=7$.'],
    why: 'The radius is the positive square root of $49$, which is $7$.',
    ruleIds: ['r7-03']
  });

  /* ═══════════════════════════════════════════════════════════════════
   * SECTION 3 · TRUE / FALSE (Q19–24)
   * ═══════════════════════════════════════════════════════════════════ */
  add(19, {
    sectionId: 's3', sectionName: 'True / False', type: 'tf', format: 'True or False',
    chapter: 7, topic: 'Vertex versus focus', difficulty: 'easy', origin: 'Newly composed',
    basedOn: 'Required leaked-question clue for Model 2; definition grounded in SAAT Ch. 7 p. 84',
    text: 'The vertex of a parabola is the same point as its focus.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'F',
    hint: 'Where is the vertex relative to the focus and the directrix? Are the vertex and focus ever the same point for a nondegenerate parabola?',
    steps: ['The vertex is the midpoint between the focus and the directrix.', 'The focus is a fixed point inside the parabola, at distance $|c|>0$ from the vertex along the axis.', 'Therefore the vertex and focus are distinct points for every nondegenerate parabola.', 'The statement is false.'],
    why: 'The focus lies inside the curve and is not on it; the vertex lies on the curve, halfway to the directrix.',
    ruleIds: ['r7-02']
  });
  add(20, {
    sectionId: 's3', sectionName: 'True / False', type: 'tf', format: 'True or False',
    chapter: 4, topic: 'Coterminal angles definition', difficulty: 'easy', origin: 'Newly composed',
    basedOn: 'Definition applied in Chapter 4 Quiz Q3, Chapter 4 Test Q6 and Final Model 1 Q11',
    text: 'Two angles in standard position that have the same initial side and the same terminal side are called coterminal angles.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'T',
    hint: 'Think about what changes when you add or subtract $360^\\circ$ to an angle in standard position.',
    steps: ['Angles in standard position have their initial side on the positive $x$-axis.', 'Adding a whole number of full turns does not change the terminal side.', 'Angles with the same initial and terminal sides are, by definition, coterminal.', 'The statement is true.'],
    why: 'This is the definition of coterminal angles; their measures differ by a multiple of $360^\\circ$ (or $2\\pi$).',
    ruleIds: ['r4-03']
  });
  add(21, {
    sectionId: 's3', sectionName: 'True / False', type: 'tf', format: 'True or False',
    chapter: 4, topic: 'Period of a sinusoid', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Final Model 1 Q4 and Q22; Chapter 4 Test Q16; SAAT-style period statements',
    text: 'The function $y=3\\sin(2x)$ has period $2\\pi$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'F',
    hint: 'For $y=A\\sin(Bx)$, the period is $\\dfrac{2\\pi}{|B|}$. What is $B$ in this function?',
    steps: ['Here $B=2$.', 'Period $=\\dfrac{2\\pi}{2}=\\pi$.', 'The statement claims $2\\pi$, so it is false.'],
    why: 'The factor $2$ halves the usual $2\\pi$ period; the period is $\\pi$, while the amplitude is $3$.',
    ruleIds: ['r4-13']
  });
  add(22, {
    sectionId: 's3', sectionName: 'True / False', type: 'tf', format: 'True or False',
    chapter: 5, topic: 'Sum and difference identities', difficulty: 'easy', origin: 'Newly composed',
    basedOn: 'SAAT Ch. 4&5 p. 96 sum formulas; SAAT Section 3 Q8–Q10; Chapter 5 Test Q8–Q9',
    text: 'For all angles $\\alpha$ and $\\beta$, $\\sin(\\alpha+\\beta)=\\sin\\alpha+\\sin\\beta$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'F',
    hint: 'Recall the sine addition formula. Test the claim with $\\alpha=\\beta=30^\\circ$ if you are unsure.',
    steps: ['The correct identity is $\\sin(\\alpha+\\beta)=\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$.', 'Test $\\alpha=\\beta=30^\\circ$: LHS $=\\sin60^\\circ=\\dfrac{\\sqrt3}{2}\\approx0.866$.', 'RHS $=\\sin30^\\circ+\\sin30^\\circ=\\dfrac12+\\dfrac12=1$.', 'Since $0.866\\ne1$, the statement is false.'],
    why: 'Sine does not distribute over addition; the extra cosine factors in the addition formula are essential.',
    ruleIds: ['r5-06']
  });
  add(23, {
    sectionId: 's3', sectionName: 'True / False', type: 'tf', format: 'True or False',
    chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'SAAT Ch. 4&5 Section 4 Q7–Q9; Chapter 5 Quiz Q1–Q2; Chapter 5 Test Q12',
    text: 'The equation $\\cos\\theta=\\dfrac12$ has exactly two solutions in $[0^\\circ,360^\\circ)$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'T',
    hint: 'Cosine is positive in two quadrants. The reference angle whose cosine is $\\dfrac12$ is $60^\\circ$.',
    steps: ['The reference angle is $60^\\circ$.', 'Cosine is positive in Quadrants I and IV.', 'The solutions are $\\theta=60^\\circ$ and $\\theta=360^\\circ-60^\\circ=300^\\circ$.', 'Both lie in $[0^\\circ,360^\\circ)$, and cosine has only these two solutions in that interval.', 'The statement is true.'],
    why: 'There are two angles in one full turn with cosine $1/2$: $60^\\circ$ and $300^\\circ$.',
    ruleIds: ['r5-10', 'r4-06']
  });
  add(24, {
    sectionId: 's3', sectionName: 'True / False', type: 'tf', format: 'True or False',
    chapter: 7, topic: 'Hyperbola eccentricity', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'SAAT Ch. 7 Hyperbola Q8; SAAT p. 88 printed property; Final Model 1 Q24 (ellipse counterpart)',
    text: 'The eccentricity of every hyperbola is greater than $1$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'T',
    hint: 'For a hyperbola, $c^2=a^2+b^2$. Compare $c$ with $a$, then evaluate $e=c/a$.',
    steps: ['For a hyperbola, $c^2=a^2+b^2$ with $a>0$ and $b>0$.', 'Thus $c^2>a^2$, so $c>a>0$.', 'Eccentricity $e=\\dfrac ca>1$.', 'The statement is true.'],
    why: 'A hyperbola has $c>a$, unlike an ellipse where $c<a$; consequently its eccentricity always exceeds $1$.',
    ruleIds: ['r7-07']
  });

  /* ═══════════════════════════════════════════════════════════════════
   * SECTION 4 · OPEN-ENDED PROBLEMS (Q25–32)
   * Auto-graded final answer boxes + saved written reasoning (not auto-graded)
   * ═══════════════════════════════════════════════════════════════════ */
  add(25, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'multi', format: 'Open-Ended',
    chapter: 4, topic: 'Trigonometric functions from a point', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Chapter 4 Quiz Q9 and Chapter 4 Test Q9 (point changed from (−3,−5)/(−3,4) to (−5,12))',
    text: 'Let $(-5,12)$ be a point on the terminal side of an angle $\\theta$ in standard position. Find the exact values of $\\sin\\theta$, $\\cos\\theta$, and $\\tan\\theta$. Show your reasoning.',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    fields: [
      { id: 'sin', label: '$\\sin\\theta=$', accepted: ['12/13'], answerDisplay: '$\\dfrac{12}{13}$', placeholder: 'exact value' },
      { id: 'cos', label: '$\\cos\\theta=$', accepted: ['-5/13'], answerDisplay: '$-\\dfrac{5}{13}$', placeholder: 'exact value' },
      { id: 'tan', label: '$\\tan\\theta=$', accepted: ['-12/5'], answerDisplay: '$-\\dfrac{12}{5}$', placeholder: 'exact value' }
    ],
    hint: 'Compute $r=\\sqrt{x^2+y^2}$ with $x=-5$, $y=12$. Then $\\sin\\theta=y/r$, $\\cos\\theta=x/r$ and $\\tan\\theta=y/x$.',
    steps: ['$r=\\sqrt{(-5)^2+12^2}=\\sqrt{25+144}=\\sqrt{169}=13$.', '$\\sin\\theta=\\dfrac{y}{r}=\\dfrac{12}{13}$.', '$\\cos\\theta=\\dfrac{x}{r}=-\\dfrac{5}{13}$.', '$\\tan\\theta=\\dfrac{y}{x}=\\dfrac{12}{-5}=-\\dfrac{12}{5}$.'],
    why: 'The point is in Quadrant II, so sine is positive while cosine and tangent are negative; the distances come from the 5–12–13 triangle.',
    ruleIds: ['r4-07', 'r4-01']
  });
  add(26, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'short', format: 'Open-Ended',
    chapter: 4, topic: 'Area of a triangle', difficulty: 'easy', origin: 'Adapted',
    basedOn: 'Chapter 4 Test Q5; Final Model 1 Q26 (b and c changed to 12 and 8)',
    text: 'In $\\triangle ABC$, $m(\\angle A)=30^\\circ$, $b=12\\text{ cm}$, and $c=8\\text{ cm}$. Find the area of $\\triangle ABC$. Show your reasoning.',
    accepted: ['24'], unit: 'cm^2', answerDisplay: '$24\\text{ cm}^2$', placeholder: 'area',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    hint: 'The angle $A=30^\\circ$ is included between sides $b=12$ and $c=8$. Use $K=\\frac12 bc\\sin A$.',
    steps: ['$K=\\dfrac12 bc\\sin A$.', '$K=\\dfrac12(12)(8)\\sin30^\\circ$.', '$K=48\\cdot\\dfrac12=24\\text{ cm}^2$.'],
    why: 'Half the product of the two sides is $48$, and $\\sin30^\\circ=1/2$, so the area is $24$ cm².',
    ruleIds: ['r4-11']
  });
  add(27, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'short', format: 'Open-Ended',
    chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Final Model 1 Q27; Chapter 5 Test Q12; SAAT Ch. 4&5 Section 4 Q7–Q9 (coefficients changed)',
    text: 'Solve $2\\sin x-\\sqrt3=0$ on $[0,2\\pi)$. Give all solutions in radians and show your reasoning.',
    accepted: ['pi/3', '2pi/3'], answerDisplay: '$x=\\dfrac{\\pi}{3},\\ \\dfrac{2\\pi}{3}$', placeholder: 'two radian values, separated by a comma',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    hint: 'Isolate $\\sin x$ to get $\\dfrac{\\sqrt3}{2}$. Sine is positive in Quadrants I and II, so find both solutions with reference angle $\\dfrac{\\pi}{3}$.',
    steps: ['$2\\sin x-\\sqrt3=0\\Rightarrow\\sin x=\\dfrac{\\sqrt3}{2}$.', 'The reference angle is $\\sin^{-1}\\left(\\dfrac{\\sqrt3}{2}\\right)=\\dfrac{\\pi}{3}$.', 'Sine is positive in Quadrants I and II:', '$x=\\dfrac{\\pi}{3}$ or $x=\\pi-\\dfrac{\\pi}{3}=\\dfrac{2\\pi}{3}$.', 'Both lie in $[0,2\\pi)$; these are the two solutions.'],
    why: 'The equation is $\\sin x=\\sqrt3/2$, which has two solutions in one full revolution: $\\pi/3$ and $2\\pi/3$.',
    ruleIds: ['r5-10', 'r4-06']
  });
  add(28, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'multi', format: 'Open-Ended',
    chapter: 5, topic: 'Double-angle identities', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Chapter 5 Test Q14 (sin θ changed from 3/5 to 4/5); SAAT Ch. 4&5 Section 4 Q1–Q2',
    text: 'If $\\sin\\theta=\\dfrac45$ and $0^\\circ<\\theta<90^\\circ$, find the exact values of $\\sin2\\theta$, $\\cos2\\theta$, and $\\tan2\\theta$. Show your reasoning.',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    fields: [
      { id: 'sin2', label: '$\\sin2\\theta=$', accepted: ['24/25'], answerDisplay: '$\\dfrac{24}{25}$', placeholder: 'exact value' },
      { id: 'cos2', label: '$\\cos2\\theta=$', accepted: ['-7/25'], answerDisplay: '$-\\dfrac{7}{25}$', placeholder: 'exact value' },
      { id: 'tan2', label: '$\\tan2\\theta=$', accepted: ['-24/7'], answerDisplay: '$-\\dfrac{24}{7}$', placeholder: 'exact value' }
    ],
    hint: 'Since $\\theta$ is acute and $\\sin\\theta=\\frac45$, the 3–4–5 triangle gives $\\cos\\theta=\\frac35$. Use the double-angle formulas and pay attention to the sign of $\\cos2\\theta$.',
    steps: ['In Quadrant I, $\\cos\\theta=+\\sqrt{1-\\frac{16}{25}}=\\dfrac35$.', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\left(\\dfrac45\\right)\\left(\\dfrac35\\right)=\\dfrac{24}{25}$.', '$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=\\dfrac9{25}-\\dfrac{16}{25}=-\\dfrac7{25}$.', '$\\tan2\\theta=\\dfrac{\\sin2\\theta}{\\cos2\\theta}=\\dfrac{24/25}{-7/25}=-\\dfrac{24}{7}$.'],
    why: 'With $\\sin\\theta=4/5$ and $\\cos\\theta=3/5$, $2\\theta$ is obtuse, so sine is positive while cosine and tangent are negative.',
    ruleIds: ['r5-07', 'r5-02']
  });
  add(29, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'multi', format: 'Open-Ended',
    chapter: 7, topic: 'Classifying conics by completing the square', difficulty: 'hard', origin: 'Newly composed',
    basedOn: 'Required leaked-question pattern (classify a conic and show steps); grounded in SAAT Ch. 7 p. 88 discriminant table and completing-square solutions; Chapter 7 Test Q17, Q20',
    text: 'Determine whether $4x^2+9y^2-16x+18y-11=0$ is a circle, ellipse, parabola, or hyperbola. Show the mathematical steps used to classify it, and state the center of the conic.',
    showWork: true, workLabel: 'Show the steps used to classify the conic (expected reasoning; saved for review, not auto-graded)',
    fields: [
      { id: 'classification', label: 'Conic type', kind: 'select', options: ['Circle', 'Ellipse', 'Parabola', 'Hyperbola'], accepted: ['Ellipse'], answerDisplay: 'Ellipse' },
      { id: 'center', label: 'Center', kind: 'point', accepted: ['(2,-1)'], answerDisplay: '$(2,-1)$', placeholder: '(h, k)' }
    ],
    hint: 'Complete the square in $x$ and in $y$. If both squared terms survive with the same sign but unequal coefficients, the conic is an ellipse. The center comes from the completed-square parentheses.',
    steps: ['Group: $4x^2-16x+9y^2+18y=11$.', 'Factor the leading coefficients: $4(x^2-4x)+9(y^2+2y)=11$.', 'Complete both squares: $4(x^2-4x+4)+9(y^2+2y+1)=11+16+9$.', 'Factor: $4(x-2)^2+9(y+1)^2=36$.', 'Divide by $36$: $\\dfrac{(x-2)^2}{9}+\\dfrac{(y+1)^2}{4}=1$.', 'Both squared terms have positive coefficients but unequal denominators ($9\\ne4$), so the conic is an ellipse.', 'Equivalently, $A=4$, $B=0$, $C=9$: $B^2-4AC=0-4(4)(9)=-144<0$, and $A\\ne C$; hence an ellipse.', 'From $(x-2)^2/9+(y+1)^2/4=1$, the center is $(2,-1)$ and the major axis is horizontal with $a=3$, $b=2$.'],
    why: 'The positive unequal coefficients of $x^2$ and $y^2$ with no $xy$ term give a negative discriminant and an ellipse; completing the square identifies center $(2,-1)$.',
    ruleIds: ['r7-08', 'r7-09', 'r7-04']
  });
  add(30, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'multi', format: 'Open-Ended',
    chapter: 7, topic: 'Equation of a parabola', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Final Model 1 Q30; Chapter 7 Test Q1–Q4; SAAT Ch. 7 Parabola Q8 (vertex and focus changed to (1,−2) and (1,3))',
    text: 'Find the standard equation of the parabola with vertex $(1,-2)$ and focus $(1,3)$. Enter the value of $4p$ and the equation. Show your reasoning.',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    fields: [
      { id: 'fourp', label: '$4p=$', accepted: ['20'], answerDisplay: '$20$', placeholder: 'number' },
      { id: 'equation', label: 'Equation', kind: 'equation', accepted: ['(x-1)^2=20(y+2)', '20(y+2)=(x-1)^2'], answerDisplay: '$(x-1)^2=20(y+2)$', placeholder: '(x - h)^2 = 4p(y - k)' }
    ],
    hint: 'The vertex $(1,-2)$ and focus $(1,3)$ have the same $x$-coordinate, so the parabola is vertical and opens up. Find $p=3-(-2)$ and use $(x-h)^2=4p(y-k)$.',
    steps: ['The axis is vertical because both points have $x=1$.', 'The focus is above the vertex, so the parabola opens upward.', 'The focal distance is $p=3-(-2)=5$, hence $4p=20$.', 'Use $(x-h)^2=4p(y-k)$ with $(h,k)=(1,-2)$:', '$(x-1)^2=20(y+2)$ (equivalently $20(y+2)=(x-1)^2$).'],
    why: 'A vertical parabola with vertex $(1,-2)$ and focal distance $p=5$ has equation $(x-1)^2=4(5)(y+2)=20(y+2)$; its directrix is $y=-7$.',
    ruleIds: ['r7-01', 'r7-02']
  });
  add(31, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'multi', format: 'Open-Ended',
    chapter: 7, topic: 'Hyperbola axes and eccentricity', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'SAAT Ch. 7 Hyperbola Q1–Q3 and Q6; Chapter 7 Test Q10–Q14; Final Model 1 Q18, Q31',
    text: 'For the hyperbola $\\dfrac{(y+2)^2}{16}-\\dfrac{(x-1)^2}{9}=1$, state the center, the length of the transverse axis, and the eccentricity. Show your reasoning.',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    fields: [
      { id: 'center', label: 'Center', kind: 'point', accepted: ['(1,-2)'], answerDisplay: '$(1,-2)$', placeholder: '(h, k)' },
      { id: 'transverse', label: 'Transverse axis length', accepted: ['8'], answerDisplay: '$8$', placeholder: 'number' },
      { id: 'ecc', label: 'Eccentricity', accepted: ['5/4', '1.25'], answerDisplay: '$\\dfrac54=1.25$', placeholder: 'exact value' }
    ],
    hint: 'The positive term is $(y+2)^2/16$, so the transverse axis is vertical with $a^2=16$; the negative term gives $b^2=9$. For a hyperbola, $c^2=a^2+b^2$ and $e=c/a$.',
    steps: ['Read the center from the numerators: $(h,k)=(1,-2)$.', 'The positive $y$-term gives $a^2=16\\Rightarrow a=4$; the negative $x$-term gives $b^2=9\\Rightarrow b=3$.', 'Transverse axis length $=2a=2(4)=8$.', 'For a hyperbola, $c^2=a^2+b^2=16+9=25\\Rightarrow c=5$.', 'Eccentricity $e=\\dfrac ca=\\dfrac54=1.25$ (greater than $1$).'],
    why: 'A vertical hyperbola with $a=4$, $b=3$ has transverse axis $8$, focal distance $c=5$, and eccentricity $5/4$.',
    ruleIds: ['r7-06', 'r7-07']
  });
  add(32, {
    sectionId: 's4', sectionName: 'Open-Ended Problems', type: 'short', format: 'Open-Ended',
    chapter: 4, topic: 'Law of Sines', difficulty: 'medium', origin: 'Adapted',
    basedOn: 'Chapter 4 Test Q12; SAAT Ch. 4&5 Section 2 Q3; Final Model 1 Q26 (data changed from 30°/45°/8 to 30°/45°/10)',
    text: 'In $\\triangle ABC$, $m(\\angle A)=30^\\circ$, $m(\\angle B)=45^\\circ$, and $BC=10\\text{ cm}$. Find $AC$. Show your reasoning.',
    accepted: ['10sqrt(2)'], unit: 'cm', answerDisplay: '$10\\sqrt2\\text{ cm}$', placeholder: 'exact length',
    showWork: true, workLabel: 'Show your reasoning (saved for review; not auto-graded)',
    hint: 'Side $BC=10$ is opposite $\\angle A=30^\\circ$, and $AC$ is opposite $\\angle B=45^\\circ$. Pair them in the Law of Sines.',
    steps: ['In $\\triangle ABC$, $BC=a=10$ is opposite $A=30^\\circ$, and $AC=b$ is opposite $B=45^\\circ$.', 'Law of Sines: $\\dfrac{AC}{\\sin45^\\circ}=\\dfrac{BC}{\\sin30^\\circ}$.', '$AC=\\dfrac{10\\sin45^\\circ}{\\sin30^\\circ}=\\dfrac{10(\\sqrt2/2)}{1/2}$.', '$AC=10\\sqrt2\\text{ cm}$.'],
    why: 'The side opposite $45^\\circ$ is $\\sqrt2$ times the side opposite $30^\\circ$ in this triangle, so $AC=10\\sqrt2$ cm.',
    ruleIds: ['r4-09', 'r4-06']
  });

  /* ═══════════════════════════════════════════════════════════════════
   * SECTION 5 · BONUS (Q33–34) — multiple choice; derived from old bonuses
   * ═══════════════════════════════════════════════════════════════════ */
  add(33, {
    sectionId: 's5', sectionName: 'Bonus', type: 'mcq', format: 'Bonus',
    chapter: 5, topic: 'Double-angle identities', difficulty: 'hard', origin: 'Adapted',
    basedOn: 'Chapter 5 Quiz Bonus (same task: cos θ = −4/5 on (90°,180°), find sin 4θ; converted to multiple choice)',
    text: 'If $\\cos\\theta=-\\dfrac45$ on the interval $(90^\\circ,180^\\circ)$, then $\\sin4\\theta=$ ...',
    choices: [
      { key: 'A', text: '$-\\dfrac{24}{25}$' },
      { key: 'B', text: '$-\\dfrac{336}{625}$' },
      { key: 'C', text: '$\\dfrac{336}{625}$' },
      { key: 'D', text: '$-\\dfrac{7}{25}$' }
    ],
    answer: 'B',
    hint: 'In Quadrant II, $\\sin\\theta$ is positive. Compute $\\sin2\\theta$ and $\\cos2\\theta$ first, then apply the double-angle formula again to get $\\sin4\\theta=2\\sin2\\theta\\cos2\\theta$.',
    steps: ['$\\sin\\theta=+\\sqrt{1-\\cos^2\\theta}=\\sqrt{1-\\dfrac{16}{25}}=\\dfrac35$.', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\left(\\dfrac35\\right)\\left(-\\dfrac45\\right)=-\\dfrac{24}{25}$.', '$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=\\dfrac{16}{25}-\\dfrac9{25}=\\dfrac7{25}$.', '$\\sin4\\theta=2\\sin2\\theta\\cos2\\theta=2\\left(-\\dfrac{24}{25}\\right)\\left(\\dfrac7{25}\\right)=-\\dfrac{336}{625}$.'],
    why: 'The sine at $4\\theta$ is twice the product of $\\sin2\\theta$ and $\\cos2\\theta$; the negative sine at $2\\theta$ makes the final value negative.',
    ruleIds: ['r5-07', 'r5-02']
  });
  add(34, {
    sectionId: 's5', sectionName: 'Bonus', type: 'mcq', format: 'Bonus',
    chapter: 7, topic: 'Hyperbola eccentricity', difficulty: 'hard', origin: 'Reused',
    basedOn: 'Chapter 7 Test Bonus (same question and choices)',
    text: 'The eccentricity of the hyperbola $\\left(\\dfrac x3-\\dfrac y2\\right)\\left(\\dfrac x3+\\dfrac y2\\right)=1$ is ...',
    choices: [{ key: 'A', text: '$\\dfrac{\\sqrt{13}}{2}$' }, { key: 'B', text: '$\\dfrac{\\sqrt{13}}{3}$' }, { key: 'C', text: '$\\dfrac2{\\sqrt{13}}$' }, { key: 'D', text: '$\\dfrac3{\\sqrt{13}}$' }],
    answer: 'B',
    hint: 'Expand the product using $(u-v)(u+v)=u^2-v^2$ to get standard form. Then use $c^2=a^2+b^2$ and $e=c/a$.',
    steps: ['$(\\dfrac x3-\\dfrac y2)(\\dfrac x3+\\dfrac y2)=\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$.', 'So $a^2=9\\Rightarrow a=3$, and $b^2=4\\Rightarrow b=2$.', '$c^2=a^2+b^2=9+4=13\\Rightarrow c=\\sqrt{13}$.', '$e=\\dfrac ca=\\dfrac{\\sqrt{13}}{3}$.'],
    why: 'After expanding, the hyperbola is $x^2/9-y^2/4=1$, giving $e=\\sqrt{13}/3$.',
    ruleIds: ['r7-07', 'r7-06']
  });

  window.APP_DATA.finalModel2 = {
    id: 'm2', type: 'exam', model: 2, predicted: true,
    title: 'Final Exam — Model 2', shortTitle: 'Model 2',
    subtitle: 'Predicted Teacher-Style Practice Exam',
    label: 'Predicted practice exam — not official',
    description: 'A 34-question practice prediction built from patterns in the teacher’s quizzes, chapter tests, SAAT pages and Model 1. It is not an official examination or a guarantee of the real final.',
    sourceFile: 'Predicted from All AssessG12.pdf, Chapter 4&5 Trig.pdf, Chapter7 Conic.pdf and finalteacher.pdf',
    sourcePages: 'Prediction based on all source PDFs', sourceLabel: 'Practice prediction · source-grounded',
    pages: 'Practice prediction', durationMin: 75, totalMarks: 34,
    answerKeySource: 'Generated and independently verified for this study platform. This is a practice prediction, not a teacher-provided key.',
    downloadName: 'final-exam-model-2-predicted-practice',
    instructions: [
      '34 questions · 5 sections · 1 mark each · 75-minute practice window.',
      'Multiple Choice (1–10) and Bonus (33–34): choose the best answer.',
      'Complete the Sentence (11–18): type the missing word, number or expression; equivalent forms are accepted.',
      'True / False (19–24): decide whether each statement is true or false.',
      'Open-Ended (25–32): show your reasoning and enter the final answers in the answer boxes. Written reasoning is saved for review but is not auto-graded; the answer boxes determine your score.'
    ],
    predictionNotice: 'This paper is a practice prediction based on observed teacher patterns. It is not an official examination, and no question here should be treated as leaked or guaranteed to appear on the real final.',
    sections: [
      { id: 's1', label: 'Section 1', title: 'Multiple Choice', range: 'Questions 1–10', count: 10, instruction: 'Choose the best answer.' },
      { id: 's2', label: 'Section 2', title: 'Complete the Sentence', range: 'Questions 11–18', count: 8, instruction: 'Complete each statement with the correct word, number, or expression.' },
      { id: 's3', label: 'Section 3', title: 'True / False', range: 'Questions 19–24', count: 6, instruction: 'Decide whether each statement is true or false.' },
      { id: 's4', label: 'Section 4', title: 'Open-Ended Problems', range: 'Questions 25–32', count: 8, instruction: 'Show your reasoning and enter your final answers. Written work is not auto-graded.' },
      { id: 's5', label: 'Section 5', title: 'Bonus', range: 'Questions 33–34', count: 2, instruction: 'Choose the best answer.' }
    ],
    questions: qs
  };
})();
