/* FINAL EXAM — MODEL 1: Teacher's original final exam.
 * Source: final-model1/finalteacher.pdf (7 pages, 32 questions, four sections, 1 mark each).
 * The source PDF contains no answer key. Every key, hint and solution here was
 * independently solved and verified for this study platform.
 * Chapters 4, 5 and 7 are labelled "Chapters 4, 5 & 6" on the source cover and
 * footers; that source wording is preserved in the notes, while the question
 * content itself is the teacher's original Chapter 7 conic material.
 */
(function () {
  window.APP_DATA = window.APP_DATA || {};

  var qs = [];
  function add(n, extra) {
    qs.push(Object.assign({
      id: 'm1-' + String(n).padStart(2, '0'),
      collectionId: 'm1',
      sourceNo: String(n),
      type: 'mcq',
      marks: 1,
      sourceFile: 'final-model1/finalteacher.pdf'
    }, extra));
  }

  var s1 = 'Multiple Choice', s2 = 'Complete the Sentence', s3 = 'True / False', s4 = 'Open-Ended Problems';

  /* ───────── Section 1 · Multiple Choice (Q1–10, pp. 2–3) ───────── */
  add(1, {
    sectionId: 's1', sectionName: s1, sourcePage: 2, chapter: 4, topic: 'Degree–radian conversion', difficulty: 'easy',
    text: 'Rewrite $150^\\circ$ in radian measure.',
    choices: [{ key: 'A', text: '$\\dfrac{5\\pi}{6}$' }, { key: 'B', text: '$\\dfrac{\\pi}{6}$' }, { key: 'C', text: '$\\dfrac{3\\pi}{4}$' }, { key: 'D', text: '$\\dfrac{5\\pi}{3}$' }],
    answer: 'A',
    hint: 'Multiply $150^\\circ$ by $\\dfrac{\\pi}{180^\\circ}$ and reduce the fraction.',
    steps: ['$150^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{150\\pi}{180}$.', 'Reduce by $30$: $\\dfrac{150}{180}=\\dfrac56$.', 'The radian measure is $\\dfrac{5\\pi}{6}$.'],
    why: '$150^\\circ$ is $\\dfrac56$ of a straight angle $\\pi$, so it is $\\dfrac{5\\pi}{6}$ radians.',
    ruleIds: ['r4-02']
  });
  add(2, {
    sectionId: 's1', sectionName: s1, sourcePage: 2, chapter: 4, topic: 'Exact trigonometric values', difficulty: 'easy',
    text: 'What is the exact value of $\\cos210^\\circ$?',
    choices: [{ key: 'A', text: '$-\\dfrac12$' }, { key: 'B', text: '$\\dfrac{\\sqrt3}{2}$' }, { key: 'C', text: '$-\\dfrac{\\sqrt3}{2}$' }, { key: 'D', text: '$\\dfrac12$' }],
    answer: 'C',
    hint: '$210^\\circ=180^\\circ+30^\\circ$ lies in Quadrant III. Use the reference angle $30^\\circ$ and the sign of cosine in Quadrant III.',
    steps: ['$210^\\circ$ is in Quadrant III, where cosine is negative.', 'Reference angle $=210^\\circ-180^\\circ=30^\\circ$.', '$\\cos210^\\circ=-\\cos30^\\circ=-\\dfrac{\\sqrt3}{2}$.'],
    why: 'Cosine points left in Quadrant III, and the reference angle $30^\\circ$ has cosine $\\sqrt3/2$.',
    ruleIds: ['r4-04', 'r4-06']
  });
  add(3, {
    sectionId: 's1', sectionName: s1, sourcePage: 2, chapter: 4, topic: 'Right-triangle trigonometry', difficulty: 'medium',
    text: 'A ladder $13\\text{ m}$ long rests against a wall with its foot $5\\text{ m}$ from the wall. What is the sine of the angle between the ladder and the ground?',
    choices: [{ key: 'A', text: '$\\dfrac{5}{13}$' }, { key: 'B', text: '$\\dfrac{12}{13}$' }, { key: 'C', text: '$\\dfrac{5}{12}$' }, { key: 'D', text: '$\\dfrac{13}{12}$' }],
    answer: 'B',
    hint: 'The ladder is the hypotenuse. Find the vertical height by Pythagoras, then use $\\sin\\theta=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$.',
    steps: ['The ladder forms a right triangle with hypotenuse $13$ and horizontal leg $5$.', 'Vertical height $=\\sqrt{13^2-5^2}=\\sqrt{169-25}=\\sqrt{144}=12$ m.', 'The angle between ladder and ground has opposite side $12$ and hypotenuse $13$.', '$\\sin\\theta=\\dfrac{12}{13}$.'],
    why: 'The wall height is opposite the ground angle; it is $12$ m, not $5$ m, so sine is $12/13$.',
    ruleIds: ['r4-05', 'r4-06']
  });
  add(4, {
    sectionId: 's1', sectionName: s1, sourcePage: 2, chapter: 4, topic: 'Period of a sinusoid', difficulty: 'easy',
    text: 'What is the period of $y=3\\cos(5x)$?',
    choices: [{ key: 'A', text: '$5\\pi$' }, { key: 'B', text: '$\\dfrac{\\pi}{5}$' }, { key: 'C', text: '$2\\pi$' }, { key: 'D', text: '$\\dfrac{2\\pi}{5}$' }],
    answer: 'D',
    hint: 'For $y=A\\cos(Bx)$, the period is $\\dfrac{2\\pi}{|B|}$. Here $B=5$; the $3$ affects amplitude only.',
    steps: ['$y=3\\cos(5x)$ has $A=3$ and $B=5$.', 'Period $=\\dfrac{2\\pi}{|B|}=\\dfrac{2\\pi}{5}$.'],
    why: 'The coefficient $5$ compresses the usual $2\\pi$ cosine period by a factor of $5$, giving $2\\pi/5$.',
    ruleIds: ['r4-13']
  });
  add(5, {
    sectionId: 's1', sectionName: s1, sourcePage: 2, chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
    text: 'Simplify $\\dfrac{1-\\cos^2\\theta}{\\sin\\theta}$ where defined.',
    choices: [{ key: 'A', text: '$\\sin\\theta$' }, { key: 'B', text: '$\\cos\\theta$' }, { key: 'C', text: '$\\tan\\theta$' }, { key: 'D', text: '$\\csc\\theta$' }],
    answer: 'A',
    hint: 'Replace $1-\\cos^2\\theta$ using $\\sin^2\\theta+\\cos^2\\theta=1$, then cancel one factor of $\\sin\\theta$.',
    steps: ['$1-\\cos^2\\theta=\\sin^2\\theta$.', '$\\dfrac{1-\\cos^2\\theta}{\\sin\\theta}=\\dfrac{\\sin^2\\theta}{\\sin\\theta}$.', 'Cancel $\\sin\\theta$ (where $\\sin\\theta\\ne0$): the result is $\\sin\\theta$.'],
    why: 'The Pythagorean identity turns the numerator into $\\sin^2\\theta$, leaving $\\sin\\theta$ after cancellation.',
    ruleIds: ['r5-02', 'r5-01']
  });
  add(6, {
    sectionId: 's1', sectionName: s1, sourcePage: 2, chapter: 5, topic: 'Sum and difference identities', difficulty: 'medium',
    text: 'Find the exact value of $\\cos75^\\circ$.',
    choices: [{ key: 'A', text: '$\\dfrac{\\sqrt6+\\sqrt2}{4}$' }, { key: 'B', text: '$\\dfrac{\\sqrt6-\\sqrt2}{4}$' }, { key: 'C', text: '$\\dfrac{\\sqrt3}{2}$' }, { key: 'D', text: '$\\dfrac{\\sqrt6-\\sqrt2}{2}$' }],
    answer: 'B',
    hint: 'Write $75^\\circ=45^\\circ+30^\\circ$ and use $\\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B$.',
    steps: ['$\\cos75^\\circ=\\cos(45^\\circ+30^\\circ)$.', '$=\\cos45^\\circ\\cos30^\\circ-\\sin45^\\circ\\sin30^\\circ$.', '$=\\dfrac{\\sqrt2}{2}\\cdot\\dfrac{\\sqrt3}{2}-\\dfrac{\\sqrt2}{2}\\cdot\\dfrac12$.', '$=\\dfrac{\\sqrt6}{4}-\\dfrac{\\sqrt2}{4}=\\dfrac{\\sqrt6-\\sqrt2}{4}$.'],
    why: 'The cosine addition formula subtracts $\\sin45^\\circ\\sin30^\\circ$, producing the minus sign in the numerator.',
    ruleIds: ['r5-06', 'r4-06']
  });
  add(7, {
    sectionId: 's1', sectionName: s1, sourcePage: 3, chapter: 7, topic: 'Parabola vertex', difficulty: 'easy',
    text: 'Find the vertex of $(y+7)^2=20(x-2)$.',
    choices: [{ key: 'A', text: '$(-2,7)$' }, { key: 'B', text: '$(7,-2)$' }, { key: 'C', text: '$(2,-7)$' }, { key: 'D', text: '$(-7,2)$' }],
    answer: 'C',
    hint: 'Compare $(y+7)^2=20(x-2)$ with $(y-k)^2=4c(x-h)$; remember the sign reversal.',
    steps: ['Rewrite as $(y-(-7))^2=20(x-2)$.', 'Then $k=-7$ and $h=2$.', 'The vertex is $(h,k)=(2,-7)$.'],
    why: 'The expressions inside the parentheses equal zero at the vertex: $y=-7$ and $x=2$.',
    ruleIds: ['r7-01']
  });
  add(8, {
    sectionId: 's1', sectionName: s1, sourcePage: 3, chapter: 7, topic: 'Ellipse major axis', difficulty: 'easy',
    text: 'Find the major axis length of $\\dfrac{(x-2)^2}{49}+\\dfrac{(y+4)^2}{9}=1$.',
    choices: [{ key: 'A', text: '$7$' }, { key: 'B', text: '$6$' }, { key: 'C', text: '$9$' }, { key: 'D', text: '$14$' }],
    answer: 'D',
    hint: 'The larger denominator is $a^2=49$. The major axis length is $2a$, not $a$.',
    steps: ['$a^2=49\\Rightarrow a=7$.', 'Major axis length $=2a=2(7)=14$.'],
    why: 'The semi-major axis is $7$, so the full major axis is $14$.',
    ruleIds: ['r7-04']
  });
  add(9, {
    sectionId: 's1', sectionName: s1, sourcePage: 3, chapter: 7, topic: 'Circle radius', difficulty: 'easy',
    text: 'What is the radius of $(x-6)^2+(y+3)^2=81$?',
    choices: [{ key: 'A', text: '$9$' }, { key: 'B', text: '$81$' }, { key: 'C', text: '$18$' }, { key: 'D', text: '$6$' }],
    answer: 'A',
    hint: 'In $(x-h)^2+(y-k)^2=r^2$, the right side is $r^2$. What is $\\sqrt{81}$?',
    steps: ['The equation is in center-radius form with $r^2=81$.', '$r=\\sqrt{81}=9$.'],
    why: 'The radius is the square root of the right-hand side, $9$, not $81$.',
    ruleIds: ['r7-03']
  });
  add(10, {
    sectionId: 's1', sectionName: s1, sourcePage: 3, chapter: 7, topic: 'Classifying conics', difficulty: 'easy',
    text: 'Classify $4x^2-9y^2=36$.',
    choices: [{ key: 'A', text: 'Circle' }, { key: 'B', text: 'Hyperbola' }, { key: 'C', text: 'Ellipse' }, { key: 'D', text: 'Parabola' }],
    answer: 'B',
    hint: 'Divide by $36$ to get the standard form. The $x^2$ and $y^2$ terms have opposite signs.',
    steps: ['Divide both sides by $36$: $\\dfrac{4x^2}{36}-\\dfrac{9y^2}{36}=1$.', 'Simplify: $\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$.', 'This is the standard form of a hyperbola with $a^2=9$, $b^2=4$.'],
    why: 'Opposite signs on the squared terms (equivalently $B^2-4AC=0-4(4)(-9)=144>0$) identify a hyperbola.',
    ruleIds: ['r7-08', 'r7-06']
  });

  /* ───────── Section 2 · Complete the Sentence (Q11–18, pp. 3–4) ───────── */
  add(11, {
    sectionId: 's2', sectionName: s2, sourcePage: 3, chapter: 4, topic: 'Coterminal angles', difficulty: 'easy',
    text: 'Complete: the least positive coterminal angle of $765^\\circ$ is _____.',
    choices: [{ key: 'A', text: '$15^\\circ$' }, { key: 'B', text: '$30^\\circ$' }, { key: 'C', text: '$45^\\circ$' }, { key: 'D', text: '$90^\\circ$' }],
    answer: 'C',
    hint: 'Subtract $360^\\circ$ repeatedly until the angle lies between $0^\\circ$ and $360^\\circ$.',
    steps: ['$765^\\circ-360^\\circ=405^\\circ$.', '$405^\\circ-360^\\circ=45^\\circ$.', '$45^\\circ$ lies in $(0^\\circ,360^\\circ)$, so it is the least positive coterminal angle.'],
    why: 'Two full turns are $720^\\circ$; $765^\\circ-720^\\circ=45^\\circ$.',
    ruleIds: ['r4-03']
  });
  add(12, {
    sectionId: 's2', sectionName: s2, sourcePage: 3, chapter: 4, topic: 'Inverse trigonometric functions', difficulty: 'easy',
    text: 'Complete: $\\sin^{-1}\\left(\\dfrac12\\right)=$ _____ in degrees.',
    choices: [{ key: 'A', text: '$60^\\circ$' }, { key: 'B', text: '$150^\\circ$' }, { key: 'C', text: '$45^\\circ$' }, { key: 'D', text: '$30^\\circ$' }],
    answer: 'D',
    hint: 'The range of inverse sine is $[-90^\\circ,90^\\circ]$. Which angle in that range has sine $\\dfrac12$?',
    steps: ['We need $\\theta\\in[-90^\\circ,90^\\circ]$ with $\\sin\\theta=\\dfrac12$.', 'The principal value is $\\theta=30^\\circ$.', '($150^\\circ$ has the same sine but is not in the range of $\\sin^{-1}$.)'],
    why: 'Inverse sine returns the unique principal angle $30^\\circ$.',
    ruleIds: ['r4-14', 'r4-06']
  });
  add(13, {
    sectionId: 's2', sectionName: s2, sourcePage: 4, chapter: 4, topic: 'Arc length', difficulty: 'easy',
    text: 'Complete: a sector of radius $15\\text{ cm}$ and central angle $\\dfrac{2\\pi}{5}$ radians has arc length _____.',
    choices: [{ key: 'A', text: '$6\\pi\\text{ cm}$' }, { key: 'B', text: '$3\\pi\\text{ cm}$' }, { key: 'C', text: '$15\\pi\\text{ cm}$' }, { key: 'D', text: '$30\\pi\\text{ cm}$' }],
    answer: 'A',
    hint: 'The angle is already in radians, so use $s=r\\theta$ directly with $r=15$ and $\\theta=\\dfrac{2\\pi}{5}$.',
    steps: ['$s=r\\theta$.', '$s=15\\cdot\\dfrac{2\\pi}{5}$.', '$s=3\\cdot2\\pi=6\\pi$ cm.'],
    why: 'Multiplying radius $15$ by radian angle $2\\pi/5$ cancels a factor of $5$ and leaves $6\\pi$ cm.',
    ruleIds: ['r4-08']
  });
  add(14, {
    sectionId: 's2', sectionName: s2, sourcePage: 4, chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
    text: 'Complete: $\\sec^2\\theta-\\tan^2\\theta=$ _____.',
    choices: [{ key: 'A', text: '$0$' }, { key: 'B', text: '$1$' }, { key: 'C', text: '$\\cos^2\\theta$' }, { key: 'D', text: '$-1$' }],
    answer: 'B',
    hint: 'Rearrange the Pythagorean identity $1+\\tan^2\\theta=\\sec^2\\theta$.',
    steps: ['$1+\\tan^2\\theta=\\sec^2\\theta$.', 'Subtract $\\tan^2\\theta$ from both sides: $\\sec^2\\theta-\\tan^2\\theta=1$.'],
    why: 'This is the Pythagorean identity in rearranged form, valid wherever the functions are defined.',
    ruleIds: ['r5-02']
  });
  add(15, {
    sectionId: 's2', sectionName: s2, sourcePage: 4, chapter: 5, topic: 'Double-angle identities', difficulty: 'easy',
    text: 'Complete: $2\\sin22.5^\\circ\\cos22.5^\\circ=$ _____.',
    choices: [{ key: 'A', text: '$\\dfrac12$' }, { key: 'B', text: '$\\dfrac{\\sqrt3}{2}$' }, { key: 'C', text: '$\\dfrac{\\sqrt2}{2}$' }, { key: 'D', text: '$1$' }],
    answer: 'C',
    hint: 'Use $2\\sin\\theta\\cos\\theta=\\sin2\\theta$; here $\\theta=22.5^\\circ$, so what is $2\\theta$?',
    steps: ['$2\\sin22.5^\\circ\\cos22.5^\\circ=\\sin(2\\cdot22.5^\\circ)$.', '$=\\sin45^\\circ=\\dfrac{\\sqrt2}{2}$.'],
    why: 'The product is the double-angle sine of $45^\\circ$, which equals $\\sqrt2/2$.',
    ruleIds: ['r5-07', 'r4-06']
  });
  add(16, {
    sectionId: 's2', sectionName: s2, sourcePage: 4, chapter: 7, topic: 'Parabola direction', difficulty: 'easy',
    text: 'Complete: the parabola $(x-4)^2=-24(y+1)$ opens _____.',
    choices: [{ key: 'A', text: 'Right' }, { key: 'B', text: 'Left' }, { key: 'C', text: 'Up' }, { key: 'D', text: 'Down' }],
    answer: 'D',
    hint: 'The squared variable is $x$, so the parabola is vertical. The coefficient $4c=-24$ is negative.',
    steps: ['$(x-4)^2=-24(y+1)$ has the form $(x-h)^2=4c(y-k)$.', 'Here $4c=-24<0$, so $c<0$.', 'A vertical parabola with negative $4c$ opens downward.'],
    why: 'The negative coefficient on the linear $y$-term makes the parabola open toward negative $y$, i.e. down.',
    ruleIds: ['r7-01']
  });
  add(17, {
    sectionId: 's2', sectionName: s2, sourcePage: 4, chapter: 7, topic: 'Ellipse foci', difficulty: 'medium',
    text: 'Complete: the distance between the foci of $\\dfrac{x^2}{64}+\\dfrac{y^2}{28}=1$ is _____.',
    choices: [{ key: 'A', text: '$12$' }, { key: 'B', text: '$6$' }, { key: 'C', text: '$16$' }, { key: 'D', text: '$8$' }],
    answer: 'A',
    hint: 'Use $c^2=a^2-b^2=64-28$. The distance between the foci is $2c$, not $c$.',
    steps: ['$a^2=64$ and $b^2=28$.', '$c^2=64-28=36\\Rightarrow c=6$.', 'Distance between the foci $=2c=12$.'],
    why: 'Each focus is $6$ units from the center, so the two foci are $12$ units apart.',
    ruleIds: ['r7-05']
  });
  add(18, {
    sectionId: 's2', sectionName: s2, sourcePage: 4, chapter: 7, topic: 'Hyperbola conjugate axis', difficulty: 'medium',
    text: 'Complete: the conjugate axis length of $\\dfrac{(y-1)^2}{49}-\\dfrac{(x+4)^2}{36}=1$ is _____.',
    choices: [{ key: 'A', text: '$7$' }, { key: 'B', text: '$12$' }, { key: 'C', text: '$14$' }, { key: 'D', text: '$6$' }],
    answer: 'B',
    hint: 'The positive $y$-term gives a vertical transverse axis. The conjugate axis uses $b^2=36$, and its length is $2b$.',
    steps: ['The positive term is $(y-1)^2/49$, so $a^2=49$ and the transverse axis is vertical.', 'The negative term gives $b^2=36\\Rightarrow b=6$.', 'Conjugate axis length $=2b=12$.'],
    why: 'The conjugate axis joins the co-vertices, $b=6$ units on either side of the center, so its length is $12$.',
    ruleIds: ['r7-06']
  });

  /* ───────── Section 3 · True / False (Q19–24, p. 5) ───────── */
  add(19, {
    sectionId: 's3', sectionName: s3, type: 'tf', sourcePage: 5, chapter: 4, topic: 'Reference angles', difficulty: 'easy',
    text: 'The reference angle of $225^\\circ$ is $45^\\circ$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'T',
    hint: '$225^\\circ$ is in Quadrant III. For Quadrant III the reference angle is $\\theta-180^\\circ$.',
    steps: ['$225^\\circ$ lies in Quadrant III.', 'Reference angle $=225^\\circ-180^\\circ=45^\\circ$.', 'The statement is true.'],
    why: 'The terminal side is $45^\\circ$ past the negative $x$-axis, so the reference angle is $45^\\circ$.',
    ruleIds: ['r4-04']
  });
  add(20, {
    sectionId: 's3', sectionName: s3, type: 'tf', sourcePage: 5, chapter: 4, topic: 'Signs by quadrant', difficulty: 'medium',
    text: 'If $\\cos\\theta<0$ and $\\tan\\theta>0$, then $\\theta$ is in Quadrant II.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'F',
    hint: 'List the quadrants where cosine is negative, then the quadrants where tangent is positive. Which quadrant satisfies both?',
    steps: ['$\\cos\\theta<0$ in Quadrants II and III.', '$\\tan\\theta>0$ in Quadrants I and III.', 'Both conditions hold only in Quadrant III, not Quadrant II.', 'The statement is false.'],
    why: 'In Quadrant II cosine is negative but tangent is negative too. The stated signs describe Quadrant III.',
    ruleIds: ['r4-01']
  });
  add(21, {
    sectionId: 's3', sectionName: s3, type: 'tf', sourcePage: 5, chapter: 5, topic: 'Pythagorean identities', difficulty: 'easy',
    text: '$\\sin^2\\theta+\\cos^2\\theta=1$ for all real $\\theta$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'T',
    hint: 'This is the fundamental Pythagorean identity. Recall the unit-circle proof.',
    steps: ['On the unit circle, $(\\cos\\theta,\\sin\\theta)$ lies on $x^2+y^2=1$.', 'Therefore $\\cos^2\\theta+\\sin^2\\theta=1$ for every real $\\theta$.', 'The statement is true.'],
    why: 'The identity holds for every real angle because sine and cosine are the coordinates of a point on the unit circle.',
    ruleIds: ['r5-02']
  });
  add(22, {
    sectionId: 's3', sectionName: s3, type: 'tf', sourcePage: 5, chapter: 4, topic: 'Amplitude', difficulty: 'easy',
    text: 'The function $y=5\\sin(2x)$ has amplitude $2$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'F',
    hint: 'For $y=A\\sin(Bx)$, the amplitude is $|A|$ and the period is $2\\pi/|B|$. Which number is $A$ here?',
    steps: ['In $y=5\\sin(2x)$, $A=5$ and $B=2$.', 'Amplitude $=|A|=5$, while $2$ affects the period.', 'The statement is false; the amplitude is $5$.'],
    why: 'The coefficient in front of sine is $5$, so the amplitude is $5$, not $2$.',
    ruleIds: ['r4-13']
  });
  add(23, {
    sectionId: 's3', sectionName: s3, type: 'tf', sourcePage: 5, chapter: 7, topic: 'Parabola direction', difficulty: 'easy',
    text: 'The equation $(y-2)^2=12(x+4)$ represents a parabola opening to the right.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'T',
    hint: 'The squared variable is $y$, so the parabola is horizontal. The sign of $4c=12$ tells you whether it opens right or left.',
    steps: ['$(y-2)^2=12(x+4)$ has the form $(y-k)^2=4c(x-h)$.', 'Here $4c=12>0$, so $c=3>0$.', 'A horizontal parabola with positive $4c$ opens to the right.', 'The statement is true.'],
    why: 'The $y^2$ form makes the axis horizontal, and the positive coefficient $12$ points the opening toward positive $x$, i.e. right.',
    ruleIds: ['r7-01']
  });
  add(24, {
    sectionId: 's3', sectionName: s3, type: 'tf', sourcePage: 5, chapter: 7, topic: 'Ellipse eccentricity', difficulty: 'easy',
    text: 'The eccentricity of an ellipse is always greater than $1$.',
    choices: [{ key: 'T', text: 'True' }, { key: 'F', text: 'False' }],
    answer: 'F',
    hint: 'For an ellipse, $e=c/a$ and $c^2=a^2-b^2$ with $a>b$. Is $c$ bigger or smaller than $a$?',
    steps: ['For an ellipse, $a>b>0$ and $c^2=a^2-b^2$.', 'Thus $0\\le c<a$, so $0\\le e=\\dfrac ca<1$.', 'Eccentricity greater than $1$ is a property of a hyperbola, not an ellipse.', 'The statement is false.'],
    why: 'An ellipse has eccentricity between $0$ and $1$; only a hyperbola has eccentricity greater than $1$.',
    ruleIds: ['r7-05', 'r7-07']
  });

  /* ───────── Section 4 · Open-Ended Problems (Q25–32, pp. 6–7; multiple choice as printed) ───────── */
  add(25, {
    sectionId: 's4', sectionName: s4, sourcePage: 6, chapter: 4, topic: 'Angle of elevation', difficulty: 'easy',
    text: 'A tower is $90\\text{ m}$ horizontally from an observer. The angle of elevation to its top is $30^\\circ$. Find its height.',
    choices: [{ key: 'A', text: '$45\\text{ m}$' }, { key: 'B', text: '$90\\sqrt3\\text{ m}$' }, { key: 'C', text: '$30\\sqrt3\\text{ m}$' }, { key: 'D', text: '$60\\text{ m}$' }],
    answer: 'C',
    hint: 'The horizontal distance $90$ m is adjacent to the $30^\\circ$ angle; the tower height is opposite. Use tangent.',
    steps: ['$\\tan30^\\circ=\\dfrac{h}{90}$.', '$h=90\\tan30^\\circ=90\\cdot\\dfrac{1}{\\sqrt3}$.', '$h=\\dfrac{90}{\\sqrt3}=\\dfrac{90\\sqrt3}{3}=30\\sqrt3$ m.'],
    why: 'Tangent of the elevation angle is height over horizontal distance, so $h=90\\tan30^\\circ=30\\sqrt3$ m.',
    ruleIds: ['r4-12', 'r4-06']
  });
  add(26, {
    sectionId: 's4', sectionName: s4, sourcePage: 6, chapter: 4, topic: 'Area of a triangle', difficulty: 'easy',
    text: 'In triangle $ABC$, $b=10\\text{ cm}$, $c=14\\text{ cm}$ and $\\angle A=30^\\circ$. Find the area.',
    choices: [{ key: 'A', text: '$70\\text{ cm}^2$' }, { key: 'B', text: '$35\\text{ cm}^2$' }, { key: 'C', text: '$140\\text{ cm}^2$' }, { key: 'D', text: '$25\\text{ cm}^2$' }],
    answer: 'B',
    hint: 'Sides $b$ and $c$ include angle $A$. Use $K=\\frac12 bc\\sin A$.',
    steps: ['$K=\\dfrac12 bc\\sin A$.', '$K=\\dfrac12(10)(14)\\sin30^\\circ=70\\left(\\dfrac12\\right)$.', '$K=35\\text{ cm}^2$.'],
    why: 'Half of $10\\cdot14=140$ is $70$, and multiplying by $\\sin30^\\circ=1/2$ gives $35$ cm².',
    ruleIds: ['r4-11']
  });
  add(27, {
    sectionId: 's4', sectionName: s4, sourcePage: 6, chapter: 5, topic: 'Solving trigonometric equations', difficulty: 'medium',
    text: 'Solve $4\\sin x-2=0$ on $[0,2\\pi)$.',
    choices: [{ key: 'A', text: '$\\dfrac{\\pi}{6}$ and $\\dfrac{5\\pi}{6}$' }, { key: 'B', text: '$\\dfrac{\\pi}{3}$ and $\\dfrac{2\\pi}{3}$' }, { key: 'C', text: '$\\dfrac{\\pi}{2}$ only' }, { key: 'D', text: '$\\dfrac{7\\pi}{6}$ and $\\dfrac{11\\pi}{6}$' }],
    answer: 'A',
    hint: 'Isolate $\\sin x$ first. Sine is positive in Quadrants I and II, so look for two solutions with reference angle $\\dfrac{\\pi}{6}$.',
    steps: ['$4\\sin x-2=0\\Rightarrow4\\sin x=2\\Rightarrow\\sin x=\\dfrac12$.', 'Reference angle: $\\sin^{-1}\\left(\\dfrac12\\right)=\\dfrac{\\pi}{6}$.', 'Sine is positive in Quadrants I and II: $x=\\dfrac{\\pi}{6}$ or $x=\\pi-\\dfrac{\\pi}{6}=\\dfrac{5\\pi}{6}$.', 'Both lie in $[0,2\\pi)$, so the solutions are $\\dfrac{\\pi}{6}$ and $\\dfrac{5\\pi}{6}$.'],
    why: 'The equation becomes $\\sin x=1/2$, which has two solutions on one full turn: $\\pi/6$ and $5\\pi/6$.',
    ruleIds: ['r5-10', 'r4-06']
  });
  add(28, {
    sectionId: 's4', sectionName: s4, sourcePage: 6, chapter: 5, topic: 'Double-angle identities', difficulty: 'medium',
    text: 'If $\\sin\\theta=\\dfrac{5}{13}$ and $\\theta$ is acute, find $\\sin2\\theta$, $\\cos2\\theta$, and $\\tan2\\theta$, respectively.',
    choices: [
      { key: 'A', text: '$\\dfrac{120}{169},\\ -\\dfrac{119}{169},\\ -\\dfrac{120}{119}$' },
      { key: 'B', text: '$\\dfrac{119}{169},\\ \\dfrac{120}{169},\\ \\dfrac{119}{120}$' },
      { key: 'C', text: '$\\dfrac{60}{169},\\ \\dfrac{119}{169},\\ \\dfrac{60}{119}$' },
      { key: 'D', text: '$\\dfrac{120}{169},\\ \\dfrac{119}{169},\\ \\dfrac{120}{119}$' }
    ],
    answer: 'D',
    hint: 'Use the 5–12–13 triangle to get $\\cos\\theta=\\dfrac{12}{13}$. Then $\\sin2\\theta=2\\sin\\theta\\cos\\theta$ and $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$.',
    steps: ['$\\theta$ acute and $\\sin\\theta=\\dfrac5{13}$ give $\\cos\\theta=\\dfrac{12}{13}$.', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\dfrac5{13}\\cdot\\dfrac{12}{13}=\\dfrac{120}{169}$.', '$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=\\dfrac{144}{169}-\\dfrac{25}{169}=\\dfrac{119}{169}$.', '$\\tan2\\theta=\\dfrac{\\sin2\\theta}{\\cos2\\theta}=\\dfrac{120/169}{119/169}=\\dfrac{120}{119}$.', 'The triple is $\\dfrac{120}{169},\\dfrac{119}{169},\\dfrac{120}{119}$ (option D).'],
    why: 'With $\\sin\\theta=5/13$ and $\\cos\\theta=12/13$, the double-angle identities give $120/169$, $119/169$, and $120/119$. Since $\\theta$ is about $22.6^\\circ$, $2\\theta$ lies in Quadrant I, so all three values are positive.',
    ruleIds: ['r5-07', 'r5-02']
  });
  add(29, {
    sectionId: 's4', sectionName: s4, sourcePage: 6, chapter: 5, topic: 'Product-to-sum identities', difficulty: 'medium',
    text: 'Rewrite $\\cos9\\theta\\cos3\\theta$ as a sum or difference.',
    choices: [
      { key: 'A', text: '$\\cos12\\theta+\\cos6\\theta$' },
      { key: 'B', text: '$\\dfrac{\\cos12\\theta+\\cos6\\theta}{2}$' },
      { key: 'C', text: '$\\dfrac{\\cos12\\theta-\\cos6\\theta}{2}$' },
      { key: 'D', text: '$\\dfrac{\\sin12\\theta+\\sin6\\theta}{2}$' }
    ],
    answer: 'B',
    hint: 'Use $\\cos A\\cos B=\\dfrac12[\\cos(A+B)+\\cos(A-B)]$ with $A=9\\theta$ and $B=3\\theta$.',
    steps: ['$\\cos A\\cos B=\\dfrac12[\\cos(A+B)+\\cos(A-B)]$.', 'With $A=9\\theta$ and $B=3\\theta$: $A+B=12\\theta$ and $A-B=6\\theta$.', '$\\cos9\\theta\\cos3\\theta=\\dfrac12[\\cos12\\theta+\\cos6\\theta]$.'],
    why: 'The product of two cosines gives half the sum of two cosines; the factor $1/2$ and the plus sign are both required.',
    ruleIds: ['r5-09']
  });
  add(30, {
    sectionId: 's4', sectionName: s4, sourcePage: 7, chapter: 7, topic: 'Equation of a parabola', difficulty: 'medium',
    text: 'Find the equation of a parabola with vertex $(-2,3)$ and focus $(-2,7)$.',
    choices: [
      { key: 'A', text: '$(y-3)^2=16(x+2)$' },
      { key: 'B', text: '$(x+2)^2=-16(y-3)$' },
      { key: 'C', text: '$(x+2)^2=16(y-3)$' },
      { key: 'D', text: '$(x-2)^2=4(y+3)$' }
    ],
    answer: 'C',
    hint: 'Vertex $(-2,3)$ and focus $(-2,7)$ share the same $x$-coordinate, so the parabola is vertical and opens up. The signed distance $c$ is $7-3$.',
    steps: ['The axis is vertical because both points have $x=-2$.', 'The focus is above the vertex, so the parabola opens upward and $c=7-3=4>0$.', 'Use $(x-h)^2=4c(y-k)$ with $(h,k)=(-2,3)$ and $c=4$.', '$(x+2)^2=16(y-3)$.'],
    why: 'The focus lies $4$ units above the vertex, so $4c=16$ and the vertical parabola opens upward.',
    ruleIds: ['r7-01', 'r7-02']
  });
  add(31, {
    sectionId: 's4', sectionName: s4, sourcePage: 7, chapter: 7, topic: 'Ellipse eccentricity', difficulty: 'medium',
    text: 'Find the eccentricity of $\\dfrac{(x+4)^2}{100}+\\dfrac{(y-1)^2}{36}=1$.',
    choices: [{ key: 'A', text: '$0.8$' }, { key: 'B', text: '$0.6$' }, { key: 'C', text: '$0.4$' }, { key: 'D', text: '$1.25$' }],
    answer: 'A',
    hint: 'For an ellipse, $a$ is the square root of the larger denominator, $c^2=a^2-b^2$, and $e=c/a$.',
    steps: ['$a^2=100\\Rightarrow a=10$; $b^2=36\\Rightarrow b=6$.', '$c^2=100-36=64\\Rightarrow c=8$.', '$e=\\dfrac ca=\\dfrac8{10}=0.8$.'],
    why: 'The focal distance is $8$ and the semi-major axis is $10$, so the eccentricity is $0.8$.',
    ruleIds: ['r7-05']
  });
  add(32, {
    sectionId: 's4', sectionName: s4, sourcePage: 7, chapter: 7, topic: 'Hyperbola asymptotes', difficulty: 'medium',
    text: 'Find the asymptotes of $\\dfrac{(x-2)^2}{36}-\\dfrac{(y+1)^2}{16}=1$.',
    choices: [
      { key: 'A', text: '$y+1=\\pm\\dfrac32(x-2)$' },
      { key: 'B', text: '$y-1=\\pm\\dfrac23(x+2)$' },
      { key: 'C', text: '$y+1=\\pm\\dfrac43(x-2)$' },
      { key: 'D', text: '$y+1=\\pm\\dfrac23(x-2)$' }
    ],
    answer: 'D',
    hint: 'The hyperbola is horizontal with center $(2,-1)$, $a^2=36$, $b^2=16$. For a horizontal transverse axis the asymptotes have slope $\\pm b/a$.',
    steps: ['Center $(h,k)=(2,-1)$.', '$a^2=36\\Rightarrow a=6$; $b^2=16\\Rightarrow b=4$.', 'For a horizontal transverse axis: $y-k=\\pm\\dfrac ba(x-h)$.', '$y+1=\\pm\\dfrac46(x-2)=\\pm\\dfrac23(x-2)$ (option D).'],
    why: 'The slopes are $\\pm b/a=\\pm4/6=\\pm2/3$ through $(2,-1)$; option C incorrectly uses $b/a=4/3$ as if $a$ were $3$.',
    ruleIds: ['r7-06']
  });

  window.APP_DATA.finalModel1 = {
    id: 'm1', type: 'exam', model: 1, title: 'Final Exam — Model 1', shortTitle: 'Model 1',
    subtitle: "Teacher's Original Final Exam", label: "Teacher's original final exam",
    description: 'Reconstructed faithfully from finalteacher.pdf: all 32 questions, original order and choices, four sections, 1 mark each.',
    sourceFile: 'final-model1/finalteacher.pdf', sourcePages: 'pp. 1–7', sourceLabel: "finalteacher.pdf · Teacher's original",
    pages: 'pp. 1–7', durationMin: 60, totalMarks: 32,
    answerKeySource: 'finalteacher.pdf contains no answer key. Every key, hint and solution was independently worked and verified for this study platform.',
    downloadName: 'final-exam-model-1-teacher-original',
    coverNote: 'Source cover wording: “Final Test Mode — Chapters 4, 5 & 6 · 32 questions”. The Chapter 7 conic content is preserved; “Chapter 6” is the source PDF’s own label.',
    originalInstructions: [
      'This paper contains 32 questions in four sections. Each question is worth 1 mark.',
      'Choose the best answer for each question. For True / False questions, mark T for True or F for False.',
      'For Open-Ended Problems, choose the best complete answer from the given choices.',
      'Record your answers on the answer sheet below, or circle your chosen option in the question paper.'
    ],
    instructions: [
      '32 questions · 4 sections · 1 mark per question · 60-minute practice window.',
      'Choose the best answer for each question. True / False questions use True or False.',
      'Open-Ended Problems keep the teacher’s original multiple-choice format.',
      'Answers and solutions are hidden until you submit the exam.'
    ],
    sections: [
      { id: 's1', label: 'Section 1', title: 'Multiple Choice', range: 'Questions 1–10', count: 10, instruction: 'Choose the best answer.' },
      { id: 's2', label: 'Section 2', title: 'Complete the Sentence', range: 'Questions 11–18', count: 8, instruction: 'Choose the option that correctly completes each statement.' },
      { id: 's3', label: 'Section 3', title: 'True / False', range: 'Questions 19–24', count: 6, instruction: 'Decide whether each statement is true or false.' },
      { id: 's4', label: 'Section 4', title: 'Open-Ended Problems', range: 'Questions 25–32', count: 8, instruction: 'Choose the best complete answer.' }
    ],
    questions: qs
  };
})();
