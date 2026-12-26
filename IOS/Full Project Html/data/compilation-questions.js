/* ==========================================================================
   Physics Final Study Platform — Compilation question bank (105 questions)
   Source: Compilitaion/compilitaion.pdf
   Wording, answer choices, order and answer key are preserved exactly.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});

  const MODULES = [
    { id: "u1m1", unitId: 1, title: "Electric field", page: "Book page 322", chapterId: 21, from: 1, to: 4 },
    { id: "u1m2", unitId: 1, title: "Field lines", page: "Book page 323", chapterId: 21, from: 5, to: 8 },
    { id: "u1m3", unitId: 1, title: "Potential difference", page: "Book pages 323 and 324", chapterId: 21, from: 9, to: 16 },
    { id: "u1m4", unitId: 1, title: "Equipotentials and charge sharing", page: "Book pages 324 and 325", chapterId: 21, from: 17, to: 21 },
    { id: "u2m1", unitId: 2, title: "Capacitors", page: "Book pages 325 and 326", chapterId: 21, from: 22, to: 30 },
    { id: "u2m2", unitId: 2, title: "Electric current", page: "Book page 326", chapterId: 22, from: 31, to: 33 },
    { id: "u2m3", unitId: 2, title: "Electric power", page: "Book pages 326 and 327", chapterId: 22, from: 34, to: 40 },
    { id: "u2m4", unitId: 2, title: "Electric energy and cost", page: "Book pages 327 and 328", chapterId: 22, from: 41, to: 46 },
    { id: "u3m1", unitId: 3, title: "Ohm's law and meters", page: "Book pages 328 and 329", chapterId: 22, from: 47, to: 55 },
    { id: "u3m2", unitId: 3, title: "Resistance", page: "Book page 329", chapterId: 22, from: 56, to: 60 },
    { id: "u3m3", unitId: 3, title: "Series circuits", page: "Book pages 330 and 331", chapterId: 23, from: 61, to: 69 },
    { id: "u3m4", unitId: 3, title: "Parallel circuits", page: "Book page 331", chapterId: 23, from: 70, to: 75 },
    { id: "u4m1", unitId: 4, title: "Magnetic field and flux", page: "Book page 332", chapterId: 24, from: 76, to: 81 },
    { id: "u4m2", unitId: 4, title: "Magnetic forces", page: "Book page 333", chapterId: 24, from: 82, to: 87 },
    { id: "u4m3", unitId: 4, title: "Generators and meters", page: "Book page 333", chapterId: 24, from: 88, to: 92 },
    { id: "u4m4", unitId: 4, title: "Electromagnetic induction", page: "Book page 334", chapterId: 25, from: 93, to: 97 },
    { id: "u4m5", unitId: 4, title: "AC and transformers", page: "Book pages 334 and 335", chapterId: 25, from: 98, to: 105 }
  ];

  const UNITS = [
    { id: 1, number: 1, title: "Electric Field and Potential", subtitle: "Questions 7.21 to 7.45 · Book pages 322 to 325 · 21 questions", moduleIds: ["u1m1", "u1m2", "u1m3", "u1m4"] },
    { id: 2, number: 2, title: "Capacitors, Current and Power", subtitle: "Questions 7.46 to 7.71 · Book pages 325 to 328 · 25 questions", moduleIds: ["u2m1", "u2m2", "u2m3", "u2m4"] },
    { id: 3, number: 3, title: "Ohm's Law and Circuits", subtitle: "Questions 7.72 to 7.102 · Book pages 328 to 331 · 29 questions", moduleIds: ["u3m1", "u3m2", "u3m3", "u3m4"] },
    { id: 4, number: 4, title: "Magnetism and Induction", subtitle: "Questions 8.1 to 8.29 · Book pages 332 to 335 · 30 questions", moduleIds: ["u4m1", "u4m2", "u4m3", "u4m4", "u4m5"] }
  ];

  function moduleFor(n) {
    return MODULES.find((m) => n >= m.from && n <= m.to);
  }

  // A few questions in the last unit map to a more specific chapter for weak-topic analysis.
  const CHAPTER_OVERRIDES = { 88: 25, 89: 25 };
  const questions = [];

  function add(n, chapterId, question, choices, answer, hint, explanation, figure) {
    const m = moduleFor(n);
    questions.push({
      id: "c" + n,
      n: n,
      unitId: m.unitId,
      moduleId: m.id,
      module: m.title,
      chapterId: CHAPTER_OVERRIDES[n] || chapterId || m.chapterId,
      question: question,
      choices: choices,
      answer: answer,
      hint: hint,
      explanation: explanation,
      figure: figure || null
    });
  }

  /* ----------------------------- UNIT 1 ---------------------------------- */
  add(1, 21, "The test charge used to measure the strength of an electric field must be:",
    ["Small and negative", "Small and positive", "Large and negative", "Large and positive"], 1,
    "The test charge should barely disturb the field, and its sign should let the force direction directly indicate the field direction.",
    "A test charge must be small so it does not move the source charges, and positive so the field points the same way as the force on it.",
    null);
  add(2, 21, "An electron (charge 1.6 × 10⁻¹⁹ C) is placed in an electric field of 500 N/C. What is the electric force on it?",
    ["8 × 10⁻¹⁷ N", "8 × 10¹⁷ N", "3.2 × 10⁻²² N", "5 × 10⁻¹⁷ N"], 0,
    "The electric field is force per coulomb, so multiply the field strength by the charge magnitude.",
    "F = qE = (1.6 × 10⁻¹⁹ C)(500 N/C) = 8.0 × 10⁻¹⁷ N.",
    null);
  add(3, 21, "A point is 0.02 m from a charge of 4 × 10⁻⁶ C. What is the electric field at this point? (k = 9 × 10⁹ N·m²/C²)",
    ["1.8 × 10⁶ N/C", "4.5 × 10⁷ N/C", "9 × 10⁷ N/C", "3.6 × 10⁸ N/C"], 2,
    "Use E = kq/r². Be careful to square 0.02 m before dividing.",
    "E = (9 × 10⁹)(4 × 10⁻⁶)/(0.02)² = 36,000/0.0004 = 9 × 10⁷ N/C.",
    null);
  add(4, 21, "Point A is exactly midway between two equal charges, as in the figure. What is the net electric field at point A?",
    ["0 N/C", "1 × 10⁷ N/C", "2 × 10⁷ N/C", "4 × 10⁷ N/C"], 0,
    "Both charges are positive and at equal distances from A. Compare the directions of the two field vectors at A.",
    "Each +2 μC charge creates an equal field at A, but the two fields point in opposite directions. They cancel: E_net = 0 N/C.",
    "comp-4");
  add(5, 21, "Electric field lines go from:",
    ["Negative charge to positive charge", "Positive charge to positive charge", "Positive charge to negative charge", "Negative charge to negative charge"], 2,
    "Recall the direction of the force on a positive test charge near each kind of charge.",
    "Electric field lines point away from positive charges and toward negative charges, so they run from positive to negative.",
    null);
  add(6, 21, "The figure shows the electric field lines around three charges q₁, q₂ and q₃. What are their signs, in order?",
    ["+ , + , −", "− , + , +", "+ , − , +", "+ , − , −"], 2,
    "At which charges do the arrows leave, and at which charge do they enter?",
    "Lines leave q₁ and q₃, so both are positive. Lines enter q₂, so it is negative. In order: +, −, +.",
    "comp-6");
  add(7, 21, "The lines of a uniform electric field are:",
    ["Curved", "Parallel and equally spaced", "Crossing each other", "Not parallel"], 1,
    "A uniform field has the same direction and the same magnitude everywhere.",
    "Same direction → parallel lines; same strength → equal spacing. Field lines can never cross.",
    null);
  add(8, 21, "A uniform electric field can be produced by:",
    ["A single positive charge", "A single negative charge", "Two similar point charges", "Two oppositely charged parallel plates"], 3,
    "Which arrangement spreads a constant field over a large region away from the edges?",
    "Two oppositely charged parallel plates create a uniform field between them, directed from the positive plate to the negative plate.",
    null);
  add(9, 21, "The work needed to move a charge, divided by the size of the charge, is the:",
    ["Electric potential difference", "Electric force", "Electric field", "Electric capacitance"], 0,
    "The definition involves work per unit charge (joules per coulomb).",
    "Electric potential difference is defined as ΔV = W/q. Its unit, J/C, is the volt.",
    null);
  add(10, 21, "The unit joule per coulomb (J/C) is equal to the:",
    ["Tesla (T)", "Ampere (A)", "Volt (V)", "Newton (N)"], 2,
    "Which quantity is defined as work (joules) per charge (coulombs)?",
    "1 volt = 1 joule per coulomb (1 V = 1 J/C), from ΔV = W/q.",
    null);
  add(11, 21, "How much work is needed to move a 4 C charge through a potential difference of 50 V?",
    ["12.5 J", "46 J", "54 J", "200 J"], 3,
    "Potential difference is work per coulomb; multiply by the number of coulombs.",
    "W = qΔV = (4 C)(50 V) = 200 J.",
    null);
  add(12, 21, "Two parallel charged plates are 0.5 cm apart and the electric field between them is 2000 N/C. What is the potential difference between the plates?",
    ["10 V", "100 V", "400 V", "1000 V"], 0,
    "Use ΔV = Ed, but first convert 0.5 cm to metres.",
    "d = 0.5 cm = 0.005 m. ΔV = Ed = (2000 N/C)(0.005 m) = 10 V.",
    null);
  add(13, 21, "What is the potential difference between the two plates in the figure?",
    ["15 V", "60 V", "150 V", "600 V"], 1,
    "The figure gives E = 3000 N/C and d = 2 cm. Use ΔV = Ed with d in metres.",
    "d = 2 cm = 0.02 m. ΔV = (3000 N/C)(0.02 m) = 60 V.",
    "comp-13");
  add(14, 21, "A 120 V battery is connected to two parallel plates 3 m apart, as in the figure. What is the electric field between the plates?",
    ["40 N/C", "117 N/C", "123 N/C", "360 N/C"], 0,
    "Rearrange ΔV = Ed for E. Use the separation shown in the figure.",
    "E = ΔV/d = 120 V / 3 m = 40 N/C (40 V/m).",
    "comp-14");
  add(15, 21, "Points A, B, C and D are between two charged parallel plates, as in the figure. Which point has the highest electric potential?",
    ["A", "B", "C", "D"], 0,
    "Electric potential is highest nearest the positive plate. Which letter is closest to the top positive plate?",
    "The positive plate is at the top and potential decreases along the field toward the negative plate. Point A is nearest the positive plate, so it has the highest potential.",
    "comp-15");
  add(16, 21, "When a point moves in the direction opposite to a uniform electric field, its electric potential:",
    ["Stays the same", "Decreases", "Increases", "Becomes zero"], 2,
    "Electric field points from high potential toward low potential. Moving against E means moving toward higher potential.",
    "Moving opposite to E moves toward the positive plate, so the electric potential increases.",
    null);
  add(17, 21, "Points in an electric field that all have the same potential form:",
    ["An electric current", "An equipotential surface", "An electric field", "A potential difference"], 1,
    "What do we call a set of points with zero potential difference between any two of them?",
    "A set of points at the same electric potential is an equipotential surface; ΔV = 0 between any two such points.",
    null);
  add(18, 21, "The equipotential surfaces around a single point charge are:",
    ["Circles", "Parabolas", "Ellipses", "Straight lines"], 0,
    "For a point charge, V = kq/r depends only on the distance r. What shape has constant distance from a point?",
    "Points at the same distance from a point charge form circles in 2-D (spheres in 3-D), so those are the equipotential surfaces.",
    null);
  add(19, 21, "Two metal balls carry the same charge, but ball A is bigger than ball B (figure). Compared with ball B, the potential of ball A is:",
    ["Greater", "Equal", "Less", "Zero"], 2,
    "For a charged sphere V = kQ/r. Both have the same Q; compare their radii.",
    "Ball A has the larger radius, so V = kQ/r is smaller for A than for B. Its potential is less.",
    "comp-19");
  add(20, 21, "Charges move between two objects in contact only if the objects have:",
    ["Different potentials", "Equal volumes", "Different volumes", "Equal potentials"], 0,
    "Charge flows from higher potential to lower potential until equilibrium is reached.",
    "A potential difference drives charge transfer. If the potentials are already equal, no net charge moves. So charge moves only when the objects have different potentials.",
    null);
  add(21, 21, "Two identical metal spheres carry +10 μC and −4 μC. They touch and are then separated. What is the charge on each sphere?",
    ["+7 μC", "+6 μC", "+3 μC", "−3 μC"], 2,
    "For identical spheres, add the charges and split the total equally after contact.",
    "q_total = +10 μC + (−4 μC) = +6 μC. Each identical sphere gets half: +6/2 = +3 μC.",
    null);

  /* ----------------------------- UNIT 2 ---------------------------------- */
  add(22, 21, "An electric capacitor is used for:",
    ["Generating electricity", "Producing a magnetic field", "Increasing the voltage", "Storing electric charge"], 3,
    "Think of the name of the device and what its two plates do when connected to a voltage.",
    "A capacitor stores electric charge (and electrical energy) on two conductors separated by an insulator.",
    null);
  add(23, 21, "Which symbol in the figure represents a capacitor in an electric circuit?",
    ["A", "B", "C", "D"], 2,
    "A capacitor is drawn as two equal parallel plates with a gap between them.",
    "Symbol C is two equal parallel plates, the standard capacitor symbol. A is a cell, B a resistor, D an inductor.",
    "comp-23");
  add(24, 21, "Capacitance is:",
    ["The number of electrons in a power bank", "The power of an electric device", "The amount of charge stored for each volt of potential difference", "The current that flows through a resistor"], 2,
    "Use the defining equation C = q/ΔV in words.",
    "Capacitance is charge stored per unit potential difference, C = q/ΔV, measured in farads (C/V).",
    null);
  add(25, 21, "A capacitor of 4 μF has a potential difference of 25 V between its plates. What is its charge?",
    ["6.25 μC", "29 μC", "100 μC", "400 μC"], 2,
    "q = CΔV. Convert 4 μF to 4 × 10⁻⁶ F.",
    "q = CΔV = (4 × 10⁻⁶ F)(25 V) = 100 × 10⁻⁶ C = 100 μC.",
    null);
  add(26, 21, "The farad (F) is equal to:",
    ["C/V", "C·V", "V/C", "C/V²"], 0,
    "Start from C = q/ΔV and read off the unit of q divided by the unit of ΔV.",
    "C = q/ΔV, so 1 F = 1 C/V.",
    null);
  add(27, 21, "The capacitance of a capacitor depends on:",
    ["The potential difference between its plates", "The geometrical dimensions of the capacitor", "The charge on the capacitor", "The current through it"], 1,
    "Capacitance is a property of the plates' size/spacing and the dielectric, not of q or V individually.",
    "Capacitance depends on plate area, plate separation and the dielectric. These are geometrical/material properties; changing q or V does not change C itself.",
    null);
  add(28, 21, "A 20 μF capacitor has a potential difference of 50 V between its plates. What is its charge?",
    ["2.5 × 10⁻⁶ C", "7 × 10⁻⁵ C", "4 × 10⁻⁴ C", "1 × 10⁻³ C"], 3,
    "Use q = CΔV with C = 20 × 10⁻⁶ F.",
    "q = (20 × 10⁻⁶ F)(50 V) = 1000 × 10⁻⁶ C = 1 × 10⁻³ C.",
    null);
  add(29, 21, "The capacitance of a capacitor can be changed by changing all of these EXCEPT:",
    ["The charge on the capacitor", "The material between the plates (dielectric)", "The distance between the plates", "The area of the plates"], 0,
    "Which quantity is not a physical feature of the capacitor's construction?",
    "Area, separation and dielectric all change C. Changing the charge changes ΔV proportionally, so C = q/ΔV stays the same.",
    null);
  add(30, 21, "The graph shows the charge on a capacitor against the potential difference across it. What is its capacitance?",
    ["0.33 μF", "3 μF", "10 μF", "30 μF"], 1,
    "Capacitance is the slope of the Q-versus-V graph: C = Q/V. Pick a point on the line, such as 10 V.",
    "At V = 10 V, Q = 30 μC. C = Q/V = 30 μC / 10 V = 3 μF. (The slope is constant, so any point gives the same value.)",
    "comp-30");
  add(31, 22, "The flow of positive charges from the positive terminal to the negative terminal is called:",
    ["Conventional current", "Electric energy", "Voltage", "Electric force"], 0,
    "What name do physicists give to the historical positive-to-negative current direction?",
    "Conventional current is defined as the direction positive charge would flow: from positive terminal to negative terminal through the external circuit.",
    null);
  add(32, 22, "A charge of 12 C flows through a wire in 4 s. What is the current?",
    ["0.33 A", "3 A", "16 A", "48 A"], 1,
    "Current is charge per unit time: divide coulombs by seconds.",
    "I = q/t = 12 C / 4 s = 3 A.",
    null);
  add(33, 22, "The ampere (A) is equal to:",
    ["C·s", "C·V", "C/V", "C/s"], 3,
    "Use I = q/t and read the units: coulombs divided by seconds.",
    "1 A = 1 C/s. C·V is a joule, and C/V is a farad.",
    null);
  add(34, 22, "The rate of converting energy is called:",
    ["Current", "Energy", "Voltage", "Power"], 3,
    "Which quantity is measured in watts, where 1 W = 1 J/s?",
    "Power is the rate of energy conversion or transfer: P = E/t, measured in watts.",
    null);
  add(35, 22, "A lamp is rated 12 W, 24 V. What current flows through it?",
    ["0.5 A", "2 A", "12 A", "288 A"], 0,
    "Rearrange P = IΔV to solve for I.",
    "I = P/ΔV = 12 W / 24 V = 0.5 A.",
    null);
  add(36, 22, "The power dissipated in a resistor is:",
    ["Inversely proportional to both the resistance and the current squared", "Directly proportional to both the resistance and the current squared", "Directly proportional to the resistance and inversely proportional to the current squared", "Inversely proportional to the resistance and directly proportional to the current squared"], 1,
    "Write the heating-power formula P = I²R and read the proportionalities.",
    "P = I²R, so power is directly proportional to both R and I².",
    null);
  add(37, 22, "A device uses 1200 W when a current of 6 A flows through it. What is the potential difference across it?",
    ["20 V", "200 V", "1206 V", "7200 V"], 1,
    "Use P = IΔV and divide power by current.",
    "ΔV = P/I = 1200 W / 6 A = 200 V.",
    null);
  add(38, 22, "A current of 4 A flows through a 5 Ω lamp. What is its power?",
    ["1.25 W", "20 W", "80 W", "100 W"], 2,
    "You know current and resistance; use P = I²R.",
    "P = I²R = (4 A)²(5 Ω) = 16 × 5 = 80 W.",
    null);
  add(39, 22, "A 50 W device has a resistance of 2 Ω. What current flows through it?",
    ["5 A", "10 A", "25 A", "100 A"], 0,
    "Start from P = I²R and take the square root of P/R.",
    "I² = P/R = 50/2 = 25, so I = √25 = 5 A.",
    null);
  add(40, 22, "A lamp is rated 20 W, 10 V. What is its resistance?",
    ["0.5 Ω", "2 Ω", "5 Ω", "200 Ω"], 2,
    "Use P = V²/R and rearrange for R.",
    "R = (ΔV)²/P = (10 V)²/20 W = 100/20 = 5 Ω.",
    null);
  add(41, 22, "4 kilowatt-hours (kW·h) is the energy used by a power of:",
    ["1 W for 4 hours", "4000 W for 1 hour", "1000 W for 1 hour", "4000 W for 4 hours"], 1,
    "1 kWh = 1 kW × 1 h = 1000 W for 1 hour. Scale to 4 kWh.",
    "4 kWh = 4 × (1000 W × 1 h) = 4000 W × 1 h. (1 W for 4 h = 0.004 kWh; 4000 W for 4 h = 16 kWh.)",
    null);
  add(42, 22, "A 0.5 kW heater is used for 6 hours. How much energy does it use?",
    ["0.083 kW·h", "3 kW·h", "12 kW·h", "30 kW·h"], 1,
    "Energy in kWh = power in kW × time in hours.",
    "E = Pt = (0.5 kW)(6 h) = 3 kW·h.",
    null);
  add(43, 22, "A house has 5 rooms with 4 lamps of 100 W in each room. All the lamps are on for one minute. How much energy do they use?",
    ["2 kJ", "2000 J", "12 kJ", "120 kJ"], 3,
    "Find the total power first: 5 rooms × 4 lamps × 100 W. Then multiply by 60 s.",
    "P_total = 20 lamps × 100 W = 2000 W. E = Pt = 2000 W × 60 s = 120,000 J = 120 kJ.",
    null);
  add(44, 22, "A 12 V battery sends a current of 0.5 A through a circuit. How long does it take to supply 600 J of energy?",
    ["25 s", "50 s", "100 s", "3600 s"], 2,
    "First find power P = IΔV, then use t = E/P.",
    "P = (0.5 A)(12 V) = 6 W. t = E/P = 600 J / 6 W = 100 s.",
    null);
  add(45, 22, "A heater of resistance 10 Ω is connected to 100 V. How much heat does it produce in 10 s?",
    ["100 J", "1000 J", "10000 J", "100000 J"], 2,
    "Use P = V²/R, then multiply by time.",
    "P = (100 V)²/10 Ω = 10,000/10 = 1000 W. E = Pt = (1000 W)(10 s) = 10,000 J.",
    null);
  add(46, 22, "A heater draws 10 A from a 200 V supply and is used for 100 hours. If 1 kW·h costs 0.10 SR, what is the total cost?",
    ["2 SR", "20 SR", "200 SR", "2000 SR"], 1,
    "Find power in kW, multiply by hours to get kWh, then multiply by 0.10 SR/kWh.",
    "P = (10 A)(200 V) = 2000 W = 2 kW. E = (2 kW)(100 h) = 200 kWh. Cost = 200 × 0.10 = 20 SR.",
    null);

  /* ----------------------------- UNIT 3 ---------------------------------- */
  add(47, 22, "Which device measures the potential difference (voltage)?",
    ["Ammeter", "Ohmmeter", "Voltmeter", "Galvanometer"], 2,
    "Which meter is always connected in parallel across the component?",
    "A voltmeter measures potential difference and is connected in parallel.",
    null);
  add(48, 22, "At constant temperature, the current is directly proportional to the potential difference. This is:",
    ["Ohm's law", "Newton's law", "Joule's law", "Boyle's law"], 0,
    "Which law gives V ∝ I for a metallic conductor at constant temperature?",
    "Ohm's law states that current is directly proportional to potential difference at constant temperature; the constant ratio is R.",
    null);
  add(49, 22, "Which circuit in the figure is connected correctly to test Ohm's law?",
    ["A", "B", "C", "D"], 0,
    "You need the ammeter in series to measure current through the resistor, and the voltmeter in parallel to measure voltage across it.",
    "Circuit A has the ammeter in series and the voltmeter across the resistor. B and D lack the correct meter placement; C puts the voltmeter in series.",
    "comp-49");
  add(50, 22, "Ohm's law states that:",
    ["V ∝ 1/R", "V ∝ t", "V ∝ 1/I", "V ∝ I"], 3,
    "For a fixed resistor at constant temperature, how are V and I related?",
    "Ohm's law: V ∝ I (equivalently I ∝ V) at constant temperature. The constant ratio V/I is the resistance.",
    null);
  add(51, 22, "A 60 V battery is connected to a 12 Ω resistor. What current flows?",
    ["0.2 A", "5 A", "48 A", "720 A"], 1,
    "Apply Ohm's law in the form I = V/R.",
    "I = ΔV/R = 60 V / 12 Ω = 5 A.",
    null);
  add(52, 22, "The potential difference across a 4 Ω resistor is 10 V. What current flows through it?",
    ["0.4 A", "2.5 A", "6 A", "40 A"], 1,
    "Current equals voltage divided by resistance.",
    "I = ΔV/R = 10 V / 4 Ω = 2.5 A.",
    null);
  add(53, 22, "A 24 V battery is connected to a resistor and the ammeter reads 3 A. What is the resistance?",
    ["8 Ω", "21 Ω", "27 Ω", "72 Ω"], 0,
    "Resistance is voltage divided by current: R = V/I.",
    "R = ΔV/I = 24 V / 3 A = 8 Ω.",
    null);
  add(54, 22, "The graph shows the voltage across a resistor against the current through it. What is the resistance?",
    ["0.2 Ω", "4 Ω", "5 Ω", "20 Ω"], 2,
    "Resistance is the slope of the V-versus-I graph: R = V/I. Read a point from the line.",
    "At I = 4 A, V = 20 V. R = V/I = 20/4 = 5 Ω. (At I = 2 A, V = 10 V, giving the same ratio.)",
    "comp-54");
  add(55, 22, "Which device measures resistance?",
    ["Ammeter", "Ohmmeter", "Voltmeter", "Galvanometer"], 1,
    "Which instrument's name directly matches the quantity it measures?",
    "An ohmmeter measures resistance in ohms.",
    null);
  add(56, 22, "To increase the current in a circuit, we should:",
    ["Increase the voltage and decrease the resistance", "Increase both the voltage and the resistance", "Decrease both the voltage and the resistance", "Decrease the voltage and increase the resistance"], 0,
    "Use I = V/R. Do the two changes push the current in the same direction?",
    "Raising V increases I, and lowering R also increases I. Doing both gives the largest increase in current.",
    null);
  add(57, 22, "The resistance of a conductor is inversely proportional to its:",
    ["Length", "Temperature", "Cross-sectional area", "Type of material"], 2,
    "A thicker wire has more space for charge to flow. What happens to its resistance?",
    "Resistance is inversely proportional to cross-sectional area: thicker wire → smaller resistance. It is directly proportional to length.",
    null);
  add(58, 22, "The resistance of a conductor increases when its temperature increases because:",
    ["Collisions between electrons and atoms increase", "The number of electrons decreases", "The atoms stop moving", "The number of atoms increases"], 0,
    "Hotter atoms vibrate more. How does that affect electrons trying to drift through the wire?",
    "At higher temperature, atoms vibrate more strongly and electrons collide with them more often, increasing resistance.",
    null);
  add(59, 22, "A variable resistor (rheostat) in a circuit is used to control the:",
    ["Voltage of the battery", "Current", "Time of flow", "Type of charge"], 1,
    "By changing R at fixed battery voltage, which quantity in I = V/R changes?",
    "Changing resistance changes the current (I = V/R). A rheostat is used as a current control (dimmer, speed control).",
    null);
  add(60, 22, "A heater has a resistance of 100 Ω and is connected to 200 V. What is its power?",
    ["2 W", "20 W", "400 W", "20000 W"], 2,
    "Use P = V²/R. Square the voltage first, then divide by resistance.",
    "P = (200 V)²/100 Ω = 40,000/100 = 400 W.",
    null);
  add(61, 23, "How are resistors A, B and C connected in the figure?",
    ["All in parallel", "All in series", "A and B in parallel, C in series", "A and B in series, C in parallel"], 1,
    "Trace the current: does it pass through A, then B, then C with no branches?",
    "A, B and C lie one after another in a single unbranched loop, so all three are connected in series.",
    "comp-61");
  add(62, 23, "Three resistors are connected in series. The smallest is 2 Ω and the largest is 6 Ω. The equivalent resistance is:",
    ["Greater than 6 Ω", "Equal to 6 Ω", "Less than 2 Ω", "Equal to 2 Ω"], 0,
    "In series, R_eq = R₁ + R₂ + R₃. Adding positive resistances gives a total larger than any single one.",
    "Series equivalent resistance is larger than the largest individual resistor, so it must be greater than 6 Ω.",
    null);
  add(63, 23, "What is the equivalent resistance of the circuit in the figure?",
    ["2 Ω", "5 Ω", "10 Ω", "20 Ω"], 3,
    "The figure shows 4 Ω, 6 Ω and 10 Ω in a single series loop. Add them.",
    "R_eq = 4 Ω + 6 Ω + 10 Ω = 20 Ω.",
    "comp-63");
  add(64, 23, "Resistors of R, 2R and 5R are connected in series. What is the equivalent resistance?",
    ["0.6R", "2R", "5R", "8R"], 3,
    "Add the coefficients of R.",
    "R_eq = R + 2R + 5R = 8R.",
    null);
  add(65, 23, "Several different resistors are connected in series. Which statement is correct?",
    ["The current is the same in each, but the voltages are different", "The current and the voltage are the same in each", "The currents are different, but the voltage is the same", "The currents and the voltages are both different"], 0,
    "One path means one current. Voltage drop ΔV = IR depends on each resistance.",
    "In series, the current is common to all resistors. Since ΔV = IR and the resistances differ, the voltage drops differ.",
    null);
  add(66, 23, "A current of 3 A flows in the circuit in the figure. What is the voltage of the battery?",
    ["3 V", "10 V", "15 V", "30 V"], 3,
    "Add the series resistors (2 Ω + 3 Ω + 5 Ω) to get R_eq, then use V = IR_eq.",
    "R_eq = 2 + 3 + 5 = 10 Ω. V = I R_eq = (3 A)(10 Ω) = 30 V.",
    "comp-66");
  add(67, 23, "What current flows in the circuit in the figure?",
    ["2 A", "4 A", "6 A", "24 A"], 1,
    "R_eq = 1 Ω + 2 Ω = 3 Ω; then use I = V/R_eq with V = 12 V.",
    "R_eq = 3 Ω. I = 12 V / 3 Ω = 4 A.",
    "comp-67");
  add(68, 23, "What is the voltage across the 4 Ω resistor in the figure?",
    ["2 V", "4 V", "8 V", "24 V"], 2,
    "First find R_eq = 2 + 4 + 6 = 12 Ω and the common current. Then use ΔV = IR for the 4 Ω resistor alone.",
    "R_eq = 12 Ω, I = 24 V / 12 Ω = 2 A. V₄ = IR = (2 A)(4 Ω) = 8 V.",
    "comp-68");
  add(69, 23, "Resistors of 3 Ω, 5 Ω and 2 Ω are connected in series to a 20 V battery. What is the current?",
    ["0.5 A", "2 A", "10 A", "200 A"], 1,
    "Add the three resistances, then divide 20 V by the total.",
    "R_eq = 3 + 5 + 2 = 10 Ω. I = 20 V / 10 Ω = 2 A.",
    null);
  add(70, 23, "Two different resistors R₁ and R₂ are connected in parallel to a battery (figure). Which statement is correct?",
    ["Same currents, different voltages", "Different currents and different voltages", "Same currents and same voltages", "Different currents, same voltage"], 3,
    "Parallel branches share the same two nodes. What does that imply about their voltages? And what does I = V/R say about their currents?",
    "Both branches have the same battery voltage. Because R₁ ≠ R₂, the currents I = V/R differ. So: different currents, same voltage.",
    "comp-70");
  add(71, 23, "What is the equivalent resistance of the circuit in the figure?",
    ["2 Ω", "3 Ω", "4 Ω", "12 Ω"], 2,
    "The 6 Ω and 12 Ω resistors are in parallel. Use R_eq = (R₁R₂)/(R₁ + R₂).",
    "R_eq = (6 × 12)/(6 + 12) = 72/18 = 4 Ω.",
    "comp-71");
  add(72, 23, "Ten resistors of 20 Ω each are connected in parallel. What is the equivalent resistance?",
    ["2 Ω", "10 Ω", "20 Ω", "200 Ω"], 0,
    "For n identical resistors in parallel, R_eq = R/n.",
    "R_eq = 20 Ω / 10 = 2 Ω.",
    null);
  add(73, 23, "The equivalent resistance of different resistors connected in parallel is:",
    ["Equal to the smallest resistance", "Equal to the largest resistance", "Less than the smallest resistance", "Greater than the largest resistance"], 2,
    "Adding a parallel branch gives current another path, so the total current increases for the same voltage. What happens to R_eq?",
    "Parallel equivalent resistance is always smaller than the smallest individual branch resistance.",
    null);
  add(74, 23, "Two 10 Ω resistors are connected in parallel and the total current is 8 A. What current flows through each resistor?",
    ["2 A", "4 A", "8 A", "16 A"], 1,
    "Identical parallel branches have equal resistance and equal voltage, so they split the total current equally.",
    "The 8 A total current divides equally between two identical branches: 8 A / 2 = 4 A each.",
    null);
  add(75, 23, "To measure the voltage across a resistor, the voltmeter is connected:",
    ["In series", "In parallel", "Instead of the battery", "Instead of the resistor"], 1,
    "Voltage is measured ACROSS a component. Which connection places the meter across the resistor?",
    "A voltmeter is connected in parallel across the resistor. (An ammeter goes in series.)",
    null);

  /* ----------------------------- UNIT 4 ---------------------------------- */
  add(76, 24, "The number of magnetic field lines that pass through a surface is the:",
    ["Electromagnetic flux", "Magnetic field", "Electric field", "Magnetic flux"], 3,
    "Which quantity counts field lines through an area?",
    "Magnetic flux is the number of magnetic field lines passing through a surface.",
    null);
  add(77, 24, "Magnetic flux is directly proportional to the:",
    ["Type of magnetic pole", "Magnetic field strength", "Direction of the magnetic field", "Shape of the magnet"], 1,
    "More field lines pass through a surface when the field itself is stronger.",
    "Magnetic flux is directly proportional to magnetic field strength B (and to area/orientation): Φ ∝ B.",
    null);
  add(78, 24, "The magnetic field lines around a straight wire carrying a current are (figure):",
    ["Ellipses", "Spirals", "Ovals", "Circles"], 3,
    "Around a long straight wire, the field lines stay at a constant distance from the wire.",
    "The field lines form concentric circles around the wire, in planes perpendicular to it.",
    "comp-78");
  add(79, 24, "The magnetic field around a current-carrying wire is:",
    ["Inversely proportional to the distance from the wire", "Directly proportional to the distance from the wire", "Inversely proportional to the mass of the wire", "Directly proportional to the mass of the wire"], 0,
    "Use B ∝ I/r: as r increases, what happens to B?",
    "B is directly proportional to current and inversely proportional to distance from the wire: B ∝ I/r.",
    null);
  add(80, 24, "The magnetic field of a permanent magnet is similar to the magnetic field of a:",
    ["Single wire loop", "Solenoid", "Straight wire", "Charged plate"], 1,
    "Which current-carrying coil has a north pole at one end and a south pole at the other, just like a bar magnet?",
    "A solenoid (long coil) produces a two-pole field pattern like a bar magnet's, with lines leaving one end and entering the other.",
    null);
  add(81, 24, "Which factor affects the strength of the magnetic field of a solenoid?",
    ["The space inside the coil", "The resistance of the coil", "The voltage of the battery only", "The number of turns (loops)"], 3,
    "Which listed property of the coil directly increases the field according to the presentation?",
    "The field of a solenoid increases with current, number of turns (loops), closeness of spacing, and an iron core. Number of turns is the direct factor listed.",
    null);
  add(82, 24, "A wire 4 m long carries a current of 5 A at right angles to a uniform magnetic field of 0.5 T. What is the force on the wire?",
    ["2.5 N", "5 N", "10 N", "20 N"], 2,
    "At right angles, sin 90° = 1, so use F = ILB.",
    "F = ILB = (5 A)(4 m)(0.5 T) = 10 N.",
    null);
  add(83, 24, "Two parallel wires attract each other when their currents are (figure):",
    ["In the same direction", "In opposite directions", "At right angles", "Equal to zero"], 0,
    "Parallel currents in which relative direction produce an attractive force?",
    "Two parallel wires attract when their currents are in the same direction; opposite directions repel.",
    "comp-83");
  add(84, 24, "When two parallel wires carry currents in opposite directions, the force between them is:",
    ["Attractive", "Zero", "At right angles", "Repulsive"], 3,
    "This is the opposite case of the attraction rule for parallel currents.",
    "Parallel wires with currents in opposite directions repel each other.",
    null);
  add(85, 24, "An electron (charge 1.6 × 10⁻¹⁹ C) moves at 2 × 10⁶ m/s at right angles to a magnetic field of 0.5 T. What is the magnetic force on it?",
    ["1.6 × 10⁻¹³ N", "3.2 × 10⁻¹³ N", "6.4 × 10⁻¹³ N", "1.6 × 10⁻¹⁹ N"], 0,
    "Use F = qvB at 90°. Multiply 1.6 × 10⁻¹⁹, 2 × 10⁶ and 0.5.",
    "F = qvB = (1.6 × 10⁻¹⁹ C)(2 × 10⁶ m/s)(0.5 T) = 1.6 × 10⁻¹³ N.",
    null);
  add(86, 24, "An electron moves at right angles to a uniform magnetic field. Its path is a:",
    ["Circle", "Reflected line", "Spiral", "Straight line"], 0,
    "The magnetic force is always perpendicular to velocity. What does a constant perpendicular force do to the path?",
    "A perpendicular force of constant magnitude acts as a centripetal force, bending the electron into a circular path at constant speed.",
    null);
  add(87, 24, "Recording on a magnetic tape is an application of:",
    ["The magnetic force on a moving charged particle", "The magnetic field of a current", "The electric field of a charge", "The force on a current-carrying wire"], 0,
    "Which application does the SAAT chapter 8.2 text list alongside recording on magnetic tape?",
    "The SAAT text lists recording on magnetic tape under applications of the magnetic force exerted on a charged particle (alignment of magnetic particles in the tape).",
    null);
  add(88, 25, "A toy produces electric energy when it is moved by hand. The toy works like an electric:",
    ["Motor", "Capacitor", "Resistor", "Generator"], 3,
    "Motion goes IN and electric energy comes OUT. Which device makes that conversion?",
    "A generator converts mechanical energy (motion) into electrical energy. A motor does the reverse.",
    null);
  add(89, 25, "The diagram shows a coil turning between two magnets, connected by slip rings and brushes to a lamp. This device is an electric:",
    ["Motor", "Capacitor", "Transformer", "Generator"], 3,
    "Slip rings + rotating coil + lamp: is the coil being driven to produce electricity, or driven by electricity?",
    "A coil rotating in a magnetic field with slip rings and an external lamp is an AC generator: mechanical energy in, electrical energy out.",
    "comp-89");
  add(90, 24, "Which device detects and measures very small currents?",
    ["Galvanometer", "Voltmeter", "Generator", "Ohmmeter"], 0,
    "Which moving-coil meter has a full-scale deflection of only tens of microamperes?",
    "A galvanometer detects and measures very small currents; its deflection is proportional to the current.",
    null);
  add(91, 24, "A galvanometer with a small resistance (shunt) connected in parallel to it, as in the figure, works as:",
    ["A generator", "A voltmeter", "An ammeter", "An ohmmeter"], 2,
    "A parallel shunt carries most of the current and lowers the meter's effective resistance. Which meter should have very low resistance and go in series?",
    "A galvanometer with a low-resistance shunt in parallel becomes an ammeter, placed in series to measure current.",
    "comp-91");
  add(92, 24, "Which circuit in the figure shows the ammeter and voltmeter connected correctly?",
    ["A", "B", "C", "D"], 2,
    "The ammeter must be in the main loop (series with the resistor), and the voltmeter must be across the resistor only (parallel).",
    "Circuit C has the ammeter in series with the resistor and battery and the voltmeter in parallel across the resistor. A, B and D put one of the meters in the wrong place.",
    "comp-92");
  add(93, 25, "Electromagnetic induction was discovered by:",
    ["Millikan", "Röntgen", "Thomson", "Faraday"], 3,
    "Who showed in 1831 that a moving wire in a magnetic field produces a current?",
    "Michael Faraday discovered electromagnetic induction in 1831.",
    null);
  add(94, 25, "A wire connected to an ammeter is between the poles of a magnet (figure). In which cases is a current induced? (1) wire at rest (2) wire moved down (3) wire moved up (4) wire moved parallel to the field lines",
    ["1 and 4", "1 and 3", "2 and 3", "2 and 4"], 2,
    "A current is induced only when the wire cuts across magnetic field lines. Which motions are perpendicular to the field lines drawn from N to S?",
    "Moving up or down cuts the horizontal field lines, so cases 2 and 3 induce current. At rest (1) or moving parallel to the field (4) cuts no lines, so no EMF.",
    "comp-94");
  add(95, 25, "A wire 2 m long moves at 5 m/s at right angles to a magnetic field of 0.4 T. What is the induced EMF?",
    ["1 V", "2 V", "4 V", "10 V"], 2,
    "Use EMF = BLv at 90°.",
    "EMF = BLv = (0.4 T)(2 m)(5 m/s) = 4 V.",
    null);
  add(96, 25, "An induced current always flows in a direction that opposes the change that produced it. This is:",
    ["Lenz's law", "Henry's law", "Faraday's law", "Thomson's law"], 0,
    "Which law gives the direction of induced current by opposing the change in flux?",
    "Lenz's law: the induced current's magnetic field opposes the change in flux that caused it. Faraday's law gives the magnitude of the induced EMF.",
    null);
  add(97, 25, "An EMF produced in a circuit by a change of current in the same circuit is called:",
    ["Self-induction", "Magnetic induction", "Mutual induction", "Varied induction"], 0,
    "The key words are SAME circuit: the changing current is inducing an EMF in its own coil.",
    "Self-induction is the EMF induced in a coil by a change in its own current (and therefore its own magnetic flux). Mutual induction involves two different coils.",
    null);
  add(98, 25, "A lamp has an average power of 60 W. What is its maximum power?",
    ["30 W", "60 W", "120 W", "240 W"], 2,
    "For sinusoidal AC, average power is half the maximum power: P_avg = ½P_max.",
    "P_max = 2 P_avg = 2 × 60 W = 120 W.",
    null);
  add(99, 25, "An AC generator gives a maximum voltage of 100 V and a maximum current of 20 A. What is the average power?",
    ["500 W", "1000 W", "2000 W", "4000 W"], 1,
    "Use P_avg = ½ I_max V_max. Do not multiply the maxima directly.",
    "P_avg = ½(100 V)(20 A) = ½ × 2000 W = 1000 W.",
    null);
  add(100, 25, "An AC generator has a maximum (peak) voltage of 100√2 V. What is the effective voltage?",
    ["50 V", "100 V", "100√2 V", "200 V"], 1,
    "Divide the peak voltage by √2.",
    "V_eff = V_max/√2 = (100√2)/√2 = 100 V.",
    null);
  add(101, 25, "An AC current has a maximum value of 10√2 A. What is the effective current?",
    ["5 A", "10 A", "10√2 A", "20 A"], 1,
    "Divide the peak current by √2.",
    "I_eff = I_max/√2 = (10√2)/√2 = 10 A.",
    null);
  add(102, 25, "The graph shows the AC voltage from a generator. What is the maximum (peak) voltage?",
    ["10 V", "20 V", "40 V", "50 V"], 1,
    "Read the highest point of the sine curve on the vertical axis, not the peak-to-peak value.",
    "The crest reaches +20 V, so the peak (maximum) voltage is 20 V. The −20 V trough is the negative peak, not a second maximum.",
    "comp-102");
  add(103, 25, "A device used to increase or decrease an alternating voltage is the electric:",
    ["Generator", "Motor", "Capacitor", "Transformer"], 3,
    "Which device uses two coils on an iron core to step AC voltage up or down?",
    "A transformer changes AC voltage by mutual induction. It works only with alternating current.",
    null);
  add(104, 25, "A transformer has 100 turns on the primary coil and 2000 turns on the secondary coil. The primary is connected to 20 V AC. What is the secondary voltage?",
    ["1 V", "40 V", "200 V", "400 V"], 3,
    "V_s/V_p = N_s/N_p. Here N_s/N_p = 2000/100 = 20.",
    "V_s = V_p(N_s/N_p) = 20 V × (2000/100) = 20 × 20 = 400 V.",
    "comp-104");
  add(105, 25, "An ideal transformer has 400 turns on the primary coil, carrying 5 A. The secondary coil has 100 turns. What is the current in the secondary coil?",
    ["1.25 A", "5 A", "20 A", "80 A"], 2,
    "Use I_s/I_p = N_p/N_s. This is a step-down transformer, so the secondary current is larger.",
    "I_s = I_p(N_p/N_s) = 5 A × (400/100) = 5 × 4 = 20 A.",
    null);

  const moduleById = {};
  MODULES.forEach((m) => { moduleById[m.id] = m; });
  const byId = {};
  questions.forEach((q) => { byId[q.id] = q; });

  PP.compilation = {
    meta: {
      title: "Electricity and Magnetism Practice",
      source: "Compilitaion/compilitaion.pdf",
      total: questions.length,
      units: UNITS.length,
      modules: MODULES.length
    },
    units: UNITS,
    modules: MODULES,
    moduleById: moduleById,
    byId: byId,
    questions: questions
  };
})();
