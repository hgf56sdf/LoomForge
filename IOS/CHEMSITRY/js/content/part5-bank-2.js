/* Part 5 — Reaction Rate and Chemical Equilibrium: Question Bank 5.27–5.52. */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;

  add([
    {
      id: '5.27', part: 5, number: '5.27', topic: 'Chemical equilibrium',
      question: `Which is correct for equilibrium?`,
      choices: [
        { id: 'A', text: `Static state` },
        { id: 'B', text: `Rates of reactants and products are different` },
        { id: 'C', text: `Reactants change to products` },
        { id: 'D', text: `Reactants and products concentrations fixed` }
      ],
      correctAnswer: 'D',
      hint: `Equilibrium is dynamic, not static. What stays constant macroscopically even though both reactions keep going?`,
      solution: {
        ask: `Choose the correct description of a system at chemical equilibrium.`,
        given: `Statements A–D.`,
        concept: `Dynamic equilibrium.`,
        rule: `At equilibrium: forward rate = reverse rate; concentrations of reactants and products remain constant.`,
        why: `Both reactions continue, but the amounts of each substance do not change with time.`,
        steps: [
          `A (“static”) is wrong because particles still react in both directions.`,
          `B is wrong because forward and reverse rates are equal.`,
          `C says reactants change to products (net change), which is not true once equilibrium is established.`,
          `D correctly states that reactant and product concentrations remain <strong>fixed</strong> at equilibrium.`
        ],
        final: `Reactants and products concentrations fixed. <strong>Answer: D</strong>.`,
        others: `A, B, and C each contradict a defining feature of dynamic equilibrium.`
      }
    },
    {
      id: '5.28', part: 5, number: '5.28', topic: 'Equilibrium constant',
      question: `When the reactants concentration is larger than the products concentrations, then ...`,
      choices: [
        { id: 'A', text: `K<sub>eq</sub> = 0` },
        { id: 'B', text: `K<sub>eq</sub> = 1` },
        { id: 'C', text: `K<sub>eq</sub> < 1` },
        { id: 'D', text: `K<sub>eq</sub> > 1` }
      ],
      correctAnswer: 'C',
      hint: `Look at K<sub>eq</sub> = [products] ÷ [reactants]. If the denominator is larger than the numerator, is the fraction less than or greater than 1?`,
      solution: {
        ask: `How does K<sub>eq</sub> compare with 1 when reactants outnumber products at equilibrium?`,
        given: `[reactants] > [products] at equilibrium.`,
        concept: `Meaning of the size of K<sub>eq</sub>.`,
        rule: `K<sub>eq</sub> = [products]<sup>coefficients</sup> / [reactants]<sup>coefficients</sup>`,
        why: `A larger denominator makes the equilibrium fraction smaller than 1.`,
        steps: [
          `Numerator (products) is smaller than denominator (reactants).`,
          `Therefore K<sub>eq</sub> < 1.`
        ],
        final: `K<sub>eq</sub> < 1. <strong>Answer: C</strong>.`,
        others: `K<sub>eq</sub> = 0 (A) would mean essentially no products. K<sub>eq</sub> = 1 (B) would mean comparable products/reactants. K<sub>eq</sub> > 1 (D) would mean products dominate.`
      }
    },
    {
      id: '5.29', part: 5, number: '5.29', topic: 'Equilibrium constant',
      question: `When K<sub>eq</sub> is a large value, then ...`,
      choices: [
        { id: 'A', text: `Rate of reverse is higher than forward` },
        { id: 'B', text: `Reactants conc. is higher than products conc.` },
        { id: 'C', text: `No reaction takes place` },
        { id: 'D', text: `Products conc. is higher than reactants conc.` }
      ],
      correctAnswer: 'D',
      hint: `K<sub>eq</sub> = [products]/[reactants] when the powers are equal. A large K<sub>eq</sub> means the numerator is large.`,
      solution: {
        ask: `What does a large K<sub>eq</sub> tell you about the equilibrium mixture?`,
        given: `K<sub>eq</sub> is large.`,
        concept: `Interpreting K<sub>eq</sub>.`,
        rule: `K<sub>eq</sub> = [products]<sup>powers</sup> / [reactants]<sup>powers</sup>; large K<sub>eq</sub> means equilibrium lies toward products.`,
        why: `A large value requires the product terms in the numerator to be large relative to the reactants.`,
        steps: [
          `Large numerator relative to denominator → products favored.`,
          `So product concentration at equilibrium is greater than reactant concentration (for a simple 1 : 1 expression).`
        ],
        final: `Products concentration is higher than reactants concentration. <strong>Answer: D</strong>.`,
        others: `A confuses K<sub>eq</sub> with reaction rates; at equilibrium forward and reverse rates are equal. B is the meaning of a small K<sub>eq</sub>. C is false: equilibrium is a dynamic balance, not “no reaction.”`
      }
    },
    {
      id: '5.30', part: 5, number: '5.30', topic: 'Equilibrium constant',
      question: `What is the equilibrium law for the reaction<br>2H<sub>2</sub>O<sub>2(g)</sub> ⇌ 2H<sub>2</sub>O<sub>(g)</sub> + O<sub>2(g)</sub> ?`,
      choices: [
        { id: 'A', text: `K<sub>eq</sub> = [O<sub>2</sub>]` },
        { id: 'B', text: `K<sub>eq</sub> = [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>]` },
        { id: 'C', text: `K<sub>eq</sub> = [O] / [H<sub>2</sub>O<sub>2</sub>]<sup>2</sup>` },
        { id: 'D', text: `K<sub>eq</sub> = [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>] / [H<sub>2</sub>O<sub>2</sub>]<sup>2</sup>` }
      ],
      correctAnswer: 'D',
      hint: `All species are gases. Put product concentrations (raised to their coefficients) in the numerator and reactant concentrations in the denominator.`,
      solution: {
        ask: `Write the equilibrium constant expression for 2H<sub>2</sub>O<sub>2</sub>(g) ⇌ 2H<sub>2</sub>O(g) + O<sub>2</sub>(g).`,
        given: `Balanced equation with all gases; coefficients 2, 2, 1.`,
        concept: `Writing equilibrium constant expressions.`,
        rule: `K<sub>eq</sub> = [products]<sup>stoichiometric coefficients</sup> ÷ [reactants]<sup>stoichiometric coefficients</sup>; include gases and aqueous species, omit solids/liquids.`,
        why: `Every species here is a gas, so all appear; coefficients become exponents.`,
        steps: [
          `Products: [H<sub>2</sub>O]<sup>2</sup> and [O<sub>2</sub>]<sup>1</sup> → numerator [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>].`,
          `Reactant: [H<sub>2</sub>O<sub>2</sub>]<sup>2</sup> → denominator.`,
          `Combine: K<sub>eq</sub> = [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>] / [H<sub>2</sub>O<sub>2</sub>]<sup>2</sup>.`
        ],
        final: `Option D. <strong>Answer: D</strong>.`,
        others: `A and B omit the reactant (or use only products), which would be true only if the reactant were a pure liquid/solid that is excluded. C is missing water and incorrectly uses [O]. Only D includes all gaseous species with the correct exponents.`
      }
    },
    {
      id: '5.31', part: 5, number: '5.31', topic: 'Equilibrium constant',
      question: `For the reaction H<sub>2(g)</sub> + I<sub>2(g)</sub> ⇌ 2HI<sub>(g)</sub> Calculate the equilibrium constant if<br>[HI] = 10M, [H<sub>2</sub>] = 5M, [I<sub>2</sub>] = 4M`,
      choices: [
        { id: 'A', text: `5` },
        { id: 'B', text: `6` },
        { id: 'C', text: `7` },
        { id: 'D', text: `8` }
      ],
      correctAnswer: 'A',
      hint: `Write K<sub>eq</sub> = [HI]<sup>2</sup> / ([H<sub>2</sub>][I<sub>2</sub>]) and substitute the three concentrations.`,
      solution: {
        ask: `Calculate K<sub>eq</sub> for H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI.`,
        given: `[HI] = 10 M; [H<sub>2</sub>] = 5 M; [I<sub>2</sub>] = 4 M.`,
        concept: `Equilibrium constant calculation.`,
        rule: `K<sub>eq</sub> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>])`,
        why: `HI has coefficient 2, so its concentration is squared; H<sub>2</sub> and I<sub>2</sub> each have coefficient 1.`,
        steps: [
          `K<sub>eq</sub> = (10)<sup>2</sup> ÷ (5 × 4)`,
          `K<sub>eq</sub> = 100 ÷ 20`,
          `K<sub>eq</sub> = <strong>5</strong>`
        ],
        final: `K<sub>eq</sub> = 5. <strong>Answer: A</strong>.`,
        others: `B (6) would result from dividing 100 by 16 or making an arithmetic error. C and D do not equal 100 ÷ 20. Remember that [HI] must be squared.`
      }
    },
    {
      id: '5.32', part: 5, number: '5.32', topic: 'Chemical equilibrium',
      question: `When reactants and products are in different phases, the reaction ...`,
      choices: [
        { id: 'A', text: `Homogeneous equilibrium` },
        { id: 'B', text: `Heterogeneous equilibrium` },
        { id: 'C', text: `Stops` },
        { id: 'D', text: `Complete` }
      ],
      correctAnswer: 'B',
      hint: `“Homo” means same; “hetero” means different. Which prefix matches substances in more than one phase?`,
      solution: {
        ask: `Name the equilibrium in which reactants and products are in different phases.`,
        given: `More than one phase present.`,
        concept: `Homogeneous vs heterogeneous equilibrium.`,
        rule: `Heterogeneous equilibrium: species are in more than one phase (e.g., solid and gas). Homogeneous: all in the same phase.`,
        why: `The prefix “hetero-” means different, matching different phases.`,
        steps: [
          `Different phases → <strong>heterogeneous equilibrium</strong>.`
        ],
        final: `Heterogeneous equilibrium. <strong>Answer: B</strong>.`,
        others: `A (homogeneous) requires all species in the same phase. C and D describe reaction progress, not the equilibrium classification.`
      }
    },
    {
      id: '5.33', part: 5, number: '5.33', topic: 'Equilibrium constant',
      question: `Equilibrium constant expression for<br>2H<sub>2</sub>O<sub>2(l)</sub> ⇌ 2H<sub>2</sub>O<sub>(g)</sub> + O<sub>2(g)</sub>`,
      choices: [
        { id: 'A', text: `K<sub>eq</sub> = [H<sub>2</sub>O][O<sub>2</sub>]` },
        { id: 'B', text: `K<sub>eq</sub> = [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>]` },
        { id: 'C', text: `K<sub>eq</sub> = [H<sub>2</sub>O][O<sub>2</sub>]<sup>2</sup>` },
        { id: 'D', text: `K<sub>eq</sub> = [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>]<sup>2</sup>` }
      ],
      correctAnswer: 'B',
      hint: `H<sub>2</sub>O<sub>2</sub> is a pure liquid, so it is left out of K<sub>eq</sub>. For the gaseous products, coefficients become exponents.`,
      solution: {
        ask: `Choose the correct K<sub>eq</sub> expression for 2H<sub>2</sub>O<sub>2</sub>(l) ⇌ 2H<sub>2</sub>O(g) + O<sub>2</sub>(g).`,
        given: `Reactant is liquid; products are gases; coefficients 2, 2, 1.`,
        concept: `Equilibrium expressions with pure liquids.`,
        rule: `Omit pure solids and pure liquids; products over reactants with coefficients as exponents.`,
        why: `The concentration of a pure liquid is effectively constant and is absorbed into K<sub>eq</sub>.`,
        steps: [
          `Omit [H<sub>2</sub>O<sub>2</sub>(l)] because it is a pure liquid.`,
          `Numerator = [H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>]<sup>1</sup>.`,
          `Denominator = 1 (no included reactant).`,
          `K<sub>eq</sub> = <strong>[H<sub>2</sub>O]<sup>2</sup>[O<sub>2</sub>]</strong>.`
        ],
        final: `Option B. <strong>Answer: B</strong>.`,
        others: `A forgets to square [H<sub>2</sub>O]. C squares O<sub>2</sub> even though its coefficient is 1. D squares both products incorrectly.`
      }
    },
    {
      id: '5.34', part: 5, number: '5.34', topic: 'Equilibrium constant',
      question: `Equilibrium constant expression for<br>Zn<sub>(s)</sub> + 2Ag<sup>+</sup><sub>(aq)</sub> ⇌ Zn<sup>2+</sup><sub>(aq)</sub> + 2Ag<sub>(s)</sub>`,
      choices: [
        { id: 'A', text: `K<sub>eq</sub> = [Ag<sup>+</sup>]<sup>2</sup> / [Zn<sup>2+</sup>]` },
        { id: 'B', text: `K<sub>eq</sub> = [Ag]<sup>2</sup> / [Zn]` },
        { id: 'C', text: `K<sub>eq</sub> = [Zn<sup>2+</sup>] / [Ag<sup>+</sup>]<sup>2</sup>` },
        { id: 'D', text: `K<sub>eq</sub> = [Ag]<sup>2</sup>[Zn<sup>2+</sup>] / [Zn][Ag<sup>+</sup>]<sup>2</sup>` }
      ],
      correctAnswer: 'C',
      hint: `Pure solids Zn(s) and Ag(s) are omitted. Keep only aqueous ions, with the Ag<sup>+</sup> coefficient 2 becoming an exponent.`,
      solution: {
        ask: `Write K<sub>eq</sub> for Zn(s) + 2Ag<sup>+</sup>(aq) ⇌ Zn<sup>2+</sup>(aq) + 2Ag(s).`,
        given: `Solids Zn and Ag; aqueous Ag<sup>+</sup> (coefficient 2) and Zn<sup>2+</sup> (coefficient 1).`,
        concept: `Equilibrium expressions for heterogeneous systems.`,
        rule: `Omit pure solids/liquids; K<sub>eq</sub> = products<sup>coeff</sup> / reactants<sup>coeff</sup> for included species.`,
        why: `Only the aqueous ions have variable concentrations; solids have constant activity.`,
        steps: [
          `Omit [Zn(s)] and [Ag(s)].`,
          `Products side: [Zn<sup>2+</sup>] (coefficient 1).`,
          `Reactants side: [Ag<sup>+</sup>]<sup>2</sup> (coefficient 2).`,
          `K<sub>eq</sub> = <strong>[Zn<sup>2+</sup>] / [Ag<sup>+</sup>]<sup>2</sup></strong>.`
        ],
        final: `Option C. <strong>Answer: C</strong>.`,
        others: `A is the reciprocal (reactants over products). B and D wrongly include the pure solids Zn and Ag, which are omitted from equilibrium expressions.`
      }
    },
    {
      id: '5.35', part: 5, number: '5.35', topic: 'Chemical equilibrium',
      question: `Which is <u>not</u> a characteristic for equilibrium?`,
      choices: [
        { id: 'A', text: `Constant temperature` },
        { id: 'B', text: `Reaction in closed system` },
        { id: 'C', text: `Reaction volume increases` },
        { id: 'D', text: `Reactants and products are in fixed ratio` }
      ],
      correctAnswer: 'C',
      hint: `At equilibrium the macroscopic properties remain constant. Which option describes something increasing continuously?`,
      solution: {
        ask: `Identify the statement that is NOT characteristic of chemical equilibrium.`,
        given: `Statements A–D.`,
        concept: `Characteristics of equilibrium.`,
        rule: `Equilibrium occurs in a closed system at constant temperature; concentrations stay constant; forward and reverse rates are equal.`,
        why: `If reaction volume kept increasing, the system would not be at equilibrium.`,
        steps: [
          `A, B, and D describe standard equilibrium conditions/features.`,
          `C says volume increases — a continuously changing property is not a characteristic of equilibrium.`
        ],
        final: `Reaction volume increases. <strong>Answer: C</strong>.`,
        others: `A (constant T), B (closed system), and D (fixed concentrations/ratio) are compatible with a system at equilibrium.`
      }
    },
    {
      id: '5.36', part: 5, number: '5.36', topic: 'Le Chatelier’s principle',
      question: `Which factors can affect equilibrium?`,
      choices: [
        { id: 'A', text: `Change in volume and pressure` },
        { id: 'B', text: `Change in concentration` },
        { id: 'C', text: `Change in temperature` },
        { id: 'D', text: `All of the Above` }
      ],
      correctAnswer: 'D',
      hint: `According to Le Chatelier’s principle, which changes can disturb an equilibrium? Consider concentration, pressure/volume, and temperature.`,
      solution: {
        ask: `Which listed factors can shift a chemical equilibrium?`,
        given: `Volume/pressure, concentration, temperature.`,
        concept: `Le Chatelier’s principle.`,
        rule: `Changes in concentration, pressure/volume (when gas moles differ), and temperature can shift equilibrium.`,
        why: `The system responds to relieve the stress; each of these changes alters reaction quotient or equilibrium position.`,
        steps: [
          `Changing concentration changes Q relative to K → shift.`,
          `Changing volume/pressure shifts equilibria with unequal gas moles.`,
          `Changing temperature changes K → shift.`,
          `Since A, B, and C can all affect equilibrium, the answer is <strong>All of the Above</strong>.`
        ],
        final: `All of the Above. <strong>Answer: D</strong>.`,
        others: `Picking only A, B, or C misses at least one genuine way to shift an equilibrium.`
      }
    },
    {
      id: '5.37', part: 5, number: '5.37', topic: 'Le Chatelier’s principle',
      question: `For the reaction CO<sub>(g)</sub> + H<sub>2</sub>O<sub>(g)</sub> ⇌ CO<sub>2</sub> + H<sub>2</sub> at equilibrium. Adding more CO<sub>(g)</sub> will produce ...`,
      choices: [
        { id: 'A', text: `Lower forward reaction rate` },
        { id: 'B', text: `Formation of more products` },
        { id: 'C', text: `Higher reverse reaction rate` },
        { id: 'D', text: `Formation of more reactants` }
      ],
      correctAnswer: 'B',
      hint: `Adding a reactant is a stress on the left side. According to Le Chatelier, which way does equilibrium shift?`,
      solution: {
        ask: `Predict the effect of adding CO(g) to CO(g) + H<sub>2</sub>O(g) ⇌ CO<sub>2</sub> + H<sub>2</sub>.`,
        given: `Equilibrium mixture; CO(g) is added.`,
        concept: `Le Chatelier’s principle: concentration change.`,
        rule: `Adding a reactant shifts equilibrium to the right (toward products).`,
        why: `The system consumes some added CO by reacting it with H<sub>2</sub>O to make more CO<sub>2</sub> and H<sub>2</sub>.`,
        steps: [
          `Added CO increases reactant concentration.`,
          `Equilibrium shifts right to reduce the stress.`,
          `More products (CO<sub>2</sub>, H<sub>2</sub>) form.`
        ],
        final: `Formation of more products. <strong>Answer: B</strong>.`,
        others: `A is wrong: adding reactant initially increases forward rate. C describes an initial effect on the reverse reaction, not the shift (reverse rate increases only after products build up). D would happen if a product were added or a reactant removed.`
      }
    },
    {
      id: '5.38', part: 5, number: '5.38', topic: 'Le Chatelier’s principle',
      question: `In the reaction N<sub>2(g)</sub> + 3H<sub>2(g)</sub> ⇌ 2NH<sub>3(g)</sub> when conc. of hydrogen increased, the conc. of ammonia ...`,
      choices: [
        { id: 'A', text: `Decreases to quarter` },
        { id: 'B', text: `increases` },
        { id: 'C', text: `Doesn't change` },
        { id: 'D', text: `Decreases to half` }
      ],
      correctAnswer: 'B',
      hint: `Adding H<sub>2</sub> pushes the equilibrium toward the product side (NH<sub>3</sub>).`,
      solution: {
        ask: `How does adding H<sub>2</sub> affect the equilibrium concentration of NH<sub>3</sub>?`,
        given: `N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>; [H<sub>2</sub>] is increased.`,
        concept: `Le Chatelier’s principle: concentration.`,
        rule: `Increasing a reactant shifts equilibrium toward products.`,
        why: `The forward reaction uses up added H<sub>2</sub> and produces more NH<sub>3</sub>.`,
        steps: [
          `Increase [H<sub>2</sub>] → stress on left.`,
          `Shift right → more NH<sub>3</sub> is produced.`,
          `So ammonia concentration <strong>increases</strong>.`
        ],
        final: `Increases. <strong>Answer: B</strong>.`,
        others: `A and D suggest NH<sub>3</sub> decreases, which would occur if H<sub>2</sub> were removed. C is wrong because the system shifts to use some added H<sub>2</sub>.`
      }
    },
    {
      id: '5.39', part: 5, number: '5.39', topic: 'Le Chatelier’s principle',
      question: `In the reaction CO<sub>(g)</sub> + 3H<sub>2(g)</sub> ⇌ CH<sub>4(g)</sub> + H<sub>2</sub>O<sub>(g)</sub> when pressure increases, equilibrium ....`,
      choices: [
        { id: 'A', text: `Not affected` },
        { id: 'B', text: `Shifts to reactants` },
        { id: 'C', text: `Shifts to products` },
        { id: 'D', text: `Shifts to higher number of moles` }
      ],
      correctAnswer: 'C',
      hint: `Count moles of gas on each side: left = 1 + 3 = 4; right = ? Increasing pressure favors the side with fewer gas moles.`,
      solution: {
        ask: `Predict the shift when pressure is increased in CO(g) + 3H<sub>2</sub>(g) ⇌ CH<sub>4</sub>(g) + H<sub>2</sub>O(g).`,
        given: `Left: 1 mol CO + 3 mol H<sub>2</sub> = 4 mol gas; right: 1 mol CH<sub>4</sub> + 1 mol H<sub>2</sub>O = 2 mol gas.`,
        concept: `Le Chatelier’s principle: pressure/volume.`,
        rule: `Increasing pressure shifts equilibrium toward the side with fewer moles of gas.`,
        why: `The system responds to higher pressure by reducing the number of gas molecules.`,
        steps: [
          `Moles gas (reactants) = 4.`,
          `Moles gas (products) = 2.`,
          `Fewer gas moles are on the product side → shift to the <strong>products</strong>.`
        ],
        final: `Shifts to products. <strong>Answer: C</strong>.`,
        others: `B and D would increase the number of gas molecules and therefore the pressure, opposing the stress. A is wrong because the two sides have different numbers of gas moles.`
      }
    },
    {
      id: '5.40', part: 5, number: '5.40', topic: 'Le Chatelier’s principle',
      question: `In the reaction H<sub>2(g)</sub> + Cl<sub>2(g)</sub> ⇌ 2HCl<sub>(g)</sub> if the pressure increased, the equilibrium .....`,
      choices: [
        { id: 'A', text: `Not affected` },
        { id: 'B', text: `Shifts to reactants` },
        { id: 'C', text: `Shifts to products` },
        { id: 'D', text: `Shifts to higher number of moles` }
      ],
      correctAnswer: 'A',
      hint: `Count gas moles on both sides: 1 + 1 on the left, 2 on the right. What happens when the number of gas moles is equal?`,
      solution: {
        ask: `Predict the effect of increasing pressure on H<sub>2</sub>(g) + Cl<sub>2</sub>(g) ⇌ 2HCl(g).`,
        given: `Reactants: 1 + 1 = 2 mol gas; products: 2 mol gas.`,
        concept: `Le Chatelier’s principle: pressure changes with equal gas moles.`,
        rule: `If both sides have the same number of gas moles, a pressure/volume change does not shift the equilibrium position.`,
        why: `Compressing both sides equally does not favor either side; Q remains equal to K.`,
        steps: [
          `Gas moles left = 2; gas moles right = 2.`,
          `Equal gas moles → pressure change has no effect on the equilibrium position.`
        ],
        final: `Not affected. <strong>Answer: A</strong>.`,
        others: `B, C, and D would apply only if one side had fewer gas moles than the other. Here both sides have 2 mol of gas.`
      }
    },
    {
      id: '5.41', part: 5, number: '5.41', topic: 'Le Chatelier’s principle',
      question: `In the reaction, A + B ⇌ C + D + Heat , to shift to the left we .....`,
      choices: [
        { id: 'A', text: `Add heat` },
        { id: 'B', text: `Remove heat` },
        { id: 'C', text: `Increase reactants` },
        { id: 'D', text: `Remove products` }
      ],
      correctAnswer: 'A',
      hint: `Heat is written as a product. Adding a product pushes the equilibrium away from that side.`,
      solution: {
        ask: `How can the equilibrium A + B ⇌ C + D + Heat be shifted to the left?`,
        given: `Heat appears on the product side (forward reaction is exothermic).`,
        concept: `Le Chatelier’s principle: temperature.`,
        rule: `Adding heat to an exothermic equilibrium shifts it toward the reactants (left); removing heat shifts it right.`,
        why: `Heating is equivalent to adding a product; the system absorbs the extra heat by favoring the endothermic reverse reaction.`,
        steps: [
          `Heat is on the right (products).`,
          `Adding heat stresses the product side → shift left.`,
          `Removing heat would shift right.`,
          `Adding reactants or removing products would shift right.`
        ],
        final: `Add heat. <strong>Answer: A</strong>.`,
        others: `B, C, and D all shift the equilibrium to the right, not left.`
      }
    },
    {
      id: '5.42', part: 5, number: '5.42', topic: 'Le Chatelier’s principle',
      question: `Decrease of temperature in an endothermic reaction at equilibrium will ..`,
      choices: [
        { id: 'A', text: `Shift to right` },
        { id: 'B', text: `Reactants conc. increase` },
        { id: 'C', text: `Equilibrium constant value increases` },
        { id: 'D', text: `Products conc. will not change` }
      ],
      correctAnswer: 'B',
      hint: `An endothermic forward reaction absorbs heat. Cooling removes heat, so the system shifts in the direction that produces heat — the reverse direction.`,
      solution: {
        ask: `Predict the effect of decreasing temperature on an endothermic equilibrium.`,
        given: `Forward reaction is endothermic (heat absorbed).`,
        concept: `Le Chatelier’s principle: temperature and Keq.`,
        rule: `Decreasing T favors the exothermic direction. For an endothermic forward reaction, the reverse (exothermic) direction is favored; K<sub>eq</sub> decreases.`,
        why: `Cooling removes heat; the system shifts left to release heat and oppose the temperature drop.`,
        steps: [
          `Endothermic forward → heat can be viewed as a reactant.`,
          `Removing heat shifts equilibrium left (toward reactants).`,
          `Therefore reactant concentration increases and product concentration decreases; K<sub>eq</sub> decreases.`
        ],
        final: `Reactants concentration increases. <strong>Answer: B</strong>.`,
        others: `A (shift right) would happen on heating, not cooling. C is wrong: K<sub>eq</sub> decreases for an endothermic reaction when T decreases. D is wrong because concentrations do change during the shift.`
      }
    },
    {
      id: '5.43', part: 5, number: '5.43', topic: 'Le Chatelier’s principle',
      question: `Removing heat from exothermic reaction at equilibrium will change it to ...`,
      choices: [
        { id: 'A', text: `To the left and products increase` },
        { id: 'B', text: `To the right and products increase` },
        { id: 'C', text: `To the left and reactants increase` },
        { id: 'D', text: `To the right and reaction stops` }
      ],
      correctAnswer: 'B',
      hint: `For an exothermic forward reaction, heat is released on the product side. Removing heat pushes the system to replace it — which direction releases heat?`,
      solution: {
        ask: `Predict the shift when heat is removed from an exothermic equilibrium.`,
        given: `Forward reaction is exothermic.`,
        concept: `Le Chatelier’s principle: temperature.`,
        rule: `Removing heat shifts an exothermic equilibrium to the right (toward products).`,
        why: `The forward reaction releases heat, so it opposes the loss of heat and produces more products.`,
        steps: [
          `Exothermic: heat is on the product side.`,
          `Remove heat → system shifts in the heat-producing direction (forward/right).`,
          `Products increase.`
        ],
        final: `To the right and products increase. <strong>Answer: B</strong>.`,
        others: `A and C shift left, which would happen on adding heat. D is wrong: the reaction does not stop at equilibrium; it shifts to a new equilibrium.`
      }
    },
    {
      id: '5.44', part: 5, number: '5.44', topic: 'Le Chatelier’s principle',
      question: `In the reaction CO<sub>(g)</sub> + 3H<sub>2(g)</sub> ⇌ CH<sub>4(g)</sub> + H<sub>2</sub>O<sub>(g)</sub> + heat, removal of heat will shift to ...`,
      choices: [
        { id: 'A', text: `left and products increase` },
        { id: 'B', text: `right and products increase` },
        { id: 'C', text: `left and reactants increase` },
        { id: 'D', text: `right and reaction stops` }
      ],
      correctAnswer: 'B',
      hint: `Heat is written on the right (product side). Removing heat favors the forward reaction.`,
      solution: {
        ask: `Predict the shift when heat is removed from CO(g) + 3H<sub>2</sub>(g) ⇌ CH<sub>4</sub>(g) + H<sub>2</sub>O(g) + heat.`,
        given: `Forward reaction releases heat (exothermic); heat is a product.`,
        concept: `Le Chatelier’s principle: temperature.`,
        rule: `Removing a product (heat) shifts equilibrium to the right.`,
        why: `The forward reaction produces heat, replacing some of what was removed.`,
        steps: [
          `Heat is on the right.`,
          `Remove heat → shift right.`,
          `CH<sub>4</sub> and H<sub>2</sub>O (products) increase.`
        ],
        final: `Right and products increase. <strong>Answer: B</strong>.`,
        others: `A and C shift left, which would occur if heat were added. D is incorrect because the reaction continues at the new equilibrium.`
      }
    },
    {
      id: '5.45', part: 5, number: '5.45', topic: 'Le Chatelier’s principle',
      question: `When the temperature increases in the reaction<br>PCl<sub>5(g)</sub> ⇌ PCl<sub>3(g)</sub> + Cl<sub>2(g)</sub> + Heat`,
      choices: [
        { id: 'A', text: `PCl<sub>5</sub> conc. increases` },
        { id: 'B', text: `Cl<sub>2</sub> conc. increases` },
        { id: 'C', text: `PCl<sub>3</sub> conc. increases` },
        { id: 'D', text: `K<sub>eq</sub> value increases` }
      ],
      correctAnswer: 'A',
      hint: `Heat is on the product side. Raising the temperature adds heat, so the equilibrium shifts away from the heat side (left).`,
      solution: {
        ask: `What happens when temperature is increased for PCl<sub>5</sub>(g) ⇌ PCl<sub>3</sub>(g) + Cl<sub>2</sub>(g) + Heat?`,
        given: `Forward reaction is exothermic (heat is a product).`,
        concept: `Le Chatelier’s principle: temperature.`,
        rule: `Increasing temperature favors the endothermic direction (reverse here).`,
        why: `Adding heat shifts the equilibrium left, consuming PCl<sub>3</sub> and Cl<sub>2</sub> to form more PCl<sub>5</sub>; K<sub>eq</sub> decreases.`,
        steps: [
          `Heat on right → heating shifts left.`,
          `PCl<sub>5</sub> (reactant) increases; PCl<sub>3</sub> and Cl<sub>2</sub> decrease.`,
          `K<sub>eq</sub> decreases for an exothermic reaction at higher T.`
        ],
        final: `PCl<sub>5</sub> concentration increases. <strong>Answer: A</strong>.`,
        others: `B and C would increase if the equilibrium shifted right, which happens on cooling. D is wrong: K<sub>eq</sub> decreases, not increases, when an exothermic reaction is heated.`
      }
    },
    {
      id: '5.46', part: 5, number: '5.46', topic: 'Le Chatelier’s principle',
      question: `For the reaction N<sub>2</sub>O<sub>4(g)</sub> + 55.3 kJ ⇌ 2NO<sub>2(g)</sub> what is the effect of increasing heat`,
      choices: [
        { id: 'A', text: `Increase of NO<sub>2</sub>` },
        { id: 'B', text: `decrease of NO<sub>2</sub>` },
        { id: 'C', text: `Increase of N<sub>2</sub>O<sub>4</sub>` },
        { id: 'D', text: `Reaction stops` }
      ],
      correctAnswer: 'A',
      hint: `55.3 kJ is written with the reactant N<sub>2</sub>O<sub>4</sub>, so the forward reaction absorbs heat. Adding heat favors the forward reaction.`,
      solution: {
        ask: `Predict the effect of adding heat to N<sub>2</sub>O<sub>4</sub>(g) + 55.3 kJ ⇌ 2NO<sub>2</sub>(g).`,
        given: `Energy term +55.3 kJ on the left with N<sub>2</sub>O<sub>4</sub>; forward reaction is endothermic.`,
        concept: `Le Chatelier’s principle: temperature.`,
        rule: `Adding heat shifts an endothermic equilibrium to the right.`,
        why: `The forward reaction absorbs the added heat, producing more NO<sub>2</sub>.`,
        steps: [
          `Heat is a reactant.`,
          `Increase heat → shift right.`,
          `NO<sub>2</sub> concentration increases; N<sub>2</sub>O<sub>4</sub> decreases.`
        ],
        final: `Increase of NO<sub>2</sub>. <strong>Answer: A</strong>.`,
        others: `B and C would occur if heat were removed or the reaction were exothermic in the forward direction. D is wrong because the system shifts to a new equilibrium rather than stopping.`
      }
    },
    {
      id: '5.47', part: 5, number: '5.47', topic: 'Equilibrium constant',
      question: `Factor that affects the value of K<sub>eq</sub> is`,
      choices: [
        { id: 'A', text: `Pressure and volume` },
        { id: 'B', text: `Concentration` },
        { id: 'C', text: `Temperature` },
        { id: 'D', text: `Catalyst` }
      ],
      correctAnswer: 'C',
      hint: `Which single factor changes the numerical value of K<sub>eq</sub> itself, rather than only shifting the equilibrium position or speeding up both directions?`,
      solution: {
        ask: `Which factor changes the value of the equilibrium constant K<sub>eq</sub>?`,
        given: `Four factors.`,
        concept: `Temperature dependence of K<sub>eq</sub>.`,
        rule: `K<sub>eq</sub> depends only on temperature (for a given reaction).`,
        why: `Pressure/volume and concentration changes may shift the equilibrium position but leave K<sub>eq</sub> unchanged; catalysts change rates equally both ways and do not alter K<sub>eq</sub>. Temperature changes K<sub>eq</sub> because ΔH is involved.`,
        steps: [
          `A, B, and D may change the position of equilibrium or the rate, but not the value of K<sub>eq</sub>.`,
          `Temperature changes K<sub>eq</sub> — the only factor among the choices that does.`
        ],
        final: `Temperature. <strong>Answer: C</strong>.`,
        others: `Pressure/volume (A), concentration (B), and catalyst (D) do not change K<sub>eq</sub>. They may shift the equilibrium position or speed its approach, but the equilibrium constant at a fixed temperature stays the same.`
      }
    },
    {
      id: '5.48', part: 5, number: '5.48', topic: 'Le Chatelier’s principle',
      question: `When temperature increases for an exothermic reaction at equilibrium ...`,
      choices: [
        { id: 'A', text: `Shifts to the right` },
        { id: 'B', text: `Reactants conc. decreases` },
        { id: 'C', text: `K<sub>eq</sub> decreases` },
        { id: 'D', text: `Products conc. increases` }
      ],
      correctAnswer: 'C',
      hint: `Heating an exothermic equilibrium pushes it toward the reverse reaction. What happens to K<sub>eq</sub> when products decrease and reactants increase?`,
      solution: {
        ask: `What happens to an exothermic equilibrium when temperature increases?`,
        given: `Exothermic forward reaction; T increases.`,
        concept: `Temperature, Le Chatelier, and K<sub>eq</sub>.`,
        rule: `For exothermic reactions, increasing T shifts equilibrium left and decreases K<sub>eq</sub>.`,
        why: `Adding heat favors the endothermic reverse direction; products decrease and reactants increase, lowering the products/reactants ratio.`,
        steps: [
          `Exothermic forward → reverse is endothermic.`,
          `Heat added → shift left (reverse).`,
          `Product concentration falls and reactant concentration rises.`,
          `Therefore K<sub>eq</sub> decreases.`
        ],
        final: `K<sub>eq</sub> decreases. <strong>Answer: C</strong>.`,
        others: `A and D describe a shift right, which would occur on cooling an exothermic reaction. B is the opposite: reactants increase on heating.`
      }
    },
    {
      id: '5.49', part: 5, number: '5.49', topic: 'Le Chatelier’s principle',
      question: `Which doesn't affect the equilibrium`,
      choices: [
        { id: 'A', text: `Temperature increase` },
        { id: 'B', text: `Volume decrease` },
        { id: 'C', text: `Catalyst` },
        { id: 'D', text: `Pressure increase` }
      ],
      correctAnswer: 'C',
      hint: `Which factor speeds up both forward and reverse reactions equally without changing the equilibrium position?`,
      solution: {
        ask: `Which change does NOT shift a chemical equilibrium?`,
        given: `Options A–D.`,
        concept: `Catalysts and equilibrium.`,
        rule: `A catalyst lowers the activation energy for both directions equally, so equilibrium is reached faster but the position and K<sub>eq</sub> are unchanged.`,
        why: `Temperature and pressure/volume changes can shift equilibrium; a catalyst cannot.`,
        steps: [
          `Temperature change alters K<sub>eq</sub> → shifts equilibrium.`,
          `Volume/pressure changes can shift equilibria with unequal gas moles.`,
          `A catalyst increases both forward and reverse rates equally → no shift.`
        ],
        final: `Catalyst. <strong>Answer: C</strong>.`,
        others: `A affects K<sub>eq</sub> and equilibrium position. B and D change pressure/volume and can shift equilibria (depending on gas moles); only a catalyst leaves the equilibrium unchanged.`
      }
    },
    {
      id: '5.50', part: 5, number: '5.50', topic: 'Le Chatelier’s principle',
      question: `For the reaction CaCO<sub>3(s)</sub> ⇌ CaO<sub>(s)</sub> + CO<sub>2(g)</sub> which factor doesn't affect the equilibrium`,
      choices: [
        { id: 'A', text: `Adding of a catalyst` },
        { id: 'B', text: `Change of CO<sub>2</sub> conc.` },
        { id: 'C', text: `Increase temperature` },
        { id: 'D', text: `Decrease in volume of container` }
      ],
      correctAnswer: 'A',
      hint: `One of these speeds up both directions equally and therefore does not shift the equilibrium.`,
      solution: {
        ask: `Which factor does not affect the equilibrium CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g)?`,
        given: `Heterogeneous equilibrium with one gas, CO<sub>2</sub>.`,
        concept: `Catalysts and heterogeneous equilibrium.`,
        rule: `A catalyst changes the rate of both directions equally, so equilibrium position is unaffected.`,
        why: `Changing [CO<sub>2</sub>] shifts the equilibrium; changing T changes K<sub>eq</sub>; decreasing volume increases pressure and shifts toward the side with less gas (left). A catalyst does none of these.`,
        steps: [
          `Removing/adding CO<sub>2</sub> shifts the equilibrium (B affects).`,
          `Temperature changes K<sub>eq</sub> (C affects).`,
          `Decreasing volume raises pressure; equilibrium shifts toward solid reactants (D affects).`,
          `Adding a catalyst affects both rates equally — no shift.`
        ],
        final: `Adding of a catalyst. <strong>Answer: A</strong>.`,
        others: `B, C, and D each change reaction quotient or K<sub>eq</sub> and therefore shift the equilibrium position.`
      }
    },
    {
      id: '5.51', part: 5, number: '5.51', topic: 'Solubility product & precipitation',
      question: `If K<sub>sp</sub> > Q<sub>sp</sub> then the solution`,
      choices: [
        { id: 'A', text: `Unsaturated and precipitate is formed` },
        { id: 'B', text: `Unsaturated and no precipitate is formed` },
        { id: 'C', text: `Saturated and precipitate is formed` },
        { id: 'D', text: `Saturated and no precipitate is formed` }
      ],
      correctAnswer: 'B',
      hint: `Compare K<sub>sp</sub> (the limit at saturation) with the actual ion product Q<sub>sp</sub>. If Q<sub>sp</sub> is below the limit, is the solution saturated?`,
      solution: {
        ask: `Classify the solution when K<sub>sp</sub> > Q<sub>sp</sub>.`,
        given: `K<sub>sp</sub> > Q<sub>sp</sub>.`,
        concept: `Ion product Q<sub>sp</sub> and solubility product K<sub>sp</sub>.`,
        rule: `Q<sub>sp</sub> < K<sub>sp</sub> → unsaturated, no precipitate; Q<sub>sp</sub> = K<sub>sp</sub> → saturated, no precipitate; Q<sub>sp</sub> > K<sub>sp</sub> → supersaturated, precipitate forms.`,
        why: `K<sub>sp</sub> > Q<sub>sp</sub> means the ion product is below the maximum allowed at equilibrium, so more solid could dissolve and no precipitate forms.`,
        steps: [
          `K<sub>sp</sub> > Q<sub>sp</sub> ⇔ Q<sub>sp</sub> < K<sub>sp</sub>.`,
          `Ion product is below saturation → solution is unsaturated.`,
          `No precipitate forms.`
        ],
        final: `Unsaturated and no precipitate is formed. <strong>Answer: B</strong>.`,
        others: `C and D require Q<sub>sp</sub> ≥ K<sub>sp</sub> (saturation), not Q<sub>sp</sub> < K<sub>sp</sub>. A contradicts itself: an unsaturated solution does not form a precipitate.`
      }
    },
    {
      id: '5.52', part: 5, number: '5.52', topic: 'Solubility product & precipitation',
      question: `When a precipitate is formed?`,
      choices: [
        { id: 'A', text: `K<sub>sp</sub> = Q<sub>sp</sub>` },
        { id: 'B', text: `K<sub>sp</sub> ≈ Q<sub>sp</sub>` },
        { id: 'C', text: `K<sub>sp</sub> < Q<sub>sp</sub>` },
        { id: 'D', text: `K<sub>sp</sub> > Q<sub>sp</sub>` }
      ],
      correctAnswer: 'C',
      hint: `A precipitate forms when the actual ion product exceeds what the solution can hold at equilibrium. Express that as an inequality between Q<sub>sp</sub> and K<sub>sp</sub>.`,
      solution: {
        ask: `Which condition produces a precipitate?`,
        given: `Options comparing K<sub>sp</sub> and Q<sub>sp</sub>.`,
        concept: `Precipitation criterion.`,
        rule: `Precipitate forms when Q<sub>sp</sub> > K<sub>sp</sub>, which is equivalent to K<sub>sp</sub> < Q<sub>sp</sub>.`,
        why: `When the ion product exceeds the solubility product, the excess ions combine and precipitate until Q<sub>sp</sub> = K<sub>sp</sub>.`,
        steps: [
          `Precipitation requires Q<sub>sp</sub> > K<sub>sp</sub>.`,
          `Rearranging: K<sub>sp</sub> < Q<sub>sp</sub>.`,
          `That is option C.`
        ],
        final: `When K<sub>sp</sub> < Q<sub>sp</sub>. <strong>Answer: C</strong>.`,
        others: `A (K<sub>sp</sub> = Q<sub>sp</sub>) is a saturated solution at the brink — no net precipitate forms. B (≈) also indicates near-saturation. D (K<sub>sp</sub> > Q<sub>sp</sub>) is an unsaturated solution with no precipitate.`
      }
    }
  ]);
})();
