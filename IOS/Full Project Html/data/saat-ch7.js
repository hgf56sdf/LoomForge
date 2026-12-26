/* ==========================================================================
   Physics Final Study Platform — SAAT Chapter 7 (7.21 – 7.102, 82 questions)
   Original wording and choices are preserved from SAAT/saat.pdf.
   Each calculation question gets a new practice variation with recalculated values.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const qs = [];

  function ct(given, required, formula, why, steps, finalHtml, sourceNote) {
    const arr = [
      { label: "Given", kind: "given", items: given },
      { label: "Required", html: required },
      { label: "Formula", kind: "formula", formula: formula, html: "" },
      { label: "Why this formula", html: why },
      { label: "Substitute and calculate", kind: "calc", steps: steps },
      { label: "Final answer & choice", kind: "final", html: finalHtml }
    ];
    if (sourceNote) arr.push({ label: "Source note", kind: "note", html: sourceNote });
    return arr;
  }

  function cc(concept, principle, why, others, sourceNote) {
    const arr = [
      { label: "Concept", html: concept },
      { label: "Physics principle", html: principle },
      { label: "Why the correct choice is right", html: why }
    ];
    if (others) arr.push({ label: "Checking the other choices", html: others });
    if (sourceNote) arr.push({ label: "Source note", kind: "note", html: sourceNote });
    return arr;
  }

  function pr(question, choices, answer, solution, hideFigure) {
    return { question: question, choices: choices, answer: answer, solution: solution, hideFigure: Boolean(hideFigure) };
  }

  const U1 = "7.3 · Electric Fields";
  const U2 = "7.4–7.5 · Potential & Charge Sharing";
  const U3 = "7.5 · Capacitors";
  const U4 = "7.6–7.7 · Current, Power & Energy";
  const U5 = "7.8 · Ohm's Law & Resistance";
  const U6 = "7.9 · Series & Parallel Circuits";

  /* ---------------------------------------------------------------------- */
  /* 7.21 – 7.30                                                            */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "7.21", chapterId: 21, unit: U1, type: "concept",
    question: "In the chart, at which point on x axis we can put a third positive charge, so the sum of forces equals zero? ( q<sub>a</sub> ≠ q<sub>b</sub> ).",
    choices: ["x &gt; 4", "0 &gt; x &gt; 4", "x &lt; 0", "x &lt; 0 or x &gt; 4"],
    answer: 3, figure: "saat-7.21",
    teach: cc(
      "A third <strong>positive</strong> charge q<sub>c</sub> must feel two forces in opposite directions so they can cancel.",
      "The field of +q<sub>b</sub> (at x = 0) points away from the origin. The field of −q<sub>a</sub> (at x = 4) points toward x = 4.",
      "For x &lt; 0: +q<sub>b</sub> pushes q<sub>c</sub> left, while −q<sub>a</sub> pulls it right — opposite directions, so cancellation is possible. For x &gt; 4: +q<sub>b</sub> pushes right, while −q<sub>a</sub> pulls left — also opposite, so cancellation is possible there too. Hence <strong>x &lt; 0 or x &gt; 4</strong> (choice D).",
      "Between 0 and 4, both forces point right (away from +q<sub>b</sub> and toward −q<sub>a</sub>), so they add and cannot cancel. The other choices each exclude one of the two valid regions."
    )
  });
  qs.push({
    id: "7.22", chapterId: 21, unit: U1, type: "concept",
    question: "The test charge in the electric field must be ......",
    choices: ["Small and negative", "Small and positive", "Large and negative", "Large and positive"],
    answer: 1,
    teach: cc(
      "A test charge is a probe placed in an electric field to measure it.",
      "By definition, E = F/q′ uses a small <strong>positive</strong> test charge, and E points in the direction of the force on it.",
      "The test charge must be small and positive: small so it does not disturb the source charges, and positive so the force direction directly gives the field direction. That is choice <strong>B</strong>.",
      "A negative test charge would reverse the force direction. A large charge would push the source charges and change the field being measured."
    )
  });
  qs.push({
    id: "7.23", chapterId: 21, unit: U1, type: "calc",
    question: "How much is the electric force that exerted on an electron (its charge is 1.6 x 10⁻¹⁹ C) and located in electric field 300 N/C.",
    choices: ["4.8 × 10⁻¹⁷", "4.8 × 10¹⁷", "3.2 × 10⁻¹⁷", "3.2 × 10¹⁷"],
    answer: 0,
    teach: ct(
      [["q", "1.6 × 10⁻¹⁹ C"], ["E", "300 N/C"]],
      "The magnitude of the electric force F on the electron.",
      "F = qE",
      "The electric field is the force per unit charge, so force = charge × field. The question asks for the size of the force, so we use the magnitude of the electron's charge.",
      ["F = qE = (1.6 × 10⁻¹⁹ C)(300 N/C)", "F = 4.8 × 10⁻¹⁷ N"],
      "<b>A</b> — 4.8 × 10⁻¹⁷ (N)"
    ),
    practice: pr(
      "How much is the electric force exerted on an electron (charge 1.6 × 10⁻¹⁹ C) located in an electric field of 450 N/C?",
      ["7.2 × 10⁻¹⁷ N", "3.6 × 10⁻¹⁷ N", "1.6 × 10⁻¹⁹ N", "2.8 × 10²¹ N"],
      0,
      "F = qE = (1.6 × 10⁻¹⁹ C)(450 N/C) = 7.2 × 10⁻¹⁷ N."
    )
  });
  qs.push({
    id: "7.24", chapterId: 21, unit: U1, type: "calc",
    question: "A point is 0.003m far from a (5 × 10⁻⁶ C) charge in space; calculate the electric field at the point. k = 9 × 10⁹ N.m²/C².",
    choices: ["9 × 10⁹", "1.8 × 10⁹", "5 × 10⁹", "3.2 × 10⁹"],
    answer: 2,
    teach: ct(
      [["q", "5 × 10⁻⁶ C"], ["r", "0.003 m"], ["k", "9 × 10⁹ N·m²/C²"]],
      "The electric field E at the point, 0.003 m from the point charge.",
      "E = kq / r²",
      "This is the field of a point charge: it depends on the source charge and the square of the distance. The value 0.003 m must be squared.",
      ["r² = (0.003 m)² = 9 × 10⁻⁶ m²", "E = (9 × 10⁹)(5 × 10⁻⁶) / (9 × 10⁻⁶)", "E = (45 × 10³) / (9 × 10⁻⁶) = 5 × 10⁹ N/C"],
      "<b>C</b> — 5 × 10⁹ N/C"
    ),
    practice: pr(
      "A point is 0.004 m from a 8.0 × 10⁻⁶ C point charge in space. Calculate the electric field at the point. k = 9 × 10⁹ N·m²/C².",
      ["4.5 × 10⁹ N/C", "1.8 × 10⁹ N/C", "2.25 × 10⁹ N/C", "9.0 × 10⁹ N/C"],
      0,
      "E = kq/r² = (9 × 10⁹)(8.0 × 10⁻⁶)/(0.004)² = 72 × 10³ / 1.6 × 10⁻⁵ = 4.5 × 10⁹ N/C."
    )
  });
  qs.push({
    id: "7.25", chapterId: 21, unit: U1, type: "calc",
    question: "In the chart, How much is the electric field affects at point A?",
    choices: ["8 × 10⁷ N/C", "1.6 × 10⁻¹⁹ N/C", "16 × 10⁷ N/C", "0 N/C"],
    answer: 3, figure: "saat-7.25",
    teach: ct(
      [["Q₁ = Q₂", "8 × 10⁻⁶ C each"], ["distance from each charge to A", "3 cm = 0.03 m"]],
      "The net electric field at point A, midway between the two equal positive charges.",
      "E₁ = kQ₁/r²,  E₂ = kQ₂/r²,  E<sub>net</sub> = E₁ − E₂ (opposite directions)",
      "Each charge creates a field at A. Because the charges and distances are equal, the two field magnitudes are equal; because both charges are positive, the fields at A point in opposite directions.",
      ["E₁ = (9 × 10⁹)(8 × 10⁻⁶)/(0.03)² = 8 × 10⁷ N/C (to the right)", "E₂ = (9 × 10⁹)(8 × 10⁻⁶)/(0.03)² = 8 × 10⁷ N/C (to the left)", "E<sub>net</sub> = E₁ − E₂ = 8 × 10⁷ − 8 × 10⁷ = 0 N/C"],
      "<b>D</b> — 0 N/C"
    ),
    practice: pr(
      "Two equal positive charges Q₁ = Q₂ = 6.0 × 10⁻⁶ C are placed on opposite sides of point A, each 4.0 cm from A. What is the net electric field at point A? (k = 9 × 10⁹ N·m²/C²)",
      ["0 N/C", "6.75 × 10⁷ N/C", "1.35 × 10⁸ N/C", "3.38 × 10⁷ N/C"],
      0,
      "Each charge produces E = (9 × 10⁹)(6.0 × 10⁻⁶)/(0.04)² = 3.375 × 10⁷ N/C at A. The two fields are equal in size but opposite in direction, so E_net = 0 N/C.",
      true
    )
  });
  qs.push({
    id: "7.26", chapterId: 21, unit: U1, type: "concept",
    question: "The electric field lines go from ....",
    choices: ["Negative to positive charge", "Positive to positive charge", "Positive to negative charge", "Negative to negative charge"],
    answer: 2,
    teach: cc(
      "Electric field lines show the direction of the electric field in space.",
      "Field lines point away from positive charges and toward negative charges.",
      "Therefore field lines go from <strong>positive to negative</strong> charge (choice C).",
      "Negative-to-positive reverses the true direction. Positive-to-positive and negative-to-negative describe like charges whose field lines bend away and never connect."
    )
  });
  qs.push({
    id: "7.27", chapterId: 21, unit: U1, type: "concept",
    question: "In the chart, there are three charges q1, q2, q3, what are their charges respectively?",
    choices: ["+ , + , −", "− , + , +", "+ , − , +", "+ , − , −"],
    answer: 2, figure: "saat-7.27",
    teach: cc(
      "Read the arrows on the electric field lines around each charge.",
      "Field lines leave positive charges and enter negative charges.",
      "Lines leave q₁ and q₃ (so both are positive) and enter q₂ from above and below (so q₂ is negative). In order q₁, q₂, q₃ the signs are <strong>+, −, +</strong> — choice C.",
      "Any choice that makes q₁ or q₃ negative, or q₂ positive, contradicts the arrow directions at that charge."
    )
  });
  qs.push({
    id: "7.28", chapterId: 21, unit: U1, type: "concept",
    question: "The electric field that has constant value and direction at all included points except the edges of the plates is ...........",
    choices: ["Equitable Field", "Ununiformed Field", "Uniform Field", "Equivalent Field"],
    answer: 2,
    teach: cc(
      "The question describes an electric field with the same magnitude and direction at every point between two plates.",
      "That is the definition of a <strong>uniform electric field</strong>, produced between two oppositely charged parallel plates. It is constant except near the edges.",
      "Choice <strong>C</strong>, Uniform Field, matches the definition.",
      "Equitable and equivalent are unrelated words. An ununiformed field would vary from point to point, which is the opposite of constant."
    )
  });
  qs.push({
    id: "7.29", chapterId: 21, unit: U1, type: "concept",
    question: "The lines of the uniform electric field are ........... and equidistance apart.",
    choices: ["Curved", "Parallel", "Intersects", "Not Parallel"],
    answer: 1,
    teach: cc(
      "Field lines in a uniform electric field must show the same direction everywhere and the same strength everywhere.",
      "Same direction means the lines are <strong>parallel</strong>; same strength means they are equally spaced (equidistant).",
      "Choice <strong>B</strong>, Parallel, completes the statement.",
      "Curved and not parallel would change the field direction. Intersecting lines are impossible for any electrostatic field."
    )
  });
  qs.push({
    id: "7.30", chapterId: 21, unit: U1, type: "concept",
    question: "The uniform electric field can be generated from ...........",
    choices: ["Single (+) charge", "Single (-) charge", "Two similar charge points", "Two opposite charge plate"],
    answer: 3,
    teach: cc(
      "Which arrangement gives a constant field (same magnitude and direction) over a large region?",
      "Two oppositely charged parallel plates produce a uniform field between them, directed from the positive plate to the negative plate.",
      "Choice <strong>D</strong>, two opposite charge plates, is the correct source of a uniform electric field.",
      "A single charge gives a radial field that weakens with distance. Two similar charges give a field that varies and cancels at the midpoint."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 7.31 – 7.45                                                            */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "7.31", chapterId: 21, unit: U2, type: "concept",
    question: "The ratio of the work required to move a charge to the magnitude of this charge is ...",
    choices: ["Electric Potential", "Electric Force", "Electric Field", "Electric capacity"],
    answer: 0,
    teach: cc(
      "The question gives the ratio W/q.",
      "Electric potential difference is work per unit charge: ΔV = W/q. Its unit is the volt (1 V = 1 J/C).",
      "The ratio of work to charge is <strong>electric potential</strong> (choice A).",
      "Electric force is measured in newtons, electric field in N/C, and capacitance in farads (C/V), not in volts."
    )
  });
  qs.push({
    id: "7.32", chapterId: 21, unit: U2, type: "concept",
    question: "J/C is equivalent to ............",
    choices: ["Tesla (T)", "Ampere (A)", "Volt (V)", "Newton (N)"],
    answer: 2,
    teach: cc(
      "Joule per coulomb (J/C) is a unit of energy per unit charge.",
      "Electric potential difference is defined as ΔV = W/q, so its unit is J/C. This unit is given the name <strong>volt (V)</strong>: 1 V = 1 J/C.",
      "Choice <strong>C</strong>, Volt (V), is correct.",
      "Tesla is N/(A·m) for magnetic field, ampere is C/s for current, and newton is the unit of force."
    )
  });
  qs.push({
    id: "7.33", chapterId: 21, unit: U2, type: "calc",
    question: "The work that is needed to move a 5C charge in 200 V electric potential difference is ......",
    choices: ["50J", "100J", "500J", "1000J"],
    answer: 3,
    teach: ct(
      [["q", "5 C"], ["ΔV", "200 V"]],
      "The work W needed to move the charge.",
      "W = q ΔV",
      "Potential difference is work per unit charge, so work = charge × potential difference. Using W = qΔV gives joules directly.",
      ["W = qΔV = (5 C)(200 V)", "W = 1000 J"],
      "<b>D</b> — 1000 J"
    ),
    practice: pr(
      "The work needed to move a 4.0 C charge through a 150 V electric potential difference is",
      ["37.5 J", "154 J", "600 J", "2400 J"],
      2,
      "W = qΔV = (4.0 C)(150 V) = 600 J."
    )
  });
  qs.push({
    id: "7.34", chapterId: 21, unit: U2, type: "calc",
    question: "How much is the work done (Joule) to move a 5C charge in 1.5V electric potential difference?",
    choices: ["2J", "5J", "7.5J", "12.5J"],
    answer: 2,
    teach: ct(
      [["q", "5 C"], ["ΔV", "1.5 V"]],
      "The work done in joules.",
      "W = q ΔV",
      "Work equals charge multiplied by potential difference: W = qΔV.",
      ["W = (5 C)(1.5 V)", "W = 7.5 J"],
      "<b>C</b> — 7.5 J"
    ),
    practice: pr(
      "How much work is done (in joules) to move a 6.0 C charge through a 2.5 V electric potential difference?",
      ["2.4 J", "8.5 J", "12.5 J", "15 J"],
      3,
      "W = qΔV = (6.0 C)(2.5 V) = 15 J."
    )
  });
  qs.push({
    id: "7.35", chapterId: 21, unit: U2, type: "concept",
    question: "An example of equipotential surfaces around single point charge is the ......",
    choices: ["Circular path", "Parabola path", "Elliptical path", "Oval path"],
    answer: 0,
    teach: cc(
      "An equipotential surface is a set of points that all have the same electric potential.",
      "Around a single point charge, potential depends only on distance r (V = kQ/r). So all points at the same distance have the same potential.",
      "Points at a fixed distance from a point charge form a <strong>circle</strong> in 2-D (a sphere in 3-D). Choice A is correct.",
      "Parabolas, ellipses and ovals have varying distances from the charge, so their potential would not stay constant."
    )
  });
  qs.push({
    id: "7.36", chapterId: 21, unit: U2, type: "calc",
    question: "If the distance between two parallel charged plates is 0.25 cm, and the electric field is 1200N/C, how much is the electric potential difference between the plates (Volte)?",
    choices: ["3", "300", "900", "1200"],
    answer: 0,
    teach: ct(
      [["E", "1200 N/C"], ["d", "0.25 cm = 2.5 × 10⁻³ m"]],
      "The potential difference ΔV between the plates, in volts.",
      "ΔV = E d",
      "For a uniform field between parallel plates, potential difference equals field strength times plate separation in metres.",
      ["d = 0.25 cm × (1 m / 100 cm) = 0.0025 m", "ΔV = (1200 N/C)(0.0025 m)", "ΔV = 3 V"],
      "<b>A</b> — 3 V"
    ),
    practice: pr(
      "If the distance between two parallel charged plates is 0.40 cm and the electric field is 2500 N/C, how much is the electric potential difference between the plates (in volts)?",
      ["10 V", "100 V", "1000 V", "4 V"],
      0,
      "d = 0.40 cm = 0.0040 m. ΔV = Ed = (2500 N/C)(0.0040 m) = 10 V."
    )
  });
  qs.push({
    id: "7.37", chapterId: 21, unit: U2, type: "calc",
    question: "Determine the electric potential difference in the chart...",
    choices: ["30", "60", "300", "600"],
    answer: 1, figure: "saat-7.37",
    teach: ct(
      [["E", "2000 N/C (from the chart)"], ["d", "3 cm = 0.03 m"]],
      "The potential difference ΔV between the plates, in volts.",
      "ΔV = E d",
      "The chart shows a uniform field between parallel plates. Use ΔV = Ed with d in metres.",
      ["d = 3 cm = 0.03 m", "ΔV = (2000 N/C)(0.03 m)", "ΔV = 60 V"],
      "<b>B</b> — 60 (V)"
    ),
    practice: pr(
      "Two parallel charged plates are 4.0 cm apart and the uniform electric field between them is 2500 N/C. What is the potential difference between the plates?",
      ["62.5 V", "100 V", "250 V", "10000 V"],
      1,
      "d = 4.0 cm = 0.04 m. ΔV = Ed = (2500 N/C)(0.04 m) = 100 V.",
      true
    )
  });
  qs.push({
    id: "7.38", chapterId: 21, unit: U2, type: "calc",
    question: "Determine the electric field between the two plates in the chart...",
    choices: ["440", "220", "110", "55"],
    answer: 3, figure: "saat-7.38",
    teach: ct(
      [["ΔV", "220 V (from the chart)"], ["d", "4 m (from the chart)"]],
      "The uniform electric field E between the plates, in N/C.",
      "E = ΔV / d",
      "For parallel plates, the field strength is the voltage divided by the plate separation: rearrange ΔV = Ed to E = ΔV/d.",
      ["E = ΔV / d = 220 V / 4 m", "E = 55 N/C (55 V/m)"],
      "<b>D</b> — 55 (N/C). Note: the distance of 4 m in the chart is a very large separation physically, but we use the value shown in the figure."
    ),
    practice: pr(
      "Two parallel plates connected to a 180 V source are 3.0 m apart. What is the electric field between the plates?",
      ["540 N/C", "183 N/C", "60 N/C", "30 N/C"],
      2,
      "E = ΔV/d = 180 V / 3.0 m = 60 N/C.",
      true
    )
  });
  qs.push({
    id: "7.39", chapterId: 21, unit: U2, type: "concept",
    question: "As a point moves opposite to the uniform electric field, the potential value of the point .........",
    choices: ["Remains constant", "Decreases", "Increases", "Becomes zero"],
    answer: 2,
    teach: cc(
      "Decide how electric potential changes as you move against the electric field direction.",
      "Electric field points from high potential to low potential. Moving opposite to E means moving from lower potential toward higher potential (toward the positive plate).",
      "So the electric potential <strong>increases</strong> — choice C.",
      "Remaining constant would require moving perpendicular to E along an equipotential. Decreasing happens when moving along E. Potential does not automatically become zero."
    )
  });
  qs.push({
    id: "7.40", chapterId: 21, unit: U2, type: "concept",
    question: "Two or more points in the electric field at which potential difference is zero for these points is ...",
    choices: ["Electric current", "Equipotential surface", "Electric field", "Potential Difference"],
    answer: 1,
    teach: cc(
      "What do we call a set of points that all have the same electric potential?",
      "If all points have the same potential, the potential difference between any two of them is zero. Such a set is an <strong>equipotential surface</strong>.",
      "Choice <strong>B</strong> matches this definition.",
      "Electric current, electric field and potential difference are different quantities. A potential difference of zero is the defining property of an equipotential region."
    )
  });
  qs.push({
    id: "7.41", chapterId: 21, unit: U2, type: "calc",
    question: "The electric field between two wide parallel charged is 4000 N/C and the distance between them is 0.05 m. The potential difference between them is .... V.",
    choices: ["200", "400", "600", "800"],
    answer: 0,
    teach: ct(
      [["E", "4000 N/C"], ["d", "0.05 m"]],
      "The electric potential difference ΔV between the plates, in volts.",
      "ΔV = E d",
      "Between wide parallel plates the field is uniform, so potential difference is field strength × separation.",
      ["ΔV = (4000 N/C)(0.05 m)", "ΔV = 200 V"],
      "<b>A</b> — 200 V"
    ),
    practice: pr(
      "The electric field between two wide parallel charged plates is 6000 N/C and the distance between them is 0.03 m. The potential difference between them is .... V.",
      ["90 V", "180 V", "200 V", "2000 V"],
      1,
      "ΔV = Ed = (6000 N/C)(0.03 m) = 180 V."
    )
  });
  qs.push({
    id: "7.42", chapterId: 21, unit: U2, type: "calc",
    question: "Determine the work should be applied in joule to move a 3 C charge through potential difference of 2V.",
    choices: ["2", "4", "6", "8"],
    answer: 2,
    teach: ct(
      [["q", "3 C"], ["ΔV", "2 V"]],
      "The work W, in joules.",
      "W = q ΔV",
      "Potential difference is the work per unit charge, so work equals charge times potential difference.",
      ["W = (3 C)(2 V)", "W = 6 J"],
      "<b>C</b> — 6 (J)"
    ),
    practice: pr(
      "Determine the work that should be applied, in joules, to move a 5.0 C charge through a potential difference of 4.0 V.",
      ["1.25 J", "9 J", "18 J", "20 J"],
      3,
      "W = qΔV = (5.0 C)(4.0 V) = 20 J."
    )
  });
  qs.push({
    id: "7.43", chapterId: 21, unit: U2, type: "concept",
    question: "In the following figure, if the charge on Ball A has the same charge as ball B, then the potential of ball A is ..... than ball B potential.",
    choices: ["Greater", "Equal", "Less", "Weaker"],
    answer: 2, figure: "saat-7.43",
    teach: cc(
      "Compare the electric potential of two conducting spheres carrying the same charge but with different radii.",
      "For a charged sphere, V = kQ/r. With Q the same, the sphere with the larger radius r has the smaller potential.",
      "Ball A is larger than ball B, so r<sub>A</sub> &gt; r<sub>B</sub>, which makes V<sub>A</sub> &lt; V<sub>B</sub>. The potential of ball A is <strong>less</strong> than that of ball B — choice C.",
      "Greater would be true if A were smaller. Equal would require equal radii (or different charges). Weaker is not the right comparison word for potential."
    )
  });
  qs.push({
    id: "7.44", chapterId: 21, unit: U2, type: "concept",
    question: "The charges transfer between two contacts objects if they have ...........",
    choices: ["Different potential", "Equal Volumes", "Different Volumes", "Equal Potential"],
    answer: 0,
    teach: cc(
      "When two conductors touch, what causes charge to move from one to the other?",
      "Charge moves because of a potential difference between the objects. Positive charge flows from higher potential to lower potential until both reach the same potential.",
      "So charge transfers when the objects have <strong>different potential</strong> — choice A.",
      "Volume alone does not decide transfer (two equal-volume spheres can still have different potentials if their charges differ). If potentials are equal, no net charge transfers."
    )
  });
  qs.push({
    id: "7.45", chapterId: 21, unit: U2, type: "concept",
    question: "If two spheres have the same charge and different volume, get in contact, so ......",
    choices: ["The charge transfers from the smaller sphere to the bigger one, because they have different electric potential", "The charge transfers from the bigger sphere to the smaller one, because they have the same electric potential", "Each sphere keeps its charge, because they are equal", "All the charge transfers to the bigger sphere"],
    answer: 0,
    teach: cc(
      "Two spheres have the same charge Q but different sizes, so they are at different potentials before touching.",
      "V = kQ/r. The smaller sphere has the larger potential. When they touch, charge flows from higher potential (smaller sphere) to lower potential (bigger sphere) until potentials are equal.",
      "Choice <strong>A</strong> correctly says the charge transfers from the smaller sphere to the bigger one because their potentials are different.",
      "Choice B reverses the direction. Choice C ignores the potential difference caused by different radii. Choice D is false because only enough charge moves to equalise the potentials, not all of it."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 7.46 – 7.53 (Capacitors)                                               */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "7.46", chapterId: 21, unit: U3, type: "concept",
    question: "The electric capacitor is used for......",
    choices: ["Generating Electricity", "Inducing magnetic Field", "Increasing voltage", "Storing Electric charges"],
    answer: 3,
    teach: cc(
      "What is the main function of a capacitor in an electric circuit?",
      "A capacitor is a device that stores electric charge (and electrical energy) in the electric field between two conductors separated by an insulator.",
      "Choice <strong>D</strong>, storing electric charges, is its purpose.",
      "Capacitors do not generate electricity, do not primarily induce magnetic fields, and do not act as voltage step-up devices (that is a transformer for AC)."
    )
  });
  qs.push({
    id: "7.47", chapterId: 21, unit: U3, type: "concept",
    question: "The electric capacitor is represented in electric circuit as.........",
    choices: ["A", "B", "C", "D"],
    answer: 2, figure: "saat-7.47",
    teach: cc(
      "Match the circuit symbol to a capacitor.",
      "A capacitor is drawn as two equal parallel plates separated by a gap.",
      "In the figure, symbol <strong>C</strong> shows two equal parallel vertical lines, so choice C is the capacitor.",
      "A is a cell (one long and one short line); B is an inductor coil; D is another component symbol (wire with a curved fuse-like element). None is a capacitor."
    )
  });
  qs.push({
    id: "7.48", chapterId: 21, unit: U3, type: "concept",
    question: "The capacitance represents ...........",
    choices: ["The number of electrons in power bank.", "The ability of an electric instrument.", "The amount of electric charge that is saved at specific electric potential.", "The current intensity that flows through the resistance"],
    answer: 2,
    teach: cc(
      "What does capacitance measure?",
      "Capacitance C = q/ΔV is the charge stored per unit potential difference — the amount of charge saved at a given voltage.",
      "Choice <strong>C</strong> correctly describes capacitance as charge stored per specific electric potential.",
      "It is not a count of electrons, not a general instrument ability, and not a current through a resistor."
    )
  });
  qs.push({
    id: "7.49", chapterId: 21, unit: U3, type: "calc",
    question: "How much is the charge of a capacitor its capacity is 5 μF, and the electric potential between the plates 20 V?",
    choices: ["20μC", "50μC", "100μC", "200μC"],
    answer: 2,
    teach: ct(
      [["C", "5 μF = 5 × 10⁻⁶ F"], ["ΔV", "20 V"]],
      "The charge q on the capacitor.",
      "q = C ΔV",
      "Capacitance is charge per volt, so charge equals capacitance times potential difference. Convert microfarads to farads.",
      ["q = (5 × 10⁻⁶ F)(20 V)", "q = 100 × 10⁻⁶ C = 100 μC"],
      "<b>C</b> — 100 μC"
    ),
    practice: pr(
      "How much is the charge of a capacitor whose capacitance is 8.0 μF and the electric potential between its plates is 25 V?",
      ["3.125 μC", "33 μC", "200 μC", "400 μC"],
      2,
      "q = CΔV = (8.0 × 10⁻⁶ F)(25 V) = 200 × 10⁻⁶ C = 200 μC."
    )
  });
  qs.push({
    id: "7.50", chapterId: 21, unit: U3, type: "concept",
    question: "The Farad equals.......",
    choices: ["C/V", "C + V", "C − V", "C/V²"],
    answer: 0,
    teach: cc(
      "Find the unit of capacitance from its definition.",
      "C = q/ΔV, so the unit of capacitance is coulomb per volt: 1 F = 1 C/V.",
      "Choice <strong>A</strong>, C/V, is correct.",
      "C + V and C − V are not meaningful unit combinations for capacitance. C/V² would come from dividing by voltage twice."
    )
  });
  qs.push({
    id: "7.51", chapterId: 21, unit: U3, type: "concept",
    question: "The capacitance in the capacitor depends on....",
    choices: ["The electric potential between the two plates of capacitor", "The geometric dimensions of capacitor", "The charge of the capacitor", "All the above"],
    answer: 1,
    teach: cc(
      "What physical properties determine how much capacitance a capacitor has?",
      "Capacitance depends on plate area, plate separation and the dielectric between the plates — that is, its geometric dimensions and insulating material.",
      "Choice <strong>B</strong> is correct. C = q/ΔV defines capacitance, but changing q or ΔV does not change C itself.",
      "Voltage and charge change together in proportion for a given capacitor; neither controls C. Therefore 'all the above' is wrong."
    )
  });
  qs.push({
    id: "7.52", chapterId: 21, unit: U3, type: "calc",
    question: "A capacitor with capacitance of 10 μF and potential difference between its plates equal to 30V has a charge equal to......",
    choices: ["3 × 10⁻⁴ C", "9 × 10⁻⁴ C", "12 × 10⁻⁴ C", "15 × 10⁻⁴ C"],
    answer: 0,
    teach: ct(
      [["C", "10 μF = 10 × 10⁻⁶ F"], ["ΔV", "30 V"]],
      "The charge q on the capacitor, in coulombs.",
      "q = C ΔV",
      "Charge stored equals capacitance multiplied by potential difference across the plates.",
      ["q = (10 × 10⁻⁶ F)(30 V)", "q = 300 × 10⁻⁶ C = 3 × 10⁻⁴ C"],
      "<b>A</b> — 3 × 10⁻⁴ C"
    ),
    practice: pr(
      "A capacitor with a capacitance of 15 μF has a potential difference of 40 V between its plates. What is its charge?",
      ["3.75 × 10⁻⁴ C", "6.0 × 10⁻⁴ C", "2.67 × 10⁻⁴ C", "1.2 × 10⁻³ C"],
      1,
      "q = CΔV = (15 × 10⁻⁶ F)(40 V) = 600 × 10⁻⁶ C = 6.0 × 10⁻⁴ C."
    )
  });
  qs.push({
    id: "7.53", chapterId: 21, unit: U3, type: "concept",
    question: "It is possible to control the capacitance of a capacitor by changing the following factors except.",
    choices: ["The charge of the capacitor", "The dielectric", "The distance between the plates", "Surface area of the conductor"],
    answer: 0,
    teach: cc(
      "Which listed factor does NOT change the capacitance of a given capacitor?",
      "Capacitance depends on plate area, plate separation and the dielectric. It does not depend on how much charge is placed on the plates.",
      "Therefore <strong>the charge of the capacitor</strong> (choice A) is the exception. Adding charge raises ΔV in proportion, leaving C = q/ΔV unchanged.",
      "Changing the dielectric, plate spacing or plate area all change C, so B, C and D are genuine ways to control capacitance."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 7.54 – 7.71 (Current, Power, Energy)                                   */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "7.54", chapterId: 22, unit: U4, type: "concept",
    question: "The flow of positive charges from the positive plate to the negative plate is......",
    choices: ["Conventional current", "Electric energy", "Voltage", "Electric force"],
    answer: 0,
    teach: cc(
      "What name is given to the flow of positive charge from the positive terminal to the negative terminal?",
      "By convention, current is taken to flow from positive to negative. This is called <strong>conventional current</strong>; electrons actually move the other way.",
      "Choice <strong>A</strong> is correct.",
      "Electric energy is measured in joules, voltage in volts, and electric force in newtons — none describes a flow of charge."
    )
  });
  qs.push({
    id: "7.55", chapterId: 22, unit: U4, type: "calc",
    question: "Calculate the electric current in a wire, if a 4 C charge flows in it during 8 s.",
    choices: ["0.25 A", "0.5 A", "2 A", "16 A"],
    answer: 1,
    teach: ct(
      [["q", "4 C"], ["t", "8 s"]],
      "The electric current I, in amperes.",
      "I = q / t",
      "Current is the rate of charge flow: charge divided by time. One ampere is one coulomb per second.",
      ["I = q/t = 4 C / 8 s", "I = 0.5 A"],
      "<b>B</b> — 0.5 A"
    ),
    practice: pr(
      "Calculate the electric current in a wire if an 18 C charge flows through it during 6 s.",
      ["0.33 A", "3 A", "12 A", "108 A"],
      1,
      "I = q/t = 18 C / 6 s = 3 A."
    )
  });
  qs.push({
    id: "7.56", chapterId: 22, unit: U4, type: "concept",
    question: "The unit (Ampere) is equivalent to ......",
    choices: ["C.s", "C.V", "C/V", "C/s"],
    answer: 3,
    teach: cc(
      "Start from the definition of current to find the ampere in base units.",
      "I = q/t, so the unit of current is coulomb per second: 1 A = 1 C/s.",
      "Choice <strong>D</strong>, C/s, is correct.",
      "C·s is charge multiplied by time, C·V is energy (joules, since W = qV), and C/V is capacitance (farads)."
    )
  });
  qs.push({
    id: "7.57", chapterId: 22, unit: U4, type: "concept",
    question: "The rate of converting energy is known as ....",
    choices: ["Current", "Energy", "Voltage", "Power"],
    answer: 3,
    teach: cc(
      "Which quantity means energy transferred or converted per second?",
      "Power is the rate of energy conversion: P = E/t, measured in watts (1 W = 1 J/s).",
      "Choice <strong>D</strong>, Power, is correct.",
      "Current is charge flow (A), energy is measured in joules, and voltage is energy per charge (V)."
    )
  });
  qs.push({
    id: "7.58", chapterId: 22, unit: U4, type: "calc",
    question: "A lamp is 6 W powers and 24 V voltage, so the electric current is ...... Ampere.",
    choices: ["0.25A", "0.5 A", "2A", "4 A"],
    answer: 0,
    teach: ct(
      [["P", "6 W"], ["ΔV", "24 V"]],
      "The current I through the lamp, in amperes.",
      "I = P / ΔV",
      "Electric power is P = IΔV, so current equals power divided by voltage.",
      ["I = P/ΔV = 6 W / 24 V", "I = 0.25 A"],
      "<b>A</b> — 0.25 A"
    ),
    practice: pr(
      "A lamp is rated 12 W and 24 V. What electric current flows through it?",
      ["0.5 A", "2 A", "12 A", "288 A"],
      0,
      "I = P/ΔV = 12 W / 24 V = 0.5 A."
    )
  });
  qs.push({
    id: "7.59", chapterId: 22, unit: U4, type: "calc",
    question: "A lamp is 6 W power and 240 V voltage, so the electric current is ...... Ampere.",
    choices: ["0.025A", "0.25 A", "0.5A", "2 A"],
    answer: 0,
    teach: ct(
      [["P", "6 W"], ["ΔV", "240 V"]],
      "The current I through the lamp, in amperes.",
      "I = P / ΔV",
      "Power equals current times voltage, so rearrange P = IΔV to I = P/ΔV.",
      ["I = 6 W / 240 V", "I = 0.025 A (25 mA)"],
      "<b>A</b> — 0.025 A"
    ),
    practice: pr(
      "A lamp is rated 12 W and 240 V. What electric current flows through it?",
      ["0.025 A", "0.5 A", "0.05 A", "2 A"],
      2,
      "I = P/ΔV = 12 W / 240 V = 0.05 A."
    )
  });
  qs.push({
    id: "7.60", chapterId: 22, unit: U4, type: "concept",
    question: "The dissipated power in conductor is proportional ...",
    choices: ["Inversely with both resistance and squared current", "Directly with both resistance and squared current", "Directly with resistance and inversely with squared current", "Inversely with resistance and directly with squared current"],
    answer: 1,
    teach: cc(
      "How does the heating power of a resistor depend on resistance R and current I?",
      "Joule heating is P = I²R. So power is directly proportional to both R and I².",
      "Choice <strong>B</strong> matches P = I²R: doubling R doubles P; doubling I makes P four times larger.",
      "The other choices claim inverse proportionality to R or I², which contradicts P = I²R."
    )
  });
  qs.push({
    id: "7.61", chapterId: 22, unit: U4, type: "calc",
    question: "Calculate the electric potential in a 1500 W power, if the flows current is 5 A.",
    choices: ["200 V", "300 V", "500 V", "1500 V"],
    answer: 1,
    teach: ct(
      [["P", "1500 W"], ["I", "5 A"]],
      "The electric potential difference ΔV, in volts.",
      "ΔV = P / I",
      "From P = IΔV, divide both sides by I to get voltage = power / current.",
      ["ΔV = 1500 W / 5 A", "ΔV = 300 V"],
      "<b>B</b> — 300 V"
    ),
    practice: pr(
      "Calculate the electric potential difference when the power is 900 W and the current is 3 A.",
      ["100 V", "300 V", "600 V", "2700 V"],
      1,
      "ΔV = P/I = 900 W / 3 A = 300 V."
    )
  });
  qs.push({
    id: "7.62", chapterId: 22, unit: U4, type: "calc",
    question: "An electric lamp has 5Ω resistance, flows in it 3 A current, so its electric power is..... Watt.",
    choices: ["5", "9", "14", "45"],
    answer: 3,
    teach: ct(
      [["R", "5 Ω"], ["I", "3 A"]],
      "The electric power P, in watts.",
      "P = I² R",
      "We know current and resistance but not voltage, so use the power form P = I²R.",
      ["P = (3 A)²(5 Ω)", "P = 9 × 5 = 45 W"],
      "<b>D</b> — 45 W"
    ),
    practice: pr(
      "An electric lamp has a resistance of 6 Ω, and a current of 4 A flows through it. What is its electric power?",
      ["24 W", "10 W", "48 W", "96 W"],
      3,
      "P = I²R = (4 A)²(6 Ω) = 16 × 6 = 96 W."
    )
  });
  qs.push({
    id: "7.63", chapterId: 22, unit: U4, type: "calc",
    question: "Calculate the electric current in a 32 W power and 2 Ω resistance.",
    choices: ["2 A", "4 A", "8 A", "16 A"],
    answer: 1,
    teach: ct(
      [["P", "32 W"], ["R", "2 Ω"]],
      "The electric current I, in amperes.",
      "P = I²R  →  I = √(P/R)",
      "Power and resistance are known; P = I²R lets us solve for I² and then take the positive square root.",
      ["I² = P/R = 32 W / 2 Ω = 16 A²", "I = √16 = 4 A"],
      "<b>B</b> — 4 A"
    ),
    practice: pr(
      "Calculate the electric current in a device that dissipates 72 W of power and has a resistance of 2 Ω.",
      ["6 A", "36 A", "12 A", "4 A"],
      0,
      "I² = P/R = 72/2 = 36, so I = √36 = 6 A."
    )
  });
  qs.push({
    id: "7.64", chapterId: 22, unit: U4, type: "calc",
    question: "If a 2 mA electric current flows in 20 Ω resistance, so the dissipated power equals ........... Watt.",
    choices: ["2 × 10⁻⁵", "4 × 10⁻⁵", "8 × 10⁻⁵", "16 × 10⁻⁵"],
    answer: 2,
    teach: ct(
      [["I", "2 mA = 2 × 10⁻³ A"], ["R", "20 Ω"]],
      "The power dissipated in the resistor, in watts.",
      "P = I² R",
      "Current and resistance are given, so P = I²R is the direct formula. Convert milliamperes to amperes first.",
      ["I = 2 × 10⁻³ A;  I² = 4 × 10⁻⁶ A²", "P = (4 × 10⁻⁶)(20 Ω)", "P = 8 × 10⁻⁵ W"],
      "<b>C</b> — 8 × 10⁻⁵ W"
    ),
    practice: pr(
      "If a 3 mA electric current flows through a 50 Ω resistor, the dissipated power equals",
      ["1.5 × 10⁻⁴ W", "4.5 × 10⁻⁴ W", "1.5 × 10⁻¹ W", "9.0 × 10⁻⁴ W"],
      1,
      "I = 3 × 10⁻³ A, so I² = 9 × 10⁻⁶ A². P = I²R = (9 × 10⁻⁶)(50) = 4.5 × 10⁻⁴ W."
    )
  });
  qs.push({
    id: "7.65", chapterId: 22, unit: U4, type: "concept",
    question: "A 4 kilowatt. Hour equals a power of ....",
    choices: ["1 Watt for 4 hours", "4000 Watt for 1 hour", "1000 Watt for 1 hour", "4000 Watt for 4 hours"],
    answer: 1,
    teach: cc(
      "Interpret 4 kilowatt-hours as an amount of energy.",
      "1 kWh is the energy used by 1000 W for 1 hour. So 4 kWh = 4000 W × 1 h (or 1000 W × 4 h).",
      "Choice <strong>B</strong>, 4000 Watt for 1 hour, equals 4 kWh.",
      "1 W for 4 h = 0.004 kWh; 1000 W for 1 h = 1 kWh; 4000 W for 4 h = 16 kWh."
    )
  });
  qs.push({
    id: "7.66", chapterId: 22, unit: U4, type: "calc",
    question: "An electric lamp has 50 W power, 10 V voltage, so the resistance of it is...",
    choices: ["2 Ω", "4 Ω", "10 Ω", "20 Ω"],
    answer: 0,
    teach: ct(
      [["P", "50 W"], ["ΔV", "10 V"]],
      "The resistance R of the lamp, in ohms.",
      "P = (ΔV)² / R  →  R = (ΔV)² / P",
      "Power and voltage are known, so use P = V²/R and rearrange for R.",
      ["R = (10 V)² / 50 W = 100 / 50", "R = 2 Ω"],
      "<b>A</b> — 2 Ω"
    ),
    practice: pr(
      "A lamp is rated 20 W, 10 V. What is its resistance?",
      ["0.5 Ω", "2 Ω", "5 Ω", "200 Ω"],
      2,
      "R = (ΔV)²/P = (10 V)²/20 W = 100/20 = 5 Ω."
    )
  });
  qs.push({
    id: "7.67", chapterId: 22, unit: U4, type: "calc",
    question: "Saad used an electric lamp its power is 0.2 kW for 12 h, calculate the dissipated Energy in (kW·h).",
    choices: ["2", "2.4", "2.5", "3"],
    answer: 1,
    teach: ct(
      [["P", "0.2 kW"], ["t", "12 h"]],
      "The energy used, in kilowatt-hours (kWh).",
      "E = P t   (with P in kW and t in hours)",
      "Kilowatt-hours come directly from multiplying power in kilowatts by time in hours. No conversion to watts is needed.",
      ["E = (0.2 kW)(12 h)", "E = 2.4 kWh"],
      "<b>B</b> — 2.4 (kWh)"
    ),
    practice: pr(
      "Saad uses an electric lamp of power 0.5 kW for 6 h. Calculate the energy used in (kW·h).",
      ["0.083", "3", "12", "30"],
      1,
      "E = Pt = (0.5 kW)(6 h) = 3 kWh."
    )
  });
  qs.push({
    id: "7.68", chapterId: 22, unit: U4, type: "calc",
    question: "A house of 6 rooms, each room has 10 lamps, each lamp is 100 W power, if all the lamps lighted for one minute, how much is the dissipated energy (Joule)?",
    choices: ["360 kJ", "400 kJ", "500 kJ", "600kJ"],
    answer: 0,
    teach: ct(
      [["number of lamps", "6 rooms × 10 lamps = 60 lamps"], ["power per lamp", "100 W"], ["time", "1 min = 60 s"]],
      "The total energy used, in joules.",
      "P<sub>total</sub> = N × P<sub>lamp</sub>,   E = P<sub>total</sub> t",
      "Add the power of all lamps, then multiply by the time in seconds to get energy in joules.",
      ["P<sub>total</sub> = 6 × 10 × 100 W = 6000 W", "E = (6000 W)(60 s) = 360,000 J", "E = 360 kJ"],
      "<b>A</b> — 360 kJ"
    ),
    practice: pr(
      "A house has 5 rooms with 4 lamps of 100 W in each room. If all the lamps are on for one minute, how much energy do they use?",
      ["2 kJ", "12 kJ", "120 kJ", "2000 J"],
      2,
      "P_total = 5 × 4 × 100 W = 2000 W. E = Pt = 2000 W × 60 s = 120,000 J = 120 kJ."
    )
  });
  qs.push({
    id: "7.69", chapterId: 22, unit: U4, type: "calc",
    question: "A battery (10 V voltage), How much time does it need to produce 500J energy in a circuit flows in it 0.5A current?",
    choices: ["20 s", "50 s", "100 s", "1000 s"],
    answer: 2,
    teach: ct(
      [["ΔV", "10 V"], ["I", "0.5 A"], ["E", "500 J"]],
      "The time t needed, in seconds.",
      "E = P t, with P = I ΔV  →  t = E / (I ΔV)",
      "Find the power from P = IΔV, then use E = Pt rearranged for time. Energy is in joules, so time comes out in seconds.",
      ["P = (0.5 A)(10 V) = 5 W", "t = E/P = 500 J / 5 W", "t = 100 s"],
      "<b>C</b> — 100 s"
    ),
    practice: pr(
      "A battery of 12 V supplies a current of 0.5 A through a circuit. How much time does it need to produce 900 J of energy?",
      ["50 s", "100 s", "150 s", "300 s"],
      2,
      "P = IΔV = (0.5 A)(12 V) = 6 W. t = E/P = 900 J / 6 W = 150 s."
    )
  });
  qs.push({
    id: "7.70", chapterId: 22, unit: U4, type: "calc",
    question: "An electrical heater with resistance of 12 Ω works on potential difference equals 120 V. The amount of thermal energy in joule produced in 10 s is.",
    choices: ["1200", "12000", "2400 V", "24000"],
    answer: 1,
    teach: ct(
      [["R", "12 Ω"], ["ΔV", "120 V"], ["t", "10 s"]],
      "The thermal energy produced, in joules.",
      "E = (ΔV)² t / R",
      "Voltage, resistance and time are known, so use the power form P = (ΔV)²/R and multiply by time.",
      ["P = (120 V)² / 12 Ω = 14,400 / 12 = 1200 W", "E = Pt = (1200 W)(10 s)", "E = 12,000 J"],
      "<b>B</b> — 12000 (J)"
    ),
    practice: pr(
      "An electrical heater with a resistance of 10 Ω works on a potential difference of 100 V. How much thermal energy in joules is produced in 20 s?",
      ["2000 J", "10000 J", "200000 J", "20000 J"],
      3,
      "P = V²/R = (100)²/10 = 1000 W. E = Pt = 1000 W × 20 s = 20,000 J."
    )
  });
  qs.push({
    id: "7.71", chapterId: 22, unit: U4, type: "calc",
    question: "A current with a magnitude of 10 A passes through an electrical heater when connected with potential difference of 120 V. If a kilowatt-hour costs 0.10 SR, and the heater was turned on for an average of 200 h. Then the total cost is ....",
    choices: ["1.2 SR", "2.4 SR", "24 SR", "240 SR"],
    answer: 2,
    teach: ct(
      [["I", "10 A"], ["ΔV", "120 V"], ["t", "200 h"], ["price", "0.10 SR per kWh"]],
      "The total cost of running the heater.",
      "P = IΔV,   E (kWh) = P (kW) × t (h),   cost = E × price",
      "First find power, convert it to kilowatts, multiply by hours to get kWh, then multiply by the price per kWh.",
      ["P = (10 A)(120 V) = 1200 W = 1.2 kW", "E = (1.2 kW)(200 h) = 240 kWh", "Cost = (240 kWh)(0.10 SR/kWh) = 24 SR"],
      "<b>C</b> — 24 SR"
    ),
    practice: pr(
      "A current of 8.0 A passes through an electrical heater connected to a potential difference of 200 V. If one kilowatt-hour costs 0.10 SR and the heater runs for an average of 150 h, what is the total cost?",
      ["2.4 SR", "24 SR", "240 SR", "12 SR"],
      1,
      "P = IΔV = (8.0 A)(200 V) = 1600 W = 1.6 kW. E = (1.6 kW)(150 h) = 240 kWh. Cost = 240 × 0.10 = 24 SR."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 7.72 – 7.84 (Ohm's law, meters, resistance)                            */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "7.72", chapterId: 22, unit: U5, type: "concept",
    question: "A device that is used to measure the potential difference (voltage).",
    choices: ["Ammeter", "Ohmmeter", "Voltmeter", "Spectrometer"],
    answer: 2,
    teach: cc(
      "Which instrument measures potential difference across a component?",
      "A voltmeter measures voltage and is connected in parallel across the component.",
      "Choice <strong>C</strong>, Voltmeter, is correct.",
      "An ammeter measures current, an ohmmeter measures resistance, and a spectrometer analyses light or mass spectra — not voltage."
    )
  });
  qs.push({
    id: "7.73", chapterId: 22, unit: U5, type: "concept",
    question: "The intensity of a direct current is directly proportional to the potential difference at constant temperature. This is .............",
    choices: ["Ohm's Law", "Newton's", "Joule's Law", "Boyle's Law"],
    answer: 0,
    teach: cc(
      "Which law states that current is directly proportional to potential difference at constant temperature?",
      "Ohm's law: I ∝ V (or V ∝ I) for a metallic conductor at constant temperature. The constant of proportionality is resistance.",
      "Choice <strong>A</strong>, Ohm's Law, is correct.",
      "Newton's laws concern motion and force, Joule's law concerns heating, and Boyle's law concerns gases."
    )
  });
  qs.push({
    id: "7.74", chapterId: 22, unit: U5, type: "concept",
    question: "Which circuit satisfies Ohm's Low?",
    choices: ["A", "B", "C", "D"],
    answer: 0, figure: "saat-7.74",
    teach: cc(
      "To test Ohm's law, both current through the resistor and voltage across the resistor must be measured correctly.",
      "The ammeter must be in series with the resistor, and the voltmeter must be in parallel with the resistor.",
      "In circuit <strong>A</strong>, the ammeter is in series with the circuit and the voltmeter is connected across the resistor — the correct arrangement. That is choice A.",
      "B has no ammeter and places the voltmeter across the battery. C places the voltmeter in series with the resistor, blocking most current. D has an ammeter but no voltmeter."
    )
  });
  qs.push({
    id: "7.75", chapterId: 22, unit: U5, type: "concept",
    question: "Ohm's Low states that....",
    choices: ["V ∝ 1/R", "V ∝ t", "V ∝ 1/I", "V ∝ I"],
    answer: 3,
    teach: cc(
      "Which proportionality expresses Ohm's law at constant temperature?",
      "Ohm's law says the current through a conductor is directly proportional to the potential difference across it: V ∝ I (or I ∝ V).",
      "Choice <strong>D</strong>, V ∝ I, is correct. The constant ratio V/I is the resistance R.",
      "V ∝ 1/R is not Ohm's law (R is constant for a given ohmic conductor). V ∝ t and V ∝ 1/I are unrelated to the law."
    )
  });
  qs.push({
    id: "7.76", chapterId: 22, unit: U5, type: "calc",
    question: "If you connect a 50 V battery with a resistance of (5 Ω), so the current that flows in the circuit is.......... Ampere.",
    choices: ["1", "5", "10", "20"],
    answer: 2,
    teach: ct(
      [["ΔV", "50 V"], ["R", "5 Ω"]],
      "The current I in the circuit, in amperes.",
      "I = ΔV / R",
      "From Ohm's law R = ΔV/I, rearrange to find current: current equals voltage divided by resistance.",
      ["I = 50 V / 5 Ω", "I = 10 A"],
      "<b>C</b> — 10 A",
      "The book's worked solution prints “= 10 Ω” at the end; the unit of current must be amperes (10 A). The selected choice (10) is correct, and the unit typo is flagged for review."
    ),
    practice: pr(
      "If you connect a 60 V battery to a resistance of 12 Ω, the current that flows in the circuit is .......... Ampere.",
      ["0.2 A", "5 A", "48 A", "720 A"],
      1,
      "I = ΔV/R = 60 V / 12 Ω = 5 A."
    ),
    sourceNote: "Source solution has a unit typo: it writes Ω instead of A for current. Answer choice 10 is still correct."
  });
  qs.push({
    id: "7.77", chapterId: 22, unit: U5, type: "calc",
    question: "A resistance of 2 Ω, its potential difference is 7 V, the current flows in it is...... A.",
    choices: ["0.5", "1.5", "2.5", "3.5"],
    answer: 3,
    teach: ct(
      [["R", "2 Ω"], ["ΔV", "7 V"]],
      "The current I, in amperes.",
      "I = ΔV / R",
      "We know voltage and resistance, so rearrange Ohm's law R = ΔV/I to I = ΔV/R.",
      ["I = 7 V / 2 Ω", "I = 3.5 A"],
      "<b>D</b> — 3.5 A",
      "The book's solution writes the final unit as Ω; since the question asks for current in amperes, the correct unit is A. The value 3.5 is correct."
    ),
    practice: pr(
      "A resistance of 4 Ω has a potential difference of 10 V across it. What current flows in it?",
      ["0.4 A", "2.5 A", "6 A", "40 A"],
      1,
      "I = ΔV/R = 10 V / 4 Ω = 2.5 A."
    ),
    sourceNote: "Source solution labels the result with Ω instead of A. Answer choice 3.5 A is still correct."
  });
  qs.push({
    id: "7.78", chapterId: 22, unit: U5, type: "calc",
    question: "A battery with 12 V is connected to resistance, if the reading of ammeter is 4A, what is the value of the resistance? In Ω.",
    choices: ["0.5", "1.5", "3", "4"],
    answer: 2,
    teach: ct(
      [["ΔV", "12 V"], ["I", "4 A"]],
      "The resistance R, in ohms.",
      "R = ΔV / I",
      "Ohm's law defines resistance as voltage across the resistor divided by current through it.",
      ["R = 12 V / 4 A", "R = 3 Ω"],
      "<b>C</b> — 3 Ω",
      "The book's solution ends with “= 3 V”; the correct unit for resistance is ohms (Ω). The numerical choice 3 is correct."
    ),
    practice: pr(
      "A 24 V battery is connected to a resistor and the ammeter reads 3 A. What is the value of the resistance in Ω?",
      ["8 Ω", "21 Ω", "27 Ω", "72 Ω"],
      0,
      "R = ΔV/I = 24 V / 3 A = 8 Ω."
    ),
    sourceNote: "Source solution has a unit typo: it writes V instead of Ω for resistance. Answer choice 3 is still correct."
  });
  qs.push({
    id: "7.79", chapterId: 22, unit: U5, type: "concept",
    question: "To increase the electric current in a circuit ...",
    choices: ["Increase voltage, decrease resistance", "Increase voltage and resistance together", "Decrease voltage and resistance together", "Decrease voltage, increase resistance"],
    answer: 0,
    teach: cc(
      "Use Ohm's law I = ΔV/R to decide how to make I larger.",
      "Current increases when voltage increases (bigger push) and when resistance decreases (easier path).",
      "Doing both — increase voltage and decrease resistance — increases the current. Choice <strong>A</strong> is correct.",
      "Increasing both V and R has an uncertain effect and usually does not increase I. Decreasing V lowers I. Decreasing V and increasing R both lower I."
    )
  });
  qs.push({
    id: "7.80", chapterId: 22, unit: U5, type: "concept",
    question: "The electric resistance of a conductor is inversely proportional with its .........",
    choices: ["Length", "Temperature", "Cross sectional area", "Type of matter"],
    answer: 2,
    teach: cc(
      "Which property of a wire makes resistance smaller when it is larger?",
      "Resistance is directly proportional to length and inversely proportional to cross-sectional area: a thicker wire has more room for charge to flow, so less resistance.",
      "Choice <strong>C</strong>, cross-sectional area, is correct.",
      "Resistance increases with length and (usually) temperature. Material type affects resistance but is not an inverse proportionality in this list."
    )
  });
  qs.push({
    id: "7.81", chapterId: 22, unit: U5, type: "concept",
    question: "The resistance of the conductors increases as the temperature increases because of:",
    choices: ["The collisions of electrons increase.", "The mobility of atoms decreases.", "The number of electrons decreases.", "The number of atoms increases"],
    answer: 0,
    teach: cc(
      "Why does a metal wire resist more when it gets hotter?",
      "At higher temperature, the atoms of the conductor vibrate more strongly. Electrons collide with them more frequently, which impedes the current more and increases resistance.",
      "Choice <strong>A</strong>, collisions of electrons increase, is correct.",
      "The number of free electrons and the number of atoms do not increase simply because the wire is hotter. Atomic vibrations increase, not 'mobility of atoms decreases' as the cause."
    )
  });
  qs.push({
    id: "7.82", chapterId: 22, unit: U5, type: "concept",
    question: "This symbol represents ............",
    choices: ["Ammeter", "Variable resistor", "Fixed resistor.", "Adjustable resistor"],
    answer: 2, figure: "saat-7.82",
    teach: cc(
      "Identify the circuit symbol shown: a plain zigzag line with no arrow.",
      "A plain zigzag is the standard symbol for a fixed resistor. A variable resistor has an arrow or diagonal line through it.",
      "Choice <strong>C</strong>, fixed resistor, is correct.",
      "It is not an ammeter (a circle with A) and not variable or adjustable (those symbols include an arrow)."
    )
  });
  qs.push({
    id: "7.83", chapterId: 22, unit: U5, type: "concept",
    question: "The variation resistance is used in electric circuits to control in .......",
    choices: ["Voltage", "Current", "Electromotive force", "Time of flow"],
    answer: 1,
    teach: cc(
      "What does a variable resistor (rheostat) control when you change its resistance?",
      "By Ohm's law I = V/R, changing R changes the current through the circuit. That is why variable resistors are used as dimmers and speed controls.",
      "Choice <strong>B</strong>, Current, is correct.",
      "It does not create or control emf, and it does not control the time of flow. It changes current directly by changing resistance."
    )
  });
  qs.push({
    id: "7.84", chapterId: 22, unit: U5, type: "concept",
    question: "The device that is used to measure the resistor in is...",
    choices: ["Ammeter", "Ohmmeter", "Voltmeter", "Galvanometer"],
    answer: 1,
    teach: cc(
      "Which instrument directly measures resistance?",
      "An ohmmeter measures resistance in ohms. It uses its own small source and measures the current that flows.",
      "Choice <strong>B</strong>, Ohmmeter, is correct.",
      "An ammeter measures current, a voltmeter measures voltage, and a galvanometer detects small currents. (Ammeter + voltmeter readings could be used to calculate R, but the dedicated instrument is the ohmmeter.)",
      "The original wording “measure the resistor in is” is kept exactly as printed in SAAT; it means “measure resistance.” The correct choice is still clear: Ohmmeter."
    ),
    sourceNote: "The original question has a wording typo (“measure the resistor in is”); it is preserved as printed. The intended meaning is “measure resistance,” and the answer is Ohmmeter."
  });

  /* ---------------------------------------------------------------------- */
  /* 7.85 – 7.102 (Series and parallel circuits)                            */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "7.85", chapterId: 23, unit: U6, type: "concept",
    question: "Three resistors A, B, and C are connected in electric circuit as shown in the figure, what is the type of this connection?",
    choices: ["All connected on parallel", "All connected in series", "A and B on parallel and C on series.", "A and B on series and C on parallel"],
    answer: 1, figure: "saat-7.85",
    teach: cc(
      "Trace the current path in the figure. A, B and C follow one after another with no branches.",
      "A connection with only one path for the current is a series circuit.",
      "All three resistors are in the same single loop, so they are all connected in <strong>series</strong> — choice B.",
      "There is no junction splitting the current into parallel branches, so none of the choices involving parallel connections applies."
    )
  });
  qs.push({
    id: "7.86", chapterId: 23, unit: U6, type: "calc",
    question: "A student connected three resistors with lamp as shown in the figure, but his partner told him that \" I can connect the lamp with one resistor to get the same illumination but the resistance must be equal to........... (Ω).",
    choices: ["0.33", "1", "2", "3"],
    answer: 3, figure: "saat-7.86",
    teach: ct(
      [["R₁, R₂, R₃", "1 Ω each (three resistors in series with the lamp, from the figure)"], ["configuration", "series"]],
      "The resistance of the single resistor that replaces the three resistors and gives the same current (same illumination).",
      "R<sub>eq</sub> = R₁ + R₂ + R₃",
      "For components in series, the equivalent resistance is the sum of the individual resistances. The same total resistance gives the same current and lamp brightness.",
      ["R<sub>eq</sub> = 1 Ω + 1 Ω + 1 Ω", "R<sub>eq</sub> = 3 Ω"],
      "<b>D</b> — 3 Ω"
    ),
    practice: pr(
      "A student connected three 2 Ω resistors in series with a lamp. One resistor can replace the three and give the same illumination. What must its resistance be?",
      ["0.67 Ω", "2 Ω", "4 Ω", "6 Ω"],
      3,
      "The three resistors are in series: R_eq = 2 Ω + 2 Ω + 2 Ω = 6 Ω.",
      true
    )
  });
  qs.push({
    id: "7.87", chapterId: 23, unit: U6, type: "concept",
    question: "Three resistors are connected on series, the smallest one is 1 Ω and the biggest one is 5Ω, then the equivalent resistance is .........",
    choices: ["Greater than 5 Ω", "Equals to 5 Ω", "Less than 1 Ω", "Equals to 1Ω"],
    answer: 0,
    teach: cc(
      "What can you conclude about the total resistance of three resistors in series if the smallest is 1 Ω and the largest is 5 Ω?",
      "In series, R_eq = R₁ + R₂ + R₃. Adding positive resistances makes the total larger than any individual resistor.",
      "The total must be greater than the largest resistor, 5 Ω — choice A.",
      "It cannot equal 5 Ω or 1 Ω, and it cannot be less than the smallest resistor. Those outcomes are impossible for a series combination."
    )
  });
  qs.push({
    id: "7.88", chapterId: 23, unit: U6, type: "calc",
    question: "The equivalent resistance in the given circuit is:",
    choices: ["1.64 Ω", "6 Ω", "9Ω", "18Ω"],
    answer: 3, figure: "saat-7.88",
    teach: ct(
      [["R₁, R₂, R₃", "3 Ω, 6 Ω, 9 Ω (from the figure)"], ["configuration", "series — one path"]],
      "The equivalent resistance of the circuit, in ohms.",
      "R<sub>eq</sub> = R₁ + R₂ + R₃",
      "The three resistors lie along a single path, so they are in series and their resistances add.",
      ["R<sub>eq</sub> = 3 Ω + 6 Ω + 9 Ω", "R<sub>eq</sub> = 18 Ω"],
      "<b>D</b> — 18 Ω"
    ),
    practice: pr(
      "Three resistors of 4.0 Ω, 8.0 Ω and 12 Ω are connected in series. What is the equivalent resistance of the circuit?",
      ["24 Ω", "12 Ω", "8 Ω", "4 Ω"],
      0,
      "In series, R_eq = 4 + 8 + 12 = 24 Ω.",
      true
    )
  });
  qs.push({
    id: "7.89", chapterId: 23, unit: U6, type: "calc",
    question: "Three resistors R, 3R, and 4R are connected in series, what is the equivalent resistance?",
    choices: ["0.63R", "3R", "4R", "8R"],
    answer: 3,
    teach: ct(
      [["R₁", "R"], ["R₂", "3R"], ["R₃", "4R"]],
      "The equivalent resistance in terms of R.",
      "R<sub>eq</sub> = R₁ + R₂ + R₃",
      "Series resistances simply add. Treat R as an algebraic symbol and collect like terms.",
      ["R<sub>eq</sub> = R + 3R + 4R", "R<sub>eq</sub> = (1 + 3 + 4)R = 8R"],
      "<b>D</b> — 8R"
    ),
    practice: pr(
      "Three resistors R, 2R and 3R are connected in series. What is the equivalent resistance?",
      ["0.5R", "2R", "6R", "5R"],
      2,
      "R_eq = R + 2R + 3R = 6R."
    )
  });
  qs.push({
    id: "7.90", chapterId: 23, unit: U6, type: "concept",
    question: "When 5 different resistors are connected in series, then the current in each is:",
    choices: ["The same but the voltage of each resistance is not the same.", "The same and the voltage of each resistor is the same.", "Not the same but the voltage of each resistance is the same.", "Not the same and the voltage of each resistance is not the same."],
    answer: 0,
    teach: cc(
      "In a series circuit with five different resistors, compare the current through each resistor and the voltage across each.",
      "There is only one path, so the current is the same everywhere. Voltage drop is ΔV = IR, so different resistances have different voltage drops.",
      "Choice <strong>A</strong>: same current, different voltages.",
      "Choices C and D wrongly say currents differ. Choice B wrongly says voltages are equal; equal voltages would require equal resistances."
    )
  });
  qs.push({
    id: "7.91", chapterId: 23, unit: U6, type: "calc",
    question: "What is the voltage of battery in the next circuit?",
    choices: ["0.8", "6", "11", "16"],
    answer: 3, figure: "saat-7.91",
    teach: ct(
      [["R₁, R₂, R₃", "2 Ω, 3 Ω, 3 Ω (from the figure)"], ["I", "2 A (from the figure)"]],
      "The voltage of the battery, in volts.",
      "R<sub>eq</sub> = R₁ + R₂ + R₃,   ΔV = I R<sub>eq</sub>",
      "The resistors are in series with the battery. Add the resistances to get R_eq, then use Ohm's law ΔV = IR_eq for the battery voltage.",
      ["R<sub>eq</sub> = 2 Ω + 3 Ω + 3 Ω = 8 Ω", "ΔV = (2 A)(8 Ω)", "ΔV = 16 V"],
      "<b>D</b> — 16 (V)"
    ),
    practice: pr(
      "Three resistors of 4 Ω, 5 Ω and 5 Ω are connected in series with a battery. If the current in the circuit is 3 A, what is the voltage of the battery?",
      ["4.2 V", "14 V", "42 V", "3 V"],
      2,
      "R_eq = 4 + 5 + 5 = 14 Ω. V = IR_eq = (3 A)(14 Ω) = 42 V.",
      true
    )
  });
  qs.push({
    id: "7.92", chapterId: 23, unit: U6, type: "concept",
    question: "Two resistors R₁ and R₂ are connected in series, then the current that passes in the circuit can be determined as:",
    choices: ["I = V / (R₁ + R₂)", "I = V(R₁ + R₂)", "I = V / (R₁R₂)", "I = R₁R₂ / V"],
    answer: 0,
    teach: cc(
      "Derive the current in a series circuit containing R₁ and R₂ connected to a voltage V.",
      "Series equivalent resistance is R₁ + R₂. Ohm's law gives I = V/R_total.",
      "Therefore I = V/(R₁ + R₂) — choice A.",
      "Multiplying V by (R₁ + R₂) gives wrong units. V/(R₁R₂) uses the wrong equivalent resistance, and R₁R₂/V is not even a current."
    )
  });
  qs.push({
    id: "7.93", chapterId: 23, unit: U6, type: "calc",
    question: "The current that passes in the following circuit equals ..... A.",
    choices: ["12", "6", "5", "2"],
    answer: 2, figure: "saat-7.93",
    teach: ct(
      [["ΔV", "15 V (from the figure)"], ["R₁, R₂", "2 Ω and 1 Ω in series"]],
      "The current I in the circuit, in amperes.",
      "R<sub>eq</sub> = R₁ + R₂,   I = ΔV / R<sub>eq</sub>",
      "The two resistors are in one series loop with the battery. Add them, then apply Ohm's law to the whole circuit.",
      ["R<sub>eq</sub> = 2 Ω + 1 Ω = 3 Ω", "I = 15 V / 3 Ω", "I = 5 A"],
      "<b>C</b> — 5 (A)"
    ),
    practice: pr(
      "A 24 V battery is connected to a 4 Ω resistor and a 2 Ω resistor in series. What is the current that passes in the circuit?",
      ["4 A", "6 A", "8 A", "12 A"],
      0,
      "R_eq = 4 Ω + 2 Ω = 6 Ω. I = V/R_eq = 24 V / 6 Ω = 4 A.",
      true
    )
  });
  qs.push({
    id: "7.94", chapterId: 23, unit: U6, type: "calc",
    question: "Determine the voltage of 5 Ω resistance in the following circuit.",
    choices: ["1", "5", "10", "20"],
    answer: 2, figure: "saat-7.94",
    teach: ct(
      [["R₁, R₂, R₃", "2 Ω, 5 Ω, 3 Ω in series (from the figure)"], ["ΔV", "20 V (from the figure)"]],
      "The voltage across the 5 Ω resistor.",
      "R<sub>eq</sub> = R₁ + R₂ + R₃,   I = ΔV/R<sub>eq</sub>,   ΔV₅ = I R₅",
      "First find the current common to all series resistors, then use ΔV = IR for the 5 Ω resistor alone.",
      ["R<sub>eq</sub> = 2 + 5 + 3 = 10 Ω", "I = 20 V / 10 Ω = 2 A", "ΔV₅ = (2 A)(5 Ω) = 10 V"],
      "<b>C</b> — 10 (V)"
    ),
    practice: pr(
      "Resistors of 4 Ω, 8 Ω and 6 Ω are connected in series across a 36 V battery. What is the voltage across the 8 Ω resistor?",
      ["4 V", "8 V", "16 V", "18 V"],
      2,
      "R_eq = 4 + 8 + 6 = 18 Ω. I = 36/18 = 2 A. V₈ = IR = 2 × 8 = 16 V.",
      true
    )
  });
  qs.push({
    id: "7.95", chapterId: 23, unit: U6, type: "calc",
    question: "The equivalent resistance in the given circuit is:",
    choices: ["4R", "15/R", "4/R", "R/4"],
    answer: 0, figure: "saat-7.95",
    teach: ct(
      [["resistors", "four identical resistors R, following one another along the loop (from the figure)"], ["connection", "series — one continuous path"]],
      "The equivalent resistance in terms of R.",
      "R<sub>eq</sub> = R + R + R + R",
      "Although the diagram is folded, the four resistors form a single unbranched loop with the battery, so they are in series and add.",
      ["R<sub>eq</sub> = R + R + R + R", "R<sub>eq</sub> = 4R"],
      "<b>A</b> — 4R"
    ),
    practice: pr(
      "Five identical resistors R are connected in series with a battery. What is the equivalent resistance in terms of R?",
      ["5R", "5/R", "R/5", "25R"],
      0,
      "For five identical resistors in series, R_eq = R + R + R + R + R = 5R.",
      true
    )
  });
  qs.push({
    id: "7.96", chapterId: 23, unit: U6, type: "concept",
    question: "A circuit with battery and two resistors R1, R2 (different values), when calculating the current and the voltage we find out that.",
    choices: ["Same currents, different voltages", "Different currents and voltages", "Same currents and voltages", "Different currents, same voltages"],
    answer: 3, figure: "saat-7.96",
    teach: cc(
      "The figure shows R₁ and R₂ connected in parallel across the battery.",
      "Parallel branches share the same potential difference (same voltage), but the current in each branch is I = V/R. Different resistances therefore draw different currents.",
      "Choice <strong>D</strong>: different currents, same voltages.",
      "The branches are not in series, so the currents are not equal. The voltage is the same, not different. 'Same currents and voltages' would need equal resistors and a series connection, which does not match the figure."
    )
  });
  qs.push({
    id: "7.97", chapterId: 23, unit: U6, type: "calc",
    question: "The equivalent resistance in the given circuit is:",
    choices: ["2 Ω", "3 Ω", "6 Ω", "9 Ω"],
    answer: 0, figure: "saat-7.97",
    teach: ct(
      [["R₁", "3 Ω (top branch, from the figure)"], ["R₂", "6 Ω (bottom branch, from the figure)"], ["connection", "parallel — same two nodes"]],
      "The equivalent resistance of the parallel pair, in ohms.",
      "1/R<sub>eq</sub> = 1/R₁ + 1/R₂   or   R<sub>eq</sub> = R₁R₂/(R₁ + R₂)",
      "Both resistors are connected across the same two terminals, so they are in parallel. Use the product-over-sum shortcut for two branches.",
      ["R<sub>eq</sub> = (3 Ω × 6 Ω) / (3 Ω + 6 Ω)", "R<sub>eq</sub> = 18 Ω² / 9 Ω", "R<sub>eq</sub> = 2 Ω"],
      "<b>A</b> — 2 Ω"
    ),
    practice: pr(
      "A 4 Ω resistor and a 12 Ω resistor are connected in parallel. What is the equivalent resistance?",
      ["3 Ω", "4 Ω", "8 Ω", "16 Ω"],
      0,
      "R_eq = (4 × 12)/(4 + 12) = 48/16 = 3 Ω.",
      true
    )
  });
  qs.push({
    id: "7.98", chapterId: 23, unit: U6, type: "calc",
    question: "Twelve resistors, each one is 24 Ω in a parallel circuit, the equivalent resistance is...",
    choices: ["2 Ω", "3 Ω", "6 Ω", "24 Ω"],
    answer: 0,
    teach: ct(
      [["n", "12 identical resistors"], ["R", "24 Ω each"], ["connection", "parallel"]],
      "The equivalent resistance of all twelve resistors.",
      "For n identical resistors in parallel: R<sub>eq</sub> = R / n",
      "Each resistor is a separate parallel branch. For identical branches, the equivalent resistance is one branch resistance divided by the number of branches.",
      ["R<sub>eq</sub> = 24 Ω / 12", "R<sub>eq</sub> = 2 Ω"],
      "<b>A</b> — 2 Ω"
    ),
    practice: pr(
      "Ten resistors, each of 30 Ω, are connected in parallel. What is the equivalent resistance?",
      ["3 Ω", "10 Ω", "30 Ω", "300 Ω"],
      0,
      "For ten identical 30 Ω resistors in parallel: R_eq = R/n = 30 Ω / 10 = 3 Ω."
    )
  });
  qs.push({
    id: "7.99", chapterId: 23, unit: U6, type: "concept",
    question: "The equivalent resistance for parallel different resistors is ........",
    choices: ["Equals to the least resistance", "Equals to the highest resistance", "Less than the least resistance", "Bigger than the highest resistance"],
    answer: 2,
    teach: cc(
      "How does the equivalent resistance of a parallel combination compare with the individual branch resistances?",
      "Adding a parallel branch gives current another path, so the total current is larger for the same voltage. Therefore the equivalent resistance is smaller than any single branch resistance.",
      "Choice <strong>C</strong>, less than the least resistance, is correct.",
      "It cannot equal either extreme (except in the limit of infinitely many branches) and cannot be larger than the highest resistance — that describes a series combination."
    )
  });
  qs.push({
    id: "7.100", chapterId: 23, unit: U6, type: "calc",
    question: "Two resistors each has value 8Ω are connected in parallel, if the net current in the circuit is 6A, what is the value of current through the resistors?",
    choices: ["2 A", "3 A", "6 A", "8 A"],
    answer: 1,
    teach: ct(
      [["R₁ = R₂", "8 Ω each, in parallel"], ["I<sub>total</sub>", "6 A"]],
      "The current through each resistor.",
      "I<sub>total</sub> = I₁ + I₂; equal parallel branches split the total current equally",
      "Both branches have the same resistance and the same voltage, so they carry equal currents. The total current splits equally between them.",
      ["I₁ = I₂ = I<sub>total</sub> / 2", "I₁ = I₂ = 6 A / 2 = 3 A"],
      "<b>B</b> — 3 A"
    ),
    practice: pr(
      "Two 12 Ω resistors are connected in parallel. If the net current in the circuit is 10 A, what is the current through each resistor?",
      ["2 A", "5 A", "10 A", "20 A"],
      1,
      "The branches are identical, so the 10 A total current divides equally: 10 A / 2 = 5 A in each resistor."
    )
  });
  qs.push({
    id: "7.101", chapterId: 23, unit: U6, type: "concept",
    question: "In the chart, 6 lamps in a circuit, if lamp 1 burnt out, what will happen to the other lamps' glow?",
    choices: ["All lamps glow the same", "Lamps (3,4,5,6) glow less", "Lamp 2 glows less", "Lamp 2 glows more"],
    answer: 0, figure: "saat-7.101",
    teach: cc(
      "Look at how the lamps are connected in the figure: each lamp is on its own parallel branch across the battery.",
      "In a parallel circuit, each branch gets the full battery voltage, so each lamp's brightness is set by that voltage and its own resistance. Removing lamp 1 does not change the voltage across the other branches.",
      "The other lamps keep the same voltage, so they glow the same — choice A. Only the total current from the battery decreases.",
      "The lamps do not share a single path, so they do not lose voltage or current when lamp 1 opens. Lamp 2 is on its own parallel branch and is unaffected as well."
    )
  });
  qs.push({
    id: "7.102", chapterId: 23, unit: U6, type: "concept",
    question: "The next circuit has a battery and two lamps, if you only have one chance to neither of the lamps glow, at which point will you cut the circuit?",
    choices: ["1", "2", "3", "4"],
    answer: 0, figure: "saat-7.102",
    teach: cc(
      "Find the one wire that is common to both lamp branches — cutting it must stop current to both lamps.",
      "The battery sits on the top wire before the branches split. Every current leaving the battery must pass point 1. Points 2, 3 and 4 are located on individual branch paths, so cutting one of them stops only that branch.",
      "Cutting at point <strong>1</strong> disconnects the battery from the entire rest of the circuit, so neither lamp glows — choice A.",
      "Cutting at 2 or 3 stops only one lamp (lamp 2 or lamp 3), leaving the other lit. Cutting at 4 also lies on the lamp-3 branch path, so lamp 2 still glows."
    )
  });

  PP.saatCh7 = qs;
})();
