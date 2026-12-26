/* ==========================================================================
   Physics Final Study Platform — SAAT Chapter 8 (8.1 – 8.29, 29 questions)
   Original wording and choices are preserved from SAAT/saat.pdf.
   Questions after 8.29 (8.30–8.34) are outside the requested range.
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

  const U1 = "8.1 · Magnetic Fields";
  const U2 = "8.2 · Magnetic Forces & Meters";
  const U3 = "8.3 · Electromagnetic Induction";
  const U4 = "8.4 · AC & Transformers";

  /* ---------------------------------------------------------------------- */
  /* 8.1 – 8.9                                                              */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "8.1", chapterId: 24, unit: U1, type: "concept",
    question: "The number of magnetic field lines that pass a surface is ....",
    choices: ["Electromagnetic Flux", "Magnetic Field", "Electromagnetic Field", "Magnetic Flux"],
    answer: 3,
    teach: cc(
      "What is the name for the number of magnetic field lines passing through a surface?",
      "Magnetic flux is defined as the number of magnetic field lines that pass through a surface. It measures the total magnetic field passing through a given area.",
      "Choice <strong>D</strong>, Magnetic Flux, is correct.",
      "Magnetic field (B) is the field strength itself, measured in tesla. 'Electromagnetic flux' and 'electromagnetic field' are not the standard terms for this quantity."
    )
  });
  qs.push({
    id: "8.2", chapterId: 24, unit: U1, type: "concept",
    question: "The magnetic flux is directly proportional to ...",
    choices: ["The magnetic pole type", "The magnetic field intensity", "The magnetic field direction", "The magnetic field shape"],
    answer: 1,
    teach: cc(
      "What does the amount of magnetic flux through a surface depend on most directly?",
      "Flux is proportional to the magnetic field intensity B (and to the area and orientation of the surface): more field lines per unit area means more flux.",
      "Choice <strong>B</strong>, the magnetic field intensity, is correct.",
      "The type or shape of the magnet and the direction label do not directly measure flux; flux depends on field strength crossing the surface."
    )
  });
  qs.push({
    id: "8.3", chapterId: 24, unit: U1, type: "concept",
    question: "The shape of the magnetic field around a current carrying wire is..........",
    choices: ["Elliptical rings", "Spiral rings", "Oval rings", "Circular rings"],
    answer: 3,
    teach: cc(
      "What shape do the magnetic field lines make around a long straight current-carrying wire?",
      "Around a straight current-carrying wire, the magnetic field lines are concentric circles centred on the wire, in a plane perpendicular to the wire.",
      "Choice <strong>D</strong>, circular rings, is correct.",
      "Ellipses, spirals and ovals would not have the same distance from the wire at every point. A circular field line keeps a constant distance r from a straight wire."
    )
  });
  qs.push({
    id: "8.4", chapterId: 24, unit: U1, type: "concept",
    question: "The magnetic field intensity of current carrying wire is proportional .........",
    choices: ["Reversely with the distance from the wire", "Directly with the distance from the wire", "Reversely with the mass of the wire", "Directly with the mass of the wire"],
    answer: 0,
    teach: cc(
      "How does the magnetic field strength around a long straight current-carrying wire depend on distance?",
      "The field is directly proportional to the current and inversely proportional to the distance from the wire: B ∝ I/r. Moving farther from the wire makes the field weaker.",
      "Choice <strong>A</strong>, inversely with the distance from the wire, is correct.",
      "Directly proportional to distance would mean the field grows as you move away, which is false. The mass of the wire is irrelevant to B ∝ I/r."
    )
  });
  qs.push({
    id: "8.5", chapterId: 24, unit: U1, type: "concept",
    question: "The magnetic field that produced from permanent magnetism is similar to magnetic field that produced from ...",
    choices: ["Wire ring.", "Solenoid coil", "Straight wire", "Circular coil"],
    answer: 1,
    teach: cc(
      "Which current arrangement produces a field pattern that looks like a bar magnet's field?",
      "A long solenoid coil behaves like a bar magnet: one end acts as a north pole and the other as a south pole, with field lines running from N to S outside.",
      "Choice <strong>B</strong>, solenoid coil, is correct.",
      "A straight wire gives circular field lines. A single circular loop or wire ring gives a field pattern that is not the same as a long bar magnet's two-pole pattern."
    )
  });
  qs.push({
    id: "8.6", chapterId: 24, unit: U1, type: "concept",
    question: "One of the factors that affect the magnetic field intensity which is produced around a solenoid coil is...........",
    choices: ["Coil space", "Coil resistance", "Voltage", "Number of loops"],
    answer: 3,
    teach: cc(
      "Which quantity directly controls the strength of an electromagnet's field?",
      "The field of a solenoid increases with the current, the number of loops (turns), how closely they are spaced, and the core material (iron). The number of loops is one of these direct factors.",
      "Choice <strong>D</strong>, number of loops, is correct.",
      "Coil resistance and voltage are not the direct listed factors (voltage can affect current, but it is not the field-determining quantity itself). 'Coil space' is vague; closer spacing helps, but 'number of loops' is the clear direct factor."
    )
  });
  qs.push({
    id: "8.7", chapterId: 24, unit: U2, type: "calc",
    question: "A current of 6A flows in a 2 m length wire lays vertically in a uniform magnetic field (0.5 T), how much is the force that affects the wire in (N)?",
    choices: ["2", "4", "6", "8"],
    answer: 2,
    teach: ct(
      [["I", "6 A"], ["L", "2 m"], ["B", "0.5 T"]],
      "The magnetic force F on the wire, in newtons.",
      "F = I L B sin θ; here the wire is at right angles to B, so F = I L B",
      "The wire lies in the field at 90° (a vertical wire in a horizontal/representative uniform field); use the maximum-force form F = ILB.",
      ["F = (6 A)(2 m)(0.5 T)", "F = 6 × 2 × 0.5 = 6 N"],
      "<b>C</b> — 6 N"
    ),
    practice: pr(
      "A current of 4.0 A flows in a 3.0 m long wire lying at right angles to a uniform magnetic field of 0.25 T. How much is the force that affects the wire in (N)?",
      ["0.33 N", "3.0 N", "12 N", "6.0 N"],
      1,
      "F = ILB = (4.0 A)(3.0 m)(0.25 T) = 3.0 N."
    )
  });
  qs.push({
    id: "8.8", chapterId: 24, unit: U2, type: "concept",
    question: "An attractive force is created between two wires each carries current and the two currents in the ...",
    choices: ["Same direction", "Opposite direction", "Orthogonal", "With an acute angle between them"],
    answer: 0,
    teach: cc(
      "When do two parallel current-carrying wires attract each other?",
      "Each wire's magnetic field exerts a force on the other wire. For parallel wires, currents in the same direction produce attractive forces; currents in opposite directions produce repulsive forces.",
      "Choice <strong>A</strong>, same direction, is correct.",
      "Opposite-direction currents repel. Orthogonal or angled wires do not have the simple parallel-wire attraction described; their force directions vary along the wires."
    )
  });
  qs.push({
    id: "8.9", chapterId: 24, unit: U2, type: "concept",
    question: "The magnetic force between the two wires if the currents in opposite direction is...........",
    choices: ["Attractive", "Parallel", "Orthogonal", "Repulsive"],
    answer: 3,
    teach: cc(
      "What is the force between two parallel wires carrying currents in opposite directions?",
      "Parallel currents in the same direction attract; parallel currents in opposite directions repel. This follows from the right-hand rule and F = ILB on each wire.",
      "Choice <strong>D</strong>, repulsive, is correct.",
      "Attractive applies to currents in the same direction. 'Parallel' and 'orthogonal' describe geometry, not the type of force."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 8.10 – 8.16                                                            */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "8.10", chapterId: 24, unit: U2, type: "calc",
    question: "An electron moves vertically in a magnetic field (0.5 T) at speed of 4 × 10⁷ m/s, if the charge of electron is 1.6 × 10⁻¹⁹ C, how much is the force that affects the electron in (N)?",
    choices: ["1.6 × 10⁻¹⁹", "4.6 × 10⁻¹²", "3.2 × 10⁻¹²", "6.6 × 10⁻⁹"],
    answer: 2,
    teach: ct(
      [["|q|", "1.6 × 10⁻¹⁹ C"], ["v", "4 × 10⁷ m/s"], ["B", "0.5 T"], ["θ", "90° (velocity perpendicular to B)"]],
      "The magnitude of the magnetic force on the electron, in newtons.",
      "F = q v B sin θ  →  F = q v B at 90°",
      "The magnetic force on a moving charge is qvB sin θ. The motion is perpendicular to the field, so sin 90° = 1; use the magnitude of the electron's charge for the size of the force.",
      ["F = (1.6 × 10⁻¹⁹ C)(4 × 10⁷ m/s)(0.5 T)", "F = 1.6 × 4 × 0.5 × 10⁻¹⁹⁺⁷ = 3.2 × 10⁻¹² N"],
      "<b>C</b> — 3.2 × 10⁻¹² N"
    ),
    practice: pr(
      "An electron moves at a speed of 2.0 × 10⁷ m/s perpendicular to a magnetic field of 0.50 T. If the charge of the electron is 1.6 × 10⁻¹⁹ C, how much is the magnetic force that affects it in (N)?",
      ["3.2 × 10⁻¹² N", "8.0 × 10⁻¹² N", "1.6 × 10⁻¹² N", "1.6 × 10⁻¹⁹ N"],
      2,
      "F = qvB = (1.6 × 10⁻¹⁹ C)(2.0 × 10⁷ m/s)(0.50 T) = 1.6 × 10⁻¹² N."
    )
  });
  qs.push({
    id: "8.11", chapterId: 24, unit: U2, type: "concept",
    question: "The recording on magnetic tape can be considered an application for:",
    choices: ["The magnetic force that exerted on charged particle.", "The magnetic field which produces from current.", "The influence of both electric and magnetic fields on the motion of charged particle.", "The magnetic force that exerted on conductor caring current."],
    answer: 0,
    teach: cc(
      "How does magnetic tape store information?",
      "The tape is coated with tiny magnetic particles that can be aligned by a magnetic field. The SAAT text classifies recording on magnetic tape under applications of the magnetic force exerted on a charged particle (the magnetic behaviour of particles in the tape material).",
      "Following the SAAT material, choice <strong>A</strong> is the expected answer.",
      "Choice B refers to the magnetic field produced by a current (electromagnetism). Choice C mentions combined electric and magnetic fields deflecting a moving charge. Choice D is the force on a current-carrying conductor. The course material lists recording on magnetic tape under the first application."
    )
  });
  qs.push({
    id: "8.12", chapterId: 25, unit: U2, type: "concept",
    question: "Khaled has a toy if he move it, it will produce electric energy, this toy can be considered as:",
    choices: ["Electrical Motor", "Electrical Capacitor", "Electrical Resistor", "Electrical Generator"],
    answer: 3,
    teach: cc(
      "The toy converts motion (mechanical energy) into electric energy.",
      "A generator converts mechanical energy into electrical energy by electromagnetic induction. A motor does the reverse: electrical energy into mechanical energy.",
      "Choice <strong>D</strong>, Electrical Generator, is correct.",
      "A motor uses electricity to move; a capacitor stores charge; a resistor opposes current. None of these generates electricity from motion."
    )
  });
  qs.push({
    id: "8.13", chapterId: 25, unit: U2, type: "concept",
    question: "The following diagram represents the composition of:",
    choices: ["Electrical Motor", "Electrical Capacitor", "Electrical Resistor", "Electrical Generator"],
    answer: 3, figure: "saat-8.13",
    teach: cc(
      "Look at the key parts in the diagram: a coil between magnet poles, slip rings, brushes and an external circuit with a lamp.",
      "Slip rings and brushes connect a rotating coil to an external circuit. When a turbine or other source turns the coil in the magnetic field, the changing flux induces an EMF that lights the lamp. That is an AC generator.",
      "Choice <strong>D</strong>, Electrical Generator, is correct.",
      "A motor would use a split-ring commutator and a battery to drive the coil (electrical → mechanical). Capacitors and resistors do not have rotating coils and slip rings."
    )
  });
  qs.push({
    id: "8.14", chapterId: 24, unit: U2, type: "concept",
    question: "The device that is used to detect and measure small current is ...........",
    choices: ["Galvanometer", "Voltmeter", "Generator", "Ohmmeter"],
    answer: 0,
    teach: cc(
      "Which instrument is designed specifically to detect and measure very small currents?",
      "A galvanometer uses a current loop in a magnetic field; its deflection is proportional to current and it can detect currents as small as about 50 μA on full scale.",
      "Choice <strong>A</strong>, Galvanometer, is correct.",
      "A voltmeter measures potential difference, a generator produces electricity, and an ohmmeter measures resistance. None is the standard instrument for detecting tiny currents."
    )
  });
  qs.push({
    id: "8.15", chapterId: 24, unit: U2, type: "concept",
    question: "The device in the next figure is ...........",
    choices: ["Generator", "Voltmeter", "Ammeter", "Ohmmeter"],
    answer: 2, figure: "saat-8.15",
    teach: cc(
      "In the figure, a galvanometer G is connected at the bottom of a network, with a resistor above it. The question asks what the whole device acts as.",
      "A galvanometer can be converted into an ammeter by connecting a low-resistance shunt in parallel with it. An ammeter is connected in series in the circuit to measure current.",
      "Choice <strong>C</strong>, Ammeter, is correct.",
      "A voltmeter would need a high resistance in series with the galvanometer, not a low-resistance parallel connection. Generator and ohmmeter do not match the meter circuit shown."
    )
  });
  qs.push({
    id: "8.16", chapterId: 24, unit: U2, type: "concept",
    question: "Which of the following electric circuits is correct for the ammeter and voltmeter:",
    choices: ["A", "B", "C", "D"],
    answer: 2, figure: "saat-8.16",
    teach: cc(
      "For a correct measurement, the ammeter must be in series with the resistor and the voltmeter in parallel with the resistor.",
      "Current must pass through the ammeter, so it goes in the main loop in series. The voltmeter measures the voltage across the resistor, so it forms a separate parallel branch across the resistor only.",
      "In circuit <strong>C</strong>, the voltmeter is connected across the resistor and the ammeter is in the main series loop. That is choice C.",
      "In A and B, the voltmeter is placed in the main loop (in series) and blocks current. In D, the ammeter is placed in a parallel branch across the resistor, so it does not measure the main current correctly."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 8.17 – 8.24                                                            */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "8.17", chapterId: 25, unit: U3, type: "concept",
    question: "The scientist that discover the electromagnetic induction is:",
    choices: ["Millikan", "Rontgen", "Thompson", "Faraday"],
    answer: 3,
    teach: cc(
      "Who discovered that a changing magnetic field can induce an EMF?",
      "Michael Faraday discovered electromagnetic induction in 1831. His experiments showed that a moving wire in a magnetic field produces a current.",
      "Choice <strong>D</strong>, Faraday, is correct.",
      "Millikan measured the elementary charge with oil drops; Röntgen discovered X-rays; Thomson worked on cathode rays and the electron."
    )
  });
  qs.push({
    id: "8.18", chapterId: 25, unit: U3, type: "concept",
    question: "In the following diagram, a student put a wire in a magnetic field which is connected to an ammeter and he studied 4 cases as:<br>&nbsp;&nbsp;1- The wire is static<br>&nbsp;&nbsp;2- Moved the wire down<br>&nbsp;&nbsp;3- Moved the wire up<br>&nbsp;&nbsp;4- Moved the wire parallel to the magnetic field lines.<br>Which of the previous states produce induction current in the wire:",
    choices: ["1 and 4", "1 and 3", "2 and 3", "2 and 4"],
    answer: 2, figure: "saat-8.18",
    teach: cc(
      "An induced current is produced only when the wire cuts across magnetic field lines.",
      "Moving the wire up or down moves it across the horizontal field lines, so the flux through the circuit changes and a current is induced. A static wire cuts no lines; moving parallel to the field lines cuts no lines either.",
      "Cases <strong>2 and 3</strong> (moved down and moved up) produce induced current — choice C.",
      "Cases 1 and 4 produce no current: in case 1 there is no motion, and in case 4 the motion is parallel to B so sin 0° = 0 and EMF = 0."
    )
  });
  qs.push({
    id: "8.19", chapterId: 25, unit: U3, type: "calc",
    question: "The electromotive force that produces when a wire with length of 2m moves with 4 m/s perpendicular to the magnetic field lines of 0.5 T is ----------- V.",
    choices: ["1", "2", "4", "6"],
    answer: 2,
    teach: ct(
      [["L", "2 m"], ["v", "4 m/s"], ["B", "0.5 T"], ["θ", "90° (perpendicular)"]],
      "The induced EMF, in volts.",
      "EMF = B L v sin θ  →  EMF = B L v at 90°",
      "A straight wire moving perpendicular to a uniform magnetic field has motional EMF BLv. Perpendicular motion makes sin 90° = 1.",
      ["EMF = (0.5 T)(2 m)(4 m/s)", "EMF = 4 V"],
      "<b>C</b> — 4 V"
    ),
    practice: pr(
      "The electromotive force produced when a wire of length 3.0 m moves at 5.0 m/s perpendicular to magnetic field lines of 0.40 T is ----------- V.",
      ["2.4 V", "4.0 V", "6.0 V", "12 V"],
      2,
      "EMF = BLv = (0.40 T)(3.0 m)(5.0 m/s) = 6.0 V."
    )
  });
  qs.push({
    id: "8.20", chapterId: 25, unit: U3, type: "calc",
    question: "The maximum power that is dissipated through lamp has average power 70 W is ------------ W.",
    choices: ["35", "70", "140", "210"],
    answer: 2,
    teach: ct(
      [["P<sub>avg</sub>", "70 W"]],
      "The maximum (peak) power P<sub>max</sub> dissipated by the lamp.",
      "P<sub>avg</sub> = ½ P<sub>max</sub>  →  P<sub>max</sub> = 2 P<sub>avg</sub>",
      "For a sinusoidal AC signal, the average power is half the peak power. Multiply the average power by 2 to get the maximum power.",
      ["P<sub>max</sub> = 2 × 70 W", "P<sub>max</sub> = 140 W"],
      "<b>C</b> — 140 W"
    ),
    practice: pr(
      "A lamp has an average power of 45 W. What is its maximum (peak) power?",
      ["22.5 W", "45 W", "90 W", "180 W"],
      2,
      "P_max = 2 P_avg = 2 × 45 W = 90 W."
    )
  });
  qs.push({
    id: "8.21", chapterId: 25, unit: U3, type: "calc",
    question: "An alternative current generator generates a maximum voltage 200 V, and supplies an external circuit with 50 A maximum current, then the average produced power in watt is ------------.",
    choices: ["500", "5000", "25000", "50000"],
    answer: 1,
    teach: ct(
      [["V<sub>max</sub>", "200 V"], ["I<sub>max</sub>", "50 A"]],
      "The average power produced, in watts.",
      "P<sub>avg</sub> = ½ I<sub>max</sub> V<sub>max</sub>",
      "For sinusoidal AC, average power is half the product of peak voltage and peak current (for a resistive load in phase).",
      ["P<sub>avg</sub> = ½ × (50 A)(200 V)", "P<sub>avg</sub> = ½ × 10,000 W = 5000 W"],
      "<b>B</b> — 5000 W"
    ),
    practice: pr(
      "An AC generator produces a maximum voltage of 150 V and supplies an external circuit with a maximum current of 20 A. What is the average produced power in watts?",
      ["3000 W", "1500 W", "750 W", "300 W"],
      1,
      "P_avg = ½ Imax Vmax = ½ × 20 A × 150 V = 1500 W."
    )
  });
  qs.push({
    id: "8.22", chapterId: 25, unit: U3, type: "concept",
    question: "The direction of the induction current opposes the change in magnetic field that generated it, this statement represents ------------ law.",
    choices: ["Lenz", "Henry", "Faraday", "Thompson"],
    answer: 0,
    teach: cc(
      "Which law gives the DIRECTION of an induced current?",
      "Lenz's law: the induced current flows in a direction such that its magnetic field opposes the change in magnetic flux that produced it.",
      "Choice <strong>A</strong>, Lenz, is correct.",
      "Faraday's law gives the magnitude of induced EMF (rate of change of flux). Henry studied self-inductance, and Thomson is associated with the electron — neither states this direction principle."
    )
  });
  qs.push({
    id: "8.23", chapterId: 25, unit: U3, type: "concept",
    question: "The production of an electromotive force in a circuit when the magnetic flux linked with the circuit changes as a result of a change in current in the same circuit is :",
    choices: ["Self-Induction", "Magnetic Induction", "Mutual Induction", "Varied Induction"],
    answer: 0,
    teach: cc(
      "Identify the process in which a changing current in a coil induces an EMF in that SAME coil.",
      "Self-induction: a changing current changes the coil's own magnetic flux, which induces an opposing EMF in the coil itself.",
      "Choice <strong>A</strong>, Self-Induction, is correct.",
      "Mutual induction involves a changing current in one coil inducing an EMF in a neighbouring coil. 'Magnetic induction' is a broad term, and 'varied induction' is not the standard name."
    )
  });
  qs.push({
    id: "8.24", chapterId: 24, unit: U3, type: "concept",
    question: "An electron moves perpendicular to a uniform magnetic field, the motion of electron is .......",
    choices: ["Circular Path", "Reflected Path", "Spiral Path", "Straight Path"],
    answer: 0,
    teach: cc(
      "What path does a charged particle follow when its velocity is perpendicular to a uniform magnetic field?",
      "The magnetic force F = qvB is always perpendicular to velocity. It acts as a centripetal force, bending the particle into a circle at constant speed.",
      "Choice <strong>A</strong>, Circular Path, is correct.",
      "The path is not straight because the force deflects the electron continuously. A spiral occurs when the velocity has a component along B, not when it is purely perpendicular. 'Reflected path' is not a physics description of the motion."
    )
  });

  /* ---------------------------------------------------------------------- */
  /* 8.25 – 8.29 (AC and transformers)                                      */
  /* ---------------------------------------------------------------------- */
  qs.push({
    id: "8.25", chapterId: 25, unit: U4, type: "calc",
    question: "An AC generator has a peak volt of 160 V. What is its effective voltage in (V)?",
    choices: ["80", "80√2", "320/√2", "320"],
    answer: 1,
    teach: ct(
      [["V<sub>max</sub>", "160 V"]],
      "The effective (RMS) voltage V<sub>eff</sub>.",
      "V<sub>eff</sub> = V<sub>max</sub> / √2",
      "For sinusoidal AC, the effective voltage is the peak voltage divided by √2 (about 0.707 times the peak).",
      ["V<sub>eff</sub> = 160 / √2", "Multiply numerator and denominator by √2: V<sub>eff</sub> = 160√2 / 2 = 80√2 V"],
      "<b>B</b> — 80√2 V"
    ),
    practice: pr(
      "An AC generator has a peak voltage of 100 V. What is its effective voltage in (V)?",
      ["50 V", "50√2 V", "100√2 V", "200 V"],
      1,
      "V_eff = V_max/√2 = 100/√2 = 100√2/2 = 50√2 V."
    )
  });
  qs.push({
    id: "8.26", chapterId: 25, unit: U4, type: "calc",
    question: "An AC generator produces AC current with maximum value 20A. What is its effective current in (A)?",
    choices: ["2/√2", "10/√2", "10√2", "20"],
    answer: 2,
    teach: ct(
      [["I<sub>max</sub>", "20 A"]],
      "The effective (RMS) current I<sub>eff</sub>.",
      "I<sub>eff</sub> = I<sub>max</sub> / √2",
      "Effective current equals peak current divided by √2. This is the steady DC current that would produce the same average heating power.",
      ["I<sub>eff</sub> = 20 / √2", "I<sub>eff</sub> = 20√2 / 2 = 10√2 A"],
      "<b>C</b> — 10√2 A"
    ),
    practice: pr(
      "An AC generator produces an alternating current with a maximum value of 14 A. What is its effective current in (A)?",
      ["7 A", "14√2 A", "7√2 A", "28 A"],
      2,
      "I_eff = I_max/√2 = 14/√2 = 14√2/2 = 7√2 A."
    )
  });
  qs.push({
    id: "8.27", chapterId: 25, unit: U4, type: "calc",
    question: "An electrical transformer, its primary coil's turns are 300 turns, and it's secondary coil's turns are 9000, if the primary coil connected to alternative voltage 50V, determine the voltage of the secondary coil.",
    choices: ["15", "150", "1500", "15000"],
    answer: 2,
    teach: ct(
      [["N<sub>p</sub>", "300 turns"], ["N<sub>s</sub>", "9000 turns"], ["V<sub>p</sub>", "50 V"]],
      "The secondary voltage V<sub>s</sub>.",
      "V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>",
      "An ideal transformer's voltage ratio equals its turns ratio. Since the secondary has more turns, this is a step-up transformer and V_s is larger than V_p.",
      ["V<sub>s</sub> = V<sub>p</sub>(N<sub>s</sub>/N<sub>p</sub>) = 50 × (9000/300)", "V<sub>s</sub> = 50 × 30 = 1500 V"],
      "<b>C</b> — 1500 (V)"
    ),
    practice: pr(
      "An electrical transformer has 400 turns on its primary coil and 2000 turns on its secondary coil. If the primary coil is connected to an alternating voltage of 60 V, what is the voltage of the secondary coil?",
      ["12 V", "300 V", "1200 V", "150 V"],
      1,
      "V_s = V_p(N_s/N_p) = 60 × (2000/400) = 60 × 5 = 300 V."
    )
  });
  qs.push({
    id: "8.28", chapterId: 25, unit: U4, type: "concept",
    question: "A device that is used to increase or decrease the alternative voltage is -------------.",
    choices: ["Electrical Generator", "Spectroscopy", "Alternative Generator", "Electrical Transformer"],
    answer: 3,
    teach: cc(
      "Which device changes the voltage level of an alternating supply?",
      "A transformer uses mutual induction between two coils on an iron core to step AC voltage up or down: V_s/V_p = N_s/N_p.",
      "Choice <strong>D</strong>, Electrical Transformer, is correct.",
      "A generator converts mechanical energy into electrical energy; it does not step voltage up or down. Spectroscopy is an analytical technique, and 'alternative generator' is not a device for changing AC voltage."
    )
  });
  qs.push({
    id: "8.29", chapterId: 25, unit: U4, type: "calc",
    question: "An ideal electrical transformer, its primary coil's turns are 200 turns carries 10 A current, what is the current in the secondary coil with turns of 50 turns?",
    choices: ["4", "40", "80", "200"],
    answer: 1,
    teach: ct(
      [["N<sub>p</sub>", "200 turns"], ["I<sub>p</sub>", "10 A"], ["N<sub>s</sub>", "50 turns"], ["ideal transformer", "power in = power out"]],
      "The secondary current I<sub>s</sub>.",
      "I<sub>s</sub> / I<sub>p</sub> = N<sub>p</sub> / N<sub>s</sub>  (from V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub> and V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>)",
      "This is a step-down transformer (fewer secondary turns), so the secondary current must be larger than the primary current to keep power constant.",
      ["I<sub>s</sub> = I<sub>p</sub>(N<sub>p</sub>/N<sub>s</sub>) = 10 × (200/50)", "I<sub>s</sub> = 10 × 4 = 40 A"],
      "<b>B</b> — 40 A"
    ),
    practice: pr(
      "An ideal electrical transformer has 300 turns on its primary coil carrying 6.0 A. The secondary coil has 50 turns. What is the current in the secondary coil?",
      ["1.0 A", "6.0 A", "36 A", "60 A"],
      2,
      "I_s = I_p(N_p/N_s) = 6.0 × (300/50) = 6.0 × 6 = 36 A."
    )
  });

  PP.saatCh8 = qs;
})();
