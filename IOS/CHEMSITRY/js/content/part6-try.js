/* Part 6 — Mixtures and Solutions: Try It quiz (printed numbers 6.1–6.10, source page 401). */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;
  const mixed = 'Try It mixed review';

  add([
    {
      id: '6.t1', part: 6, set: 'try', number: '6.1', topic: mixed,
      question: `To separate miscible liquids, we use ....`,
      choices: [
        { id: 'A', text: `Fractional distillation` },
        { id: 'B', text: `Filtration` },
        { id: 'C', text: `Crystallization` },
        { id: 'D', text: `chromatography` }
      ],
      correctAnswer: 'A',
      hint: `Miscible liquids mix completely, so filtration will not separate them. Which method separates liquids by differences in boiling point?`,
      solution: {
        ask: `Choose the method for separating miscible liquids.`,
        given: `Two liquids that mix fully (one phase).`,
        concept: `Separation by distillation.`,
        rule: `Fractional distillation separates miscible liquids with different boiling points.`,
        why: `The more volatile liquid vaporizes first, condenses, and is collected separately.`,
        steps: [
          `Miscible liquids form one phase, so filtration cannot separate them.`,
          `Repeated vaporization–condensation in fractional distillation separates them by boiling point.`
        ],
        final: `Fractional distillation. <strong>Answer: A</strong>.`,
        others: `Filtration separates insoluble solids from liquids. Crystallization recovers dissolved solids. Chromatography is mainly for separating small amounts of components such as inks/dyes, not bulk miscible liquids.`
      }
    },
    {
      id: '6.t2', part: 6, set: 'try', number: '6.2', topic: mixed,
      question: `Ink components can be separated by`,
      choices: [
        { id: 'A', text: `Filtration` },
        { id: 'B', text: `Distillation` },
        { id: 'C', text: `Chromatography` },
        { id: 'D', text: `Deposition` }
      ],
      correctAnswer: 'C',
      hint: `Which method uses a solvent front to separate coloured dyes on paper?`,
      solution: {
        ask: `Which method separates the components of ink?`,
        given: `Ink is a mixture of dyes.`,
        concept: `Chromatography.`,
        rule: `Chromatography separates components that move at different rates between a stationary phase and a mobile phase.`,
        why: `Different dyes in ink have different attractions to the paper and solubility in the solvent, so they travel different distances.`,
        steps: [
          `Spot ink on paper, develop with solvent.`,
          `Dyes separate into distinct spots → <strong>chromatography</strong>.`
        ],
        final: `Chromatography. <strong>Answer: C</strong>.`,
        others: `Filtration, distillation, and deposition do not separate the dissolved coloured dyes in ink based on differential migration.`
      }
    },
    {
      id: '6.t3', part: 6, set: 'try', number: '6.3', topic: mixed,
      question: `A solution consists of 5g sugar disssaved in 50g water, what is the mass %`,
      choices: [
        { id: 'A', text: `9%` },
        { id: 'B', text: `10%` },
        { id: 'C', text: `12%` },
        { id: 'D', text: `5%` }
      ],
      correctAnswer: 'A',
      hint: `Mass percent uses the mass of the whole solution: solute + solvent.`,
      solution: {
        ask: `Calculate mass percent of 5 g sugar in 50 g water.`,
        given: `5 g solute; 50 g water.`,
        concept: `Percent by mass.`,
        rule: `% mass = (mass solute ÷ mass solution) × 100`,
        why: `Mass of solution = 5 g sugar + 50 g water = 55 g.`,
        steps: [
          `% mass = (5 ÷ 55) × 100 = 9.09%`,
          `Rounded: <strong>9%</strong>.`
        ],
        final: `9%. <strong>Answer: A</strong>.`,
        others: `B (10%) treats 5 g in 50 g solution, forgetting to add the sugar to the solution mass. C (12%) and D (5%) do not match 5/55 × 100.`
      }
    },
    {
      id: '6.t4', part: 6, set: 'try', number: '6.4', topic: mixed,
      question: `The molality of a solution contains 50g of C<sub>10</sub>H<sub>8</sub> dissolved in 500g of Toluene (C<sub>10</sub>H<sub>8</sub> = 128 g/mol)`,
      choices: [
        { id: 'A', text: `0.1` },
        { id: 'B', text: `0.78` },
        { id: 'C', text: `12.8` },
        { id: 'D', text: `2` }
      ],
      correctAnswer: 'B',
      hint: `Molality = moles of solute ÷ kilograms of solvent. Convert 50 g naphthalene to moles and 500 g toluene to kg.`,
      solution: {
        ask: `Calculate the molality of 50 g C<sub>10</sub>H<sub>8</sub> in 500 g toluene.`,
        given: `mass solute = 50 g; M = 128 g/mol; mass solvent = 500 g = 0.500 kg.`,
        concept: `Molality.`,
        rule: `m = (mass solute ÷ molar mass) ÷ kg solvent`,
        why: `Molality uses kg of solvent, not litres of solution.`,
        steps: [
          `Moles C<sub>10</sub>H<sub>8</sub> = 50 g ÷ 128 g/mol = 0.3906 mol.`,
          `Solvent mass = 500 g = 0.500 kg.`,
          `m = 0.3906 mol ÷ 0.500 kg = <strong>0.781 mol/kg ≈ 0.78 m</strong>.`
        ],
        final: `0.78 m. <strong>Answer: B</strong>.`,
        others: `A (0.1) and D (2) do not match the mole calculation. C (12.8) comes from dividing 128 by 10 or mishandling the mass; 128 g/mol is the molar mass, not the molality.`
      }
    },
    {
      id: '6.t5', part: 6, set: 'try', number: '6.5', topic: mixed,
      question: `Freezing point of solution contains 0.1 mol of naphthalene dissolved in 0.2 kg of benzene (freezing point of benzene = 5.5 C, K<sub>f</sub> =5.12 C/m) is`,
      choices: [
        { id: 'A', text: `2.94 C` },
        { id: 'B', text: `4.74 C` },
        { id: 'C', text: `-2.94 C` },
        { id: 'D', text: `5.5 C` }
      ],
      correctAnswer: 'A',
      hint: `First find molality: 0.1 mol ÷ 0.2 kg. Then ΔT<sub>f</sub> = K<sub>f</sub> × m and subtract from the pure solvent’s freezing point.`,
      solution: {
        ask: `Find the freezing point of 0.1 mol naphthalene in 0.2 kg benzene.`,
        given: `n = 0.1 mol; solvent mass = 0.2 kg; K<sub>f</sub> = 5.12 °C/m; freezing point of pure benzene = 5.5°C.`,
        concept: `Freezing point depression.`,
        rule: `m = n ÷ kg solvent; ΔT<sub>f</sub> = K<sub>f</sub> × m; T<sub>f</sub>(solution) = T<sub>f</sub>(solvent) − ΔT<sub>f</sub>.`,
        why: `A nonvolatile solute lowers the freezing point of the solvent.`,
        steps: [
          `m = 0.1 mol ÷ 0.2 kg = 0.5 mol/kg.`,
          `ΔT<sub>f</sub> = 5.12 °C/m × 0.5 m = 2.56°C.`,
          `T<sub>f</sub> = 5.5°C − 2.56°C = <strong>2.94°C</strong>.`
        ],
        final: `2.94°C. <strong>Answer: A</strong>.`,
        others: `D (5.5°C) is the pure benzene freezing point, ignoring the solute. B (4.74°C) would correspond to a much smaller elevation/depression. C (−2.94°C) has the wrong sign/value: the solution freezes lower than pure benzene, but not below 0°C here.`
      }
    },
    {
      id: '6.t6', part: 6, set: 'try', number: '6.6', topic: mixed,
      question: `solubility of a gas in a liquid is directly proportional to pressure of the gas on liquid, represents ...`,
      choices: [
        { id: 'A', text: `Dalton law` },
        { id: 'B', text: `Boyle's law` },
        { id: 'C', text: `Charl's law` },
        { id: 'D', text: `Henry's law` }
      ],
      correctAnswer: 'D',
      hint: `Which law is stated as S ∝ P for a gas dissolving in a liquid?`,
      solution: {
        ask: `Identify the law relating gas solubility to pressure.`,
        given: `Solubility ∝ pressure of gas above liquid.`,
        concept: `Henry’s law.`,
        rule: `S = kP (at constant temperature).`,
        why: `Henry’s law is the gas-solubility law; the other laws describe gas PVT behaviour or partial pressures.`,
        steps: [
          `Gas solubility directly proportional to pressure = <strong>Henry’s law</strong>.`
        ],
        final: `Henry’s law. <strong>Answer: D</strong>.`,
        others: `Boyle’s law is PV = constant at fixed T. Charles’s law is V ∝ T. Dalton’s law is about partial pressures in gas mixtures.`
      }
    },
    {
      id: '6.t7', part: 6, set: 'try', number: '6.7', topic: mixed,
      question: `solubility of a gas is 0.5 g/L at pressure 10 kPa; find its solubility at 100 kPa.`,
      choices: [
        { id: 'A', text: `6.1 g/L` },
        { id: 'B', text: `8.5 g/L` },
        { id: 'C', text: `5 g/L` },
        { id: 'D', text: `4 g/L` }
      ],
      correctAnswer: 'C',
      hint: `Use Henry’s law: S<sub>2</sub> = S<sub>1</sub> × (P<sub>2</sub>/P<sub>1</sub>). Pressure increases tenfold.`,
      solution: {
        ask: `Find gas solubility at 100 kPa if it is 0.5 g/L at 10 kPa.`,
        given: `S<sub>1</sub> = 0.5 g/L; P<sub>1</sub> = 10 kPa; P<sub>2</sub> = 100 kPa.`,
        concept: `Henry’s law calculation.`,
        rule: `S<sub>2</sub> = S<sub>1</sub> × (P<sub>2</sub>/P<sub>1</sub>)`,
        why: `At constant temperature, solubility is directly proportional to pressure.`,
        steps: [
          `S<sub>2</sub> = 0.5 g/L × (100 kPa ÷ 10 kPa)`,
          `S<sub>2</sub> = 0.5 × 10 = <strong>5 g/L</strong>`
        ],
        final: `5 g/L. <strong>Answer: C</strong>.`,
        others: `D (4 g/L) would correspond to an eightfold pressure factor, not ten. A (6.1) and B (8.5) do not follow from multiplying 0.5 by 10.`
      }
    },
    {
      id: '6.t8', part: 6, set: 'try', number: '6.8', topic: mixed,
      question: `What is the volume of a standard solution of KI of 1 M needed to prepare 0.2 L of 2 M solution?`,
      choices: [
        { id: 'A', text: `500 ml` },
        { id: 'B', text: `400 ml` },
        { id: 'C', text: `300 ml` },
        { id: 'D', text: `200 ml` }
      ],
      correctAnswer: 'B',
      hint: `Use M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>: (1 M)(V<sub>1</sub>) = (2 M)(0.2 L).`,
      solution: {
        ask: `Find the volume of 1 M KI stock needed to prepare 0.2 L of 2 M KI.`,
        given: `M<sub>1</sub> = 1 M; M<sub>2</sub> = 2 M; V<sub>2</sub> = 0.2 L.`,
        concept: `Dilution/concentration: M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>.`,
        rule: `V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub> / M<sub>1</sub>`,
        why: `Moles of KI are conserved: moles from stock = moles in final solution.`,
        steps: [
          `V<sub>1</sub> = (2 M × 0.2 L) ÷ 1 M`,
          `V<sub>1</sub> = 0.4 L = <strong>400 mL</strong>`
        ],
        final: `400 mL. <strong>Answer: B</strong>.`,
        others: `D (200 mL) is the final volume. A (500 mL) would give 0.5 mol KI, more than the 0.4 mol needed. C (300 mL) gives only 0.3 mol, too little.`
      }
    },
    {
      id: '6.t9', part: 6, set: 'try', number: '6.9', topic: mixed,
      question: `What is the molarity of a 2.5 L solution with 0.5 mol of table salt NaCl`,
      choices: [
        { id: 'A', text: `0.05 M` },
        { id: 'B', text: `0.1 M` },
        { id: 'C', text: `0.2 M` },
        { id: 'D', text: `0.5 M` }
      ],
      correctAnswer: 'C',
      hint: `M = moles ÷ litres = 0.5 ÷ 2.5.`,
      solution: {
        ask: `Calculate molarity for 0.5 mol NaCl in 2.5 L solution.`,
        given: `n = 0.5 mol; V = 2.5 L.`,
        concept: `Molarity.`,
        rule: `M = n / V(L)`,
        why: `Molarity is moles of solute per litre of solution.`,
        steps: [
          `M = 0.5 mol ÷ 2.5 L`,
          `M = <strong>0.2 mol/L = 0.2 M</strong>`
        ],
        final: `0.2 M. <strong>Answer: C</strong>.`,
        others: `A (0.05) and B (0.1) misplace the decimal. D (0.5) just repeats the moles.`
      }
    },
    {
      id: '6.t10', part: 6, set: 'try', number: '6.10', topic: mixed,
      question: `Smoke is a solution of the type ....`,
      choices: [
        { id: 'A', text: `Solid in gas` },
        { id: 'B', text: `Solid in liquid` },
        { id: 'C', text: `Gas in gas` },
        { id: 'D', text: `Gas in liquid` }
      ],
      correctAnswer: 'A',
      hint: `Smoke consists of tiny solid soot/ash particles suspended in air (a gas).`,
      solution: {
        ask: `Classify smoke as a type of solution/mixture.`,
        given: `Smoke = fine solid particles dispersed in air.`,
        concept: `Types of solutions (solid in gas).`,
        rule: `When fine solid particles are dispersed in a gas, the type is solid in gas (an aerosol).`,
        why: `Soot/ash particles are solids; air is the gas medium.`,
        steps: [
          `Solute/dispersed phase: solid particles.`,
          `Medium: air (gas).`,
          `Smoke → <strong>solid in gas</strong>.`
        ],
        final: `Solid in gas. <strong>Answer: A</strong>.`,
        others: `B (solid in liquid) would be like salt water or a suspension in water. C (gas in gas) is air itself. D (gas in liquid) is a carbonated drink.`
      }
    }
  ]);
})();
