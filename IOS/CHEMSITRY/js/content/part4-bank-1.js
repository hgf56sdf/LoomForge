/* Part 4 — Chemical Calculations: Question Bank 4.1–4.40 (original numbering preserved). */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;

  add([
    {
      id: '4.1', part: 4, number: '4.1', topic: 'Mole concept & molar mass',
      question: `Number of atoms in 1mol of Sodium <sup>23</sup><sub>11</sub>Na compared with 1mol of Aluminum <sup>27</sup><sub>13</sub>Al`,
      choices: [
        { id: 'A', text: `Same number` },
        { id: 'B', text: `Sodium is smaller` },
        { id: 'C', text: `Aluminum is smaller` },
        { id: 'D', text: `Can't be compared` }
      ],
      correctAnswer: 'A',
      hint: `Think about what “1 mol” counts. The mass number and atomic number tell you about mass and nuclear charge, not how many particles are in a mole.`,
      solution: {
        ask: `Compare the number of atoms in 1 mol of sodium-23 with the number of atoms in 1 mol of aluminum-27.`,
        given: `1 mol <sup>23</sup><sub>11</sub>Na and 1 mol <sup>27</sup><sub>13</sub>Al.`,
        concept: `The mole and Avogadro’s number.`,
        rule: `1 mol of any substance contains Avogadro’s number of particles: <strong>6.02 × 10<sup>23</sup></strong> atoms, ions, or molecules.`,
        why: `A mole counts particles; it does not compare their masses. Both samples contain exactly 1 mol of atoms.`,
        steps: [
          `1 mol Na contains 6.02 × 10<sup>23</sup> Na atoms.`,
          `1 mol Al contains 6.02 × 10<sup>23</sup> Al atoms.`,
          `The atomic masses differ (<sup>23</sup>Na vs <sup>27</sup>Al), so the samples have different masses — but the same number of atoms.`
        ],
        final: `The numbers of atoms are the same. <strong>Answer: A</strong>.`,
        others: `B and C confuse the mass of one atom with the number of atoms in a mole. One Al atom is heavier than one Na atom, but 1 mol of each still contains the same number of atoms. D is wrong because the amounts are given in the same unit (moles), so they can be compared directly.`
      }
    },
    {
      id: '4.2', part: 4, number: '4.2', topic: 'Mole concept & molar mass',
      question: `Which has the smallest molar mass?<br><span class="q-given">C = 12, H = 1, O = 16</span>`,
      choices: [
        { id: 'A', text: `CO` },
        { id: 'B', text: `CO<sub>2</sub>` },
        { id: 'C', text: `H<sub>2</sub>O` },
        { id: 'D', text: `H<sub>2</sub>O<sub>2</sub>` }
      ],
      correctAnswer: 'C',
      hint: `Calculate each molar mass by adding the atomic masses of every atom in the formula, then compare the totals.`,
      solution: {
        ask: `Find which of CO, CO<sub>2</sub>, H<sub>2</sub>O, and H<sub>2</sub>O<sub>2</sub> has the lowest molar mass.`,
        given: `C = 12, H = 1, O = 16 (g/mol).`,
        concept: `Calculating molar mass from a chemical formula.`,
        rule: `<strong>Molar mass = sum of the atomic masses of all atoms in the formula.</strong>`,
        why: `Molar mass is the mass of 1 mol of the compound, so each atom in the formula contributes its atomic mass.`,
        steps: [
          `CO: 12 + 16 = <strong>28 g/mol</strong>`,
          `CO<sub>2</sub>: 12 + 2(16) = <strong>44 g/mol</strong>`,
          `H<sub>2</sub>O: 2(1) + 16 = <strong>18 g/mol</strong>`,
          `H<sub>2</sub>O<sub>2</sub>: 2(1) + 2(16) = <strong>34 g/mol</strong>`,
          `Smallest value: 18 g/mol, which is H<sub>2</sub>O.`
        ],
        final: `H<sub>2</sub>O has the smallest molar mass. <strong>Answer: C</strong>.`,
        others: `CO (28 g/mol) is larger than 18, CO<sub>2</sub> (44 g/mol) is the largest, and H<sub>2</sub>O<sub>2</sub> (34 g/mol) is larger because it has one more oxygen atom than H<sub>2</sub>O.`
      }
    },
    {
      id: '4.3', part: 4, number: '4.3', topic: 'Mole concept & molar mass',
      question: `What is the mass of 2mol of K (mm=39g/mol)`,
      choices: [
        { id: 'A', text: `19.5` },
        { id: 'B', text: `39` },
        { id: 'C', text: `78` },
        { id: 'D', text: `87` }
      ],
      correctAnswer: 'C',
      hint: `Use mass = moles × molar mass.`,
      solution: {
        ask: `Find the mass of 2 mol of potassium.`,
        given: `n = 2 mol; molar mass of K = 39 g/mol.`,
        concept: `Converting moles to mass.`,
        rule: `<strong>mass (g) = number of moles × molar mass (g/mol)</strong>`,
        why: `Each mole of K has a mass of 39 g, so two moles have twice that mass.`,
        steps: [
          `mass = n × MM`,
          `mass = 2 mol × 39 g/mol`,
          `mass = <strong>78 g</strong>`
        ],
        final: `2 mol of K has a mass of 78 g. <strong>Answer: C</strong>.`,
        others: `A (19.5) is 39 ÷ 2; B (39) is the mass of only 1 mol; D (87) adds 39 + 48 instead of multiplying by 2.`
      }
    },
    {
      id: '4.4', part: 4, number: '4.4', topic: 'Stoichiometry',
      question: `In the equation, 2H<sub>2</sub>O<sub>(l)</sub> → 2H<sub>2(g)</sub> + O<sub>2(g)</sub> How many grams of oxygen can be produced from 3 mol of water?`,
      choices: [
        { id: 'A', text: `16` },
        { id: 'B', text: `24` },
        { id: 'C', text: `32` },
        { id: 'D', text: `48` }
      ],
      correctAnswer: 'D',
      hint: `First use the coefficients to find moles of O<sub>2</sub>; then convert moles of O<sub>2</sub> to grams (O = 16 g/mol).`,
      solution: {
        ask: `Find the mass of oxygen gas produced when 3 mol of water decomposes.`,
        given: `2H<sub>2</sub>O(l) → 2H<sub>2</sub>(g) + O<sub>2</sub>(g); 3 mol H<sub>2</sub>O; O = 16 g/mol.`,
        concept: `Stoichiometry: mole ratio and mass conversion.`,
        rule: `Mole ratio from the balanced equation; <strong>mass = moles × molar mass</strong>.`,
        why: `The equation shows 2 mol H<sub>2</sub>O produce 1 mol O<sub>2</sub>, so the mole ratio H<sub>2</sub>O : O<sub>2</sub> is 2 : 1.`,
        steps: [
          `Moles of O<sub>2</sub> = 3 mol H<sub>2</sub>O × (1 mol O<sub>2</sub> / 2 mol H<sub>2</sub>O) = 1.5 mol O<sub>2</sub>.`,
          `Molar mass of O<sub>2</sub> = 2 × 16 = 32 g/mol.`,
          `Mass of O<sub>2</sub> = 1.5 mol × 32 g/mol = <strong>48 g</strong>.`
        ],
        final: `48 g of oxygen can be produced. <strong>Answer: D</strong>.`,
        others: `C (32 g) is the mass of 1 mol O<sub>2</sub>; A (16 g) is 0.5 mol O<sub>2</sub>; B (24 g) is 0.75 mol O<sub>2</sub>. None matches the 1.5 mol produced by the 2 : 1 ratio.`
      }
    },
    {
      id: '4.5', part: 4, number: '4.5', topic: 'Stoichiometry',
      question: `In the equation, N<sub>2(g)</sub> + 3H<sub>2(g)</sub> → 2NH<sub>3(g)</sub> what mass of hydrogen is required to react completely with 1mol of nitrogen (N=14, H=1)`,
      choices: [
        { id: 'A', text: `1g` },
        { id: 'B', text: `2g` },
        { id: 'C', text: `6g` },
        { id: 'D', text: `12g` }
      ],
      correctAnswer: 'C',
      hint: `Use the coefficient in front of H<sub>2</sub> to find moles of hydrogen, then convert moles to grams.`,
      solution: {
        ask: `Find the mass of H<sub>2</sub> needed to react completely with 1 mol N<sub>2</sub>.`,
        given: `N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g); 1 mol N<sub>2</sub>; H = 1 g/mol.`,
        concept: `Stoichiometric mole ratios.`,
        rule: `From the equation, 1 mol N<sub>2</sub> reacts with 3 mol H<sub>2</sub>; mass = moles × molar mass.`,
        why: `The coefficients give the reacting mole ratio directly: N<sub>2</sub> : H<sub>2</sub> = 1 : 3.`,
        steps: [
          `1 mol N<sub>2</sub> requires 3 mol H<sub>2</sub>.`,
          `Molar mass of H<sub>2</sub> = 2 × 1 = 2 g/mol.`,
          `Mass of H<sub>2</sub> = 3 mol × 2 g/mol = <strong>6 g</strong>.`
        ],
        final: `6 g of hydrogen is required. <strong>Answer: C</strong>.`,
        others: `B (2 g) is only 1 mol H<sub>2</sub>, ignoring the coefficient 3. A (1 g) is the mass of 1 mol of H atoms, not H<sub>2</sub> molecules. D (12 g) uses 6 mol H<sub>2</sub> instead of 3 mol.`
      }
    },
    {
      id: '4.6', part: 4, number: '4.6', topic: 'Stoichiometry',
      question: `In the equation, CH<sub>4(g)</sub> + 2O<sub>2(g)</sub> → CO<sub>2(g)</sub> + 2H<sub>2</sub>O<sub>(g)</sub> what is the mass of CO<sub>2</sub> produced from 4g of methane. (H=1, C=12, O=16)`,
      choices: [
        { id: 'A', text: `11g` },
        { id: 'B', text: `6.4g` },
        { id: 'C', text: `4g` },
        { id: 'D', text: `2g` }
      ],
      correctAnswer: 'A',
      hint: `Convert 4 g of CH<sub>4</sub> to moles first. The equation shows 1 mol CH<sub>4</sub> gives 1 mol CO<sub>2</sub>.`,
      solution: {
        ask: `Find the mass of CO<sub>2</sub> produced from 4 g of methane.`,
        given: `CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O; 4 g CH<sub>4</sub>; H = 1, C = 12, O = 16.`,
        concept: `Mass-to-mass stoichiometry.`,
        rule: `Moles = mass ÷ molar mass; mole ratio CH<sub>4</sub> : CO<sub>2</sub> = 1 : 1.`,
        why: `One mole of methane contains one carbon atom, so 1 mol CH<sub>4</sub> forms 1 mol CO<sub>2</sub>.`,
        steps: [
          `Molar mass of CH<sub>4</sub> = 12 + 4(1) = 16 g/mol.`,
          `Moles CH<sub>4</sub> = 4 g ÷ 16 g/mol = 0.25 mol.`,
          `From the 1 : 1 ratio, moles CO<sub>2</sub> = 0.25 mol.`,
          `Molar mass of CO<sub>2</sub> = 12 + 2(16) = 44 g/mol.`,
          `Mass CO<sub>2</sub> = 0.25 mol × 44 g/mol = <strong>11 g</strong>.`
        ],
        final: `11 g of CO<sub>2</sub> is produced. <strong>Answer: A</strong>.`,
        others: `C (4 g) simply repeats the starting mass and ignores the reaction. B (6.4 g) and D (2 g) do not follow from the correct mole ratio and molar masses. A quick check: 4 g CH<sub>4</sub> is ¼ mol, and ¼ of 44 g is 11 g.`
      }
    },
    {
      id: '4.7', part: 4, number: '4.7', topic: 'Mole concept & molar mass',
      question: `How many moles in 66g of CO<sub>2</sub>`,
      choices: [
        { id: 'A', text: `1.25mol` },
        { id: 'B', text: `1.5mol` },
        { id: 'C', text: `2.9mol` },
        { id: 'D', text: `3.9mol` }
      ],
      correctAnswer: 'B',
      hint: `First calculate the molar mass of CO<sub>2</sub> (C = 12, O = 16), then divide the given mass by it.`,
      solution: {
        ask: `Calculate the number of moles in 66 g of carbon dioxide.`,
        given: `mass = 66 g CO<sub>2</sub>; C = 12, O = 16 g/mol.`,
        concept: `Converting mass to moles.`,
        rule: `<strong>n = m ÷ MM</strong>`,
        why: `The molar mass tells how many grams are in one mole; dividing the total mass by that value gives the number of moles.`,
        steps: [
          `MM of CO<sub>2</sub> = 12 + 2(16) = 44 g/mol.`,
          `n = 66 g ÷ 44 g/mol = <strong>1.5 mol</strong>.`
        ],
        final: `66 g of CO<sub>2</sub> is 1.5 mol. <strong>Answer: B</strong>.`,
        others: `A, C, and D do not equal 66 ÷ 44. They likely come from arithmetic slips or using an incorrect molar mass (for example, using 16 or 22 instead of 44).`
      }
    },
    {
      id: '4.8', part: 4, number: '4.8', topic: 'Mole concept & molar mass',
      question: `If the mass of 1mol of a substance is 17g, how many moles in 34g`,
      choices: [
        { id: 'A', text: `0.5` },
        { id: 'B', text: `2` },
        { id: 'C', text: `2.5` },
        { id: 'D', text: `3` }
      ],
      correctAnswer: 'B',
      hint: `Ask how many 17-gram portions fit into 34 grams.`,
      solution: {
        ask: `Find the number of moles in 34 g when 1 mol has a mass of 17 g.`,
        given: `molar mass = 17 g/mol; mass = 34 g.`,
        concept: `Mass–mole conversion.`,
        rule: `<strong>number of moles = mass ÷ molar mass</strong>`,
        why: `The molar mass of 17 g/mol means each mole contributes 17 g.`,
        steps: [
          `n = 34 g ÷ 17 g/mol`,
          `n = <strong>2 mol</strong>`
        ],
        final: `There are 2 moles in 34 g. <strong>Answer: B</strong>.`,
        others: `A (0.5) would be the number of moles in 8.5 g. C (2.5) and D (3) require masses of 42.5 g and 51 g respectively at 17 g/mol.`
      }
    },
    {
      id: '4.9', part: 4, number: '4.9', topic: 'Mole concept & molar mass',
      question: `How many moles in 20g of NaOH (Na=23, O=16, H=1)`,
      choices: [
        { id: 'A', text: `0.25` },
        { id: 'B', text: `0.5` },
        { id: 'C', text: `0.75` },
        { id: 'D', text: `1.0` }
      ],
      correctAnswer: 'B',
      hint: `Find the molar mass of NaOH by adding Na, O, and H, then divide 20 g by that value.`,
      solution: {
        ask: `Find the moles in 20 g of sodium hydroxide.`,
        given: `20 g NaOH; Na = 23, O = 16, H = 1 g/mol.`,
        concept: `Molar mass and mass–mole conversion.`,
        rule: `MM(NaOH) = Na + O + H; n = m ÷ MM.`,
        why: `NaOH has one Na, one O, and one H atom per formula unit, so its molar mass is 23 + 16 + 1 = 40 g/mol.`,
        steps: [
          `MM = 23 + 16 + 1 = 40 g/mol.`,
          `n = 20 g ÷ 40 g/mol = <strong>0.5 mol</strong>.`
        ],
        final: `20 g of NaOH is 0.5 mol. <strong>Answer: B</strong>.`,
        others: `A (0.25 mol) would be 10 g, C (0.75 mol) would be 30 g, and D (1.0 mol) would be 40 g of NaOH.`
      }
    },
    {
      id: '4.10', part: 4, number: '4.10', topic: 'Stoichiometry',
      question: `In the equation, N<sub>2(g)</sub>+3H<sub>2(g)</sub>→2NH<sub>3(g)</sub> how many moles of hydrogen are required to react with 2 mol of nitrogen`,
      choices: [
        { id: 'A', text: `1mol` },
        { id: 'B', text: `2mol` },
        { id: 'C', text: `6mol` },
        { id: 'D', text: `12mol` }
      ],
      correctAnswer: 'C',
      hint: `Read the coefficients: each mole of N<sub>2</sub> needs 3 moles of H<sub>2</sub>. Scale that ratio to 2 moles of N<sub>2</sub>.`,
      solution: {
        ask: `Find the moles of H<sub>2</sub> needed to react with 2 mol N<sub>2</sub>.`,
        given: `N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>; 3 mol H<sub>2</sub> per 1 mol N<sub>2</sub>; 2 mol N<sub>2</sub>.`,
        concept: `Mole ratio from a balanced equation.`,
        rule: `H<sub>2</sub> : N<sub>2</sub> mole ratio = 3 : 1.`,
        why: `The balanced equation requires three H<sub>2</sub> molecules for every N<sub>2</sub> molecule.`,
        steps: [
          `1 mol N<sub>2</sub> needs 3 mol H<sub>2</sub>.`,
          `2 mol N<sub>2</sub> needs 2 × 3 mol H<sub>2</sub> = <strong>6 mol H<sub>2</sub></strong>.`
        ],
        final: `6 mol of hydrogen is required. <strong>Answer: C</strong>.`,
        others: `A (1 mol) and B (2 mol) are smaller than the 3 : 1 requirement. D (12 mol) doubles 6 unnecessarily.`
      }
    },
    {
      id: '4.11', part: 4, number: '4.11', topic: 'Percentage composition & formulas',
      question: `What is the % by mass of carbon in 32g of CO<sub>2</sub>, where the oxygen mass is 8g for 1 atom`,
      choices: [
        { id: 'A', text: `35%` },
        { id: 'B', text: `40%` },
        { id: 'C', text: `45%` },
        { id: 'D', text: `50%` }
      ],
      correctAnswer: 'D',
      hint: `Find the mass of carbon by subtracting the total oxygen mass (two O atoms) from the total mass of CO<sub>2</sub>.`,
      solution: {
        ask: `Calculate the percent by mass of carbon in a 32 g sample of CO<sub>2</sub>.`,
        given: `Total mass = 32 g; mass of 1 O atom = 8 g; CO<sub>2</sub> has 2 O atoms.`,
        concept: `Percentage composition by mass.`,
        rule: `% element = (mass of element ÷ total mass of compound) × 100`,
        why: `The whole 32 g sample is made of carbon and oxygen only.`,
        steps: [
          `Mass of oxygen in the sample = 2 × 8 g = 16 g.`,
          `Mass of carbon = 32 g − 16 g = 16 g.`,
          `% C = (16 g ÷ 32 g) × 100 = <strong>50%</strong>.`
        ],
        final: `Carbon makes up 50% of the mass. <strong>Answer: D</strong>.`,
        others: `A, B, and C would correspond to 11.2 g, 12.8 g, and 14.4 g of carbon in a 32 g sample, none of which leaves 16 g for the two oxygen atoms.`
      }
    },
    {
      id: '4.12', part: 4, number: '4.12', topic: 'Percentage composition & formulas',
      question: `What is the % by mass of oxygen in 20g of MgO, where the magnesium mass is 12g`,
      choices: [
        { id: 'A', text: `40%` },
        { id: 'B', text: `45%` },
        { id: 'C', text: `55%` },
        { id: 'D', text: `60%` }
      ],
      correctAnswer: 'A',
      hint: `The compound contains only magnesium and oxygen. Subtract the magnesium mass from the total mass, then divide by the total.`,
      solution: {
        ask: `Find the percent by mass of oxygen in 20 g of MgO.`,
        given: `Total mass = 20 g; mass of Mg = 12 g.`,
        concept: `Percentage composition by mass.`,
        rule: `% O = (mass of O ÷ total mass) × 100`,
        why: `In MgO, the remainder of the mass after magnesium is oxygen.`,
        steps: [
          `Mass of oxygen = 20 g − 12 g = 8 g.`,
          `% O = (8 g ÷ 20 g) × 100 = <strong>40%</strong>.`
        ],
        final: `Oxygen is 40% by mass. <strong>Answer: A</strong>.`,
        others: `D (60%) is the percent of magnesium, not oxygen. B and C do not match 8 ÷ 20 × 100.`
      }
    },
    {
      id: '4.13', part: 4, number: '4.13', topic: 'Percentage composition & formulas',
      question: `Two compounds CH<sub>3</sub>CHO and C<sub>3</sub>H<sub>7</sub>COOH, have same ...`,
      choices: [
        { id: 'A', text: `Empirical formula` },
        { id: 'B', text: `Molecular formula` },
        { id: 'C', text: `Molar mass` },
        { id: 'D', text: `Chemical properties` }
      ],
      correctAnswer: 'A',
      hint: `Write each molecular formula as total C, H, and O atoms, then reduce each ratio to its simplest whole-number form.`,
      solution: {
        ask: `Identify what CH<sub>3</sub>CHO and C<sub>3</sub>H<sub>7</sub>COOH have in common.`,
        given: `CH<sub>3</sub>CHO and C<sub>3</sub>H<sub>7</sub>COOH.`,
        concept: `Empirical formula from a molecular formula.`,
        rule: `The empirical formula is the simplest whole-number ratio of atoms.`,
        why: `Write each formula with its total atom count, then divide by the greatest common factor.`,
        steps: [
          `CH<sub>3</sub>CHO = C<sub>2</sub>H<sub>4</sub>O → divide by 2 → <strong>CH<sub>2</sub>O</strong> (empirical formula).`,
          `C<sub>3</sub>H<sub>7</sub>COOH = C<sub>4</sub>H<sub>8</sub>O<sub>2</sub> → divide by 4 → <strong>CH<sub>2</sub>O</strong> (same empirical formula).`,
          `Their molecular formulas, molar masses, and properties are different.`
        ],
        final: `They have the same empirical formula, CH<sub>2</sub>O. <strong>Answer: A</strong>.`,
        others: `B is false because C<sub>2</sub>H<sub>4</sub>O and C<sub>4</sub>H<sub>8</sub>O<sub>2</sub> differ. C is false because the second compound has twice as many atoms and roughly twice the molar mass. D is false: an aldehyde and a carboxylic acid have different functional groups and chemical behaviour.`
      }
    },
    {
      id: '4.14', part: 4, number: '4.14', topic: 'Percentage composition & formulas',
      question: `The EF is the same as the MF in ...`,
      choices: [
        { id: 'A', text: `H<sub>2</sub>O<sub>2</sub>` },
        { id: 'B', text: `C<sub>6</sub>H<sub>12</sub>` },
        { id: 'C', text: `H<sub>2</sub>O` },
        { id: 'D', text: `C<sub>6</sub>H<sub>6</sub>` }
      ],
      correctAnswer: 'C',
      hint: `A molecular formula equals its empirical formula only when its subscripts cannot be divided by a common whole number greater than 1.`,
      solution: {
        ask: `Which compound has an empirical formula identical to its molecular formula?`,
        given: `H<sub>2</sub>O<sub>2</sub>, C<sub>6</sub>H<sub>12</sub>, H<sub>2</sub>O, C<sub>6</sub>H<sub>6</sub>.`,
        concept: `Empirical vs molecular formula.`,
        rule: `Empirical formula = subscripts reduced to the simplest whole-number ratio.`,
        why: `If the subscripts are already in the simplest ratio, the two formulas are the same.`,
        steps: [
          `H<sub>2</sub>O<sub>2</sub> reduces to HO — different.`,
          `C<sub>6</sub>H<sub>12</sub> reduces to CH<sub>2</sub> — different.`,
          `H<sub>2</sub>O is already in the simplest ratio (2 : 1) — <strong>same</strong>.`,
          `C<sub>6</sub>H<sub>6</sub> reduces to CH — different.`
        ],
        final: `H<sub>2</sub>O has EF = MF. <strong>Answer: C</strong>.`,
        others: `A, B, and D all have subscripts with a common factor (2, 6, and 6 respectively), so each can be reduced.`
      }
    },
    {
      id: '4.15', part: 4, number: '4.15', topic: 'Percentage composition & formulas',
      question: `Which is the simplest form of C<sub>6</sub>H<sub>12</sub>`,
      choices: [
        { id: 'A', text: `CH<sub>2</sub>` },
        { id: 'B', text: `C<sub>2</sub>H<sub>2</sub>` },
        { id: 'C', text: `CH` },
        { id: 'D', text: `CH<sub>6</sub>` }
      ],
      correctAnswer: 'A',
      hint: `Divide both subscripts by the same greatest whole number.`,
      solution: {
        ask: `Find the simplest (empirical) formula of C<sub>6</sub>H<sub>12</sub>.`,
        given: `Molecular formula C<sub>6</sub>H<sub>12</sub>.`,
        concept: `Empirical formula.`,
        rule: `Divide the subscripts by their greatest common factor.`,
        why: `The ratio C : H = 6 : 12 is equivalent to 1 : 2.`,
        steps: [
          `Greatest common factor of 6 and 12 is 6.`,
          `C: 6 ÷ 6 = 1; H: 12 ÷ 6 = 2.`,
          `Empirical formula = <strong>CH<sub>2</sub></strong>.`
        ],
        final: `The simplest form is CH<sub>2</sub>. <strong>Answer: A</strong>.`,
        others: `B (C<sub>2</sub>H<sub>2</sub>) has the wrong H : C ratio; C (CH) gives only 1 H per C instead of 2; D (CH<sub>6</sub>) has too many H atoms and cannot come from dividing 6 and 12 by the same number.`
      }
    },
    {
      id: '4.16', part: 4, number: '4.16', topic: 'Percentage composition & formulas',
      question: `What is the MF of a compound with EF of CH<sub>2</sub> and molar mass of 28g/mol`,
      choices: [
        { id: 'A', text: `C<sub>2</sub>H<sub>4</sub>` },
        { id: 'B', text: `CH<sub>2</sub>` },
        { id: 'C', text: `C<sub>3</sub>H<sub>6</sub>` },
        { id: 'D', text: `C<sub>3</sub>H<sub>8</sub>` }
      ],
      correctAnswer: 'A',
      hint: `Find the mass of the empirical formula CH<sub>2</sub>, then see how many times it fits into 28 g/mol.`,
      solution: {
        ask: `Determine the molecular formula when EF = CH<sub>2</sub> and molar mass = 28 g/mol.`,
        given: `EF = CH<sub>2</sub>; MF molar mass = 28 g/mol; C = 12, H = 1.`,
        concept: `Molecular formula from empirical formula and molar mass.`,
        rule: `<strong>n = molar mass of compound ÷ mass of empirical formula</strong>; MF = (EF)<sub>n</sub>.`,
        why: `The molecular formula is a whole-number multiple of the empirical formula.`,
        steps: [
          `Mass of EF (CH<sub>2</sub>) = 12 + 2(1) = 14 g/mol.`,
          `n = 28 ÷ 14 = 2.`,
          `MF = (CH<sub>2</sub>)<sub>2</sub> = <strong>C<sub>2</sub>H<sub>4</sub></strong>.`
        ],
        final: `The molecular formula is C<sub>2</sub>H<sub>4</sub>. <strong>Answer: A</strong>.`,
        others: `B (CH<sub>2</sub>) has a molar mass of 14, not 28. C (C<sub>3</sub>H<sub>6</sub>) has 42 g/mol. D (C<sub>3</sub>H<sub>8</sub>) has 44 g/mol and also does not have the CH<sub>2</sub> ratio.`
      }
    },
    {
      id: '4.17', part: 4, number: '4.17', topic: 'Empirical formulas & hydrated salts',
      question: `What is the scientific name of MgSO<sub>4</sub>.7H<sub>2</sub>O`,
      choices: [
        { id: 'A', text: `Magnesium sulfide heptahydrate` },
        { id: 'B', text: `Magnesium sulfate heptahydrate` },
        { id: 'C', text: `Magnesium sulfur hydrate` },
        { id: 'D', text: `Magnesium sulfite heptahydrate` }
      ],
      correctAnswer: 'B',
      hint: `Identify the polyatomic ion SO<sub>4</sub><sup>2−</sup> and the prefix for seven water molecules.`,
      solution: {
        ask: `Name the hydrated salt MgSO<sub>4</sub>·7H<sub>2</sub>O.`,
        given: `Formula MgSO<sub>4</sub>·7H<sub>2</sub>O.`,
        concept: `Nomenclature of hydrates and polyatomic ions.`,
        rule: `SO<sub>4</sub><sup>2−</sup> = sulfate; “hepta” = 7; a salt with water of crystallization is a hydrate.`,
        why: `Mg<sup>2+</sup> balances SO<sub>4</sub><sup>2−</sup>, giving magnesium sulfate; 7 H<sub>2</sub>O molecules make it the heptahydrate.`,
        steps: [
          `MgSO<sub>4</sub> = magnesium sulfate.`,
          `SO<sub>4</sub><sup>2−</sup> is sulfate (sulfite is SO<sub>3</sub><sup>2−</sup>; sulfide is S<sup>2−</sup>).`,
          `7H<sub>2</sub>O = heptahydrate.`,
          `Full name: <strong>magnesium sulfate heptahydrate</strong>.`
        ],
        final: `The correct name is magnesium sulfate heptahydrate. <strong>Answer: B</strong>.`,
        others: `A uses “sulfide” (S<sup>2−</sup>) instead of sulfate. C omits the heptahydrate part and uses an incorrect ion name. D uses “sulfite” (SO<sub>3</sub><sup>2−</sup>) instead of sulfate (SO<sub>4</sub><sup>2−</sup>).`
      }
    },
    {
      id: '4.18', part: 4, number: '4.18', topic: 'Empirical formulas & hydrated salts',
      question: `Which is a hydrated salt?`,
      choices: [
        { id: 'A', text: `Contains water of crystallization` },
        { id: 'B', text: `Water molecules crystallization don't change` },
        { id: 'C', text: `Don't Contains water of crystallization` },
        { id: 'D', text: `Can be heated to increase water of crystallization` }
      ],
      correctAnswer: 'A',
      hint: `A hydrate is a salt whose crystal structure includes a definite number of water molecules.`,
      solution: {
        ask: `Choose the statement that defines a hydrated salt.`,
        given: `Four statements about water of crystallization.`,
        concept: `Hydrated salts.`,
        rule: `A hydrated salt contains a fixed amount of water of crystallization built into its crystal structure.`,
        why: `The formula includes water molecules, e.g., MgSO<sub>4</sub>·7H<sub>2</sub>O.`,
        steps: [
          `Hydrated salts contain water molecules in their crystals — water of crystallization.`,
          `Heating a hydrate drives off this water; it does not increase it.`
        ],
        final: `A hydrated salt contains water of crystallization. <strong>Answer: A</strong>.`,
        others: `C describes an anhydrous salt. D is the opposite of what happens: heating removes water of crystallization. B is not a correct definition and the water amount is fixed for a given hydrate.`
      }
    },
    {
      id: '4.19', part: 4, number: '4.19', topic: 'Empirical formulas & hydrated salts',
      question: `What mass of water in 10g of hydrated salt and will be 8.3g when heated .`,
      choices: [
        { id: 'A', text: `0.7g` },
        { id: 'B', text: `1.7g` },
        { id: 'C', text: `9.2g` },
        { id: 'D', text: `10g` }
      ],
      correctAnswer: 'B',
      hint: `Heating drives off only the water of crystallization. Use: mass of water = mass of hydrated salt − mass of anhydrous salt.`,
      solution: {
        ask: `Find the mass of water lost when 10 g of hydrated salt becomes 8.3 g on heating.`,
        given: `Mass of hydrate = 10 g; mass after heating (anhydrous salt) = 8.3 g.`,
        concept: `Water of crystallization.`,
        rule: `mass of water = mass of hydrated salt − mass of anhydrous salt`,
        why: `The only substance lost on heating a hydrate is its water of crystallization.`,
        steps: [
          `Mass of water = 10 g − 8.3 g`,
          `Mass of water = <strong>1.7 g</strong>`
        ],
        final: `1.7 g of water is present. <strong>Answer: B</strong>.`,
        others: `A (0.7 g) would leave 9.3 g; C (9.2 g) would leave only 0.8 g of anhydrous salt; D (10 g) would mean no solid remains.`
      }
    },
    {
      id: '4.20', part: 4, number: '4.20', topic: 'Gas laws',
      question: `Volume of a gas is inversely proportional to its pressure at constant temperature. What is this law`,
      choices: [
        { id: 'A', text: `Boyle` },
        { id: 'B', text: `Kelvin` },
        { id: 'C', text: `Charl` },
        { id: 'D', text: `Newton` }
      ],
      correctAnswer: 'A',
      hint: `Match the name to the law: at constant temperature, P and V change in opposite directions.`,
      solution: {
        ask: `Identify the gas law stating V ∝ 1/P at constant temperature.`,
        given: `V is inversely proportional to P; T is constant.`,
        concept: `Boyle’s law.`,
        rule: `P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> at constant T.`,
        why: `Boyle’s law describes the inverse pressure–volume relationship at constant temperature.`,
        steps: [
          `Inverse proportion means P × V stays constant when T is fixed.`,
          `This is the definition of <strong>Boyle’s law</strong>.`
        ],
        final: `Boyle’s law. <strong>Answer: A</strong>.`,
        others: `Charles’s law relates V and T at constant P; Gay-Lussac’s law relates P and T at constant V; “Kelvin” and “Newton” are not names of this gas law.`
      }
    },
    {
      id: '4.21', part: 4, number: '4.21', topic: 'Gas laws',
      question: `Which graph illustrates the relationship between the volume and pressure of a gas at constant temperature`,
      choices: [
        { id: 'A', text: `Graph A` },
        { id: 'B', text: `Graph B` },
        { id: 'C', text: `Graph C` },
        { id: 'D', text: `Graph D` }
      ],
      correctAnswer: 'C',
      hint: `At constant temperature, P and V are inversely proportional. A plot of P against V is a downward curve that approaches the axes, not a straight line.`,
      figure: { src: 'assets/images/q4-21-options.png', alt: 'Four graphs of pressure p against volume V. A: straight line rising from the origin. B: straight line falling. C: downward curve that falls steeply then flattens. D: horizontal line.', caption: 'Graph options for Question 4.21 (from the source PDF).' },
      solution: {
        ask: `Choose the P–V graph that shows Boyle’s law at constant temperature.`,
        given: `Diagrams A–D; constant temperature; P is plotted on the vertical axis and V on the horizontal axis.`,
        concept: `Graphical representation of Boyle’s law.`,
        rule: `At constant T, P ∝ 1/V, so P × V = constant.`,
        why: `As V increases, P must decrease, but not at a constant rate: the product P × V stays constant.`,
        steps: [
          `A shows P increasing with V — wrong direction.`,
          `B shows a straight-line decrease, which would mean P + kV is constant, not P × V.`,
          `C shows P falling steeply at small V and flattening at large V — a P ∝ 1/V curve.`,
          `D shows P constant as V changes — wrong because P and V cannot both stay unchanged at constant T.`
        ],
        final: `Graph C is the inverse-proportion curve. <strong>Answer: C</strong>.`,
        others: `A and B are linear relationships and cannot represent P ∝ 1/V. D represents constant pressure, which is not what happens when volume varies at fixed temperature.`
      }
    },
    {
      id: '4.22', part: 4, number: '4.22', topic: 'Gas laws',
      question: `A gas with 70cm<sup>3</sup> volume and pressure of 100Pa. what is its volume at 200Pa`,
      choices: [
        { id: 'A', text: `15` },
        { id: 'B', text: `35` },
        { id: 'C', text: `140` },
        { id: 'D', text: `210` }
      ],
      correctAnswer: 'B',
      hint: `Temperature is not changed, so use Boyle’s law. If pressure doubles, volume is halved.`,
      solution: {
        ask: `Find the new volume when pressure changes from 100 Pa to 200 Pa.`,
        given: `V<sub>1</sub> = 70 cm<sup>3</sup>; P<sub>1</sub> = 100 Pa; P<sub>2</sub> = 200 Pa; constant temperature.`,
        concept: `Boyle’s law.`,
        rule: `P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>`,
        why: `Only pressure and volume change, so the inverse pressure–volume relationship applies.`,
        steps: [
          `V<sub>2</sub> = P<sub>1</sub>V<sub>1</sub> ÷ P<sub>2</sub>`,
          `V<sub>2</sub> = (100 Pa × 70 cm<sup>3</sup>) ÷ 200 Pa`,
          `V<sub>2</sub> = 7000 ÷ 200 = <strong>35 cm<sup>3</sup></strong>.`
        ],
        final: `The new volume is 35 cm<sup>3</sup>. <strong>Answer: B</strong>.`,
        others: `C (140) doubles the volume, which would happen if pressure were halved, not doubled. A (15) and D (210) do not satisfy P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>.`
      }
    },
    {
      id: '4.23', part: 4, number: '4.23', topic: 'Gas laws',
      question: `A gas with 300 ml volume and pressure of 150 kPa. what is its volume at 180 kPa`,
      choices: [
        { id: 'A', text: `0.25L` },
        { id: 'B', text: `0.3L` },
        { id: 'C', text: `0.5L` },
        { id: 'D', text: `1.5L` }
      ],
      correctAnswer: 'A',
      hint: `Use Boyle’s law, then convert millilitres to litres (1000 mL = 1 L).`,
      solution: {
        ask: `Find the volume at 180 kPa if the gas occupies 300 mL at 150 kPa.`,
        given: `V<sub>1</sub> = 300 mL; P<sub>1</sub> = 150 kPa; P<sub>2</sub> = 180 kPa.`,
        concept: `Boyle’s law and unit conversion.`,
        rule: `P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>; 1000 mL = 1 L.`,
        why: `Temperature is assumed constant, and the answer choices are in litres.`,
        steps: [
          `V<sub>2</sub> = (P<sub>1</sub>V<sub>1</sub>) ÷ P<sub>2</sub> = (150 × 300) ÷ 180 = 250 mL.`,
          `250 mL ÷ 1000 = <strong>0.25 L</strong>.`
        ],
        final: `The volume becomes 0.25 L. <strong>Answer: A</strong>.`,
        others: `B (0.3 L) is the original 300 mL. C (0.5 L) would require the pressure to halve; D (1.5 L) reverses the ratio incorrectly.`
      }
    },
    {
      id: '4.24', part: 4, number: '4.24', topic: 'Gas laws',
      question: `The temperature on kelvin scale that is equivalent to 30°C is`,
      choices: [
        { id: 'A', text: `373K` },
        { id: 'B', text: `323K` },
        { id: 'C', text: `313K` },
        { id: 'D', text: `303K` }
      ],
      correctAnswer: 'D',
      hint: `Add 273 to the Celsius temperature to convert it to kelvin.`,
      solution: {
        ask: `Convert 30°C to kelvin.`,
        given: `T<sub>C</sub> = 30°C.`,
        concept: `Celsius–kelvin temperature conversion.`,
        rule: `T<sub>K</sub> = T<sub>C</sub> + 273`,
        why: `The kelvin scale begins at absolute zero, which is 273 degrees below 0°C.`,
        steps: [
          `T<sub>K</sub> = 30 + 273`,
          `T<sub>K</sub> = <strong>303 K</strong>`
        ],
        final: `30°C = 303 K. <strong>Answer: D</strong>.`,
        others: `A (373 K) is 100°C; B (323 K) is 50°C; C (313 K) is 40°C.`
      }
    },
    {
      id: '4.25', part: 4, number: '4.25', topic: 'Gas laws',
      question: `The temperature on Celsius scale that is equivalent to 100K is`,
      choices: [
        { id: 'A', text: `373°C` },
        { id: 'B', text: `173°C` },
        { id: 'C', text: `-173°C` },
        { id: 'D', text: `-273°C` }
      ],
      correctAnswer: 'C',
      hint: `Rearrange T<sub>K</sub> = T<sub>C</sub> + 273 to solve for T<sub>C</sub>.`,
      solution: {
        ask: `Convert 100 K to degrees Celsius.`,
        given: `T<sub>K</sub> = 100 K.`,
        concept: `Kelvin–Celsius conversion.`,
        rule: `T<sub>C</sub> = T<sub>K</sub> − 273`,
        why: `0°C equals 273 K, so Celsius is 273 units below kelvin.`,
        steps: [
          `T<sub>C</sub> = 100 − 273`,
          `T<sub>C</sub> = <strong>−173°C</strong>`
        ],
        final: `100 K = −173°C. <strong>Answer: C</strong>.`,
        others: `B (173°C) adds 273 instead of subtracting it. D (−273°C) is 0 K, absolute zero. A (373°C) is 646 K.`
      }
    },
    {
      id: '4.26', part: 4, number: '4.26', topic: 'Gas laws',
      question: `Boiling point of water in Kelvin is`,
      choices: [
        { id: 'A', text: `0K` },
        { id: 'B', text: `100K` },
        { id: 'C', text: `273K` },
        { id: 'D', text: `373K` }
      ],
      correctAnswer: 'D',
      hint: `Water boils at 100°C at normal pressure. Convert that to kelvin.`,
      solution: {
        ask: `Find the normal boiling point of water on the kelvin scale.`,
        given: `Boiling point = 100°C; T<sub>K</sub> = T<sub>C</sub> + 273.`,
        concept: `Temperature scales.`,
        rule: `T<sub>K</sub> = T<sub>C</sub> + 273`,
        why: `Adding 273 converts the Celsius boiling point to the absolute scale.`,
        steps: [
          `T<sub>K</sub> = 100 + 273 = <strong>373 K</strong>.`
        ],
        final: `Water boils at 373 K. <strong>Answer: D</strong>.`,
        others: `A (0 K) is absolute zero; B (100 K) is −173°C; C (273 K) is 0°C, the freezing point of water.`
      }
    },
    {
      id: '4.27', part: 4, number: '4.27', topic: 'Gas laws',
      question: `Which liquid is used in thermometers`,
      choices: [
        { id: 'A', text: `Bromine` },
        { id: 'B', text: `Iodine` },
        { id: 'C', text: `Alcohol` },
        { id: 'D', text: `Chrome` }
      ],
      correctAnswer: 'C',
      hint: `A thermometer liquid should expand steadily with temperature and be safe to handle; among the choices, one is a common low-range thermometer liquid.`,
      solution: {
        ask: `Identify the liquid used as a thermometric liquid among the choices.`,
        given: `Bromine, iodine, alcohol, chrome.`,
        concept: `Thermometers and thermometric liquids.`,
        rule: `A thermometric liquid expands uniformly over a useful temperature range (alcohol or mercury are common).`,
        why: `Alcohol expands regularly with temperature, is cheap, and is safe for low-temperature thermometers.`,
        steps: [
          `Bromine is a corrosive liquid and not used in thermometers.`,
          `Iodine is a solid at room conditions; “chrome” is a metal/plating term, not a thermometric liquid.`,
          `<strong>Alcohol</strong> is the suitable liquid among the options.`
        ],
        final: `Alcohol is used in thermometers. <strong>Answer: C</strong>.`,
        others: `A, B, and D are not suitable thermometer liquids: bromine is hazardous, iodine is not a liquid at room temperature, and chromium (“chrome”) is a solid metal.`
      }
    },
    {
      id: '4.28', part: 4, number: '4.28', topic: 'Gas laws',
      question: `the volume of a gas is directly proportional to its temperature K at constant pressure. This Law is ...`,
      choices: [
        { id: 'A', text: `Boyle` },
        { id: 'B', text: `Gay Lussac` },
        { id: 'C', text: `Dalton` },
        { id: 'D', text: `Charl` }
      ],
      correctAnswer: 'D',
      hint: `Match V ∝ T at constant pressure to the name used in this book.`,
      solution: {
        ask: `Name the law stating that gas volume is directly proportional to absolute temperature at constant pressure.`,
        given: `V ∝ T when P is constant.`,
        concept: `Charles’s law.`,
        rule: `V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub> at constant P.`,
        why: `This direct volume–temperature relationship is Charles’s law (spelled “Charl’s law” in the source).`,
        steps: [
          `At constant pressure, heating a gas makes its volume increase in direct proportion to T (in K).`,
          `That is <strong>Charles’s law</strong> — choice D “Charl”.`
        ],
        final: `Charles’s law. <strong>Answer: D</strong>.`,
        others: `Boyle’s law concerns P and V at constant T. Gay-Lussac’s law concerns P and T at constant V. Dalton’s law concerns partial pressures of gas mixtures.`
      }
    },
    {
      id: '4.29', part: 4, number: '4.29', topic: 'Gas laws',
      question: `At constant pressure, the gas volume increases in case of ...`,
      choices: [
        { id: 'A', text: `Decrease of container volume` },
        { id: 'B', text: `Decrease of temperature` },
        { id: 'C', text: `Increase of container volume` },
        { id: 'D', text: `Increase of temperature` }
      ],
      correctAnswer: 'D',
      hint: `Charles’s law says V and T move in the same direction when pressure is held constant.`,
      solution: {
        ask: `Which change makes a gas volume increase at constant pressure?`,
        given: `Constant pressure; choose the change.`,
        concept: `Charles’s law.`,
        rule: `At constant P, V ∝ T (T in kelvin).`,
        why: `Raising the temperature increases the average kinetic energy and the gas expands to keep pressure constant.`,
        steps: [
          `Increasing T makes V increase (choice D).`,
          `Decreasing T would make V decrease.`,
          `Changing the container volume describes a result, not the temperature condition of Charles’s law.`
        ],
        final: `An increase of temperature increases gas volume at constant pressure. <strong>Answer: D</strong>.`,
        others: `B causes volume to decrease, not increase. A and C describe container changes rather than the temperature variable in Charles’s law; a gas at constant pressure simply occupies the container volume.`
      }
    },
    {
      id: '4.30', part: 4, number: '4.30', topic: 'Gas laws',
      question: `Which represents the volume/temperature relationship at fixed pressure`,
      choices: [
        { id: 'A', text: `Graph A` },
        { id: 'B', text: `Graph B` },
        { id: 'C', text: `Graph C` },
        { id: 'D', text: `Graph D` }
      ],
      correctAnswer: 'A',
      hint: `At fixed pressure, V is directly proportional to absolute temperature T. A direct proportion gives a straight line through the origin.`,
      figure: { src: 'assets/images/q4-30-options.png', alt: 'Four graphs of volume V against temperature T. A: straight line rising from the origin. B: straight line falling. C: downward curve. D: horizontal line.', caption: 'Graph options for Question 4.30 (from the source PDF).' },
      solution: {
        ask: `Choose the V–T graph for a gas at fixed pressure.`,
        given: `Graphs A–D; P is constant.`,
        concept: `Graphical form of Charles’s law.`,
        rule: `V = kT at constant P, where T is in kelvin.`,
        why: `Direct proportionality between V and T is graphed as a straight line passing through the origin.`,
        steps: [
          `A is a straight line through the origin rising as T increases → V ∝ T.`,
          `B falls as T increases — inverse direction.`,
          `C is a curve (inverse-type) and D is horizontal (V constant).`,
          `Only A matches Charles’s law.`
        ],
        final: `Graph A. <strong>Answer: A</strong>.`,
        others: `B suggests volume decreases with temperature. C suggests an inverse curve rather than direct proportion. D suggests volume does not depend on temperature at all.`
      }
    },
    {
      id: '4.31', part: 4, number: '4.31', topic: 'Gas laws',
      question: `A balloon filled with gas, its volume is 2L at 300K, what is the volume at 150K?`,
      choices: [
        { id: 'A', text: `1` },
        { id: 'B', text: `2` },
        { id: 'C', text: `3` },
        { id: 'D', text: `4` }
      ],
      correctAnswer: 'A',
      hint: `Pressure is unchanged, so use V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub>. Notice that the absolute temperature is halved.`,
      solution: {
        ask: `Find the new volume of a balloon when its temperature falls from 300 K to 150 K.`,
        given: `V<sub>1</sub> = 2 L; T<sub>1</sub> = 300 K; T<sub>2</sub> = 150 K; constant pressure.`,
        concept: `Charles’s law.`,
        rule: `V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub>`,
        why: `The amount of gas and the pressure are constant, so volume is directly proportional to absolute temperature.`,
        steps: [
          `V<sub>2</sub> = V<sub>1</sub> × (T<sub>2</sub>/T<sub>1</sub>)`,
          `V<sub>2</sub> = 2 L × (150 K / 300 K)`,
          `V<sub>2</sub> = 2 × 0.5 = <strong>1 L</strong>.`
        ],
        final: `The volume becomes 1 L. <strong>Answer: A</strong>.`,
        others: `B leaves the volume unchanged despite the temperature halving. C and D increase the volume even though the gas is cooled.`
      }
    },
    {
      id: '4.32', part: 4, number: '4.32', topic: 'Gas laws',
      question: `A gas with volume of 1L at temperature of 100K, what is the temperature required to decrease the volume to 0.5L`,
      choices: [
        { id: 'A', text: `50K` },
        { id: 'B', text: `100K` },
        { id: 'C', text: `150K` },
        { id: 'D', text: `200K` }
      ],
      correctAnswer: 'A',
      hint: `Use Charles’s law: the volume ratio equals the absolute-temperature ratio (V<sub>2</sub>/V<sub>1</sub> = T<sub>2</sub>/T<sub>1</sub>).`,
      solution: {
        ask: `Find the temperature at which 1 L of gas at 100 K shrinks to 0.5 L.`,
        given: `V<sub>1</sub> = 1 L; T<sub>1</sub> = 100 K; V<sub>2</sub> = 0.5 L; constant pressure.`,
        concept: `Charles’s law.`,
        rule: `T<sub>2</sub> = T<sub>1</sub> × (V<sub>2</sub>/V<sub>1</sub>)`,
        why: `At constant pressure, halving the absolute temperature halves the volume.`,
        steps: [
          `T<sub>2</sub> = 100 K × (0.5 L / 1 L)`,
          `T<sub>2</sub> = <strong>50 K</strong>`
        ],
        final: `The required temperature is 50 K. <strong>Answer: A</strong>.`,
        others: `B keeps the volume at 1 L. C and D raise the temperature, which would expand the gas rather than shrink it.`
      }
    },
    {
      id: '4.33', part: 4, number: '4.33', topic: 'Gas laws',
      question: `3L of a gas at 300K, what would be the temperature when its volume becomes 2L?`,
      choices: [
        { id: 'A', text: `200K` },
        { id: 'B', text: `300K` },
        { id: 'C', text: `450K` },
        { id: 'D', text: `600K` }
      ],
      correctAnswer: 'A',
      hint: `Use V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub> and solve for T<sub>2</sub>.`,
      solution: {
        ask: `Find the temperature at which 3 L of gas at 300 K occupies 2 L.`,
        given: `V<sub>1</sub> = 3 L; T<sub>1</sub> = 300 K; V<sub>2</sub> = 2 L; constant pressure.`,
        concept: `Charles’s law.`,
        rule: `T<sub>2</sub> = T<sub>1</sub> × (V<sub>2</sub>/V<sub>1</sub>)`,
        why: `Volume and absolute temperature are directly proportional at constant pressure.`,
        steps: [
          `T<sub>2</sub> = 300 K × (2 L / 3 L)`,
          `T<sub>2</sub> = <strong>200 K</strong>`
        ],
        final: `The new temperature is 200 K. <strong>Answer: A</strong>.`,
        others: `B leaves T unchanged even though V decreases. C and D raise T, which would make the volume increase beyond 3 L, not fall to 2 L.`
      }
    },
    {
      id: '4.34', part: 4, number: '4.34', topic: 'Gas laws',
      question: `Absolute zero equals ... in Celsius scale`,
      choices: [
        { id: 'A', text: `-273°C` },
        { id: 'B', text: `-32°C` },
        { id: 'C', text: `212°C` },
        { id: 'D', text: `373°C` }
      ],
      correctAnswer: 'A',
      hint: `Absolute zero is 0 K. Convert 0 K to Celsius using T<sub>C</sub> = T<sub>K</sub> − 273.`,
      solution: {
        ask: `Express absolute zero on the Celsius scale.`,
        given: `Absolute zero = 0 K.`,
        concept: `Absolute temperature.`,
        rule: `T<sub>C</sub> = T<sub>K</sub> − 273`,
        why: `Absolute zero is the lowest possible temperature, where the system is at its lowest energy.`,
        steps: [
          `T<sub>C</sub> = 0 − 273 = <strong>−273°C</strong>.`
        ],
        final: `Absolute zero equals −273°C. <strong>Answer: A</strong>.`,
        others: `B (−32°C) is near the freezing point of brine; C (212°C) is the boiling point of water in Fahrenheit, not Celsius; D (373°C) is 646 K.`
      }
    },
    {
      id: '4.35', part: 4, number: '4.35', topic: 'Gas laws',
      question: `A car tire with 5atm pressure at 200K, what would be the pressure at 300K`,
      choices: [
        { id: 'A', text: `0.3` },
        { id: 'B', text: `1.5` },
        { id: 'C', text: `3.33` },
        { id: 'D', text: `7.5` }
      ],
      correctAnswer: 'D',
      hint: `The tire volume is effectively constant, so use Gay-Lussac’s law: P<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>/T<sub>2</sub>.`,
      solution: {
        ask: `Find the pressure of a car tire at 300 K if it is 5 atm at 200 K.`,
        given: `P<sub>1</sub> = 5 atm; T<sub>1</sub> = 200 K; T<sub>2</sub> = 300 K; constant volume.`,
        concept: `Gay-Lussac’s law (pressure–temperature law).`,
        rule: `P<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>/T<sub>2</sub> at constant V`,
        why: `The tire’s volume stays nearly fixed, so pressure is directly proportional to absolute temperature.`,
        steps: [
          `P<sub>2</sub> = P<sub>1</sub> × (T<sub>2</sub>/T<sub>1</sub>)`,
          `P<sub>2</sub> = 5 atm × (300 K / 200 K)`,
          `P<sub>2</sub> = 5 × 1.5 = <strong>7.5 atm</strong>.`
        ],
        final: `The pressure would be 7.5 atm. <strong>Answer: D</strong>.`,
        others: `C (3.33 atm) multiplies by 200/300 instead of 300/200. B (1.5 atm) is the temperature ratio, not the pressure. A (0.3) comes from dividing 300 by 200 and then misplacing the decimal.`
      }
    },
    {
      id: '4.36', part: 4, number: '4.36', topic: 'Gas laws',
      question: `A car tire with 1.5atm pressure at 300K, what would be the pressure at 400K`,
      choices: [
        { id: 'A', text: `1.5` },
        { id: 'B', text: `2` },
        { id: 'C', text: `2.5` },
        { id: 'D', text: `3` }
      ],
      correctAnswer: 'B',
      hint: `Use P<sub>2</sub> = P<sub>1</sub>T<sub>2</sub>/T<sub>1</sub> for a rigid container.`,
      solution: {
        ask: `Find the pressure at 400 K if the tire reads 1.5 atm at 300 K.`,
        given: `P<sub>1</sub> = 1.5 atm; T<sub>1</sub> = 300 K; T<sub>2</sub> = 400 K.`,
        concept: `Gay-Lussac’s law.`,
        rule: `P<sub>2</sub> = P<sub>1</sub>T<sub>2</sub>/T<sub>1</sub>`,
        why: `At constant volume, absolute temperature and pressure increase together.`,
        steps: [
          `P<sub>2</sub> = 1.5 atm × (400 K / 300 K)`,
          `P<sub>2</sub> = 1.5 × 4/3 = <strong>2 atm</strong>.`
        ],
        final: `The new pressure is 2 atm. <strong>Answer: B</strong>.`,
        others: `A (1.5) ignores the temperature change. C (2.5) and D (3) would require a larger temperature ratio than 400/300.`
      }
    },
    {
      id: '4.37', part: 4, number: '4.37', topic: 'Gas laws',
      question: `Using pressure cookers is an application of ...`,
      choices: [
        { id: 'A', text: `Charl` },
        { id: 'B', text: `Boyle` },
        { id: 'C', text: `Gay Lussac` },
        { id: 'D', text: `Dalton` }
      ],
      correctAnswer: 'C',
      hint: `A pressure cooker traps steam in a fixed volume while the temperature rises. Which law links pressure and temperature at constant volume?`,
      solution: {
        ask: `Identify the gas law applied by a pressure cooker.`,
        given: `A sealed cooker has a nearly constant volume; heating raises both T and P.`,
        concept: `Gay-Lussac’s law in everyday life.`,
        rule: `P ∝ T at constant V (P<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>/T<sub>2</sub>)`,
        why: `A pressure cooker is a closed, fixed-volume container; added heat raises the temperature and therefore the pressure of the trapped steam.`,
        steps: [
          `Volume is constant and temperature increases.`,
          `Pressure must increase in direct proportion to absolute temperature.`,
          `This is <strong>Gay-Lussac’s law</strong>.`
        ],
        final: `Gay-Lussac’s law. <strong>Answer: C</strong>.`,
        others: `Charles’s law needs constant pressure; Boyle’s law needs constant temperature; Dalton’s law concerns partial pressures in a mixture, not the cooker’s pressure rise.`
      }
    },
    {
      id: '4.38', part: 4, number: '4.38', topic: 'Gas laws',
      question: `Pressure of a gas is directly proportional to its temperature at constant volume`,
      choices: [
        { id: 'A', text: `Charl's law` },
        { id: 'B', text: `General gas law` },
        { id: 'C', text: `Boyle's law` },
        { id: 'D', text: `Gay Lussac law` }
      ],
      correctAnswer: 'D',
      hint: `Which law keeps volume fixed and links pressure with absolute temperature?`,
      solution: {
        ask: `Name the law described by P ∝ T at constant V.`,
        given: `Pressure is directly proportional to temperature at constant volume.`,
        concept: `Gay-Lussac’s law.`,
        rule: `P<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>/T<sub>2</sub> at constant V`,
        why: `This is the definition of Gay-Lussac’s pressure–temperature law.`,
        steps: [
          `Constant V, P ∝ T (T in K).`,
          `That is <strong>Gay-Lussac’s law</strong>.`
        ],
        final: `Gay-Lussac’s law. <strong>Answer: D</strong>.`,
        others: `A (Charles’s law) links V and T at constant P. C (Boyle’s law) links P and V at constant T. B (combined/general gas law) involves P, V, and T changing together.`
      }
    },
    {
      id: '4.39', part: 4, number: '4.39', topic: 'Gas laws',
      question: `Which graph represents Gay Lussac law`,
      choices: [
        { id: 'A', text: `Graph A` },
        { id: 'B', text: `Graph B` },
        { id: 'C', text: `Graph C` },
        { id: 'D', text: `Graph D` }
      ],
      correctAnswer: 'B',
      hint: `Gay-Lussac’s law relates pressure and absolute temperature at constant volume: P ∝ T. Look for the straight line through the origin with P on the vertical axis and T on the horizontal axis.`,
      figure: { src: 'assets/images/q4-39-options.png', alt: 'Four graph options. A: V against T, straight rising line. B: P against T, straight rising line. C: V against P, downward curve. D: T against V, falling straight line.', caption: 'Graph options for Question 4.39 (from the source PDF).' },
      solution: {
        ask: `Select the graph of pressure versus temperature that represents Gay-Lussac’s law.`,
        given: `Graphs A–D involving V, P, and T; Gay-Lussac’s law applies at constant volume.`,
        concept: `Graphical form of Gay-Lussac’s law.`,
        rule: `At constant V, P = kT, so a P-versus-T plot is a straight line through the origin.`,
        why: `Only the graph with P on the vertical axis and T on the horizontal axis, rising linearly from the origin, shows direct proportionality of P and T.`,
        steps: [
          `A plots V against T (Charles’s law graph, not Gay-Lussac).`,
          `B plots P against T as a direct straight line through the origin → <strong>Gay-Lussac’s law</strong>.`,
          `C plots V against P as a curve (Boyle’s law graph).`,
          `D plots T against V with a negative slope — not a direct proportion.`
        ],
        final: `Graph B. <strong>Answer: B</strong>.`,
        others: `A and C have the wrong variables for Gay-Lussac’s law. D shows T decreasing as V increases, which contradicts the variables and direction of the law.`
      }
    },
    {
      id: '4.40', part: 4, number: '4.40', topic: 'Gas laws',
      question: `Sample of Oxygen gas, its volume is 5L, pressure is 1atm, and temperature is 500K, what will be the volume at 100atm and 1000K?`,
      choices: [
        { id: 'A', text: `0.1L` },
        { id: 'B', text: `0.5L` },
        { id: 'C', text: `0.01L` },
        { id: 'D', text: `0.05L` }
      ],
      correctAnswer: 'A',
      hint: `P, V, and T all change, so use the combined gas law: P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>.`,
      solution: {
        ask: `Find the final volume after both pressure and temperature change.`,
        given: `V<sub>1</sub> = 5 L; P<sub>1</sub> = 1 atm; T<sub>1</sub> = 500 K; P<sub>2</sub> = 100 atm; T<sub>2</sub> = 1000 K.`,
        concept: `Combined gas law.`,
        rule: `P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>`,
        why: `The amount of gas is fixed, but pressure, volume, and temperature all change, so both Boyle’s and Charles’s relationships are combined.`,
        steps: [
          `V<sub>2</sub> = (P<sub>1</sub>V<sub>1</sub>T<sub>2</sub>) ÷ (T<sub>1</sub>P<sub>2</sub>)`,
          `V<sub>2</sub> = (1 × 5 × 1000) ÷ (500 × 100)`,
          `V<sub>2</sub> = 5000 ÷ 50,000 = <strong>0.1 L</strong>.`
        ],
        final: `The final volume is 0.1 L. <strong>Answer: A</strong>.`,
        others: `C (0.01 L) is 10 times too small, as if pressure increased 1000-fold or temperature were not converted properly. B (0.5 L) ignores the temperature doubling. D (0.05 L) misses the temperature factor of 2.`
      }
    }
  ]);
})();
