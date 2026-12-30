/* Part 5 — Reaction Rate and Chemical Equilibrium: Try It quiz (printed numbers 5.1–5.10, source page 395). */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;
  const mixed = 'Try It mixed review';

  add([
    {
      id: '5.t1', part: 5, set: 'try', number: '5.1', topic: mixed,
      question: `At chemical equilibrium, the rate of forward and reverse reactions .....`,
      choices: [
        { id: 'A', text: `Zero` },
        { id: 'B', text: `Equal` },
        { id: 'C', text: `Different` },
        { id: 'D', text: `More than 1` }
      ],
      correctAnswer: 'B',
      hint: `Equilibrium is dynamic: both reactions continue, but the amounts stop changing. What must be true about their rates?`,
      solution: {
        ask: `Compare the forward and reverse reaction rates at equilibrium.`,
        given: `Definition of chemical equilibrium.`,
        concept: `Dynamic equilibrium.`,
        rule: `At equilibrium, rate<sub>forward</sub> = rate<sub>reverse</sub>.`,
        why: `Equal rates mean products form as fast as they are consumed, so concentrations remain constant.`,
        steps: [
          `Forward rate equals reverse rate at equilibrium; the rates are not zero.`
        ],
        final: `Equal. <strong>Answer: B</strong>.`,
        others: `A (zero) would mean the reaction has stopped — equilibrium is dynamic. C contradicts the definition. D confuses “rate” with a numerical value of 1; rates have units and are positive.`
      }
    },
    {
      id: '5.t2', part: 5, set: 'try', number: '5.2', topic: mixed,
      question: `PCl<sub>5</sub> ⇌ PCl<sub>3</sub> + Cl<sub>2</sub> + heat . what happens when temperature increases?`,
      choices: [
        { id: 'A', text: `[PCl<sub>5</sub>] increases` },
        { id: 'B', text: `[Cl<sub>2</sub>] increases` },
        { id: 'C', text: `[PCl<sub>3</sub>] increases` },
        { id: 'D', text: `K<sub>eq</sub> increases` }
      ],
      correctAnswer: 'A',
      hint: `Heat is written on the product side, so the forward reaction is exothermic. Adding heat pushes the equilibrium in the reverse direction.`,
      solution: {
        ask: `Predict the effect of increasing temperature on PCl<sub>5</sub> ⇌ PCl<sub>3</sub> + Cl<sub>2</sub> + heat.`,
        given: `Heat is a product (forward reaction exothermic).`,
        concept: `Le Chatelier’s principle: temperature.`,
        rule: `Increasing T shifts an exothermic equilibrium toward reactants (left).`,
        why: `The reverse reaction absorbs the added heat, converting PCl<sub>3</sub> and Cl<sub>2</sub> back into PCl<sub>5</sub>.`,
        steps: [
          `Heat on the right → heating shifts equilibrium left.`,
          `PCl<sub>5</sub> increases; PCl<sub>3</sub> and Cl<sub>2</sub> decrease.`,
          `For an exothermic reaction, K<sub>eq</sub> decreases as T rises.`
        ],
        final: `[PCl<sub>5</sub>] increases. <strong>Answer: A</strong>.`,
        others: `B and C would happen on cooling (shift right). D is wrong: heating decreases K<sub>eq</sub> for an exothermic forward reaction.`
      }
    },
    {
      id: '5.t3', part: 5, set: 'try', number: '5.3', topic: mixed,
      question: `Which doesn't belong to Collision Theory`,
      choices: [
        { id: 'A', text: `Collision must be in correct direction` },
        { id: 'B', text: `Collision energy is enough` },
        { id: 'C', text: `Temperature is constant` },
        { id: 'D', text: `Reactants must collide` }
      ],
      correctAnswer: 'C',
      hint: `Collision theory specifies three conditions for an effective collision. Which option is a condition about the surroundings, not about the collision itself?`,
      solution: {
        ask: `Identify the statement that is not part of collision theory.`,
        given: `Statements A–D.`,
        concept: `Collision theory.`,
        rule: `Effective collisions require collision, correct orientation, and sufficient energy.`,
        why: `A reaction can occur while the temperature changes; constant temperature is not a requirement for a collision to be effective.`,
        steps: [
          `A, B, and D describe the three collision requirements.`,
          `C (constant temperature) is not one of them.`
        ],
        final: `Temperature is constant. <strong>Answer: C</strong>.`,
        others: `A, B, and D are all conditions of collision theory: particles must collide, in the right orientation, with enough energy.`
      }
    },
    {
      id: '5.t4', part: 5, set: 'try', number: '5.4', topic: mixed,
      question: `What is (X)`,
      choices: [
        { id: 'A', text: `Products` },
        { id: 'B', text: `Reactants` },
        { id: 'C', text: `Activated Complex` },
        { id: 'D', text: `Activation energy` }
      ],
      correctAnswer: 'C',
      hint: `X marks the highest-energy point on the curve — the short-lived arrangement at the top of the energy barrier.`,
      figure: { src: 'assets/images/q5-ti4-diagram.png', alt: 'Energy profile curve: starts at a reactant level, rises to a peak marked X, then falls to a lower product level. Axes: Energy and Rx Progress.', caption: 'Energy profile for Try It 5.4 (from the source PDF).' },
      solution: {
        ask: `Identify the species/state marked X at the peak of the energy profile.`,
        given: `Energy diagram with a peak labelled X between reactants and products.`,
        concept: `Activated complex / transition state.`,
        rule: `The maximum-energy point on a reaction profile is the activated complex.`,
        why: `At the peak, old bonds are partially broken and new bonds partially formed; the arrangement is unstable.`,
        steps: [
          `The reactants start at a lower energy on the left.`,
          `The curve peaks at X.`,
          `The products finish at a lower energy on the right.`,
          `X, at the peak, is the <strong>activated complex</strong>.`
        ],
        final: `Activated Complex. <strong>Answer: C</strong>.`,
        others: `A (products) is the final lower plateau on the right. B (reactants) is the initial level on the left. D (activation energy) is an energy difference (vertical height), not the peak state itself.`
      }
    },
    {
      id: '5.t5', part: 5, set: 'try', number: '5.5', topic: mixed,
      question: `In exothermic reaction H<sub>products</sub> ......H<sub>reactants</sub>`,
      choices: [
        { id: 'A', text: `Higher` },
        { id: 'B', text: `Lower` },
        { id: 'C', text: `Equal` },
        { id: 'D', text: `Equal or higher` }
      ],
      correctAnswer: 'B',
      hint: `Exothermic means heat leaves the system. Compare the enthalpy (heat content) of products and reactants.`,
      solution: {
        ask: `Compare the enthalpy of products and reactants in an exothermic reaction.`,
        given: `Exothermic reaction.`,
        concept: `Enthalpy change.`,
        rule: `ΔH = H<sub>products</sub> − H<sub>reactants</sub>; exothermic means ΔH < 0.`,
        why: `Negative ΔH requires H<sub>products</sub> < H<sub>reactants</sub>.`,
        steps: [
          `Exothermic → ΔH negative.`,
          `H<sub>products</sub> − H<sub>reactants</sub> < 0`,
          `Therefore H<sub>products</sub> is <strong>lower</strong> than H<sub>reactants</sub>.`
        ],
        final: `Lower. <strong>Answer: B</strong>.`,
        others: `A and D describe endothermic cases where products have more enthalpy. C would mean ΔH = 0 (no net heat released or absorbed).`
      }
    },
    {
      id: '5.t6', part: 5, set: 'try', number: '5.6', topic: mixed,
      question: `What is the released heat of condensation of 2.3 mol of ammonia ΔH<sub>cond</sub> = -24 KJ`,
      choices: [
        { id: 'A', text: `-55.2 KJ` },
        { id: 'B', text: `-102 KJ` },
        { id: 'C', text: `-43.5 KJ` },
        { id: 'D', text: `-10.12 KJ` }
      ],
      correctAnswer: 'A',
      hint: `Scale the molar enthalpy by the number of moles: q = n × ΔH<sub>cond</sub>.`,
      solution: {
        ask: `Find the enthalpy change for condensation of 2.3 mol NH<sub>3</sub>.`,
        given: `n = 2.3 mol; ΔH<sub>cond</sub> = −24 kJ/mol.`,
        concept: `Molar enthalpy of condensation.`,
        rule: `q = n × ΔH`,
        why: `ΔH<sub>cond</sub> is given per mole, so multiply by 2.3 mol.`,
        steps: [
          `q = 2.3 mol × (−24 kJ/mol)`,
          `q = <strong>−55.2 kJ</strong>`
        ],
        final: `−55.2 KJ. <strong>Answer: A</strong>.`,
        others: `B, C, and D do not equal 2.3 × 24. D is much too small; C and B use the wrong multiplication.`
      }
    },
    {
      id: '5.t7', part: 5, set: 'try', number: '5.7', topic: mixed,
      question: `Calculate the rate of H<sub>2(g)</sub> + Cl<sub>2(g)</sub> → 2HCl<sub>(g)</sub> if the concentration of H<sub>2</sub> was 0.9 mol/L and became 0.3 mol/L after 3s`,
      choices: [
        { id: 'A', text: `0.1` },
        { id: 'B', text: `0.2` },
        { id: 'C', text: `0.3` },
        { id: 'D', text: `0.4` }
      ],
      correctAnswer: 'B',
      hint: `Rate for a reactant = −(final concentration − initial concentration) ÷ time.`,
      solution: {
        ask: `Calculate the average rate from the change in [H<sub>2</sub>].`,
        given: `[H<sub>2</sub>]<sub>i</sub> = 0.9 mol/L; [H<sub>2</sub>]<sub>f</sub> = 0.3 mol/L; Δt = 3 s.`,
        concept: `Average reaction rate.`,
        rule: `Rate = −Δ[H<sub>2</sub>]/Δt`,
        why: `H<sub>2</sub> is consumed, so its concentration decreases; the minus sign makes the rate positive.`,
        steps: [
          `Δ[H<sub>2</sub>] = 0.3 − 0.9 = −0.6 mol/L`,
          `Rate = −(−0.6) ÷ 3 = 0.6 ÷ 3 = <strong>0.2 mol/L·s</strong>`
        ],
        final: `0.2. <strong>Answer: B</strong>.`,
        others: `A (0.1) would use a 0.3 mol/L change; C (0.3) mistakes the final concentration for the rate; D (0.4) does not match 0.6 ÷ 3.`
      }
    },
    {
      id: '5.t8', part: 5, set: 'try', number: '5.8', topic: mixed,
      question: `The rate law is R = [A][B]<sup>3</sup>. What is the reaction order`,
      choices: [
        { id: 'A', text: `First` },
        { id: 'B', text: `Second` },
        { id: 'C', text: `Third` },
        { id: 'D', text: `Fourth` }
      ],
      correctAnswer: 'D',
      hint: `Add the exponents: [A] has an implied 1 and [B] has 3.`,
      solution: {
        ask: `Find the overall reaction order for R = k[A][B]<sup>3</sup>.`,
        given: `Rate law R = k[A][B]<sup>3</sup>.`,
        concept: `Overall reaction order.`,
        rule: `Overall order = sum of exponents in the rate law.`,
        why: `The rate depends on [A] to the first power and [B] to the third power.`,
        steps: [
          `Exponent of A = 1.`,
          `Exponent of B = 3.`,
          `Overall order = 1 + 3 = <strong>4</strong>.`
        ],
        final: `Fourth order. <strong>Answer: D</strong>.`,
        others: `A, B, and C ignore one or both exponents. The overall order is 4, not 3, because [A] also contributes an exponent of 1.`
      }
    },
    {
      id: '5.t9', part: 5, set: 'try', number: '5.9', topic: mixed,
      question: `For the reaction H<sub>2(g)</sub> + I<sub>2(g)</sub> ⇌ 2HI<sub>(g)</sub> Calculate the equilibrium constant if<br>[HI] = 6M, [H<sub>2</sub>] = 2M , [I<sub>2</sub>] = 3M`,
      choices: [
        { id: 'A', text: `5` },
        { id: 'B', text: `6` },
        { id: 'C', text: `7` },
        { id: 'D', text: `8` }
      ],
      correctAnswer: 'B',
      hint: `K<sub>eq</sub> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]); remember to square 6.`,
      solution: {
        ask: `Calculate K<sub>eq</sub> for H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI.`,
        given: `[HI] = 6 M; [H<sub>2</sub>] = 2 M; [I<sub>2</sub>] = 3 M.`,
        concept: `Equilibrium constant calculation.`,
        rule: `K<sub>eq</sub> = [HI]<sup>2</sup> / ([H<sub>2</sub>][I<sub>2</sub>])`,
        why: `The coefficient 2 of HI makes its concentration squared.`,
        steps: [
          `K<sub>eq</sub> = (6)<sup>2</sup> ÷ (2 × 3)`,
          `K<sub>eq</sub> = 36 ÷ 6`,
          `K<sub>eq</sub> = <strong>6</strong>`
        ],
        final: `K<sub>eq</sub> = 6. <strong>Answer: B</strong>.`,
        others: `A (5) would need 36/7.2 or a different ratio. C (7) and D (8) do not equal 36 ÷ 6. Forgetting to square [HI] would give 6 ÷ 6 = 1, which is not an option.`
      }
    },
    {
      id: '5.t10', part: 5, set: 'try', number: '5.10', topic: mixed,
      question: `In the reaction CO<sub>(g)</sub> + 3H<sub>2(g)</sub> ⇌ CH<sub>4(g)</sub> + H<sub>2</sub>O<sub>(g)</sub> when pressure decreases, equilibrium ....`,
      choices: [
        { id: 'A', text: `Not affected` },
        { id: 'B', text: `Shifts to lower number of moles` },
        { id: 'C', text: `Shifts to products` },
        { id: 'D', text: `Shifts to reactants` }
      ],
      correctAnswer: 'D',
      hint: `Count gas moles: left = 1 + 3 = 4; right = 1 + 1 = 2. Lowering pressure favors the side with more gas moles.`,
      solution: {
        ask: `Predict the shift when pressure decreases for CO(g) + 3H<sub>2</sub>(g) ⇌ CH<sub>4</sub>(g) + H<sub>2</sub>O(g).`,
        given: `Gas moles: reactants = 4; products = 2.`,
        concept: `Le Chatelier’s principle: pressure/volume.`,
        rule: `Decreasing pressure shifts equilibrium toward the side with more moles of gas.`,
        why: `The system responds to lower pressure by producing more gas particles (higher mole count).`,
        steps: [
          `Reactants side: 1 + 3 = 4 mol gas.`,
          `Products side: 1 + 1 = 2 mol gas.`,
          `Decrease pressure → shift toward more gas moles → left (reactants).`
        ],
        final: `Shifts to reactants. <strong>Answer: D</strong>.`,
        others: `C (products) would occur if pressure were increased. B says “lower number of moles”, which is the response to higher pressure, not lower. A is wrong because the two sides have different gas mole counts.`
      }
    }
  ]);
})();
