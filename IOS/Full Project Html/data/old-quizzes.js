/* ==========================================================================
   Physics Final Study Platform — Old Quizzes (5 DOCX files)
   Raw questions: 42 + 42 + 20 + 20 + 20 = 144
   Duplicates removed within the parallel model pairs:
     Chapter 23: Model A = Model B (same 42 questions, reordered) → 42 removed
     Chapter 24: Model A = Model B (same 20 questions, reordered) → 20 removed
   Unique old quiz questions: 42 + 20 + 20 = 82
   Wording is preserved from the source DOCX files. Answer keys were not
   included in the originals; answers below were solved and verified.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const questions = [];

  function add(categoryId, id, n, numberLabel, chapterId, question, choices, answer, hint, explanation) {
    questions.push({
      id: id,
      categoryId: categoryId,
      n: n,
      numberLabel: numberLabel,
      chapterId: chapterId,
      question: question,
      choices: choices,
      answer: answer,
      hint: hint,
      explanation: explanation
    });
  }

  /* ======================================================================
     CHAPTER 23 ELECTRICITY — merged Model A + Model B (42 unique)
     ====================================================================== */
  const C23 = "ch23";
  add(C23, "ch23-1", 1, "Question 1", 23, "The device used to measure resistance is the",
    ["voltmeter", "galvanometer", "ammeter", "ohmmeter"], 3,
    "Which meter's name is built from the unit of resistance?",
    "Resistance is measured in ohms, so the ohmmeter measures resistance. A voltmeter measures voltage, an ammeter measures current, and a galvanometer detects small currents.");
  add(C23, "ch23-2", 2, "Question 2", 23, "A device uses 1500 W of power when a current of 5 A flows. The potential difference is",
    ["200 V", "500 V", "300 V", "1500 V"], 2,
    "Rearrange P = IΔV for voltage.",
    "ΔV = P/I = 1500 W / 5 A = 300 V.");
  add(C23, "ch23-3", 3, "Question 3", 23, "Saad uses a 0.2 kW lamp for 12 h. The energy used is",
    ["2 kWh", "2.4 kWh", "3 kWh", "2.5 kWh"], 1,
    "Energy in kWh = power in kW × time in hours.",
    "E = Pt = (0.2 kW)(12 h) = 2.4 kWh.");
  add(C23, "ch23-4", 4, "Question 4", 23, "The unit ampere (A) is equivalent to",
    ["C/V", "C·s", "C·V", "C/s"], 3,
    "Use I = q/t and read off the units.",
    "Current is charge per second: 1 A = 1 C/s.");
  add(C23, "ch23-5", 5, "Question 5", 23, "4 kilowatt-hours of energy equals a power of",
    ["1000 W for 1 h", "4000 W for 1 h", "1 W for 4 h", "4000 W for 4 h"], 1,
    "1 kWh = 1000 W × 1 h. What uses 4 times that energy?",
    "4 kWh = 4 × (1000 W × 1 h) = 4000 W for 1 h. (4000 W for 4 h would be 16 kWh.)");
  add(C23, "ch23-6", 6, "Question 6", 23, "Ohm's law states that",
    ["V ∝ t", "V ∝ I", "V ∝ 1/R", "V ∝ 1/I"], 1,
    "At constant temperature, as voltage increases, current increases in direct proportion.",
    "Ohm's law: V ∝ I at constant temperature (equivalently I ∝ V). The constant ratio V/I is the resistance.");
  add(C23, "ch23-7", 7, "Question 7", 23, "Resistors A, B and C are connected one after another in a single loop with no branches. They are connected in",
    ["parallel", "series", "A, B series, C ∥", "A ∥ B, C in series"], 1,
    "One after another in a single loop means there is only one current path.",
    "A single unbranched loop is a series connection. All three resistors carry the same current.");
  add(C23, "ch23-8", 8, "Question 8", 23, "An electric lamp is rated 50 W and 10 V. Its resistance is",
    ["20 Ω", "4 Ω", "10 Ω", "2 Ω"], 3,
    "Use P = V²/R and rearrange for R.",
    "R = V²/P = (10 V)²/50 W = 100/50 = 2 Ω.");
  add(C23, "ch23-9", 9, "Question 9", 23, "A 3 Ω and a 6 Ω resistor are connected in parallel. The equivalent resistance is",
    ["2 Ω", "3 Ω", "6 Ω", "9 Ω"], 0,
    "For two parallel resistors use R_eq = (R₁R₂)/(R₁ + R₂). The result must be smaller than 3 Ω.",
    "R_eq = (3 × 6)/(3 + 6) = 18/9 = 2 Ω.");
  add(C23, "ch23-10", 10, "Question 10", 23, "The equivalent resistance of different resistors in parallel is",
    ["bigger than the highest", "less than the least", "equal to the highest", "equal to the least"], 1,
    "Adding parallel branches gives current extra paths, so total current rises for the same voltage.",
    "Parallel equivalent resistance is always less than the least individual resistance.");
  add(C23, "ch23-11", 11, "Question 11", 23, "The device used to measure potential difference (voltage) is the",
    ["voltmeter", "ammeter", "spectrometer", "ohmmeter"], 0,
    "Its name contains the word 'volt' and it is connected in parallel.",
    "A voltmeter measures potential difference and is connected in parallel across the component.");
  add(C23, "ch23-12", 12, "Question 12", 23, "To increase the electric current in a circuit you should",
    ["increase V and R", "decrease V, increase R", "increase V, decrease R", "decrease V and R"], 2,
    "Use I = V/R. Which changes make the numerator larger and the denominator smaller?",
    "Increasing voltage increases current; decreasing resistance also increases current. So increase V and decrease R.");
  add(C23, "ch23-13", 13, "Question 13", 23, "Twelve resistors of 24 Ω each are connected in parallel. The equivalent resistance is",
    ["6 Ω", "24 Ω", "3 Ω", "2 Ω"], 3,
    "For n identical resistors R in parallel, R_eq = R/n.",
    "R_eq = 24 Ω / 12 = 2 Ω.");
  add(C23, "ch23-14", 14, "Question 14", 23, "Two different resistors R₁ and R₂ are connected in parallel to a battery. They have",
    ["different I, same V", "same I and V", "different I and V", "same I, different V"], 0,
    "Parallel branches share the battery voltage. What does I = V/R give for different R values?",
    "Both resistors have the same voltage (same V). Since R₁ ≠ R₂, their currents differ (different I).");
  add(C23, "ch23-15", 15, "Question 15", 23, "A current of 2 mA flows in a 20 Ω resistance. The dissipated power is",
    ["4 × 10⁻⁵ W", "16 × 10⁻⁵ W", "8 × 10⁻⁵ W", "2 × 10⁻⁵ W"], 2,
    "Use P = I²R, converting 2 mA to 2 × 10⁻³ A first.",
    "I² = (2 × 10⁻³ A)² = 4 × 10⁻⁶ A². P = (4 × 10⁻⁶)(20) = 8 × 10⁻⁵ W.");
  add(C23, "ch23-16", 16, "Question 16", 23, "A 4 C charge flows through a wire in 8 s. The electric current is",
    ["0.25 A", "2 A", "16 A", "0.5 A"], 3,
    "Current is charge divided by time.",
    "I = q/t = 4 C / 8 s = 0.5 A.");
  add(C23, "ch23-17", 17, "Question 17", 23, "The flow of positive charges from the positive plate to the negative plate is called",
    ["Voltage", "Electric energy", "Conventional current", "Electric force"], 2,
    "Physicists define current in the direction positive charge would flow.",
    "The flow of positive charge from positive to negative is conventional current. Electrons flow in the opposite direction.");
  add(C23, "ch23-18", 18, "Question 18", 23, "A 2 Ω resistor uses 32 W of power. The current in it is",
    ["4 A", "2 A", "8 A", "16 A"], 0,
    "Use P = I²R and solve for I by taking a square root.",
    "I² = P/R = 32/2 = 16, so I = √16 = 4 A.");
  add(C23, "ch23-19", 19, "Question 19", 23, "Resistors of 10 Ω, 20 Ω and 40 Ω are in parallel with a 40 V battery. The total current is",
    ["7 A", "20 A", "40 A", "10 A"], 0,
    "Each branch gets 40 V. Find I = V/R in each branch and add the currents.",
    "I = 40/10 + 40/20 + 40/40 = 4 + 2 + 1 = 7 A.");
  add(C23, "ch23-20", 20, "Question 20", 23, "\"The current is directly proportional to the potential difference at constant temperature.\" This is",
    ["Boyle's law", "Newton's law", "Ohm's law", "Joule's law"], 2,
    "Which law relates current and voltage through resistance?",
    "This is Ohm's law: I ∝ V at constant temperature, with V/I = R constant.");
  add(C23, "ch23-21", 21, "Question 21", 23, "Two 8 Ω resistors are in parallel and the total current is 6 A. The current through each resistor is",
    ["6 A", "2 A", "8 A", "3 A"], 3,
    "Identical parallel branches split the total current equally.",
    "Each branch has the same resistance and voltage, so each carries half of 6 A: 3 A.");
  add(C23, "ch23-22", 22, "Question 22", 23, "A house has 6 rooms with 10 lamps of 100 W each. The energy used by all lamps in 1 minute is",
    ["360 kJ", "500 kJ", "600 kJ", "400 kJ"], 0,
    "Find total power (6 × 10 × 100 W), then multiply by 60 s.",
    "P = 60 × 100 W = 6000 W. E = Pt = 6000 W × 60 s = 360,000 J = 360 kJ.");
  add(C23, "ch23-23", 23, "Question 23", 23, "A heater draws 10 A on 120 V for 200 h. If 1 kWh costs 0.10 SR, the total cost is",
    ["240 SR", "2.4 SR", "1.2 SR", "24 SR"], 3,
    "Find power (P = IΔV) in kW, multiply by hours, then multiply by 0.10 SR/kWh.",
    "P = 10 × 120 = 1200 W = 1.2 kW. E = 1.2 × 200 = 240 kWh. Cost = 240 × 0.10 = 24 SR.");
  add(C23, "ch23-24", 24, "Question 24", 23, "Three resistors R, 3R and 4R are connected in series. The equivalent resistance is",
    ["4R", "0.63R", "3R", "8R"], 3,
    "In series, add the coefficients of R.",
    "R_eq = R + 3R + 4R = 8R.");
  add(C23, "ch23-25", 25, "Question 25", 23, "A 50 V battery is connected to a 5 Ω resistance. The current is",
    ["1 A", "5 A", "20 A", "10 A"], 3,
    "Apply I = V/R.",
    "I = 50 V / 5 Ω = 10 A.");
  add(C23, "ch23-26", 26, "Question 26", 23, "The rate of converting energy is known as",
    ["power", "energy", "current", "voltage"], 0,
    "Which quantity is energy per second (J/s)?",
    "Power is the rate of converting or transferring energy, measured in watts (1 W = 1 J/s).");
  add(C23, "ch23-27", 27, "Question 27", 23, "A 12 V battery is connected to a resistor and the ammeter reads 4 A. The resistance is",
    ["4 Ω", "3 Ω", "0.5 Ω", "1.5 Ω"], 1,
    "Use R = V/I.",
    "R = 12 V / 4 A = 3 Ω.");
  add(C23, "ch23-28", 28, "Question 28", 23, "A lamp is rated 6 W and 24 V. The current in it is",
    ["0.5 A", "4 A", "0.25 A", "2 A"], 2,
    "Rearrange P = IΔV for current.",
    "I = P/ΔV = 6 W / 24 V = 0.25 A.");
  add(C23, "ch23-29", 29, "Question 29", 23, "A 12 Ω heater works on 120 V. The thermal energy produced in 10 s is",
    ["12000 J", "2400 J", "24000 J", "1200 J"], 0,
    "Use P = V²/R to find power, then E = Pt.",
    "P = (120 V)²/12 Ω = 14,400/12 = 1200 W. E = (1200 W)(10 s) = 12,000 J.");
  add(C23, "ch23-30", 30, "Question 30", 23, "Three resistors are connected in series; the smallest is 1 Ω and the largest is 5 Ω. The equivalent resistance is",
    ["less than 1 Ω", "greater than 5 Ω", "equal to 1 Ω", "equal to 5 Ω"], 1,
    "Series resistance is the sum of three positive values.",
    "The sum of the three series resistors must exceed the largest one, so R_eq > 5 Ω.");
  add(C23, "ch23-31", 31, "Question 31", 23, "Resistors of 2 Ω, 5 Ω and 3 Ω are in series with a 20 V battery. The voltage across the 5 Ω resistor is",
    ["20 V", "1 V", "5 V", "10 V"], 3,
    "Find R_eq = 2 + 5 + 3, then I = V/R_eq, then ΔV = IR for the 5 Ω resistor.",
    "R_eq = 10 Ω, I = 20/10 = 2 A. ΔV₅ = (2 A)(5 Ω) = 10 V.");
  add(C23, "ch23-32", 32, "Question 32", 23, "An electric lamp has a resistance of 5 Ω and a current of 3 A. Its power is",
    ["14 W", "5 W", "45 W", "9 W"], 2,
    "Use P = I²R.",
    "P = (3 A)²(5 Ω) = 9 × 5 = 45 W.");
  add(C23, "ch23-33", 33, "Question 33", 23, "A variable resistor is used in a circuit to control the",
    ["time of flow", "electromotive force", "current", "voltage source"], 2,
    "By changing R in I = V/R, which quantity changes?",
    "A variable resistor changes the resistance, so it controls the current in the circuit.");
  add(C23, "ch23-34", 34, "Question 34", 23, "When 5 different resistors are connected in series, the current in each is",
    ["same I, different V", "different I, same V", "same I, same V", "different I and V"], 0,
    "One path means the same current. Use ΔV = IR for the voltages.",
    "Series resistors share the same current. With different resistances, their voltage drops (IR) are different.");
  add(C23, "ch23-35", 35, "Question 35", 23, "A 10 V battery supplies 0.5 A. The time needed to produce 500 J of energy is",
    ["50 s", "100 s", "20 s", "1000 s"], 1,
    "Find P = IΔV, then t = E/P.",
    "P = (0.5 A)(10 V) = 5 W. t = 500 J / 5 W = 100 s.");
  add(C23, "ch23-36", 36, "Question 36", 23, "Resistors of 2 Ω, 3 Ω and 3 Ω are in series with a current of 2 A. The battery voltage is",
    ["0.8 V", "11 V", "16 V", "6 V"], 2,
    "Add the series resistances, then use V = IR_eq.",
    "R_eq = 2 + 3 + 3 = 8 Ω. V = (2 A)(8 Ω) = 16 V.");
  add(C23, "ch23-37", 37, "Question 37", 23, "A 15 V battery is connected to 2 Ω and 1 Ω resistors in series. The current is",
    ["12 A", "6 A", "5 A", "2 A"], 2,
    "R_eq = 2 + 1 = 3 Ω, then I = V/R_eq.",
    "I = 15 V / 3 Ω = 5 A.");
  add(C23, "ch23-38", 38, "Question 38", 23, "The resistance of a conductor is inversely proportional to its",
    ["cross-sectional area", "type of matter", "temperature", "length"], 0,
    "A thicker wire has less resistance.",
    "R is inversely proportional to cross-sectional area: thicker wire → smaller R. Resistance is directly proportional to length.");
  add(C23, "ch23-39", 39, "Question 39", 23, "The resistance of a conductor increases with temperature because",
    ["the number of electrons decreases", "collisions of electrons increase", "the number of atoms increases", "electron mobility increases"], 1,
    "Hotter atoms vibrate more strongly. What does that do to electron motion?",
    "As temperature rises, atoms vibrate more and electrons collide with them more frequently, increasing resistance.");
  add(C23, "ch23-40", 40, "Question 40", 23, "The power dissipated in a conductor is",
    ["inversely ∝ R, directly ∝ I²", "directly ∝ R and I²", "inversely ∝ R and I²", "directly ∝ R, inversely ∝ I²"], 1,
    "Write P = I²R and read which variables are in the numerator.",
    "P = I²R is directly proportional to resistance R and to the square of the current I².");
  add(C23, "ch23-b1", 41, "Bonus 1", 23, "Two equal resistors R₁ = R₂ are in parallel with a battery. If R₂ is doubled, then (1 pt)",
    ["I₂ = 2I₁", "I₁ = 2I₂", "V across R₂ doubles", "total R decreases"], 1,
    "In parallel, the battery voltage across each branch stays the same. Compare I = V/R before and after R₂ doubles.",
    "Voltage V stays the same across both branches. Initially I₁ = I₂ = V/R. After R₂ becomes 2R, I₂ = V/(2R) = I₁/2, so I₁ = 2I₂. The total resistance rises from R/2 to 2R/3.");
  add(C23, "ch23-b2", 42, "Bonus 2", 23, "A heater is labelled 200 Ω and 400 V. Its power is (1 pt)",
    ["80000 W", "400 W", "800 W", "1600 W"], 2,
    "Use P = V²/R with both the voltage and resistance from the label.",
    "P = (400 V)²/200 Ω = 160,000/200 = 800 W.");

  /* ======================================================================
     GENERAL ELECTRICITY — Electricity_MCQ_Quiz.docx (20 unique)
     ====================================================================== */
  const CG = "general";
  add(CG, "gen-1", 1, "Question 1", 23, "Three resistors are in parallel and one of them is 1 Ω. Their equivalent resistance is … 1 Ω",
    ["equal to", "greater than", "unknown compared with", "less than"], 3,
    "A parallel combination is always smaller than the smallest branch resistance.",
    "The smallest branch is 1 Ω. The equivalent resistance of a parallel network is always less than the least branch resistance, so it is less than 1 Ω.");
  add(CG, "gen-2", 2, "Question 2", 22, "In Bohr's hydrogen atom, the electron (e = 1.6 × 10⁻¹⁹ C) moves at 2.2 × 10⁶ m/s in a circle of radius 0.53 Å. The current is",
    ["3.141 mA", "6.282 mA", "1.166 mA", "1.057 mA"], 3,
    "Current is charge per unit time. For circular motion, I = ev/(2πr); convert 0.53 Å to metres (1 Å = 10⁻¹⁰ m).",
    "r = 0.53 × 10⁻¹⁰ m. I = ev/(2πr) = (1.6 × 10⁻¹⁹)(2.2 × 10⁶) / [2π(5.3 × 10⁻¹¹)] ≈ 1.057 × 10⁻³ A = 1.057 mA.");
  add(CG, "gen-3", 3, "Question 3", 23, "Two 8 Ω resistors are in parallel. If the total current is 6 A, the current in each resistor is",
    ["2 A", "6 A", "8 A", "3 A"], 3,
    "The two branches are identical and have the same voltage. How does the total current split?",
    "Identical parallel branches split the total current equally: 6 A / 2 = 3 A through each.");
  add(CG, "gen-4", 4, "Question 4", 22, "A current of 2 A flows in a conductor. The time for a charge of 4 mC to pass a cross-section is",
    ["4 ms", "2 ms", "6 ms", "8 ms"], 1,
    "Rearrange I = q/t to t = q/I. Convert 4 mC to 4 × 10⁻³ C.",
    "t = q/I = (4 × 10⁻³ C)/(2 A) = 2 × 10⁻³ s = 2 ms.");
  add(CG, "gen-5", 5, "Question 5", 22, "\"The current in a conductor is directly proportional to the potential difference at constant temperature.\" This is",
    ["Newton's law", "Joule's law", "Ohm's law", "Boyle's law"], 2,
    "Which law gives the V–I proportionality for a conductor at constant temperature?",
    "Ohm's law states I ∝ V at constant temperature, or V = IR with R constant.");
  add(CG, "gen-6", 6, "Question 6", 22, "A fan is labelled (220 V – 100 W) and a heater (220 V – 1000 W). The heater's resistance is … the fan's",
    ["equal to", "larger than", "less than", "unrelated to"], 2,
    "At the same voltage, use R = V²/P. A larger power rating means what for R?",
    "For the same 220 V, R = V²/P. The heater has 10 times the power, so its resistance is 1/10 of the fan's: the heater's resistance is less than the fan's.");
  add(CG, "gen-7", 7, "Question 7", 23, "Resistors of 5 Ω, 7 Ω and 8 Ω are in series with an 80 V battery. The current is",
    ["4 A", "1 A", "2 A", "3 A"], 0,
    "Add the series resistances (5 + 7 + 8), then apply I = V/R_eq.",
    "R_eq = 5 + 7 + 8 = 20 Ω. I = 80 V / 20 Ω = 4 A.");
  add(CG, "gen-8", 8, "Question 8", 22, "A charge of 2 μC moves in a circle with a frequency of 1000 Hz. The resulting current is",
    ["5 mA", "500 A", "2 mA", "2000 A"], 2,
    "Each revolution carries charge q past a point; 1000 revolutions happen each second. Current = charge × frequency.",
    "I = qf = (2 × 10⁻⁶ C)(1000 Hz) = 2 × 10⁻³ A = 2 mA.");
  add(CG, "gen-9", 9, "Question 9", 22, "A house has 6 rooms, each with 10 lamps of 100 W. The energy used if all lamps are lit for one minute is",
    ["360 kJ", "400 kJ", "500 kJ", "600 kJ"], 0,
    "Total power = 6 × 10 × 100 W. Multiply by 60 s for energy in joules.",
    "P = 6000 W. E = 6000 W × 60 s = 360,000 J = 360 kJ.");
  add(CG, "gen-10", 10, "Question 10", 22, "A variable resistance (rheostat) is used in circuits to control the",
    ["voltage", "time of flow", "current", "emf"], 2,
    "Changing resistance at a fixed supply voltage changes which quantity in I = V/R?",
    "A rheostat varies R to control the current in a circuit (I = V/R).");
  add(CG, "gen-11", 11, "Question 11", 22, "A current of 2 A flows in a conductor. The charge passing a cross-section in 10 s is",
    ["20 C", "0.2 C", "8 C", "12 C"], 0,
    "Rearrange I = q/t to q = It.",
    "q = It = (2 A)(10 s) = 20 C.");
  add(CG, "gen-12", 12, "Question 12", 21, "Transferring 10²⁰ electrons across conductor A takes 10 J; transferring 4 × 10²⁰ electrons across B takes 20 J. The ratio V(A)/V(B) is",
    ["1/2", "2/1", "1/4", "4/1"], 1,
    "Potential difference is energy per charge: V = W/q. Compare the work per electron for A and B.",
    "V_A ∝ 10/(1×10²⁰) = 10 units; V_B ∝ 20/(4×10²⁰) = 5 units. Ratio V_A/V_B = 10/5 = 2/1.");
  add(CG, "gen-13", 13, "Question 13", 22, "A 12 V battery drives a current of 4 A through a resistance. The resistance is",
    ["3 Ω", "0.5 Ω", "1.5 Ω", "4 Ω"], 0,
    "Use R = V/I.",
    "R = ΔV/I = 12 V / 4 A = 3 Ω.");
  add(CG, "gen-14", 14, "Question 14", 22, "The potential difference when the power is 1500 W and the current is 5 A is",
    ["200 V", "500 V", "1500 V", "300 V"], 3,
    "Rearrange P = IΔV to V = P/I.",
    "ΔV = P/I = 1500 W / 5 A = 300 V.");
  add(CG, "gen-15", 15, "Question 15", 22, "The resistance of a conductor is inversely proportional to its",
    ["length", "cross-sectional area", "temperature", "type of matter"], 1,
    "A thicker wire has less resistance. Which property becomes larger when the wire is thicker?",
    "Resistance is inversely proportional to cross-sectional area (thicker wire → less R) and directly proportional to length.");
  add(CG, "gen-16", 16, "Question 16", 22, "To measure the voltage across a resistor, a voltmeter is connected in",
    ["series", "direct", "parallel", "the battery"], 2,
    "Voltage is measured ACROSS the component, so the meter forms a branch alongside it.",
    "A voltmeter is connected in parallel with the resistor it measures.");
  add(CG, "gen-17", 17, "Question 17", 22, "A 50 V battery is connected to a 5 Ω resistance. The current is",
    ["1 A", "5 A", "20 A", "10 A"], 3,
    "Use I = V/R.",
    "I = 50 V / 5 Ω = 10 A.");
  add(CG, "gen-18", 18, "Question 18", 22, "A 10 A heater works on 120 V for 200 h. If 1 kWh costs 0.10 SR, the total cost is",
    ["1.2 SR", "24 SR", "2.4 SR", "240 SR"], 1,
    "P = IΔV gives watts; convert to kW, multiply by 200 h, then by 0.10 SR/kWh.",
    "P = 10 × 120 = 1200 W = 1.2 kW. Energy = 1.2 kW × 200 h = 240 kWh. Cost = 240 × 0.10 = 24 SR.");
  add(CG, "gen-19", 19, "Question 19", 23, "Resistors of 10 Ω, 20 Ω and 40 Ω are in parallel with a 40 V battery. The total current is",
    ["10 A", "7 A", "20 A", "40 A"], 1,
    "Each branch has 40 V. Compute 40/10, 40/20 and 40/40, then add.",
    "Branch currents: 4 A + 2 A + 1 A = 7 A.");
  add(CG, "gen-20", 20, "Question 20", 22, "In a closed DC circuit, the electrons outside the source move",
    ["towards the terminal of higher potential", "towards the terminal of lower potential", "back and forth without moving on", "only inside the source"], 0,
    "Outside the battery, electrons move opposite to conventional current. Conventional current goes from + (high potential) to − (low potential).",
    "Conventional current leaves the positive (higher-potential) terminal. Electrons are negative and move opposite to conventional current, so outside the source they move from the negative terminal toward the positive terminal — toward the terminal of higher potential.");

  /* ======================================================================
     CHAPTER 24 MAGNETIC FIELDS — merged Model A + Model B (20 unique)
     ====================================================================== */
  const CM = "magnetic";
  add(CM, "mag-1", 1, "Question 1", 24, "Magnetic field lines outside a bar magnet",
    ["leave N, enter S", "leave S, enter N", "start and end at N", "never form loops"], 0,
    "A compass north pole points the way the field line goes. Which pole does it point away from outside a magnet?",
    "Outside a bar magnet, magnetic field lines leave the north pole and enter the south pole. Inside the magnet they complete closed loops from S to N.");
  add(CM, "mag-2", 2, "Question 2", 24, "Which of these materials is ferromagnetic (strongly attracted to a magnet)?",
    ["copper", "aluminum", "brass", "nickel"], 3,
    "Which of the listed metals is one of the three classic ferromagnetic elements along with iron and cobalt?",
    "Iron, nickel and cobalt are ferromagnetic. Copper, aluminium and brass are not strongly attracted.");
  add(CM, "mag-3", 3, "Question 3", 24, "A 0.25 m wire carrying 6.0 A at right angles to a field feels a force of 0.60 N. The field strength is",
    ["0.10 T", "0.40 T", "0.90 T", "2.5 T"], 1,
    "At 90°, F = ILB. Rearrange for B.",
    "B = F/(IL) = 0.60 N / [(6.0 A)(0.25 m)] = 0.60 / 1.50 = 0.40 T.");
  add(CM, "mag-4", 4, "Question 4", 24, "A proton moves at 4.0 × 10⁷ m/s at right angles to a 0.5 T field. The force on it is",
    ["3.2 × 10⁻¹² N", "8.0 × 10⁻¹² N", "1.6 × 10⁻¹⁹ N", "2.0 × 10⁷ N"], 0,
    "Use F = qvB for a proton (q = 1.6 × 10⁻¹⁹ C) moving perpendicular to B.",
    "F = (1.6 × 10⁻¹⁹ C)(4.0 × 10⁷ m/s)(0.5 T) = 3.2 × 10⁻¹² N.");
  add(CM, "mag-5", 5, "Question 5", 24, "The magnetic field 1 cm from a long straight wire is B. At 2 cm from the wire it is",
    ["4B", "2B", "B/2", "B/4"], 2,
    "For a long straight wire, B ∝ I/r (inverse first power, not inverse square).",
    "Doubling the distance from 1 cm to 2 cm halves the field: B/2.");
  add(CM, "mag-6", 6, "Question 6", 24, "A group of neighboring atoms whose magnetic poles are aligned is called a magnetic",
    ["domain", "flux", "field line", "monopole"], 0,
    "Think of the small aligned regions inside a ferromagnetic material.",
    "A group of neighbouring atoms with aligned magnetic poles is a magnetic domain. Domains aligned in the same direction make a material magnetic.");
  add(CM, "mag-7", 7, "Question 7", 24, "What current gives a force of 0.38 N on a 0.10 m wire at right angles to a 0.49 T field?",
    ["0.019 A", "1.3 A", "7.8 A", "19 A"], 2,
    "Use F = ILB and solve for I = F/(LB).",
    "I = F/(LB) = 0.38 N / [(0.10 m)(0.49 T)] = 0.38 / 0.049 ≈ 7.8 A.");
  add(CM, "mag-8", 8, "Question 8", 24, "Electrons move at 3.0 × 10⁶ m/s at right angles to a 4.0 × 10⁻² T field. The force on each electron is",
    ["1.2 × 10⁻²² N", "4.8 × 10⁻²¹ N", "1.9 × 10⁻¹⁴ N", "1.2 × 10⁵ N"], 2,
    "Use the magnitude F = qvB with q = 1.6 × 10⁻¹⁹ C and sin 90° = 1.",
    "F = (1.6 × 10⁻¹⁹ C)(3.0 × 10⁶ m/s)(4.0 × 10⁻² T) = 1.92 × 10⁻¹⁴ N ≈ 1.9 × 10⁻¹⁴ N.");
  add(CM, "mag-9", 9, "Question 9", 24, "A 0.50 m wire carrying 8.0 A is at right angles to a 0.40 T field. The force on the wire is",
    ["0.10 N", "1.6 N", "3.2 N", "10 N"], 1,
    "Multiply current × length × field strength at 90°.",
    "F = ILB = (8.0 A)(0.50 m)(0.40 T) = 1.6 N.");
  add(CM, "mag-10", 10, "Question 10", 24, "A galvanometer with a 50 μA full-scale current is made into a 10 V voltmeter. The series resistance needed is",
    ["2.0 × 10² Ω", "5.0 × 10⁻⁴ Ω", "2.0 × 10⁵ Ω", "5.0 × 10⁶ Ω"], 2,
    "At full-scale deflection, the meter must carry 50 μA when 10 V is across it plus the series resistor. Use R = V/I.",
    "I = 50 × 10⁻⁶ A. R_total = V/I = 10 V / (50 × 10⁻⁶ A) = 2.0 × 10⁵ Ω.");
  add(CM, "mag-11", 11, "Question 11", 24, "The N pole of a compass needle points north because Earth's geographic North Pole is near Earth's",
    ["magnetic north pole", "magnetic south pole", "magnetic equator", "iron core"], 1,
    "The north pole of a compass is attracted toward a magnetic south pole. What magnetic pole lies near Earth's geographic North?",
    "Earth's geographic North Pole is near Earth's magnetic south pole, so the N pole of a compass is attracted northward.");
  add(CM, "mag-12", 12, "Question 12", 24, "Two bar magnets are brought close with their north poles facing. The force between them is",
    ["attractive", "zero", "attractive, then zero", "repulsive"], 3,
    "Like poles facing each other — attract or repel?",
    "Like poles (N–N) repel each other. Unlike poles (N–S) attract.");
  add(CM, "mag-13", 13, "Question 13", 24, "A bar magnet is cut in half. Each piece has",
    ["only an N pole", "only an S pole", "an N pole and an S pole", "no poles"], 2,
    "No magnetic monopole has ever been found. What must each piece have?",
    "Every magnet, no matter how small, has both an N pole and an S pole. Cutting the bar gives two smaller dipoles, each with N and S.");
  add(CM, "mag-14", 14, "Question 14", 24, "In right-hand rule 3, the fingers point along B and the thumb along I. The palm shows the direction of",
    ["the force F", "the field B", "the current I", "the velocity v"], 0,
    "Fingers = B, thumb = I, palm pushes in the direction of which vector?",
    "In right-hand rule 3, the palm points in the direction of the magnetic force F on the current-carrying wire (or positive charge).");
  add(CM, "mag-15", 15, "Question 15", 24, "The force on a current-carrying wire that is parallel to a magnetic field is",
    ["zero", "maximum", "ILB", "2ILB"], 0,
    "Use F = ILB sin θ. What is sin θ when the wire is parallel to B?",
    "Parallel means θ = 0°, so sin 0° = 0 and F = 0. Maximum force occurs at 90°.");
  add(CM, "mag-16", 16, "Question 16", 24, "One tesla (1 T) is equal to",
    ["1 N·A·m", "1 A/(N·m)", "1 N/A", "1 N/(A·m)"], 3,
    "Start from F = ILB and solve for the unit of B = F/(IL).",
    "B = F/(IL), so 1 T = 1 N/(A·m).");
  add(CM, "mag-17", 17, "Question 17", 24, "Which change does NOT make an electromagnet stronger?",
    ["more current", "more loops", "an iron core", "a copper core instead of iron"], 3,
    "Which core materials become temporary magnets and concentrate the field? Is copper ferromagnetic?",
    "More current, more loops and an iron core all strengthen an electromagnet. Copper is not ferromagnetic, so replacing iron with copper weakens the field.");
  add(CM, "mag-18", 18, "Question 18", 24, "The magnetic field is strongest",
    ["at the middle of the magnet", "at the poles", "far from the magnet", "between the domains"], 1,
    "Where are the magnetic field lines most crowded on a bar magnet?",
    "Magnetic field lines are most crowded at the poles, so the field is strongest there.");
  add(CM, "mag-19", 19, "Question 19", 24, "Oersted's experiment showed that",
    ["a magnet can produce current", "an electric current produces a magnetic field", "copper is magnetic", "Earth's poles reverse"], 1,
    "Oersted placed a compass near a wire and switched on a current. What made the needle move?",
    "Oersted's compass needle deflected when current flowed in the nearby wire, showing that an electric current produces a magnetic field.");
  add(CM, "mag-20", 20, "Question 20", 24, "In an electric motor, the split-ring commutator",
    ["increases the magnetic field", "measures the current", "stops the armature", "reverses the current every half turn"], 3,
    "What must happen to the current in the coil so that the torque keeps rotating it in the same direction?",
    "The split-ring commutator reverses the current in the armature every half turn, keeping the torque in the same rotational direction so the motor keeps turning.");

  const categoryDefs = [
    {
      id: "ch23",
      order: 1,
      title: "Chapter 23 Electricity",
      shortTitle: "Chapter 23 Electricity",
      description: "Chapter 23 test on current, power, Ohm's law, series and parallel circuits. Model A and Model B contain the same 42 questions in a different order and with reordered choices; one copy of each is kept.",
      sourceFiles: ["Electricity_Ch23_Test_Model_A.docx", "Electricity_Ch23_Test_Model_B.docx"],
      mergeNote: "Model A and Model B compared question-by-question: 42/42 are duplicates. 42 duplicate copies removed; 42 unique questions kept (Model A wording and choice order kept as the display copy).",
      rawCount: 84,
      duplicatesRemoved: 42,
      total: 42,
      chapterId: 23,
      icon: "zap",
      questionIds: questions.filter((q) => q.categoryId === "ch23").sort((a, b) => a.n - b.n).map((q) => q.id)
    },
    {
      id: "general",
      order: 2,
      title: "General Electricity",
      shortTitle: "General Electricity",
      description: "A 20-question general electricity quiz covering charge flow, current, Ohm's law, power, energy and connecting resistors.",
      sourceFiles: ["Electricity_MCQ_Quiz.docx"],
      mergeNote: "Only one model file exists for this quiz. All 20 questions are retained. (Some questions repeat ideas from the Chapter 23 test in different wording; they belong to this separate old quiz and are kept for complete quiz practice.)",
      rawCount: 20,
      duplicatesRemoved: 0,
      total: 20,
      chapterId: 23,
      icon: "battery",
      questionIds: questions.filter((q) => q.categoryId === "general").sort((a, b) => a.n - b.n).map((q) => q.id)
    },
    {
      id: "magnetic",
      order: 3,
      title: "Chapter 24 Magnetic Fields",
      shortTitle: "Chapter 24 Magnetic Fields",
      description: "Chapter 24 quiz on magnetism, magnetic forces, meters, motors and induction. Model A and Model B contain the same 20 questions in a different order and with reordered choices; one copy of each is kept.",
      sourceFiles: ["Magnetic_Fields_Ch24_Quiz.docx", "Magnetic_Fields_Ch24_Quiz_Model_B.docx"],
      mergeNote: "Model A and Model B compared question-by-question: 20/20 are duplicates. 20 duplicate copies removed; 20 unique questions kept (Model A wording and choice order kept as the display copy).",
      rawCount: 40,
      duplicatesRemoved: 20,
      total: 20,
      chapterId: 24,
      icon: "compass",
      questionIds: questions.filter((q) => q.categoryId === "magnetic").sort((a, b) => a.n - b.n).map((q) => q.id)
    }
  ];

  const byId = {};
  questions.forEach((q) => { byId[q.id] = q; });
  const categoryById = {};
  categoryDefs.forEach((c) => { categoryById[c.id] = c; });

  PP.oldQuizzes = {
    meta: {
      rawFiles: 5,
      rawQuestions: 144,
      duplicatesRemoved: 62,
      uniqueQuestions: 82,
      modalPairs: [
        { pair: "Electricity_Ch23_Test_Model_A.docx ↔ Electricity_Ch23_Test_Model_B.docx", raw: 84, kept: 42, removed: 42 },
        { pair: "Magnetic_Fields_Ch24_Quiz.docx ↔ Magnetic_Fields_Ch24_Quiz_Model_B.docx", raw: 40, kept: 20, removed: 20 }
      ],
      answerKeyNote: "The original DOCX files did not include answer keys. Every answer was solved and verified against the physics; explanations were written for each question. No question wording, numbers or choices were changed."
    },
    categories: categoryDefs,
    categoryById: categoryById,
    byId: byId,
    questions: questions
  };
})();
