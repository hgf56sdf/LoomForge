/* ==========================================================================
   Physics Final Study Platform — Concise exam-focused lesson summaries
   Each of the 10 lessons distils one presentation into short, independent
   blocks: Main Idea, Important Definition, Formula, Short Example, Remember,
   Exam Tip and small Comparison Tables. The 3-question lesson checks are
   unchanged so existing progress and scores stay valid.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});

  PP.course = {
    chapters: [
      {
        id: 21, number: "21", title: "Electric Fields",
        tagline: "Electric field, field lines and electric potential.",
        sections: [
          { id: "21-1", title: "Measuring Electric Fields" },
          { id: "21-2", title: "Applications of Electric Fields" }
        ]
      },
      {
        id: 22, number: "22", title: "Current Electricity",
        tagline: "Current, resistance, Ohm's law, power and energy.",
        sections: [
          { id: "22-1", title: "Current and Circuits" },
          { id: "22-2", title: "Using Electrical Energy" }
        ]
      },
      {
        id: 23, number: "23", title: "Series and Parallel Circuits",
        tagline: "Circuit rules, safety devices, combination circuits and meters.",
        sections: [
          { id: "23-1", title: "Simple Circuits" },
          { id: "23-2", title: "Applications of Circuits" }
        ]
      },
      {
        id: 24, number: "24", title: "Magnetic Fields",
        tagline: "Magnetism, right-hand rules, magnetic forces and motors.",
        sections: [
          { id: "24-1", title: "Understanding Magnetism" },
          { id: "24-2", title: "Applying Magnetic Forces" }
        ]
      },
      {
        id: 25, number: "25", title: "Electromagnetic Induction",
        tagline: "Induced EMF, generators, Lenz's law and transformers.",
        sections: [
          { id: "25-1", title: "Inducing Currents" },
          { id: "25-2", title: "Applications of Induced Currents" }
        ]
      }
    ]
  };

  PP.lessons = [
    /* ====================================================================
       CHAPTER 21 — SECTION 1
       ==================================================================== */
    {
      id: "21-1", chapterId: 21, chapterNumber: "21", chapterTitle: "Electric Fields",
      section: 1, title: "Measuring Electric Fields",
      subtitle: "Electric fields, point charges and field lines",
      sourceFile: "ch21/Ch21_Section1_Measuring_Electric_Fields.pdf",
      summary: "An electric field is the force per unit positive charge. Calculate it from force or from a point charge, and read field-line diagrams.",
      focus: ["E = F/q′", "E = Kq/r²", "Field-line rules"],
      blocks: [
        {
          type: "mainIdea",
          title: "Electric field: force per unit positive charge",
          lead: "An <strong>electric field (E)</strong> is a property of the space around a charge: any other charge placed there feels an electric force.",
          figure: "field-lines",
          caption: "Outside charges, field lines leave + charges and enter − charges.",
          bullets: [
            "E is a vector, measured in <strong>N/C</strong> (same as V/m). It points the way a force pushes a <strong>positive</strong> test charge.",
            "Place charge q in a field E: <strong>F = Eq</strong>. A negative charge feels force opposite to E.",
            "A field exists even when no test charge is present."
          ]
        },
        {
          type: "definitions",
          title: "Three key definitions",
          items: [
            { term: "Electric field (E)", text: "Force per unit positive test charge at a point. Unit: N/C." },
            { term: "Test charge (q′)", text: "A small positive charge used to probe a field without disturbing the source charges." },
            { term: "Electric field line", text: "Shows the direction of the force on a positive test charge; E is tangent to the line." }
          ]
        },
        {
          type: "formula",
          title: "Field from force, and force from field",
          formulas: [
            {
              name: "Electric field strength",
              expr: "E = <span class='frac'><span>F</span><span>q′</span></span>",
              purpose: "Finds the field magnitude from the force on a known positive test charge.",
              vars: [
                { sym: "E", desc: "electric field — N/C (or V/m)" },
                { sym: "F", desc: "force on test charge — N" },
                { sym: "q′", desc: "positive test charge — C" }
              ],
              when: "Direction of E = direction of the force on a positive test charge."
            },
            {
              name: "Force from the field",
              expr: "F = E q",
              purpose: "Finds the force on any charge placed in a known field.",
              vars: [
                { sym: "F", desc: "electric force — N" },
                { sym: "E", desc: "electric field — N/C" },
                { sym: "q", desc: "charge placed in the field — C" }
              ],
              when: "Positive q: F along E. Negative q: F opposite E."
            }
          ]
        },
        {
          type: "formula",
          title: "Field of a point charge",
          formulas: [
            {
              name: "Point charge (or uniformly charged sphere)",
              expr: "E = <span class='frac'><span>K q</span><span>r<sup>2</sup></span></span>",
              purpose: "Finds the field at distance r from a point charge. The test charge cancels out.",
              vars: [
                { sym: "E", desc: "electric field — N/C" },
                { sym: "K", desc: "Coulomb constant = 9.0 × 10⁹ N·m²/C²" },
                { sym: "q", desc: "source charge — C (use magnitude for size)" },
                { sym: "r", desc: "distance from charge centre — m" }
              ],
              when: "Inverse-square law: double r → E becomes E/4. E points away from +q and toward −q."
            }
          ]
        },
        {
          type: "remember",
          title: "Field-line rules",
          items: [
            "Lines go <strong>away from +</strong> charges and <strong>toward −</strong> charges.",
            "Crowded lines = strong field; widely spaced lines = weak field.",
            "Field lines never cross.",
            "Fields from several charges add as vectors: find each field, then add arrows."
          ]
        },
        {
          type: "table",
          title: "Three field patterns to recognise",
          columns: ["Charge pattern", "What the field lines do"],
          rows: [
            ["Single positive charge", "Radial lines pointing outward"],
            ["Single negative charge", "Radial lines pointing inward"],
            ["Unlike charges (+ and −)", "Continuous lines run from + to −; strongest between them"],
            ["Two equal like charges", "Lines bend away and never connect; net field at the midpoint is E = 0"]
          ]
        },
        {
          type: "example",
          title: "Field from a point charge",
          problem: "What is the electric field 0.30 m to the right of a small sphere with charge −4.0 × 10⁻⁶ C?",
          steps: [
            "Use E = Kq/r² with q = −4.0 × 10⁻⁶ C and r = 0.30 m.",
            "E = (9.0 × 10⁹)(−4.0 × 10⁻⁶) / (0.30)² = −4.0 × 10⁵ N/C.",
            "The negative sign means the field points left, toward the negative sphere."
          ],
          answer: "E = 4.0 × 10⁵ N/C, directed left toward the sphere"
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "E is force per <strong>positive</strong> charge — not the force itself. A negative test charge would feel force opposite to E.",
            "In E = Kq/r² the test charge does not appear; only the source q and distance r matter.",
            "Van de Graaff generator: the belt carries positive charge to the metal dome, charge spreads over the outside, and hair stands out because like charges repel.",
            "A test charge must be small so it does not push the source charges and change the field being measured."
          ]
        }
      ],
      test: [
        {
          q: "The electric field at a point due to a point charge is E. If the distance from the charge is doubled, the new field strength is",
          choices: ["E/2", "2E", "E/4", "4E"], answer: 2,
          explanation: "E = Kq/r², so E is inversely proportional to r². Doubling r multiplies E by 1/2² = 1/4."
        },
        {
          q: "A positive test charge placed at a point feels an electric force directed to the west. What is the direction of the electric field at that point?",
          choices: ["East", "West", "North", "South"], answer: 1,
          explanation: "The electric field points in the direction of the force on a positive test charge, so it points west."
        },
        {
          q: "Which statement about electric field lines is correct?",
          choices: ["They cross where the field is strongest.", "They point toward positive charges.", "They are closest together where the field is strongest.", "They exist only when a test charge is present."], answer: 2,
          explanation: "Line spacing shows field strength: crowded lines mean a stronger field. Lines never cross, they leave positive charges, and a field exists without a test charge."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 21 — SECTION 2
       ==================================================================== */
    {
      id: "21-2", chapterId: 21, chapterNumber: "21", chapterTitle: "Electric Fields",
      section: 2, title: "Applications of Electric Fields",
      subtitle: "Electric potential, Millikan's experiment and capacitors",
      sourceFile: "ch21/Ch21_Section2_Applications_of_Electric_Fields.pdf",
      summary: "Potential difference is work per unit charge. Use it for uniform fields, Millikan's oil-drop experiment, conductors and capacitors.",
      focus: ["ΔV = W/q′ = Ed", "Millikan: qE = Fg", "C = q/ΔV"],
      blocks: [
        {
          type: "mainIdea",
          title: "Potential difference = work per unit charge",
          lead: "<strong>Electric potential difference (ΔV, voltage)</strong> is the work needed to move a positive test charge between two points, divided by the charge.",
          bullets: [
            "Unit: <strong>1 volt = 1 joule per coulomb (1 V = 1 J/C)</strong>.",
            "ΔV depends only on the start and end points, not on the path taken.",
            "Only potential <strong>differences</strong> matter; any convenient point can be chosen as zero.",
            "Moving a + charge away from a − charge needs positive work, so ΔV is positive."
          ]
        },
        {
          type: "formula",
          title: "Potential difference, work and uniform fields",
          formulas: [
            {
              name: "Definition of potential difference",
              expr: "ΔV = <span class='frac'><span>W</span><span>q′</span></span>   and   W = q ΔV",
              purpose: "Relates voltage to the work done moving a charge.",
              vars: [
                { sym: "ΔV", desc: "potential difference — V (J/C)" },
                { sym: "W", desc: "work done on the charge — J" },
                { sym: "q", desc: "charge moved — C" }
              ],
              when: "Use W = qΔV to find energy transferred; a proton has q = +e, an electron q = −e."
            },
            {
              name: "Uniform field between parallel plates",
              expr: "ΔV = E d   and   E = <span class='frac'><span>ΔV</span><span>d</span></span>",
              purpose: "Links voltage, field strength and plate separation.",
              vars: [
                { sym: "E", desc: "uniform electric field — N/C or V/m" },
                { sym: "d", desc: "distance parallel to E — m" }
              ],
              when: "d must be measured along the field. Potential is highest near the + plate and falls toward the − plate."
            }
          ]
        },
        {
          type: "mainIdea",
          title: "Equipotentials and conductors",
          lead: "An <strong>equipotential surface</strong> joins points at the same potential, so ΔV = 0 between any two of them and no work is done moving along it.",
          bullets: [
            "The field is always perpendicular to an equipotential surface. Around a point charge, equipotentials are circles (spheres in 3-D).",
            "On a conductor, excess charge spreads over the outer surface; inside a closed metal container E = 0 (a car protects you from lightning).",
            "Field is perpendicular just outside the surface and strongest at sharp points (lightning rods)."
          ]
        },
        {
          type: "example",
          title: "Proton between parallel plates",
          problem: "Two parallel plates are 1.5 cm apart with E = 1800 N/C. Find ΔV and the work needed to move a proton from the − plate to the + plate.",
          steps: [
            "Convert d: 1.5 cm = 0.015 m.",
            "ΔV = Ed = (1800 N/C)(0.015 m) = 27 V.",
            "W = qΔV = (1.602 × 10⁻¹⁹ C)(27 V) = 4.3 × 10⁻¹⁸ J."
          ],
          answer: "ΔV = 27 V  ·  W = 4.3 × 10⁻¹⁸ J"
        },
        {
          type: "formula",
          title: "Millikan's oil-drop experiment",
          formulas: [
            {
              name: "Charge on a suspended oil drop",
              expr: "q = <span class='frac'><span>F<sub>g</sub> d</span><span>ΔV</span></span>   and   n = <span class='frac'><span>q</span><span>e</span></span>",
              purpose: "Finds the charge on a drop held stationary between plates and the number of excess electrons.",
              vars: [
                { sym: "F_g", desc: "weight of the drop — N" },
                { sym: "d", desc: "plate separation — m" },
                { sym: "ΔV", desc: "voltage between plates — V" },
                { sym: "e", desc: "elementary charge = 1.602 × 10⁻¹⁹ C" },
                { sym: "n", desc: "whole number of excess electrons" }
              ],
              when: "At balance, upward qE equals weight: qE = Fg with E = ΔV/d. Every charge is a whole-number multiple of e (fractional values like 0.60e are impossible). Quick check: Fg = 2.4 × 10⁻¹⁴ N, d = 0.012 m, ΔV = 450 V → q = 6.4 × 10⁻¹⁹ C → n = 4."
            }
          ]
        },
        {
          type: "formula",
          title: "Capacitors and capacitance",
          formulas: [
            {
              name: "Definition of capacitance",
              expr: "C = <span class='frac'><span>q</span><span>ΔV</span></span>   and   q = C ΔV",
              purpose: "Gives the charge stored per volt across a capacitor.",
              vars: [
                { sym: "C", desc: "capacitance — farads (F); 1 F = 1 C/V" },
                { sym: "q", desc: "charge on one plate — C" },
                { sym: "ΔV", desc: "potential difference — V" }
              ],
              when: "A capacitor stores charge and energy between two conductors separated by an insulator (dielectric). Capacitance increases with larger plate area and smaller plate separation; changing q or ΔV alone does not change C."
            }
          ]
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Convert cm to m before using ΔV = Ed. The unit V/m is identical to N/C.",
            "Millikan's result means charge is quantised: q = ne with n a whole number.",
            "A capacitor keeps its charge after being disconnected, which is why power supplies can be dangerous.",
            "In W = qΔV the sign of W tells whether energy is supplied to or taken from the charge."
          ]
        }
      ],
      test: [
        {
          q: "The electric field between two parallel plates is 4000 N/C and the plates are 0.020 m apart. What is the potential difference between the plates?",
          choices: ["40 V", "80 V", "200 V", "8000 V"], answer: 1,
          explanation: "For a uniform field, ΔV = Ed = (4000 N/C)(0.020 m) = 80 V."
        },
        {
          q: "How much work is needed to move a 3.0 C charge through a potential difference of 12 V?",
          choices: ["4.0 J", "9.0 J", "12 J", "36 J"], answer: 3,
          explanation: "W = qΔV = (3.0 C)(12 V) = 36 J. One coulomb-volt is one joule."
        },
        {
          q: "Millikan found that the charge on an oil drop is always a whole-number multiple of e = 1.602 × 10⁻¹⁹ C. Which net charge could he observe?",
          choices: ["0.60e", "1.25e", "4.0e", "2.5e"], answer: 2,
          explanation: "Only whole-number multiples of e are possible. 4.0e = 4 × 1.602 × 10⁻¹⁹ C is allowed; the others are fractional multiples."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 22 — SECTION 1
       ==================================================================== */
    {
      id: "22-1", chapterId: 22, chapterNumber: "22", chapterTitle: "Current Electricity",
      section: 1, title: "Current and Circuits",
      subtitle: "Current, power, resistance and Ohm's law",
      sourceFile: "ch22/Ch22_Section1_Current_and_Circuits.pdf",
      summary: "Current is the rate of charge flow. Connect current, power, resistance, Ohm's law and the correct use of meters.",
      focus: ["I = q/t", "P = IΔV", "R = ΔV/I"],
      blocks: [
        {
          type: "mainIdea",
          title: "Current is the rate of charge flow",
          lead: "<strong>Electric current (I)</strong> is the amount of charge passing a point per second: <strong>I = q/t</strong>.",
          bullets: [
            "Unit: <strong>1 ampere (A) = 1 coulomb per second (C/s)</strong>.",
            "<strong>Conventional current</strong> points from the + terminal to the − terminal through the external circuit; electrons drift the opposite way.",
            "A closed circuit needs a charge pump (battery/generator) and a device that uses the energy. Charge is conserved, so the current is the same around a single loop."
          ]
        },
        {
          type: "formula",
          title: "Current, power and energy",
          formulas: [
            {
              name: "Current",
              expr: "I = <span class='frac'><span>q</span><span>t</span></span>",
              purpose: "Charge flow rate.",
              vars: [{ sym: "I", desc: "current — A" }, { sym: "q", desc: "charge — C" }, { sym: "t", desc: "time — s" }],
              when: "Use q = It to find charge, or t = q/I to find time."
            },
            {
              name: "Electric power",
              expr: "P = I ΔV",
              purpose: "Rate at which a device transfers electrical energy.",
              vars: [{ sym: "P", desc: "power — W (1 W = 1 J/s)" }, { sym: "I", desc: "current — A" }, { sym: "ΔV", desc: "voltage — V" }],
              when: "A 3.0 A device on 120 V uses 360 W = 360 J each second."
            },
            {
              name: "Energy transferred",
              expr: "E = P t",
              purpose: "Total energy when power is constant.",
              vars: [{ sym: "E", desc: "energy — J" }, { sym: "P", desc: "power — W" }, { sym: "t", desc: "time — s" }],
              when: "Use seconds with watts to get joules."
            }
          ]
        },
        {
          type: "example",
          title: "Power and energy for a motor",
          problem: "A 6.0-V battery delivers 0.50 A to a motor for 5.0 min. Find the power and energy transferred.",
          steps: [
            "P = IΔV = (0.50 A)(6.0 V) = 3.0 W.",
            "Convert time: 5.0 min × 60 = 300 s.",
            "E = Pt = (3.0 W)(300 s) = 900 J."
          ],
          answer: "P = 3.0 W  ·  E = 9.0 × 10² J"
        },
        {
          type: "mainIdea",
          title: "Ammeter and voltmeter connections",
          lead: "Ammeter in <strong>series</strong>, voltmeter in <strong>parallel</strong>: think current THROUGH vs voltage ACROSS.",
          figure: "circuit-meters",
          caption: "Ammeter: inserted in the main loop. Voltmeter: connected across the component.",
          bullets: [
            "Ammeter measures current and must have very low resistance so it barely changes the current.",
            "Voltmeter measures potential difference and must have very high resistance so it draws almost no current.",
            "Current in a schematic is shown leaving the + terminal of the battery."
          ]
        },
        {
          type: "formula",
          title: "Resistance and Ohm's law",
          formulas: [
            {
              name: "Resistance",
              expr: "R = <span class='frac'><span>ΔV</span><span>I</span></span>   →   I = <span class='frac'><span>ΔV</span><span>R</span></span>",
              purpose: "Measures how strongly a component opposes current.",
              vars: [
                { sym: "R", desc: "resistance — ohms (Ω); 1 Ω = 1 V/A" },
                { sym: "ΔV", desc: "voltage across the component — V" },
                { sym: "I", desc: "current through it — A" }
              ],
              when: "For an ohmic conductor at constant temperature, V ∝ I (Ohm's law). Lamps and diodes are non-ohmic because temperature or direction changes their behaviour."
            }
          ]
        },
        {
          type: "table",
          title: "What changes resistance?",
          columns: ["Factor", "Effect on resistance"],
          rows: [
            ["Longer wire (length ↑)", "R increases"],
            ["Thicker wire (cross-sectional area ↑)", "R decreases"],
            ["Higher temperature", "R usually increases — more electron–atom collisions"],
            ["Material", "Silver < copper < gold < aluminium < iron < platinum"],
            ["Variable resistor / potentiometer", "Changes R to control current (dimmer, motor speed)"]
          ]
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "To increase current: increase voltage or decrease resistance. Halving V halves I; doubling R halves I.",
            "Check units: V/Ω = A, C/s = A, J/C = V, W = J/s.",
            "For a fixed resistor R is constant; raising V raises I, it does not raise R (unless temperature changes a lot).",
            "Wet skin has much lower resistance than dry skin, so the same voltage can produce a dangerous current."
          ]
        }
      ],
      test: [
        {
          q: "A charge of 12 C flows through a wire in 4 s. What is the electric current?",
          choices: ["0.33 A", "3 A", "16 A", "48 A"], answer: 1,
          explanation: "I = q/t = 12 C / 4 s = 3 A. One ampere is one coulomb per second."
        },
        {
          q: "To measure the potential difference across a resistor, how should a voltmeter be connected?",
          choices: ["In series with the resistor", "In parallel with the resistor", "In place of the battery", "With the circuit open"], answer: 1,
          explanation: "A voltmeter measures voltage across a component, so it is connected in parallel. An ammeter is connected in series."
        },
        {
          q: "A wire is replaced by a thicker wire of the same material and length. Its resistance",
          choices: ["Increases", "Decreases", "Stays the same", "Becomes zero"], answer: 1,
          explanation: "Resistance is inversely proportional to cross-sectional area. A thicker wire has more area, so its resistance is smaller."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 22 — SECTION 2
       ==================================================================== */
    {
      id: "22-2", chapterId: 22, chapterNumber: "22", chapterTitle: "Current Electricity",
      section: 2, title: "Using Electrical Energy",
      subtitle: "Power, thermal energy, transmission and kilowatt-hours",
      sourceFile: "ch22/Ch22_Section2_Using_Electrical_Energy.pdf",
      summary: "Use P = I²R = (ΔV)²/R and E = Pt, explain high-voltage transmission, and calculate electricity energy and cost in kWh.",
      focus: ["P = I²R = V²/R", "E = Pt", "kWh, cost and transmission"],
      blocks: [
        {
          type: "mainIdea",
          title: "Electrical energy becomes thermal energy",
          lead: "In a resistor, drifting electrons collide with atoms and make them vibrate faster — this is <strong>Joule heating</strong>.",
          bullets: [
            "Heaters, toasters and hair dryers are designed to release this heat; in wires and electronics it is wasted energy.",
            "Heating power depends on the <strong>square of the current</strong>: doubling I makes heating four times as great.",
            "<strong>Efficiency</strong> = useful energy out ÷ total energy in."
          ]
        },
        {
          type: "formula",
          title: "Power and thermal energy in resistors",
          formulas: [
            {
              name: "Three forms of power",
              expr: "P = IΔV = I<sup>2</sup>R = <span class='frac'><span>(ΔV)<sup>2</sup></span><span>R</span></span>",
              purpose: "Rate at which a resistor transforms electrical energy into thermal energy.",
              vars: [
                { sym: "P", desc: "power — W" },
                { sym: "I", desc: "current — A" },
                { sym: "ΔV", desc: "voltage across resistor — V" },
                { sym: "R", desc: "resistance — Ω" }
              ],
              when: "Use I²R when I and R are known; use (ΔV)²/R when ΔV and R are known."
            },
            {
              name: "Thermal energy produced",
              expr: "E = P t = I<sup>2</sup>R t = <span class='frac'><span>(ΔV)<sup>2</sup> t</span><span>R</span></span>",
              purpose: "Total energy converted in time t.",
              vars: [{ sym: "E", desc: "energy — J" }, { sym: "t", desc: "time — s" }],
              when: "Use seconds for J. For kWh bills use power in kW and time in hours."
            }
          ]
        },
        {
          type: "example",
          title: "Electric heater",
          problem: "A 10.0 Ω heater operates on 120 V for 10.0 s. Find its power and thermal energy produced.",
          steps: [
            "Use P = (ΔV)²/R = (120 V)² / 10.0 Ω = 1440 W.",
            "Convert: P = 1.44 kW.",
            "E = Pt = (1440 W)(10.0 s) = 14,400 J = 14.4 kJ."
          ],
          answer: "P = 1.44 kW  ·  E = 14.4 kJ"
        },
        {
          type: "mainIdea",
          title: "Efficiency and superconductors",
          lead: "A 100-W bulb that is 22% efficient turns only 22 W into light; the other 78 W becomes heat.",
          bullets: [
            "Useful output = efficiency × total power input.",
            "A <strong>superconductor</strong> has zero resistance below its critical temperature, so there is no I²R heating and no voltage drop along it.",
            "Superconductors need strong cooling (often below ~100 K) and are used in MRI magnets and particle accelerators."
          ]
        },
        {
          type: "mainIdea",
          title: "Why transmission lines use high voltage",
          lead: "Power lost in wires is <strong>P<sub>loss</sub> = I²R</strong>. For the same power P = IΔV, a higher voltage means a smaller current.",
          bullets: [
            "Because loss depends on I², lowering the current cuts losses dramatically.",
            "Step-up transformers raise voltage for long-distance travel; step-down transformers lower it to safe 120/240 V near homes.",
            "Transmission-line loss reduces useful power; it does not change how much power the source supplies."
          ]
        },
        {
          type: "table",
          title: "Choose the right power formula",
          columns: ["You know", "Use"],
          rows: [
            ["Current I and resistance R", "P = I²R"],
            ["Voltage ΔV and resistance R", "P = (ΔV)²/R"],
            ["Current I and voltage ΔV", "P = IΔV"],
            ["Power P and time t", "E = Pt"]
          ]
        },
        {
          type: "formula",
          title: "Kilowatt-hours and cost",
          formulas: [
            {
              name: "Electrical energy sold by power companies",
              expr: "E (kWh) = P (kW) × t (h)   ·   cost = E (kWh) × price per kWh",
              purpose: "Calculates billed energy and total cost.",
              vars: [
                { sym: "1 kWh", desc: "energy of 1000 W for 3600 s = 3.6 × 10⁶ J" },
                { sym: "P", desc: "power in kilowatts (kW)" },
                { sym: "t", desc: "time in hours (h)" }
              ],
              when: "kWh is energy; kW is power. Divide watts by 1000 before multiplying by hours."
            }
          ]
        },
        {
          type: "example",
          title: "Cost of a space heater",
          problem: "A 1800-W heater runs 5.0 h a day for 30 days. At $0.12 per kWh, what is the energy used and cost?",
          steps: [
            "P = 1800 W = 1.8 kW and total time = 5.0 × 30 = 150 h.",
            "E = (1.8 kW)(150 h) = 270 kWh.",
            "Cost = 270 kWh × $0.12/kWh = $32.40."
          ],
          answer: "E = 270 kWh  ·  cost = $32.40"
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Do not mix formulas: I²R needs current, (ΔV)²/R needs voltage. For fixed voltage, a smaller resistance gives more power.",
            "kWh = energy; kW = power. 1 kWh = 3.6 × 10⁶ J.",
            "High-voltage transmission lowers I²R loss by lowering current — it does not reduce the power delivered.",
            "Superconductor: R = 0 → no voltage drop, no I²R heat. Efficiency questions: wasted power = (1 − efficiency) × input power."
          ]
        }
      ],
      test: [
        {
          q: "A heater has a resistance of 20 Ω and is connected to 240 V. What is its power?",
          choices: ["12 W", "48 W", "2880 W", "1.15 × 10⁶ W"], answer: 2,
          explanation: "P = (ΔV)²/R = (240 V)² / 20 Ω = 57,600 / 20 = 2880 W. (Using P = VI would require finding I = 240/20 = 12 A first; 240 × 12 = 2880 W.)"
        },
        {
          q: "Why is electrical power transmitted over long distances at very high voltage?",
          choices: ["It increases the resistance of the wires.", "It reduces the current, so I²R heating losses are smaller.", "It makes the wires superconducting.", "It increases the current to deliver more power."], answer: 1,
          explanation: "For the same power P = IΔV, a higher voltage means a smaller current. Since wire losses are I²R, reducing current greatly reduces thermal losses."
        },
        {
          q: "One kilowatt-hour (1 kWh) is equivalent to",
          choices: ["1000 J", "3600 J", "3.6 × 10⁵ J", "3.6 × 10⁶ J"], answer: 3,
          explanation: "1 kWh = 1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 23 — SECTION 1
       ==================================================================== */
    {
      id: "23-1", chapterId: 23, chapterNumber: "23", chapterTitle: "Series and Parallel Circuits",
      section: 1, title: "Simple Circuits",
      subtitle: "Series, parallel, voltage dividers and Kirchhoff's rules",
      sourceFile: "ch23/Ch23_Section1_Simple_Circuits.pdf",
      summary: "Master equivalent resistance, current and voltage in series and parallel, voltage dividers, and Kirchhoff's two rules.",
      focus: ["Series R = ΣR", "Parallel 1/R = Σ1/R", "Voltage divider & Kirchhoff"],
      blocks: [
        {
          type: "mainIdea",
          title: "One path or many paths?",
          lead: "In a <strong>series circuit</strong> the current has one path. In a <strong>parallel circuit</strong> the current can take two or more paths.",
          bullets: [
            "Series: same current through every component; source voltage is shared.",
            "Parallel: same voltage across every branch; total current splits between branches.",
            "One broken component stops the whole series string, but other parallel branches keep working. Homes are wired in parallel."
          ]
        },
        {
          type: "formula",
          title: "Series circuit rules",
          formulas: [
            {
              name: "Equivalent resistance in series",
              expr: "R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub> + …",
              purpose: "Single resistance that draws the same current as the series combination.",
              vars: [{ sym: "R_eq", desc: "equivalent resistance — Ω; larger than the largest resistor" }],
              when: "Components lie one after another with no branches. Find R_eq first, then I = ΔV_s/R_eq."
            },
            {
              name: "Voltage drops in series",
              expr: "ΔV<sub>s</sub> = ΔV<sub>1</sub> + ΔV<sub>2</sub> + …   and   ΔV = I R",
              purpose: "Source voltage is shared in proportion to each resistance.",
              vars: [{ sym: "ΔV_s", desc: "source voltage — V" }, { sym: "I", desc: "common current — A" }],
              when: "Larger resistance gets the larger voltage drop."
            }
          ]
        },
        {
          type: "example",
          title: "Two resistors in series",
          problem: "A 47 Ω and an 82 Ω resistor are in series across a 45 V battery. Find the current and each voltage drop.",
          steps: [
            "R_eq = 47 + 82 = 129 Ω; I = 45 V / 129 Ω ≈ 0.35 A.",
            "ΔV₁ = (0.35 A)(47 Ω) ≈ 16 V.",
            "ΔV₂ = (0.35 A)(82 Ω) ≈ 29 V. Check: 16 + 29 ≈ 45 V."
          ],
          answer: "I ≈ 0.35 A  ·  ΔV₁ ≈ 16 V  ·  ΔV₂ ≈ 29 V"
        },
        {
          type: "formula",
          title: "Voltage divider",
          formulas: [
            {
              name: "Output across R₂",
              expr: "ΔV<sub>2</sub> = ΔV<sub>s</sub> <span class='frac'><span>R<sub>2</sub></span><span>R<sub>1</sub> + R<sub>2</sub></span></span>",
              purpose: "Produces a smaller voltage from a larger source voltage.",
              vars: [{ sym: "ΔV₂", desc: "voltage across R₂ — V" }, { sym: "ΔV_s", desc: "source voltage — V" }, { sym: "R₁, R₂", desc: "series resistances — Ω" }],
              when: "The larger resistor gets the larger share of voltage. Example: 9.0 V across 390 Ω + 470 Ω gives ΔV₂ = 9.0 × 470/860 ≈ 4.9 V."
            }
          ]
        },
        {
          type: "formula",
          title: "Parallel circuit rules",
          formulas: [
            {
              name: "Equivalent resistance in parallel",
              expr: "<span class='frac'><span>1</span><span>R<sub>eq</sub></span></span> = <span class='frac'><span>1</span><span>R<sub>1</sub></span></span> + <span class='frac'><span>1</span><span>R<sub>2</sub></span></span> + <span class='frac'><span>1</span><span>R<sub>3</sub></span></span> + …",
              purpose: "Single resistance that draws the same total current as the parallel network.",
              vars: [{ sym: "R_eq", desc: "equivalent resistance — Ω; smaller than the smallest branch" }],
              when: "All branches share the same two nodes and the same voltage. Total current: I = I₁ + I₂ + I₃ + …"
            },
            {
              name: "Useful shortcuts",
              expr: "Two resistors: R<sub>eq</sub> = <span class='frac'><span>R<sub>1</sub> R<sub>2</sub></span><span>R<sub>1</sub> + R<sub>2</sub></span></span>   ·   n equal resistors: R<sub>eq</sub> = <span class='frac'><span>R</span><span>n</span></span>",
              purpose: "Fast equivalent resistance for special cases.",
              vars: [{ sym: "n", desc: "number of identical parallel branches" }],
              when: "The product-over-sum shortcut works only for two branches."
            }
          ]
        },
        {
          type: "example",
          title: "Three resistors in parallel",
          problem: "60 Ω, 30 Ω and 20 Ω are in parallel across a 90 V battery. Find each branch current, R_eq and total current.",
          steps: [
            "Each branch has 90 V: I = 90/60 = 1.50 A, 90/30 = 3.00 A, 90/20 = 4.50 A.",
            "1/R_eq = 1/60 + 1/30 + 1/20 = 0.100 Ω⁻¹ → R_eq = 10.0 Ω (smaller than 20 Ω).",
            "I_total = 90 V / 10.0 Ω = 9.00 A = 1.50 + 3.00 + 4.50 A. ✓"
          ],
          answer: "R_eq = 10.0 Ω  ·  I_total = 9.00 A"
        },
        {
          type: "table",
          title: "Series vs parallel",
          columns: ["Quantity", "Series", "Parallel"],
          rows: [
            ["Current paths", "One", "Two or more"],
            ["Current", "Same everywhere", "Splits: I = I₁ + I₂ + …"],
            ["Potential difference", "Source shared: ΔVₛ = ΔV₁ + ΔV₂ + …", "Same across every branch"],
            ["Equivalent resistance", "R = R₁ + R₂ + … (larger than largest)", "1/R = 1/R₁ + 1/R₂ + … (smaller than smallest)"],
            ["One component removed", "Everything stops", "Other branches keep working"]
          ]
        },
        {
          type: "mainIdea",
          title: "Kirchhoff's two rules",
          lead: "Kirchhoff's rules apply energy conservation and charge conservation to any circuit.",
          bullets: [
            "<strong>Loop rule (energy):</strong> around any closed loop, potential rises equal potential drops. A 9 V battery with a 5 V drop across R₁ leaves 9 − 5 = 4 V across R₂ in that loop.",
            "<strong>Junction rule (charge):</strong> current entering a junction equals current leaving it. If 0.3 A and 0.7 A enter, 1.0 A leaves."
          ]
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Series R_eq > largest resistor. Parallel R_eq < smallest resistor. Use this to reject impossible choices instantly.",
            "Adding a parallel branch lowers R_eq and increases the total current drawn from the source.",
            "In a voltage divider, the larger resistor gets the larger voltage. The two drops add to the source voltage.",
            "Check your work: branch currents should add to total current; series voltage drops should add to source voltage."
          ]
        }
      ],
      test: [
        {
          q: "A 6 Ω resistor and a 3 Ω resistor are connected in parallel. What is their equivalent resistance?",
          choices: ["2 Ω", "3 Ω", "4.5 Ω", "9 Ω"], answer: 0,
          explanation: "For two resistors in parallel, R_eq = (R₁R₂)/(R₁ + R₂) = (6 × 3)/(6 + 3) = 18/9 = 2 Ω. It is smaller than the smallest resistor, as expected."
        },
        {
          q: "A 47 Ω resistor and an 82 Ω resistor are connected in series across a 45 V battery. What is the current in the circuit?",
          choices: ["0.20 A", "0.35 A", "0.55 A", "2.9 A"], answer: 1,
          explanation: "R_eq = 47 + 82 = 129 Ω. I = V/R_eq = 45 V / 129 Ω ≈ 0.35 A."
        },
        {
          q: "At a junction, currents of 0.30 A and 0.70 A enter and one current leaves. What is the current leaving the junction?",
          choices: ["0.40 A", "0.70 A", "1.0 A", "2.1 A"], answer: 2,
          explanation: "By Kirchhoff's junction rule (conservation of charge), current in = current out: 0.30 A + 0.70 A = 1.0 A."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 23 — SECTION 2
       ==================================================================== */
    {
      id: "23-2", chapterId: 23, chapterNumber: "23", chapterTitle: "Series and Parallel Circuits",
      section: 2, title: "Applications of Circuits",
      subtitle: "Safety devices, combination circuits and meters",
      sourceFile: "ch23/Ch23_Section2_Applications_of_Circuits.pdf",
      summary: "Protect household circuits with fuses, breakers and GFIs, solve series-parallel circuits systematically, and connect meters correctly.",
      focus: ["Fuse, breaker, GFI", "Combination circuits", "Meters"],
      blocks: [
        {
          type: "mainIdea",
          title: "Short circuits and overloads",
          lead: "Too many parallel appliances lower the equivalent resistance and raise the current. A <strong>short circuit</strong> is a very low-resistance path that makes current dangerously large.",
          bullets: [
            "Large current heats wires; insulation can melt and start a fire.",
            "Safety devices open the circuit before the wires are damaged.",
            "Household circuits are wired in parallel so each device gets the full 120 V and works independently."
          ]
        },
        {
          type: "table",
          title: "Which safety device does what?",
          columns: ["Device", "How it works", "After it trips"],
          rows: [
            ["Fuse", "A thin metal strip melts when current is too large", "Must be replaced"],
            ["Circuit breaker", "A bimetallic strip bends and opens an automatic switch", "Can be reset"],
            ["Ground-fault interrupter (GFI/GFCI)", "Detects a difference between current going out and returning; trips almost instantly if current leaks to an extra path (water, damaged appliance, person)", "Press RESET after fixing the fault"]
          ]
        },
        {
          type: "example",
          title: "Will the fuse blow?",
          problem: "A 240 W TV, a 720 W iron and a 1440 W hair dryer share a 120 V circuit protected by a 15 A fuse. All three are on.",
          steps: [
            "Current of each device: I = P/ΔV → TV 2.0 A, iron 6.0 A, hair dryer 12 A.",
            "The fuse carries the sum (junction rule): 2 + 6 + 12 = 20 A.",
            "20 A > 15 A, so the fuse melts and stops all current on that circuit."
          ],
          answer: "I = 20 A → the 15 A fuse blows"
        },
        {
          type: "mainIdea",
          title: "Solving combination circuits",
          lead: "Most real circuits mix series and parallel parts. Reduce the circuit step by step, then work backward.",
          bullets: [
            "Replace parallel groups with R_p = product/sum (two branches) or use 1/R = Σ1/R.",
            "Add the remaining series resistances; repeat until one R_eq remains.",
            "Find total current I = ΔV_source/R_eq, then work backward to find branch currents and voltage drops.",
            "Example: a 12 Ω hair dryer in parallel with a 125 Ω lamp, in series with 1.5 Ω wiring on 125 V → R_p ≈ 10.9 Ω, R ≈ 12.4 Ω, I ≈ 10.1 A, wiring drop ≈ 15.2 V, parallel voltage ≈ 110 V, lamp current ≈ 0.88 A."
          ]
        },
        {
          type: "table",
          title: "Ammeter vs voltmeter",
          columns: ["Meter", "Connection", "Designed resistance"],
          rows: [
            ["Ammeter (measures current)", "In series — open the circuit and insert it", "Very low (≈0.01 Ω) so it barely changes current"],
            ["Voltmeter (measures voltage)", "In parallel across the component", "Very high (≈10 MΩ) so it draws almost no current"]
          ]
        },
        {
          type: "remember",
          title: "Household wiring",
          items: [
            "Outlets and lights are parallel branches: full 120 V each and independent operation.",
            "The fuse or breaker is in series with the whole set of branches.",
            "A breaker protects wiring from overload; a GFI protects people from current leaking along an unintended path.",
            "Wiring resistance can make a lamp dim when a hair dryer switches on: more current causes a larger voltage drop in the supply wires."
          ]
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Fuse or breaker amp rating is compared with the total current: add branch currents (I = P/ΔV) first.",
            "GFI does not just detect too much current; it detects current going out ≠ current returning.",
            "In combination circuits, never add a parallel branch resistance directly to a series resistance — reduce the parallel group first.",
            "Ammeter: series, low R. Voltmeter: parallel, high R. A meter should change the circuit as little as possible."
          ]
        }
      ],
      test: [
        {
          q: "Which safety device melts and must be replaced after it interrupts an overloaded circuit?",
          choices: ["Circuit breaker", "Fuse", "Ground-fault interrupter", "Switch"], answer: 1,
          explanation: "A fuse contains a metal strip that melts when the current is too large. A circuit breaker opens a switch and can be reset."
        },
        {
          q: "Why are household lights and outlets wired in parallel rather than in series?",
          choices: ["Each device receives the full source voltage and can work independently.", "Parallel wiring makes the total resistance larger.", "If one device breaks, all the others go out.", "Parallel wiring uses no current."], answer: 0,
          explanation: "In parallel, every branch has the same full voltage, and opening one branch does not break the path for the others."
        },
        {
          q: "Two 10 Ω resistors are in parallel, and this pair is in series with a 5 Ω resistor. What is the equivalent resistance of the circuit?",
          choices: ["5 Ω", "10 Ω", "15 Ω", "25 Ω"], answer: 1,
          explanation: "The parallel pair: (10 × 10)/(10 + 10) = 5 Ω. Add the series resistor: 5 Ω + 5 Ω = 10 Ω."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 24 — SECTION 1
       ==================================================================== */
    {
      id: "24-1", chapterId: 24, chapterNumber: "24", chapterTitle: "Magnetic Fields",
      section: 1, title: "Understanding Magnetism",
      subtitle: "Poles, domains, field lines, electromagnets and right-hand rules",
      sourceFile: "ch24/Ch24_Section1_Understanding_Magnetism.pdf",
      summary: "Magnets and currents produce magnetic fields. Learn poles, domains, field lines, B ∝ I/r and the two right-hand rules.",
      focus: ["Poles & domains", "Field lines & flux", "Right-hand rules"],
      blocks: [
        {
          type: "mainIdea",
          title: "Magnets always have two poles",
          lead: "Magnets are <strong>polarized</strong>: like poles (N–N, S–S) repel, unlike poles (N–S) attract.",
          bullets: [
            "Cut a magnet in half and each piece still has both an N pole and an S pole — no magnetic monopole exists.",
            "Earth's geographic North Pole is near Earth's magnetic <strong>south</strong> pole, so a compass N pole points north.",
            "Ferromagnetic materials — iron, nickel and cobalt — are strongly attracted. Copper, aluminium and brass are not."
          ]
        },
        {
          type: "mainIdea",
          title: "Domains explain magnetism",
          lead: "A <strong>magnetic domain</strong> is a group of neighbouring atoms whose magnetic poles are aligned.",
          bullets: [
            "In an unmagnetized ferromagnetic material, domains point in random directions.",
            "Near a magnet, domains line up and the material becomes a temporary magnet — the near end becomes the opposite pole, so it is attracted either way.",
            "Heating or dropping a magnet scrambles domains and weakens it. Magnetite (lodestone) is the natural magnetic ore."
          ]
        },
        {
          type: "mainIdea",
          title: "Field lines, flux and field strength",
          lead: "A <strong>magnetic field (B)</strong> is the region where a magnet or moving charge feels a magnetic force. It is a vector; its direction is the way a compass N pole points.",
          figure: "bar-magnet",
          caption: "Outside a magnet, field lines leave N and enter S; inside they complete closed loops. Lines crowd where the field is strongest — at the poles.",
          bullets: [
            "<strong>Magnetic flux</strong> = number of field lines passing through a surface. More field lines per area means a stronger field, so flux ∝ B.",
            "Field is strongest at the poles, where the lines are closest together."
          ]
        },
        {
          type: "formula",
          title: "Field around a long straight current-carrying wire",
          formulas: [
            {
              name: "Proportionality (no constant needed at this level)",
              expr: "B ∝ <span class='frac'><span>I</span><span>r</span></span>",
              purpose: "Shows how the field strength depends on current and distance.",
              vars: [
                { sym: "B", desc: "magnetic field — T" },
                { sym: "I", desc: "current — A" },
                { sym: "r", desc: "distance from the wire — m" }
              ],
              when: "Double I → double B. Double r → half B (inverse first power, not inverse square)."
            }
          ]
        },
        {
          type: "mainIdea",
          title: "Oersted's discovery and right-hand rule 1",
          lead: "In 1820 Oersted found that a current-carrying wire deflects a compass needle: an electric current produces a magnetic field.",
          figure: "right-hand-wire",
          caption: "Around a straight wire the field lines are circles centred on the wire.",
          bullets: [
            "<strong>Right-hand rule 1:</strong> point your right thumb along conventional current I; curled fingers give the direction of B.",
            "Reversing the current reverses the magnetic field direction."
          ]
        },
        {
          type: "mainIdea",
          title: "Solenoids and electromagnets",
          lead: "A <strong>solenoid</strong> is a long coil; the fields of its loops add and it behaves like a bar magnet. An <strong>electromagnet</strong> is a current-produced magnet that can be switched on and off.",
          bullets: [
            "<strong>Right-hand rule 2:</strong> curl your right fingers along the current in the loops; your thumb points to the N pole.",
            "Make it stronger: increase current, add more loops, space loops closer, or put an iron core inside.",
            "Uses: scrap-yard crane magnets, computer hard-drive read/write heads, door locks and relays."
          ]
        },
        {
          type: "table",
          title: "The two right-hand rules for magnetism",
          columns: ["Rule", "Point / curl", "Result"],
          rows: [
            ["Rule 1 — straight wire", "Thumb along conventional current I; curl fingers", "Fingers show the circular B field direction"],
            ["Rule 2 — solenoid", "Curl fingers along current around the loops", "Thumb points to the N pole of the coil"]
          ]
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Earth's geographic North is a magnetic south pole. A compass N pole is attracted toward it.",
            "B around a straight wire is inversely proportional to r (not r²). Doubling r gives B/2.",
            "A steel nail is attracted to either pole because the near end becomes the opposite pole by induction.",
            "For electromagnet strength questions, look for current, number of loops and an iron core."
          ]
        }
      ],
      test: [
        {
          q: "Two bar magnets are brought close with their north poles facing each other. The force between them is",
          choices: ["Attractive", "Repulsive", "Zero", "Attractive at first, then repulsive"], answer: 1,
          explanation: "Like poles repel. N–N or S–S push apart; N–S attract."
        },
        {
          q: "Which material is ferromagnetic (strongly attracted to a magnet)?",
          choices: ["Copper", "Aluminium", "Brass", "Nickel"], answer: 3,
          explanation: "Iron, nickel and cobalt are ferromagnetic. Copper, aluminium and brass are not strongly attracted."
        },
        {
          q: "The magnetic field 1 cm from a long straight wire is B. What is the field 2 cm from the same wire?",
          choices: ["2B", "B", "B/2", "B/4"], answer: 2,
          explanation: "Around a long straight wire, B ∝ I/r. Doubling the distance from 1 cm to 2 cm halves the field: B/2."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 24 — SECTION 2
       ==================================================================== */
    {
      id: "24-2", chapterId: 24, chapterNumber: "24", chapterTitle: "Magnetic Fields",
      section: 2, title: "Applying Magnetic Forces",
      subtitle: "Forces on wires and charges, speakers, meters and motors",
      sourceFile: "ch24/Ch24_Section2_Applying_Magnetic_Forces.pdf",
      summary: "Use F = ILB sin θ and F = qvB sin θ with right-hand rule 3, and see how speakers, meters, motors and particle accelerators work.",
      focus: ["F = ILB sin θ", "F = qvB sin θ", "RHR3, motors & meters"],
      blocks: [
        {
          type: "mainIdea",
          title: "Force on a current-carrying wire",
          lead: "A magnetic field exerts a force on a current-carrying wire. The force is <strong>perpendicular to both</strong> the current and the field.",
          bullets: [
            "<strong>Right-hand rule 3:</strong> fingers along B, thumb along conventional current I, palm pushes in the direction of force F.",
            "Reverse the current or reverse the field → force reverses. Reverse both → force keeps the same direction.",
            "Dot (•) = field out of the page toward you; cross (×) = field into the page. Wire parallel to B (θ = 0°) → F = 0; perpendicular (θ = 90°) → maximum F."
          ]
        },
        {
          type: "formula",
          title: "Magnetic force on a straight wire",
          formulas: [
            {
              name: "Force on a current-carrying wire",
              expr: "F = I L B sin θ",
              purpose: "Finds the magnetic force on a straight length of wire in a uniform field.",
              vars: [
                { sym: "F", desc: "magnetic force — N" },
                { sym: "I", desc: "current — A" },
                { sym: "L", desc: "length of wire in the field — m" },
                { sym: "B", desc: "magnetic field — T" },
                { sym: "θ", desc: "angle between the current and B" }
              ],
              when: "At 90°: F = ILB. At 0°: F = 0. Unit: 1 T = 1 N/(A·m). Rearrange B = F/(IL) at 90°."
            }
          ]
        },
        {
          type: "example",
          title: "Finding a magnetic field strength",
          problem: "A 5.0 A current in a wire at right angles to a uniform field experiences a 0.20 N force over 0.10 m in the field. Find B.",
          steps: [
            "At 90°, sin 90° = 1 so F = ILB → B = F/(IL).",
            "B = 0.20 N / [(5.0 A)(0.10 m)] = 0.20 / 0.50.",
            "B = 0.40 T."
          ],
          answer: "B = 0.40 T"
        },
        {
          type: "mainIdea",
          title: "Earbuds and loudspeakers",
          lead: "A coil in a magnetic field experiences a force that makes it move — the basis of speakers and earbuds.",
          bullets: [
            "A coil is attached to a thin membrane beside a permanent magnet. The magnet's radial field is perpendicular to the coil.",
            "Changing current reverses the force, pushing the coil in and out. The vibrating membrane makes sound waves, so the current must alternate."
          ]
        },
        {
          type: "mainIdea",
          title: "Galvanometers, ammeters and voltmeters",
          lead: "A <strong>galvanometer</strong> is a current loop in a magnetic field: the forces produce a torque proportional to current, and a spring opposes the turn so deflection measures current.",
          bullets: [
            "<strong>Ammeter</strong> = galvanometer + small shunt resistor in <strong>parallel</strong> (very low resistance), placed in series to measure current.",
            "<strong>Voltmeter</strong> = galvanometer + large multiplier resistor in <strong>series</strong> (very high resistance), placed in parallel to measure voltage.",
            "Example: 10 V full scale at 50 μA needs R = 10 V / (50 × 10⁻⁶ A) = 2.0 × 10⁵ Ω."
          ]
        },
        {
          type: "mainIdea",
          title: "Electric motors",
          lead: "An electric motor converts electrical energy into mechanical energy using the magnetic force on a current-carrying coil.",
          figure: "motor",
          caption: "The split-ring commutator reverses the current every half turn so the torque always turns the armature the same way.",
          bullets: [
            "The <strong>armature</strong> is a multiloop coil on an axle in a magnetic field; total force ∝ nILB.",
            "Brushes press on the split-ring commutator; it reverses the current every half turn.",
            "More current → more torque → faster rotation."
          ]
        },
        {
          type: "formula",
          title: "Magnetic force on a moving charged particle",
          formulas: [
            {
              name: "Force on a moving charge",
              expr: "F = q v B sin θ",
              purpose: "Finds the magnetic force on a charged particle moving through a magnetic field.",
              vars: [
                { sym: "F", desc: "magnetic force — N" },
                { sym: "q", desc: "charge magnitude — C (e = 1.602 × 10⁻¹⁹ C)" },
                { sym: "v", desc: "speed — m/s" },
                { sym: "B", desc: "magnetic field — T" },
                { sym: "θ", desc: "angle between velocity v and B" }
              ],
              when: "At 90°: F = qvB. Force is perpendicular to both v and B; use right-hand rule 3 with v in place of I, then reverse for an electron. A uniform field at 90° bends the particle into a circle at constant speed."
            }
          ]
        },
        {
          type: "example",
          title: "Force on an electron",
          problem: "An electron moves at 3.0 × 10⁶ m/s at right angles to a 4.0 × 10⁻² T magnetic field. Find the magnitude of the force.",
          steps: [
            "At 90°, F = qvB = (1.602 × 10⁻¹⁹ C)(3.0 × 10⁶ m/s)(4.0 × 10⁻² T).",
            "F ≈ 1.9 × 10⁻¹⁴ N.",
            "Direction: opposite to the right-hand-rule force for a positive charge, because the electron is negative."
          ],
          answer: "F ≈ 1.9 × 10⁻¹⁴ N, opposite the RHR3 direction for a positive charge"
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Use sin θ: θ = 0° (parallel) → zero force; θ = 90° (perpendicular) → maximum force.",
            "Units: 1 T = 1 N/(A·m). For a particle use q in C and v in m/s; for a wire use I in A and L in m.",
            "Magnetic force is always perpendicular to velocity, so it changes direction but not speed (no work done). This is why synchrotrons and the LHC can steer particles in a circle.",
            "Motor = split-ring commutator; generator = slip rings. For an electron or negative ion, reverse the RHR3 direction."
          ]
        }
      ],
      test: [
        {
          q: "A current-carrying wire is placed parallel to a uniform magnetic field. The magnetic force on the wire is",
          choices: ["Zero", "Maximum", "Equal to ILB", "Equal to 2ILB"], answer: 0,
          explanation: "F = ILB sin θ. When the wire is parallel to B, θ = 0° and sin 0° = 0, so the force is zero."
        },
        {
          q: "What is the function of the split-ring commutator in an electric motor?",
          choices: ["It increases the magnetic field strength.", "It measures the current in the coil.", "It stops the armature from turning.", "It reverses the current every half turn."], answer: 3,
          explanation: "The split-ring commutator reverses the current in the armature every half turn, so the torque keeps turning the motor in the same direction."
        },
        {
          q: "An electron moves at 2.0 × 10⁶ m/s at right angles to a 0.50-T magnetic field. What is the magnitude of the magnetic force on it? (e = 1.6 × 10⁻¹⁹ C)",
          choices: ["1.6 × 10⁻¹³ N", "3.2 × 10⁻¹³ N", "8.0 × 10⁻¹³ N", "1.6 × 10⁻¹⁹ N"], answer: 0,
          explanation: "F = qvB sin 90° = (1.6 × 10⁻¹⁹ C)(2.0 × 10⁶ m/s)(0.50 T) = 1.6 × 10⁻¹³ N. The direction is opposite the right-hand-rule result for a positive charge."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 25 — SECTION 1
       ==================================================================== */
    {
      id: "25-1", chapterId: 25, chapterNumber: "25", chapterTitle: "Electromagnetic Induction",
      section: 1, title: "Inducing Currents",
      subtitle: "EMF = BLv, microphones, generators and AC values",
      sourceFile: "ch25/Ch25_Section1_Inducing_Currents.pdf",
      summary: "A changing magnetic field or cutting field lines induces an EMF. Use EMF = BLv and relate peak and effective AC values.",
      focus: ["EMF = BLv", "EMF/R", "V_eff = V_max/√2"],
      blocks: [
        {
          type: "mainIdea",
          title: "Faraday: a changing field induces EMF",
          lead: "<strong>Electromagnetic induction</strong> is the production of an EMF (and current in a closed circuit) by a changing magnetic field or by a conductor cutting across field lines.",
          bullets: [
            "Faraday (1831): a moving wire cutting field lines produced a current; a still wire did not. The reverse of Oersted's discovery.",
            "The wire must <strong>cut across</strong> the field lines — stationary, or moving parallel to B, induces nothing.",
            "EMF (electromotive force) is a potential difference in volts, not a force."
          ]
        },
        {
          type: "mainIdea",
          title: "Direction of the induced current",
          lead: "Use the right-hand rule for a force on a moving charge: fingers along B, thumb along velocity v, palm shows the force on positive charges — the current direction.",
          bullets: [
            "Reverse the motion → induced current reverses.",
            "Reverse the magnetic field → induced current reverses.",
            "If v is parallel to B, no charges are pushed along the wire and no current is induced."
          ]
        },
        {
          type: "formula",
          title: "Motional EMF and induced current",
          formulas: [
            {
              name: "EMF of a moving wire",
              expr: "EMF = B L v sin θ   →   EMF = B L v (when v ⊥ B)",
              purpose: "Finds the voltage induced across a straight wire moving through a magnetic field.",
              vars: [
                { sym: "EMF", desc: "induced voltage — V" },
                { sym: "B", desc: "magnetic field — T" },
                { sym: "L", desc: "length of wire in the field — m" },
                { sym: "v", desc: "speed perpendicular to B — m/s" }
              ],
              when: "For a closed circuit of resistance R: I = EMF/R. Doubling B, L or v doubles the EMF."
            },
            {
              name: "Induced current",
              expr: "I = <span class='frac'><span>EMF</span><span>R</span></span>",
              purpose: "Current driven by the induced EMF.",
              vars: [{ sym: "I", desc: "induced current — A" }, { sym: "R", desc: "circuit resistance — Ω" }],
              when: "Use after finding EMF."
            }
          ]
        },
        {
          type: "example",
          title: "Induced EMF and current",
          problem: "A 0.20 m wire moves at 7.0 m/s perpendicular to an 8.0 × 10⁻² T field. The circuit resistance is 0.50 Ω. Find EMF and current.",
          steps: [
            "EMF = BLv = (8.0 × 10⁻² T)(0.20 m)(7.0 m/s) = 0.112 V ≈ 0.11 V.",
            "I = EMF/R = 0.11 V / 0.50 Ω = 0.22 A."
          ],
          answer: "EMF ≈ 0.11 V  ·  I = 0.22 A"
        },
        {
          type: "mainIdea",
          title: "Microphones and generators",
          lead: "A microphone converts sound → electrical energy; a generator converts mechanical → electrical energy.",
          bullets: [
            "<strong>Microphone:</strong> sound pushes a diaphragm attached to a coil; the coil moves in a magnetic field, inducing an EMF that follows the sound wave. A loudspeaker works in reverse (current → motion).",
            "<strong>Generator:</strong> an armature (many loops) rotates in a magnetic field; the EMF rises, falls and reverses, producing alternating current (AC).",
            "More turns, stronger field, faster rotation or larger coil area → larger EMF. More current drawn makes the generator harder to turn (energy conservation), but changing the load resistor does not change the EMF itself."
          ]
        },
        {
          type: "formula",
          title: "Peak and effective (RMS) AC values",
          formulas: [
            {
              name: "Effective voltage and current",
              expr: "V<sub>eff</sub> = <span class='frac'><span>V<sub>max</sub></span><span>√2</span></span> ≈ 0.707 V<sub>max</sub>   ·   I<sub>eff</sub> = <span class='frac'><span>I<sub>max</sub></span><span>√2</span></span>",
              purpose: "Effective values deliver the same average power as a steady DC value.",
              vars: [{ sym: "V_max, I_max", desc: "peak values" }, { sym: "V_eff, I_eff", desc: "effective (RMS) values" }],
              when: "Peak → RMS: divide by √2. RMS → peak: multiply by √2. Household 120 V AC is effective, so peak ≈ 170 V."
            },
            {
              name: "Average AC power",
              expr: "P<sub>avg</sub> = ½ P<sub>max</sub> = ½ I<sub>max</sub> V<sub>max</sub> = I<sub>eff</sub> V<sub>eff</sub>",
              purpose: "Average power for sinusoidal AC.",
              vars: [{ sym: "P_avg", desc: "average power — W" }, { sym: "P_max", desc: "peak power — W" }],
              when: "If average power is 75 W, peak power is 150 W."
            }
          ]
        },
        {
          type: "example",
          title: "Peak to effective",
          problem: "An AC generator has peak voltage 170 V. Find the effective voltage.",
          steps: [
            "V_eff = V_max/√2 = 170/√2.",
            "V_eff ≈ 120 V (the value quoted for household AC)."
          ],
          answer: "V_eff ≈ 120 V"
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "No change in flux → no induced EMF. A wire at rest or moving parallel to B gives zero.",
            "EMF = BLv only when v is perpendicular to B; otherwise use sin θ. EMF is voltage, not force.",
            "For sinusoidal AC: effective value = peak/√2, and average power = ½ × peak power.",
            "A generator's EMF depends on turns, field strength, area and rotation speed — not on the resistance of the load."
          ]
        }
      ],
      test: [
        {
          q: "A 0.50-m wire moves at 4.0 m/s perpendicular to a 0.20-T magnetic field. What EMF is induced?",
          choices: ["0.10 V", "0.40 V", "2.0 V", "4.0 V"], answer: 1,
          explanation: "EMF = BLv = (0.20 T)(0.50 m)(4.0 m/s) = 0.40 V. The wire is perpendicular to B, so sin 90° = 1."
        },
        {
          q: "An AC generator has a maximum (peak) voltage of 170 V. What is the effective voltage?",
          choices: ["85 V", "120 V", "170 V", "240 V"], answer: 1,
          explanation: "V_eff = V_max/√2 = 170/√2 ≈ 120 V. Household 120 V AC is an effective (RMS) value with a peak near 170 V."
        },
        {
          q: "Which change does NOT increase the EMF produced by a generator?",
          choices: ["Using more turns of wire in the armature", "Using a stronger magnetic field", "Rotating the armature faster", "Connecting a lower-resistance load"], answer: 3,
          explanation: "Generator EMF depends on turns, field strength, coil area and rotation speed. Changing the load resistance changes the current drawn, not the induced EMF."
        }
      ]
    },

    /* ====================================================================
       CHAPTER 25 — SECTION 2
       ==================================================================== */
    {
      id: "25-2", chapterId: 25, chapterNumber: "25", chapterTitle: "Electromagnetic Induction",
      section: 2, title: "Applications of Induced Currents",
      subtitle: "Lenz's law, eddy currents, transformers and the power grid",
      sourceFile: "ch25/Ch25_Section2_Applications_of_Induced_Currents.pdf",
      summary: "Lenz's law gives the direction of induced current. Apply it to generators, motors, eddy currents and transformers, and explain high-voltage transmission.",
      focus: ["Lenz's law", "Transformer ratios", "High-voltage transmission"],
      blocks: [
        {
          type: "mainIdea",
          title: "Lenz's law: oppose the change",
          lead: "<strong>Lenz's law:</strong> the induced current flows in a direction whose magnetic field <strong>opposes the change</strong> that produced it.",
          bullets: [
            "Push a magnet's N pole toward a coil → the near end of the coil becomes N and repels it.",
            "Pull the N pole away → the near end becomes S and attracts it. A stationary magnet induces no current.",
            "Lenz's law is conservation of energy: you must do work against the opposing force to generate electrical energy."
          ]
        },
        {
          type: "mainIdea",
          title: "Lenz's law in machines: back-EMF and eddy currents",
          lead: "Induced effects always oppose the motion or change that caused them.",
          bullets: [
            "<strong>Generator:</strong> more current drawn → stronger opposing force → harder to turn.",
            "<strong>Motor back-EMF:</strong> a spinning motor induces an EMF that reduces current. Overloading slows it → back-EMF drops → current rises (which can overheat it).",
            "<strong>Eddy currents:</strong> swirling currents induced in a solid metal by a changing field; their fields oppose motion, giving magnetic braking (balances, trains, roller coasters). Thin laminated sheets in transformer cores reduce eddy-current losses."
          ]
        },
        {
          type: "mainIdea",
          title: "Self-inductance and mutual inductance",
          lead: "<strong>Self-inductance:</strong> a changing current in a coil induces an EMF in that same coil, opposing the change in current.",
          bullets: [
            "Switching off a large coil quickly can produce a spark; inductors are used to smooth out current changes.",
            "<strong>Mutual inductance:</strong> a changing current in one coil induces an EMF in a neighbouring coil — the principle of the transformer."
          ]
        },
        {
          type: "formula",
          title: "Ideal transformer",
          formulas: [
            {
              name: "Voltage ratio",
              expr: "<span class='frac'><span>V<sub>s</sub></span><span>V<sub>p</sub></span></span> = <span class='frac'><span>N<sub>s</sub></span><span>N<sub>p</sub></span></span>",
              purpose: "Relates secondary voltage to primary voltage using the numbers of turns.",
              vars: [
                { sym: "Vₚ, Vₛ", desc: "primary and secondary voltages — V" },
                { sym: "Nₚ, Nₛ", desc: "numbers of turns" }
              ],
              when: "Step-up: Nₛ > Nₚ → Vₛ > Vₚ. Step-down: Nₛ < Nₚ → Vₛ < Vₚ. Transformers need changing (AC) current; steady DC gives no changing flux and no secondary EMF."
            },
            {
              name: "Ideal current and power",
              expr: "<span class='frac'><span>I<sub>s</sub></span><span>I<sub>p</sub></span></span> = <span class='frac'><span>N<sub>p</sub></span><span>N<sub>s</sub></span></span>   ·   V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub>",
              purpose: "Ideal transformer: power in = power out, so stepping voltage up steps current down.",
              vars: [{ sym: "Iₚ, Iₛ", desc: "primary and secondary currents — A" }, { sym: "P", desc: "power — W" }],
              when: "Use for an ideal (100% efficient) transformer. Real transformers lose some energy as heat."
            }
          ]
        },
        {
          type: "example",
          title: "Step-up transformer",
          problem: "A transformer has 200 primary turns and 3000 secondary turns. Primary voltage is 90.0 V and secondary current is 2.0 A. Find Vₛ, Iₚ and power.",
          steps: [
            "Vₛ = Vₚ(Nₛ/Nₚ) = 90.0 V × (3000/200) = 1350 V.",
            "Iₚ = Iₛ(Nₛ/Nₚ) = 2.0 A × 15 = 30 A.",
            "P = VₛIₛ = (1350 V)(2.0 A) = 2.7 × 10³ W = 2.7 kW. Check: Pₚ = (90 V)(30 A) = 2.7 kW."
          ],
          answer: "Vₛ = 1350 V  ·  Iₚ = 30 A  ·  P = 2.7 kW"
        },
        {
          type: "mainIdea",
          title: "Why the grid uses high-voltage transmission",
          lead: "Power wasted in transmission wires is <strong>P<sub>loss</sub> = I²R</strong>. Step-up transformers raise voltage so the same power travels with much smaller current.",
          bullets: [
            "Step-up at the power plant → low current over long lines → far less I²R heating.",
            "Step-down transformers near towns reduce voltage to safe 120/240 V levels.",
            "Example: sending 100 kW through 5 Ω of wire at 1000 V needs 100 A and wastes 50 kW. At 100 000 V it needs 1 A and wastes only 5 W (ideal comparison)."
          ]
        },
        {
          type: "examTip",
          title: "Exam tips",
          items: [
            "Lenz's law opposes the <strong>change</strong> in flux: approaching magnet is repelled; leaving magnet is attracted.",
            "Transformers work only with AC, never steady DC. In an ideal transformer, voltage up → current down; power stays the same.",
            "Back-EMF in a motor limits current. When an overloaded motor slows, current increases.",
            "High-voltage transmission lowers loss by lowering current; laminating the iron core reduces eddy-current loss."
          ]
        }
      ],
      test: [
        {
          q: "A magnet's north pole is pushed toward a coil. According to Lenz's law, the near end of the coil becomes",
          choices: ["A north pole, repelling the magnet", "A south pole, attracting the magnet", "Neutral, with no induced current", "Alternating north and south poles"], answer: 0,
          explanation: "The induced current's field must oppose the approaching north pole, so the near end of the coil becomes a north pole and repels the magnet."
        },
        {
          q: "A transformer has 100 turns on the primary coil and 500 turns on the secondary coil. If the primary is connected to 120 V AC, what is the secondary voltage?",
          choices: ["24 V", "120 V", "500 V", "600 V"], answer: 3,
          explanation: "Vₛ/Vₚ = Nₛ/Nₚ, so Vₛ = Vₚ(Nₛ/Nₚ) = 120 V × (500/100) = 120 × 5 = 600 V. This is a step-up transformer."
        },
        {
          q: "Why can an ideal transformer not change the voltage of a steady DC source?",
          choices: ["DC voltage is always too high.", "A steady current produces a constant magnetic field, so there is no changing flux to induce a secondary EMF.", "The iron core would melt immediately.", "DC current flows in the wrong direction in coils."], answer: 1,
          explanation: "A transformer works by electromagnetic induction, which needs a changing magnetic field. Steady DC gives a constant field, so no EMF is induced in the secondary coil."
        }
      ]
    }
  ];
})();
