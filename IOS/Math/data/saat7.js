/* SAAT — Chapter 7 Conic Sections.
 * Source: saat/Chapter7 Conic.pdf (scanned book pages 83–88).
 * Questions: pp. 1, 3, 5. Printed answers and solutions: pp. 2, 4, 6.
 * 28 questions total (9 Parabola + 10 Ellipses and Circles + 9 Hyperbola/Classification).
 */
(function () {
  window.APP_DATA = window.APP_DATA || {};

  var s7 = {
    id: 's7',
    type: 'saat',
    title: 'Chapter 7 SAAT',
    subtitle: 'Conic Sections · Sections 12–14',
    chapters: [7],
    chapterLabel: 'Chapter 7',
    sourceFile: 'saat/Chapter7 Conic.pdf',
    sourceLabel: 'Chapter7 Conic.pdf',
    pages: 'pp. 1–6 (SAAT book pp. 83–88)',
    answerKeySource: 'Printed answer key and worked solutions in the SAAT PDF (pp. 2, 4, 6).',
    downloadName: 'saat-chapter-7-conic',
    sections: [
      { id: 'p1', label: 'Section 12', title: 'Parabola', pages: [1, 2], bookPages: '83–84' },
      { id: 'p2', label: 'Section 13', title: 'Ellipses and Circles', pages: [3, 4], bookPages: '85–86' },
      { id: 'p3', label: 'Section 14', title: 'Hyperbola and Classifications of Conic Sections', pages: [5, 6], bookPages: '87–88' }
    ],
    questions: []
  };

  function add(q) {
    q.collectionId = 's7';
    q.type = 'mcq';
    q.sourceFile = 'saat/Chapter7 Conic.pdf';
    q.chapter = 7;
    s7.questions.push(q);
  }

  /* ───────── Section 12 · Parabola (p. 1 → p. 2) ───────── */
  add({
    id: 's7-01', sectionId: 'p1', sourceNo: '1', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola direction', difficulty: 'easy',
    text: 'The parabola whose equation is $x^2=8(y-4)$ is opened to:',
    choices: [{ key: 'A', text: 'right' }, { key: 'B', text: 'left' }, { key: 'C', text: 'down' }, { key: 'D', text: 'up' }],
    answer: 'D',
    hint: 'The squared variable is $x$, so the axis is vertical. Determine the sign of $4c$ in $(x-h)^2=4c(y-k)$.',
    steps: [
      'Write $x^2=8(y-4)$ in the form $(x-h)^2=4c(y-k)$.',
      'The squared variable is $x$, so the parabola is vertical.',
      'Here $4c=8>0$, so $c=2>0$ and the parabola opens upward.'
    ],
    why: 'A vertical parabola with positive $4c$ opens toward the positive $y$-direction, i.e. up.',
    ruleIds: ['r7-01']
  });
  add({
    id: 's7-02', sectionId: 'p1', sourceNo: '2', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola anatomy', difficulty: 'easy',
    text: 'The curve of the parabola and its axis of symmetry are intersecting at:',
    choices: [{ key: 'A', text: 'focus.' }, { key: 'B', text: 'vertex.' }, { key: 'C', text: 'directrix.' }, { key: 'D', text: 'not intersecting.' }],
    answer: 'B',
    hint: 'Which point of a parabola lies on its axis of symmetry and on the curve itself?',
    steps: [
      'The axis of symmetry passes through the vertex and the focus.',
      'The focus is inside the parabola, not on the curve.',
      'The curve meets its axis at the turning point, the vertex.'
    ],
    why: 'By definition, the vertex of a parabola is the point where it crosses its axis of symmetry.',
    ruleIds: ['r7-02']
  });
  add({
    id: 's7-03', sectionId: 'p1', sourceNo: '3', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola focus distance', difficulty: 'easy',
    text: 'The distance between the vertex and the focus of the parabola whose equation is $(y-3)^2=8(x+4)$ equals:',
    choices: [{ key: 'A', text: '2 units' }, { key: 'B', text: '3 units' }, { key: 'C', text: '4 units' }, { key: 'D', text: '8 units' }],
    answer: 'A',
    hint: 'For $(y-k)^2=4c(x-h)$, the distance from vertex to focus is $|c|$, not $|4c|$.',
    steps: [
      'The equation has the form $(y-k)^2=4c(x-h)$.',
      'Here $4c=8$, so $c=2$.',
      'The distance between vertex and focus is $|c|=2$ units.'
    ],
    why: 'The coefficient $8$ is $4c$; dividing by $4$ gives the vertex–focus distance $2$.',
    ruleIds: ['r7-01', 'r7-02']
  });
  add({
    id: 's7-04', sectionId: 'p1', sourceNo: '4', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola vertex', difficulty: 'easy',
    text: 'The vertex of the parabola whose equation is $(y-5)^2=12(x+3)$ is:',
    choices: [{ key: 'A', text: '$(-5,3)$' }, { key: 'B', text: '$(5,-3)$' }, { key: 'C', text: '$(-3,5)$' }, { key: 'D', text: '$(3,-5)$' }],
    answer: 'C',
    hint: 'Compare $(y-5)^2=12(x+3)$ with $(y-k)^2=4c(x-h)$ and solve for $h$ and $k$.',
    steps: [
      'Rewrite the equation as $(y-5)^2=12(x-(-3))$.',
      'Compare with $(y-k)^2=4c(x-h)$: $k=5$ and $h=-3$.',
      'The vertex is $(h,k)=(-3,5)$.'
    ],
    why: 'The signs inside the parentheses are opposite to the coordinates of the vertex.',
    ruleIds: ['r7-01']
  });
  add({
    id: 's7-05', sectionId: 'p1', sourceNo: '5', sourcePage: 1, solutionPage: 2,
    topic: 'Latus rectum', difficulty: 'easy',
    text: 'Find the length of the latus rectum for the parabola whose equation is $(x-1)^2=10(y+7)$.',
    choices: [{ key: 'A', text: '4' }, { key: 'B', text: '5' }, { key: 'C', text: '6' }, { key: 'D', text: '10' }],
    answer: 'D',
    hint: 'The latus rectum length is $|4c|$, which is the magnitude of the coefficient of the linear term.',
    steps: [
      'The equation is in the form $(x-h)^2=4c(y-k)$.',
      'Here $4c=10$, so $|4c|=10$.',
      'The length of the latus rectum is $10$.'
    ],
    why: 'For a parabola, the latus rectum has length $|4c|$; the coefficient is already $4c=10$.',
    ruleIds: ['r7-01', 'r7-02']
  });
  add({
    id: 's7-06', sectionId: 'p1', sourceNo: '6', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola axis of symmetry', difficulty: 'easy',
    text: 'In the parabola $(y+2)^2=-16(x-5)$, the equation of the axis of symmetry is:',
    choices: [{ key: 'A', text: '$y=-2$' }, { key: 'B', text: '$y=2$' }, { key: 'C', text: '$x=5$' }, { key: 'D', text: '$x=-5$' }],
    answer: 'A',
    hint: 'Since $y$ is squared, the parabola is horizontal. Its axis of symmetry is the horizontal line through the vertex.',
    steps: [
      'The squared variable is $y$, so the parabola is horizontal.',
      'Compare with $(y-k)^2=4c(x-h)$: the vertex is $(5,-2)$.',
      'The axis of symmetry of a horizontal parabola is $y=k$, so $y=-2$.'
    ],
    why: 'A horizontal parabola is symmetric about the horizontal line through its vertex.',
    ruleIds: ['r7-02']
  });
  add({
    id: 's7-07', sectionId: 'p1', sourceNo: '7', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola directrix', difficulty: 'medium',
    text: 'In the parabola $(y+5)^2=-12(x-2)$, the equation of the directrix is:',
    choices: [{ key: 'A', text: '$x=-5$' }, { key: 'B', text: '$x=5$' }, { key: 'C', text: '$y=2$' }, { key: 'D', text: '$y=-2$' }],
    answer: 'B',
    hint: 'Find $c$ from $4c=-12$ and the vertex $(2,-5)$. For a horizontal parabola, the directrix is $x=h-c$.',
    steps: [
      'Compare with $(y-k)^2=4c(x-h)$: $h=2$, $k=-5$, and $4c=-12$, so $c=-3$.',
      'The parabola opens left because $c<0$.',
      'Directrix: $x=h-c=2-(-3)=5$.'
    ],
    why: 'The focus is $(h+c,k)=(-1,-5)$ and the directrix is $3$ units on the other side of the vertex, at $x=5$.',
    ruleIds: ['r7-02']
  });
  add({
    id: 's7-08', sectionId: 'p1', sourceNo: '8', sourcePage: 1, solutionPage: 2,
    topic: 'Equation of a parabola', difficulty: 'medium',
    text: 'Find the equation of the parabola whose vertex is $(1,-4)$ and its focus is $(3,-4)$?',
    choices: [
      { key: 'A', text: '$(x-1)^2=-4(y-4)$' },
      { key: 'B', text: '$(x-1)^2=8(y+4)$' },
      { key: 'C', text: '$(y-4)^2=-6(x-3)$' },
      { key: 'D', text: '$(y+4)^2=8(x-1)$' }
    ],
    answer: 'D',
    hint: 'The focus $(3,-4)$ and vertex $(1,-4)$ have the same $y$-coordinate, so the axis is horizontal. Find the signed distance $c$ from vertex to focus.',
    steps: [
      'Vertex $(1,-4)$ and focus $(3,-4)$ lie on the same horizontal line, so the parabola opens right.',
      'The distance from vertex to focus is $c=3-1=2>0$.',
      'For a horizontal parabola use $(y-k)^2=4c(x-h)$ with $h=1$, $k=-4$.',
      '$(y+4)^2=4(2)(x-1)=8(x-1)$.'
    ],
    why: 'The axis is horizontal, $c=2$, and $(h,k)=(1,-4)$, which gives option D.',
    ruleIds: ['r7-01', 'r7-02']
  });
  add({
    id: 's7-09', sectionId: 'p1', sourceNo: '9', sourcePage: 1, solutionPage: 2,
    topic: 'Parabola direction', difficulty: 'easy',
    text: 'Determine the direction of opening of the parabola curve whose equation is $y^2=-8(x-6)$.',
    choices: [{ key: 'A', text: 'Down.' }, { key: 'B', text: 'Up.' }, { key: 'C', text: 'Left.' }, { key: 'D', text: 'Right.' }],
    answer: 'C',
    hint: 'The squared variable is $y$, so the axis is horizontal. The coefficient $4c=-8$ is negative.',
    steps: [
      'The equation has the form $(y-k)^2=4c(x-h)$.',
      'The squared variable is $y$, so the parabola is horizontal.',
      'Here $4c=-8<0$, so $c<0$ and the parabola opens to the left.'
    ],
    why: 'A negative coefficient on the linear $x$-term in a $y^2$ parabola makes it open left.',
    ruleIds: ['r7-01']
  });

  /* ───────── Section 13 · Ellipses and Circles (p. 3 → p. 4) ───────── */
  add({
    id: 's7-10', sectionId: 'p2', sourceNo: '1', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse major axis', difficulty: 'easy',
    text: 'Find the length of the major axis of the ellipse whose equation is $\\dfrac{(x+3)^2}{16}+\\dfrac{(y-1)^2}{4}=1$.',
    choices: [{ key: 'A', text: '4 units.' }, { key: 'B', text: '8 units.' }, { key: 'C', text: '12 units.' }, { key: 'D', text: '16 units.' }],
    answer: 'B',
    hint: 'The larger denominator is $a^2=16$. The major axis length is $2a$, not $a$ or $a^2$.',
    steps: [
      'The larger denominator is $16$, so $a^2=16$ and $a=4$.',
      'The major axis has length $2a$.',
      '$2a=2(4)=8$ units.'
    ],
    why: 'The semi-major axis is $4$; the full major axis is twice that, $8$.',
    ruleIds: ['r7-04']
  });
  add({
    id: 's7-11', sectionId: 'p2', sourceNo: '2', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse minor axis', difficulty: 'easy',
    text: 'Find the length of the minor axis of the ellipse whose equation is $\\dfrac{(x+1)^2}{9}+\\dfrac{(y+3)^2}{36}=1$.',
    choices: [{ key: 'A', text: '18 units.' }, { key: 'B', text: '9 units.' }, { key: 'C', text: '6 units.' }, { key: 'D', text: '3 units.' }],
    answer: 'C',
    hint: 'The larger denominator $36$ belongs to $a^2$; the smaller denominator $9$ gives $b^2$. The minor axis length is $2b$.',
    steps: [
      'Since $36>9$, $a^2=36$ and $b^2=9$.',
      'Thus $b=3$.',
      'The minor axis has length $2b=2(3)=6$ units.'
    ],
    why: 'The minor axis is twice the semi-minor axis $b=\\sqrt9=3$, so its length is $6$.',
    ruleIds: ['r7-04']
  });
  add({
    id: 's7-12', sectionId: 'p2', sourceNo: '3', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse major axis line', difficulty: 'easy',
    text: 'For the ellipse $\\dfrac{(x-3)^2}{4}+\\dfrac{(y+2)^2}{16}=1$, the equation of the major axis is:',
    choices: [{ key: 'A', text: '$x=3$' }, { key: 'B', text: '$x=-3$' }, { key: 'C', text: '$y=4$' }, { key: 'D', text: '$y=-2$' }],
    answer: 'A',
    hint: 'The larger denominator is under the $y$-term, so the major axis is vertical. Which vertical line passes through the center?',
    steps: [
      'The larger denominator is $16$ under $(y+2)^2$, so the major axis is vertical.',
      'The center is $(h,k)=(3,-2)$.',
      'A vertical line through the center has equation $x=h=3$.'
    ],
    why: 'A vertical major axis has equation $x=h$; here $h=3$.',
    ruleIds: ['r7-04']
  });
  add({
    id: 's7-13', sectionId: 'p2', sourceNo: '4', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse center', difficulty: 'easy',
    text: 'The centre of the ellipse whose equation is $\\dfrac{(x+2)^2}{36}+\\dfrac{(y-5)^2}{9}=1$ is the point:',
    choices: [{ key: 'A', text: '$(-2,-5)$' }, { key: 'B', text: '$(-5,2)$' }, { key: 'C', text: '$(2,-5)$' }, { key: 'D', text: '$(-2,5)$' }],
    answer: 'D',
    hint: 'Compare $(x+2)^2$ with $(x-h)^2$ and $(y-5)^2$ with $(y-k)^2$.',
    steps: [
      'Write the numerators as $(x-(-2))^2$ and $(y-5)^2$.',
      'Then $h=-2$ and $k=5$.',
      'The centre is $(h,k)=(-2,5)$.'
    ],
    why: 'The translation inside the parentheses moves the center to $(-2,5)$.',
    ruleIds: ['r7-04']
  });
  add({
    id: 's7-14', sectionId: 'p2', sourceNo: '5', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse foci', difficulty: 'medium',
    text: 'In the ellipse $\\dfrac{(x-1)^2}{25}+\\dfrac{(y-4)^2}{16}=1$, the distance between the foci is:',
    choices: [{ key: 'A', text: '4' }, { key: 'B', text: '5' } , { key: 'C', text: '6' }, { key: 'D', text: '9' }],
    answer: 'C',
    hint: 'Use $c^2=a^2-b^2$. The distance between the two foci is $2c$, not $c$.',
    steps: [
      'Here $a^2=25$ and $b^2=16$.',
      '$c^2=a^2-b^2=25-16=9$, so $c=3$.',
      'The distance between the foci is $2c=2(3)=6$.'
    ],
    why: 'Each focus is $c=3$ units from the center, so the two foci are $6$ units apart.',
    ruleIds: ['r7-05']
  });
  add({
    id: 's7-15', sectionId: 'p2', sourceNo: '6', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse eccentricity', difficulty: 'medium',
    text: 'The value of the eccentricity $e$ for the ellipse whose equation is $\\dfrac{(x-1)^2}{25}+\\dfrac{(y-4)^2}{16}=1$ equals:',
    choices: [{ key: 'A', text: '0.5' }, { key: 'B', text: '0.6' }, { key: 'C', text: '0.65' }, { key: 'D', text: '0.9' }],
    answer: 'B',
    hint: 'First find $a$ and $b$ from the denominators, then $c=\\sqrt{a^2-b^2}$, and finally $e=c/a$.',
    steps: [
      '$a^2=25\\Rightarrow a=5$; $b^2=16\\Rightarrow b=4$.',
      '$c^2=a^2-b^2=25-16=9\\Rightarrow c=3$.',
      '$e=\\dfrac ca=\\dfrac35=0.6$.'
    ],
    why: 'For an ellipse, $e=c/a$ with $c^2=a^2-b^2$; here $3/5=0.6$.',
    ruleIds: ['r7-05']
  });
  add({
    id: 's7-16', sectionId: 'p2', sourceNo: '7', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse eccentricity range', difficulty: 'easy',
    text: 'The value of the eccentricity for the ellipse is located between:',
    choices: [{ key: 'A', text: '1 and $-1$' }, { key: 'B', text: '0 and $-1$' }, { key: 'C', text: '0 and 1' }, { key: 'D', text: '1 and 2' }],
    answer: 'C',
    hint: 'For an ellipse, $e=c/a$ and $c<a$. Eccentricity is a nonnegative number.',
    steps: [
      'For an ellipse, $c^2=a^2-b^2$ and $a>b>0$.',
      'Thus $0\\le c<a$, so $0\\le e=\\dfrac ca<1$.',
      'Eccentricity lies between $0$ and $1$ (with $e=0$ giving a circle).'
    ],
    why: 'A focus is never farther from the center than a vertex, so the eccentricity cannot reach or exceed $1$.',
    ruleIds: ['r7-05']
  });
  add({
    id: 's7-17', sectionId: 'p2', sourceNo: '8', sourcePage: 3, solutionPage: 4,
    topic: 'Ellipse to circle', difficulty: 'easy',
    text: 'In the ellipse, if the value of the eccentricity $e=0$ then it becomes:',
    choices: [{ key: 'A', text: 'circle.' }, { key: 'B', text: 'Hyperbola.' }, { key: 'C', text: 'Parabola.' }, { key: 'D', text: 'A point.' }],
    answer: 'A',
    hint: 'If $e=c/a=0$, then $c=0$. Use $c^2=a^2-b^2$.',
    steps: [
      'If $e=\\dfrac ca=0$, then $c=0$.',
      'From $c^2=a^2-b^2$, $0=a^2-b^2$, so $a^2=b^2$.',
      'Both denominators are equal, so the ellipse is a circle.'
    ],
    why: 'Equal focal distance zero means both foci coincide at the center; the ellipse has equal axes and is a circle.',
    ruleIds: ['r7-05', 'r7-03']
  });
  add({
    id: 's7-18', sectionId: 'p2', sourceNo: '9', sourcePage: 3, solutionPage: 4,
    topic: 'Circle center and radius', difficulty: 'easy',
    text: 'The circle whose equation is $(x+1)^2+(y-3)^2=16$, its centre and its radius are:',
    choices: [
      { key: 'A', text: '$(-1,3)$ and $r=8$' },
      { key: 'B', text: '$(1,-3)$ and $r=8$' },
      { key: 'C', text: '$(1,-3)$ and $r=4$' },
      { key: 'D', text: '$(-1,3)$ and $r=4$' }
    ],
    answer: 'D',
    hint: 'For $(x-h)^2+(y-k)^2=r^2$, the center is $(h,k)$ and the radius is $\\sqrt{16}$, not $16$.',
    steps: [
      'Write $(x+1)^2=(x-(-1))^2$, so $h=-1$.',
      'Write $(y-3)^2=(y-3)^2$, so $k=3$.',
      'The right side is $r^2=16$, so $r=\\sqrt{16}=4$.',
      'Centre $(-1,3)$, radius $4$.'
    ],
    why: 'The signs inside the parentheses are reversed for the center, and the radius is the square root of the right side.',
    ruleIds: ['r7-03']
  });
  add({
    id: 's7-19', sectionId: 'p2', sourceNo: '10', sourcePage: 3, solutionPage: 4,
    topic: 'Circle diameter', difficulty: 'easy',
    text: "The length of the circle's diameter whose equation is $(x-5)^2+y^2=16$ equals:",
    choices: [{ key: 'A', text: '4' }, { key: 'B', text: '5' }, { key: 'C', text: '8' }, { key: 'D', text: '16' }],
    answer: 'C',
    hint: 'Find the radius from $r^2=16$, then double it to get the diameter.',
    steps: [
      'The circle has $r^2=16$, so $r=\\sqrt{16}=4$.',
      'Diameter $d=2r=2(4)=8$.'
    ],
    why: 'The right-hand side gives $r^2$, so the radius is $4$ and the diameter is $8$.',
    ruleIds: ['r7-03']
  });

  /* ───────── Section 14 · Hyperbola and Classifications of Conic Sections (p. 5 → p. 6) ───────── */
  add({
    id: 's7-20', sectionId: 'p3', sourceNo: '1', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola center', difficulty: 'easy',
    text: 'The centre of the hyperbola whose equation is $\\dfrac{(x+1)^2}{9}-\\dfrac{(y-3)^2}{16}=1$ is the point:',
    choices: [{ key: 'A', text: '$(-1,3)$' }, { key: 'B', text: '$(1,-3)$' }, { key: 'C', text: '$(-1,-3)$' }, { key: 'D', text: '$(3,-1)$' }],
    answer: 'A',
    hint: 'Read $h$ and $k$ from $(x-h)^2$ and $(y-k)^2$.',
    steps: [
      'Write $(x+1)^2=(x-(-1))^2$ and $(y-3)^2=(y-3)^2$.',
      'Thus $h=-1$ and $k=3$.',
      'The centre is $(h,k)=(-1,3)$.'
    ],
    why: 'The hyperbola is centered at $(-1,3)$, the intersection of its asymptotes.',
    ruleIds: ['r7-06']
  });
  add({
    id: 's7-21', sectionId: 'p3', sourceNo: '2', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola conjugate axis', difficulty: 'easy',
    text: 'Find the length of the conjugate axis for the hyperbola whose equation is $\\dfrac{(y+2)^2}{25}-\\dfrac{(x-1)^2}{16}=1$.',
    choices: [{ key: 'A', text: '25' }, { key: 'B', text: '16' }, { key: 'C', text: '9' }, { key: 'D', text: '8' }],
    answer: 'D',
    hint: 'The positive $y$-term shows a vertical transverse axis. Identify $b^2$ from the negative term, then conjugate axis length is $2b$.',
    steps: [
      'The positive term is $(y+2)^2$, so the transverse axis is vertical and $a^2=25$.',
      'The negative term has $b^2=16$, so $b=4$.',
      'The conjugate axis has length $2b=2(4)=8$.'
    ],
    why: 'The conjugate axis joins the co-vertices and has length $2b=8$, not $b^2=16$.',
    ruleIds: ['r7-06']
  });
  add({
    id: 's7-22', sectionId: 'p3', sourceNo: '3', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola transverse axis', difficulty: 'easy',
    text: 'The length of the transverse axis for the hyperbola whose equation is $\\dfrac{(x-8)^2}{49}-\\dfrac{(y+5)^2}{64}=1$ equals:',
    choices: [{ key: 'A', text: '8' }, { key: 'B', text: '14' }, { key: 'C', text: '16' }, { key: 'D', text: '49' }],
    answer: 'B',
    hint: 'The positive term is $(x-8)^2$, so $a^2=49$. The transverse axis length is $2a$.',
    steps: [
      'The positive $x$-term gives $a^2=49$, so $a=7$.',
      'The transverse axis has length $2a$.',
      '$2a=2(7)=14$.'
    ],
    why: 'The transverse axis runs between the two vertices, $7$ units on each side of the center.',
    ruleIds: ['r7-06']
  });
  add({
    id: 's7-23', sectionId: 'p3', sourceNo: '4', sourcePage: 5, solutionPage: 6,
    topic: 'Classifying conics', difficulty: 'easy',
    text: 'The equation $y^2+4y+x+2=0$ represents:',
    choices: [
      { key: 'A', text: 'Parabola.' },
      { key: 'B', text: 'Ellipse.' },
      { key: 'C', text: 'Hypresents. (printed misprint; intended: Hyperbola)' },
      { key: 'D', text: 'Circle.' }
    ],
    answer: 'A',
    hint: 'Only one variable is squared ($y$); there is no $x^2$ or $xy$ term. What conic has exactly one squared variable?',
    steps: [
      'Complete the square in $y$: $y^2+4y=(y+2)^2-4$.',
      'Substitute: $(y+2)^2-4+x+2=0$.',
      '$(y+2)^2=-(x-2)$ (equivalently $(y+2)^2=-1(x-2)$).',
      'This has the form $(y-k)^2=4c(x-h)$ with $4c=-1$, so it is a parabola opening left.'
    ],
    why: 'Using the discriminant form, $A=0$ (no $x^2$ term), $B=0$, $C=1$, so $B^2-4AC=0$: a parabola. Option C is a misprint in the source (“Hypresents.”).',
    ruleIds: ['r7-08', 'r7-01', 'r7-09']
  });
  add({
    id: 's7-24', sectionId: 'p3', sourceNo: '5', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola asymptotes', difficulty: 'medium',
    text: 'The curve $\\left(\\dfrac{x}{4}\\right)^2-\\left(\\dfrac{y}{5}\\right)^2=1$ represents a hyperbola. What is the equation of the two asymptotes of this curve?',
    choices: [
      { key: 'A', text: '$y=\\pm\\dfrac45x$' },
      { key: 'B', text: '$y=\\pm\\dfrac54x$' },
      { key: 'C', text: '$y=\\pm\\dfrac14x$' },
      { key: 'D', text: '$y=\\pm\\dfrac15x$' }
    ],
    answer: 'B',
    hint: 'Write the hyperbola in standard form, identify $a$ and $b$, then use $y=\\pm\\dfrac ba x$ for a horizontal transverse axis.',
    steps: [
      'Rewrite: $\\dfrac{x^2}{16}-\\dfrac{y^2}{25}=1$.',
      'Thus $a^2=16\\Rightarrow a=4$, and $b^2=25\\Rightarrow b=5$.',
      'For a horizontal hyperbola centered at the origin, the asymptotes are $y=\\pm\\dfrac ba x$.',
      '$y=\\pm\\dfrac54x$.'
    ],
    why: 'The slope of the asymptotes is $b/a=5/4$. Option A uses the reciprocal slope, which belongs to a vertical hyperbola.',
    ruleIds: ['r7-06']
  });
  add({
    id: 's7-25', sectionId: 'p3', sourceNo: '6', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola eccentricity', difficulty: 'medium',
    text: 'The value of the eccentricity for the hyperbola whose equation is $\\dfrac{(x+1)^2}{9}-\\dfrac{(y+2)^2}{16}=1$ equals:',
    choices: [{ key: 'A', text: '$\\dfrac35$' }, { key: 'B', text: '$\\dfrac45$' }, { key: 'C', text: '$\\dfrac53$' }, { key: 'D', text: '1' }],
    answer: 'C',
    hint: 'For a hyperbola use $c^2=a^2+b^2$ (add, do not subtract), then $e=c/a$ with $a=3$.',
    steps: [
      'From the equation, $a^2=9\\Rightarrow a=3$ and $b^2=16\\Rightarrow b=4$.',
      'For a hyperbola, $c^2=a^2+b^2=9+16=25$, so $c=5$.',
      '$e=\\dfrac ca=\\dfrac53$.'
    ],
    why: 'A hyperbola has $c^2=a^2+b^2$ and $e>1$; using subtraction would wrongly give $c/a<1$.',
    ruleIds: ['r7-07']
  });
  add({
    id: 's7-26', sectionId: 'p3', sourceNo: '7', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola transverse axis', difficulty: 'medium',
    text: 'The length of the transverse axis of the hyperbola $9x^2-16y^2=144$ equals:',
    choices: [{ key: 'A', text: '8' }, { key: 'B', text: '6' }, { key: 'C', text: '4' }, { key: 'D', text: '3' }],
    answer: 'A',
    hint: 'First divide the whole equation by $144$ to put it in standard form. Then read $a^2$ under the positive term.',
    steps: [
      'Divide by $144$: $\\dfrac{9x^2}{144}-\\dfrac{16y^2}{144}=1$.',
      'Simplify: $\\dfrac{x^2}{16}-\\dfrac{y^2}{9}=1$.',
      'Thus $a^2=16\\Rightarrow a=4$.',
      'The transverse axis has length $2a=2(4)=8$.'
    ],
    why: 'The standard form must be reached before reading $a$; the transverse axis length is $2a=8$.',
    ruleIds: ['r7-06', 'r7-07']
  });
  add({
    id: 's7-27', sectionId: 'p3', sourceNo: '8', sourcePage: 5, solutionPage: 6,
    topic: 'Hyperbola eccentricity range', difficulty: 'easy',
    text: 'The value of the eccentricity ($e$) of the hyperbola is always:',
    choices: [{ key: 'A', text: 'Greater than 1.' }, { key: 'B', text: 'Less than 1.' }, { key: 'C', text: 'Equal 1.' }, { key: 'D', text: 'Lies between 0 and 1' }],
    answer: 'A',
    hint: 'For a hyperbola, $c^2=a^2+b^2$, so compare $c$ with $a$ before forming $e=c/a$.',
    steps: [
      'For a hyperbola, $c^2=a^2+b^2$ with $b>0$.',
      'Thus $c^2>a^2$, so $c>a>0$.',
      'Therefore $e=\\dfrac ca>1$.'
    ],
    why: 'Because $c$ is greater than $a$ for every hyperbola, its eccentricity is always greater than $1$.',
    ruleIds: ['r7-07']
  });
  add({
    id: 's7-28', sectionId: 'p3', sourceNo: '9', sourcePage: 5, solutionPage: 6,
    topic: 'Classifying conics', difficulty: 'medium',
    text: 'The equation $3x^2-6x+4y-5y^2+2xy=0$ represents:',
    choices: [{ key: 'A', text: 'Parabola.' }, { key: 'B', text: 'Ellipse.' }, { key: 'C', text: 'Circle.' }, { key: 'D', text: 'Hyperbola.' }],
    answer: 'D',
    hint: 'Identify $A$, $B$ and $C$ in $Ax^2+Bxy+Cy^2+\\cdots=0$ and evaluate $B^2-4AC$. Be careful: $B$ is the coefficient of $xy$.',
    steps: [
      'From $3x^2-5y^2+2xy-6x+4y=0$: $A=3$, $B=2$, $C=-5$.',
      'Compute the discriminant: $B^2-4AC=2^2-4(3)(-5)$.',
      '$=4+60=64$.',
      'Since $64>0$, the equation represents a hyperbola.'
    ],
    why: 'A positive discriminant means the quadratic form has opposite-sign contributions, which is the hyperbola case.',
    ruleIds: ['r7-08']
  });

  window.APP_DATA.saat = window.APP_DATA.saat || [];
  window.APP_DATA.saat.push(s7);
})();
