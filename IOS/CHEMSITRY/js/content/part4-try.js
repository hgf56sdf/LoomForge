/* Part 4 — Chemical Calculations: Try It quiz (printed numbers 4.1–4.10, source page 389). */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;
  const mixed = 'Try It mixed review';

  add([
    {
      id: '4.t1', part: 4, set: 'try', number: '4.1', topic: mixed,
      question: `Number of moles of Fe in 6 mol of Fe<sub>2</sub>O<sub>3</sub>`,
      choices: [
        { id: 'A', text: `2` },
        { id: 'B', text: `6` },
        { id: 'C', text: `12` },
        { id: 'D', text: `36` }
      ],
      correctAnswer: 'C',
      hint: `Look at the subscript of Fe in the formula. How many moles of Fe atoms are in each mole of Fe<sub>2</sub>O<sub>3</sub>?`,
      solution: {
        ask: `Find the moles of Fe atoms present in 6 mol of Fe<sub>2</sub>O<sub>3</sub>.`,
        given: `6 mol Fe<sub>2</sub>O<sub>3</sub>.`,
        concept: `Moles of atoms in a formula unit.`,
        rule: `1 mol Fe<sub>2</sub>O<sub>3</sub> contains 2 mol Fe atoms.`,
        why: `The subscript 2 after Fe shows two iron atoms per formula unit.`,
        steps: [
          `Moles Fe = moles Fe<sub>2</sub>O<sub>3</sub> × 2`,
          `Moles Fe = 6 × 2 = <strong>12 mol</strong>`
        ],
        final: `12 mol of Fe. <strong>Answer: C</strong>.`,
        others: `A (2) is the Fe count in only 1 mol. B (6) forgets the subscript 2. D (36) multiplies by 6 again unnecessarily.`
      }
    },
    {
      id: '4.t2', part: 4, set: 'try', number: '4.2', topic: mixed,
      question: `What is the mass of CO<sub>2</sub> in a ballon its volume 5.6 L at STP, C=12, O=16`,
      choices: [
        { id: 'A', text: `35g` },
        { id: 'B', text: `11g` },
        { id: 'C', text: `44g` },
        { id: 'D', text: `3g` }
      ],
      correctAnswer: 'B',
      hint: `At STP, 22.4 L is 1 mol of gas. Find the moles in 5.6 L, then multiply by the molar mass of CO<sub>2</sub>.`,
      solution: {
        ask: `Find the mass of CO<sub>2</sub> occupying 5.6 L at STP.`,
        given: `V = 5.6 L at STP; C = 12, O = 16 g/mol.`,
        concept: `Molar volume at STP and mass–mole conversion.`,
        rule: `1 mol gas at STP = 22.4 L; mass = moles × molar mass.`,
        why: `STP fixes the molar volume, so volume can be converted to moles and then to mass.`,
        steps: [
          `Moles CO<sub>2</sub> = 5.6 L ÷ 22.4 L/mol = 0.25 mol.`,
          `Molar mass CO<sub>2</sub> = 12 + 2(16) = 44 g/mol.`,
          `Mass = 0.25 mol × 44 g/mol = <strong>11 g</strong>.`
        ],
        final: `11 g of CO<sub>2</sub>. <strong>Answer: B</strong>.`,
        others: `C (44 g) is the mass of 1 mol (22.4 L). A (35 g) does not correspond to 0.25 mol CO<sub>2</sub>. D (3 g) is far too small.`
      }
    },
    {
      id: '4.t3', part: 4, set: 'try', number: '4.3', topic: mixed,
      question: `The volume of ideal gas particles`,
      choices: [
        { id: 'A', text: `Virtually non-existent` },
        { id: 'B', text: `Small` },
        { id: 'C', text: `Intermediate` },
        { id: 'D', text: `large` }
      ],
      correctAnswer: 'A',
      hint: `One assumption of the ideal gas model is that particles themselves take up no meaningful fraction of the container volume.`,
      solution: {
        ask: `What does the ideal gas model assume about the volume of the particles themselves?`,
        given: `Ideal gas assumptions.`,
        concept: `Kinetic molecular theory / ideal gas model.`,
        rule: `Ideal gas particles are treated as having negligible (virtually zero) volume; most of the volume is empty space.`,
        why: `The ideal gas law works because particle volume and intermolecular attractions are assumed negligible.`,
        steps: [
          `In the ideal gas model, particle volume is assumed negligible — virtually non-existent relative to the container volume.`
        ],
        final: `Virtually non-existent. <strong>Answer: A</strong>.`,
        others: `B, C, and D imply a measurable particle volume. Real gas molecules do have some volume, but an ideal gas is defined by the assumption that it is negligible.`
      }
    },
    {
      id: '4.t4', part: 4, set: 'try', number: '4.4', topic: mixed,
      question: `Sodium has a mass of 92g , how many moles of water to react with (Na=23)<br>2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>`,
      choices: [
        { id: 'A', text: `2mol` },
        { id: 'B', text: `4mol` },
        { id: 'C', text: `6mol` },
        { id: 'D', text: `8mol` }
      ],
      correctAnswer: 'B',
      hint: `First convert 92 g Na to moles. Then use the 2 : 2 (that is, 1 : 1) mole ratio between Na and H<sub>2</sub>O.`,
      solution: {
        ask: `Find the moles of water that react with 92 g of sodium.`,
        given: `2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>; mass Na = 92 g; Na = 23 g/mol.`,
        concept: `Stoichiometry with moles.`,
        rule: `n = m ÷ MM; mole ratio Na : H<sub>2</sub>O = 2 : 2 = 1 : 1.`,
        why: `The balanced equation shows equal moles of Na and H<sub>2</sub>O react.`,
        steps: [
          `Moles Na = 92 g ÷ 23 g/mol = 4 mol.`,
          `From 2Na : 2H<sub>2</sub>O = 1 : 1, moles H<sub>2</sub>O = 4 mol.`
        ],
        final: `4 mol of water. <strong>Answer: B</strong>.`,
        others: `A (2 mol) would react with only 46 g Na. C and D would require 138 g and 184 g Na respectively.`
      }
    },
    {
      id: '4.t5', part: 4, set: 'try', number: '4.5', topic: mixed,
      question: `The relation between gas temperature and its volume at constant pressure represented by`,
      choices: [
        { id: 'A', text: `Charl's law` },
        { id: 'B', text: `Boyl's law` },
        { id: 'C', text: `Lussac law` },
        { id: 'D', text: `Ideal gas law` }
      ],
      correctAnswer: 'A',
      hint: `At constant pressure, volume is directly proportional to absolute temperature.`,
      solution: {
        ask: `Identify the law relating gas volume and temperature at constant pressure.`,
        given: `Constant P; V and T relationship.`,
        concept: `Charles’s law.`,
        rule: `V/T = constant at constant P.`,
        why: `Charles’s law states that volume is directly proportional to absolute temperature when pressure is fixed.`,
        steps: [
          `V ∝ T at constant P → <strong>Charles’s law</strong> (spelled “Charl’s law” in the source).`
        ],
        final: `Charl’s law. <strong>Answer: A</strong>.`,
        others: `Boyle’s law relates P and V at constant T. Gay-Lussac’s law relates P and T at constant V. The ideal gas law includes all of P, V, n, and T, not just this constant-pressure relation.`
      }
    },
    {
      id: '4.t6', part: 4, set: 'try', number: '4.6', topic: mixed,
      question: `The molar mass of CH<sub>3</sub>COOH , C=12, H=1. O=16`,
      choices: [
        { id: 'A', text: `60` },
        { id: 'B', text: `90` },
        { id: 'C', text: `30` },
        { id: 'D', text: `10` }
      ],
      correctAnswer: 'A',
      hint: `Count the atoms in CH<sub>3</sub>COOH: 2 C, 4 H, and 2 O.`,
      solution: {
        ask: `Calculate the molar mass of acetic acid, CH<sub>3</sub>COOH.`,
        given: `C = 12, H = 1, O = 16 g/mol.`,
        concept: `Molar mass calculation.`,
        rule: `Molar mass = sum of atomic masses × atom counts.`,
        why: `CH<sub>3</sub>COOH contains 2 C, 4 H, and 2 O atoms.`,
        steps: [
          `C: 2 × 12 = 24`,
          `H: 4 × 1 = 4`,
          `O: 2 × 16 = 32`,
          `Total = 24 + 4 + 32 = <strong>60 g/mol</strong>`
        ],
        final: `60 g/mol. <strong>Answer: A</strong>.`,
        others: `C (30) is half the correct value, as if the formula were CH<sub>2</sub>O. B (90) and D (10) do not match the atom count.`
      }
    },
    {
      id: '4.t7', part: 4, set: 'try', number: '4.7', topic: mixed,
      question: `The number of molar ratios in<br>N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>`,
      choices: [
        { id: 'A', text: `3` },
        { id: 'B', text: `4` },
        { id: 'C', text: `6` },
        { id: 'D', text: `8` }
      ],
      correctAnswer: 'C',
      hint: `There are three substances; each pair can be written as a ratio in two directions (for example, N<sub>2</sub> : H<sub>2</sub> and H<sub>2</sub> : N<sub>2</sub>).`,
      sourceNote: `The printed key gives C (6), treating the two directions of each pair as separate ratios. Some textbooks count only the 3 unordered pairs; the source’s convention is kept here.`,
      solution: {
        ask: `Count the molar (stoichiometric) ratios available from N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>.`,
        given: `Balanced equation with coefficients 1, 3, 2.`,
        concept: `Stoichiometric mole ratios.`,
        rule: `For three substances, the number of pairings is <sub>3</sub>C<sub>2</sub> = 3 pairs; counting both directions gives 3 × 2 = 6 ratios.`,
        why: `Each pair can be used in two conversion directions: N<sub>2</sub>/H<sub>2</sub> or H<sub>2</sub>/N<sub>2</sub>, etc.`,
        steps: [
          `Pairs: N<sub>2</sub>–H<sub>2</sub>, N<sub>2</sub>–NH<sub>3</sub>, H<sub>2</sub>–NH<sub>3</sub> → 3 pairs.`,
          `Each pair gives two directional ratios: 3 × 2 = <strong>6</strong>.`,
          `Examples: 1/3, 3/1, 1/2, 2/1, 3/2, 2/3.`
        ],
        final: `6 directional molar ratios. <strong>Answer: C</strong> (source key).`,
        others: `A (3) counts only one direction per pair. B (4) and D (8) do not correspond to the three pairs treated in both directions.`
      }
    },
    {
      id: '4.t8', part: 4, set: 'try', number: '4.8', topic: mixed,
      question: `How many grams of iron produced when 0.5 mol of Fe<sub>2</sub>O<sub>3</sub> react with excess of CO as follows<br>Fe<sub>2</sub>O<sub>3</sub> + 3CO → 2Fe + 3CO<sub>2</sub> (Fe=56 g/mol)`,
      choices: [
        { id: 'A', text: `56` },
        { id: 'B', text: `28` },
        { id: 'C', text: `112` },
        { id: 'D', text: `115` }
      ],
      correctAnswer: 'A',
      hint: `Use the 1 : 2 ratio between Fe<sub>2</sub>O<sub>3</sub> and Fe, then multiply moles of Fe by 56 g/mol.`,
      solution: {
        ask: `Find the mass of iron produced from 0.5 mol Fe<sub>2</sub>O<sub>3</sub> and excess CO.`,
        given: `Fe<sub>2</sub>O<sub>3</sub> + 3CO → 2Fe + 3CO<sub>2</sub>; 0.5 mol Fe<sub>2</sub>O<sub>3</sub>; Fe = 56 g/mol; CO is in excess.`,
        concept: `Stoichiometry with excess reactant.`,
        rule: `Fe : Fe<sub>2</sub>O<sub>3</sub> mole ratio = 2 : 1; mass = moles × atomic mass.`,
        why: `Since CO is in excess, Fe<sub>2</sub>O<sub>3</sub> is the limiting reactant and controls the Fe produced.`,
        steps: [
          `Moles Fe = 0.5 mol Fe<sub>2</sub>O<sub>3</sub> × (2 mol Fe / 1 mol Fe<sub>2</sub>O<sub>3</sub>) = 1 mol Fe.`,
          `Mass Fe = 1 mol × 56 g/mol = <strong>56 g</strong>.`
        ],
        final: `56 g of iron. <strong>Answer: A</strong>.`,
        others: `B (28 g) is 0.5 mol Fe, forgetting the 2 : 1 ratio. C (112 g) is 2 mol Fe, which would come from 1 mol Fe<sub>2</sub>O<sub>3</sub>. D (115 g) does not follow from the stoichiometry.`
      }
    },
    {
      id: '4.t9', part: 4, set: 'try', number: '4.9', topic: mixed,
      question: `The percentage by volume of a solution contains 200 ml H<sub>2</sub>SO<sub>4</sub> in 1L is`,
      choices: [
        { id: 'A', text: `16.66%` },
        { id: 'B', text: `500%` },
        { id: 'C', text: `0.5%` },
        { id: 'D', text: `30%` }
      ],
      correctAnswer: 'A',
      hint: `Percent by volume = (volume of solute ÷ total volume of solution) × 100. Test which total volume gives one of the listed options.`,
      sourceNote: `Source key: A (16.66%). This assumes 200 mL H₂SO₄ is added to 1 L of water, making a total solution volume of 1200 mL. If “1 L” meant the total solution volume, the answer would be 20% — which is not among the choices.`,
      solution: {
        ask: `Find the percent by volume of 200 mL H<sub>2</sub>SO<sub>4</sub> in 1 L of water/solution.`,
        given: `Solute volume = 200 mL; 1 L = 1000 mL.`,
        concept: `Percent by volume.`,
        rule: `% volume = (volume of solute ÷ total volume of solution) × 100`,
        why: `Under the source key’s interpretation, 200 mL acid is mixed with 1000 mL water, giving 1200 mL of solution.`,
        steps: [
          `Total volume = 200 mL + 1000 mL = 1200 mL (source interpretation).`,
          `% volume = (200 ÷ 1200) × 100 = <strong>16.67%</strong> ≈ 16.66%.`,
          `Note: if 1 L were the total solution volume, the result would be (200 ÷ 1000) × 100 = 20%, which is not an option.`
        ],
        final: `16.66% under the source key’s interpretation. <strong>Answer: A</strong>.`,
        others: `B (500%) would require 5 times more solute than solution, which is impossible. C (0.5%) misplaces the decimal. D (30%) does not match 200/1200 or 200/1000.`
      }
    },
    {
      id: '4.t10', part: 4, set: 'try', number: '4.10', topic: mixed,
      question: `The volume of 500g of N<sub>2</sub> gas at STP is (N= 14)`,
      choices: [
        { id: 'A', text: `7000 L` },
        { id: 'B', text: `800 L` },
        { id: 'C', text: `500 L` },
        { id: 'D', text: `400 L` }
      ],
      correctAnswer: 'D',
      hint: `Convert 500 g N<sub>2</sub> to moles (N<sub>2</sub> = 28 g/mol), then multiply by 22.4 L/mol at STP.`,
      solution: {
        ask: `Find the volume of 500 g of nitrogen gas at STP.`,
        given: `mass N<sub>2</sub> = 500 g; N = 14 g/mol; STP molar volume = 22.4 L/mol.`,
        concept: `Mass → moles → gas volume at STP.`,
        rule: `Molar mass N<sub>2</sub> = 28 g/mol; V = n × 22.4 L/mol at STP.`,
        why: `N<sub>2</sub> is diatomic, so each mole weighs 2 × 14 = 28 g.`,
        steps: [
          `Moles N<sub>2</sub> = 500 g ÷ 28 g/mol ≈ 17.86 mol.`,
          `V = 17.86 mol × 22.4 L/mol ≈ <strong>400 L</strong>.`
        ],
        final: `400 L at STP. <strong>Answer: D</strong>.`,
        others: `C (500 L) simply repeats the mass value as litres. A (7000 L) and B (800 L) do not follow from 17.86 mol × 22.4 L/mol.`
      }
    }
  ]);
})();
