/* Part 5 — Reaction Rate and Chemical Equilibrium: Question Bank 5.1–5.26. */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;

  add([
    {
      id: '5.1', part: 5, number: '5.1', topic: 'Reaction rate',
      question: `The average change of reactants or products concentrations per unit of time is ...`,
      choices: [
        { id: 'A', text: `Chemical equilibrium` },
        { id: 'B', text: `Catalyst` },
        { id: 'C', text: `Neutralization` },
        { id: 'D', text: `Average rate of reaction` }
      ],
      correctAnswer: 'D',
      hint: `The definition mentions change in concentration divided by time. Which term measures “change per unit time”?`,
      solution: {
        ask: `Identify the term defined as the average change in concentration per unit time.`,
        given: `Definition only.`,
        concept: `Average rate of a reaction.`,
        rule: `Average rate = Δ[reactant or product] ÷ Δt (usually mol/L·s).`,
        why: `Rate expresses how fast concentration changes during a time interval.`,
        steps: [
          `“Change in concentration per unit time” is the definition of <strong>average rate of reaction</strong>.`
        ],
        final: `Average rate of reaction. <strong>Answer: D</strong>.`,
        others: `Equilibrium is a state where forward and reverse rates are equal, not a rate itself. A catalyst speeds up a reaction. Neutralization is a type of acid–base reaction.`
      }
    },
    {
      id: '5.2', part: 5, number: '5.2', topic: 'Reaction rate',
      question: `Calculate the rate of H<sub>2(g)</sub> + Cl<sub>2(g)</sub> → 2HCl<sub>(g)</sub> if the concentration of H<sub>2</sub> was 0.9 mol/L and became 0.1 mol/L after 4s`,
      choices: [
        { id: 'A', text: `0.1 mol/L.s` },
        { id: 'B', text: `0.2 mol/L.s` },
        { id: 'C', text: `0.3 mol/L.s` },
        { id: 'D', text: `0.4 mol/L.s` }
      ],
      correctAnswer: 'B',
      hint: `For a reactant, rate = −(final concentration − initial concentration) ÷ time. The negative sign makes the rate positive because H<sub>2</sub> is consumed.`,
      solution: {
        ask: `Find the average rate of reaction from the decrease in H<sub>2</sub> concentration.`,
        given: `[H<sub>2</sub>]<sub>initial</sub> = 0.9 mol/L; [H<sub>2</sub>]<sub>final</sub> = 0.1 mol/L; Δt = 4 s.`,
        concept: `Average reaction rate from concentration change.`,
        rule: `Rate = −Δ[H<sub>2</sub>]/Δt = −([H<sub>2</sub>]<sub>f</sub> − [H<sub>2</sub>]<sub>i</sub>)/Δt`,
        why: `H<sub>2</sub> is a reactant, so its concentration decreases; the minus sign converts the negative change into a positive rate.`,
        steps: [
          `Δ[H<sub>2</sub>] = 0.1 − 0.9 = −0.8 mol/L`,
          `Rate = −(−0.8 mol/L) ÷ 4 s`,
          `Rate = 0.8 ÷ 4 = <strong>0.2 mol/L·s</strong>`
        ],
        final: `The average rate is 0.2 mol/L·s. <strong>Answer: B</strong>.`,
        others: `A (0.1) would use 0.4 mol/L change; C (0.3) and D (0.4) do not match 0.8 ÷ 4. Forgetting the sign would give −0.2, but rate is reported as a positive quantity here.`
      }
    },
    {
      id: '5.3', part: 5, number: '5.3', topic: 'Collision theory',
      question: `Which is not a condition for making a reaction according the collision theory`,
      choices: [
        { id: 'A', text: `Reactants must collide` },
        { id: 'B', text: `Collisions in correct direction` },
        { id: 'C', text: `Constant temperature at collisions` },
        { id: 'D', text: `Energy is enough to form activated complex` }
      ],
      correctAnswer: 'C',
      hint: `Collision theory requires three things: collisions, correct orientation, and enough energy. Which option is not one of them?`,
      solution: {
        ask: `Identify the statement that is NOT a condition of collision theory.`,
        given: `Statements A–D.`,
        concept: `Collision theory.`,
        rule: `Effective collisions require: (1) particles collide, (2) correct orientation, (3) sufficient energy to form the activated complex.`,
        why: `Temperature affects the fraction of particles with enough energy, but a constant collision temperature is not a requirement for a reaction to occur.`,
        steps: [
          `A, B, and D are the three standard requirements for an effective collision.`,
          `C (“constant temperature at collisions”) is not required — reactions happen over a range of temperatures.`
        ],
        final: `Constant temperature at collisions is not a condition. <strong>Answer: C</strong>.`,
        others: `A, B, and D are all genuine collision-theory conditions. Without collisions, proper orientation, or enough energy, reactant particles cannot form products.`
      }
    },
    {
      id: '5.4', part: 5, number: '5.4', topic: 'Energy changes in reactions',
      question: `In exothermic reaction, the energy of products ... the energy of reactants`,
      choices: [
        { id: 'A', text: `Equal to` },
        { id: 'B', text: `Lower than` },
        { id: 'C', text: `Double` },
        { id: 'D', text: `More than` }
      ],
      correctAnswer: 'B',
      hint: `Exothermic means heat is released. For energy to be released, must the products end up higher or lower in energy than the reactants?`,
      solution: {
        ask: `Compare product and reactant energy in an exothermic reaction.`,
        given: `Exothermic reaction.`,
        concept: `Exothermic reactions and energy diagrams.`,
        rule: `Exothermic: E<sub>products</sub> < E<sub>reactants</sub>; ΔH is negative.`,
        why: `The difference in energy is released to the surroundings as heat.`,
        steps: [
          `Energy is released, so the products must have less stored energy than the reactants.`,
          `Therefore E<sub>products</sub> is <strong>lower than</strong> E<sub>reactants</sub>.`
        ],
        final: `Lower than. <strong>Answer: B</strong>.`,
        others: `A would mean no heat is released. D describes an endothermic reaction. C (double) is not a requirement; the product energy is lower, not multiplied.`
      }
    },
    {
      id: '5.5', part: 5, number: '5.5', topic: 'Energy changes in reactions',
      question: `The diagram shows a reaction ...`,
      choices: [
        { id: 'A', text: `Neutral` },
        { id: 'B', text: `Exothermic` },
        { id: 'C', text: `Equal in energy` },
        { id: 'D', text: `Endothermic` }
      ],
      correctAnswer: 'B',
      hint: `Compare the energy levels of the reactants on the left and products on the right. If the products sit lower, energy has been released.`,
      figure: { src: 'assets/images/q5-5-diagram.png', alt: 'Energy profile: reactants CO(g) + NO2(g) at a higher energy, a peak for the activated complex, and products CO2(g) + NO(g) at a lower energy; energy released by the reaction is labelled.', caption: 'Reaction-energy diagram for Question 5.5 (from the source PDF).' },
      solution: {
        ask: `Classify the reaction shown by its energy profile.`,
        given: `Energy diagram: reactants CO(g) + NO<sub>2</sub>(g) start high; products CO<sub>2</sub>(g) + NO(g) finish lower; an arrow labels “Energy released by reaction”.`,
        concept: `Exothermic reaction energy diagrams.`,
        rule: `If products have lower enthalpy than reactants, ΔH < 0 and the reaction is exothermic.`,
        why: `The profile shows the products at a lower energy than the reactants, with energy given out.`,
        steps: [
          `Reactant plateau is higher than the product plateau.`,
          `Energy difference is released to the surroundings.`,
          `An energy-releasing reaction is <strong>exothermic</strong>.`
        ],
        final: `Exothermic. <strong>Answer: B</strong>.`,
        others: `D (endothermic) would have products higher than reactants. C (equal in energy) would show both plateaus at the same height. A (neutral) is not the classification for this energy-releasing profile.`
      }
    },
    {
      id: '5.6', part: 5, number: '5.6', topic: 'Collision theory',
      question: `In the diagram, which is the activation energy`,
      choices: [
        { id: 'A', text: `1` },
        { id: 'B', text: `2` },
        { id: 'C', text: `3` },
        { id: 'D', text: `4` }
      ],
      correctAnswer: 'A',
      hint: `Activation energy is measured from the reactant energy level up to the top of the energy barrier.`,
      figure: { src: 'assets/images/q5-6-diagram.png', alt: 'Energy profile with reactant plateau 2, peak 3, product plateau 4, and a vertical double-headed arrow 1 from the reactant level to the peak.', caption: 'Energy diagram for Question 5.6 (from the source PDF).' },
      solution: {
        ask: `Identify which numbered part of the diagram represents activation energy.`,
        given: `Energy diagram: 1 = vertical distance from reactant plateau to peak; 2 = reactant energy level; 3 = peak/activated complex; 4 = product energy level.`,
        concept: `Activation energy.`,
        rule: `E<sub>a</sub> = energy of the activated complex (peak) − energy of reactants.`,
        why: `Activation energy is the minimum extra energy reactant particles need to reach the activated complex.`,
        steps: [
          `Find the reactant plateau (2) and the peak (3).`,
          `The energy gap between them is labelled <strong>1</strong>.`,
          `So arrow 1 = activation energy.`
        ],
        final: `1 is the activation energy. <strong>Answer: A</strong>.`,
        others: `2 is the reactant energy level, 3 is the activated complex at the peak, and 4 is the product energy level. None is the energy difference from reactants to the peak.`
      }
    },
    {
      id: '5.7', part: 5, number: '5.7', topic: 'Factors affecting rate',
      question: `Iron filling will rust faster than a bar of iron because of ...`,
      choices: [
        { id: 'A', text: `Surface area` },
        { id: 'B', text: `Temperature` },
        { id: 'C', text: `Pressure` },
        { id: 'D', text: `Catalysts` }
      ],
      correctAnswer: 'A',
      hint: `Small pieces expose much more of the iron to oxygen and moisture than one large bar.`,
      solution: {
        ask: `Why does iron filling rust faster than an iron bar?`,
        given: `Small pieces of iron compared with a single bar.`,
        concept: `Effect of surface area on reaction rate.`,
        rule: `More exposed surface area → more collisions with oxygen/water → faster reaction.`,
        why: `Iron filling has a much larger surface-area-to-volume ratio than a bar.`,
        steps: [
          `More surface is exposed to air and moisture.`,
          `More effective collisions occur per unit time.`,
          `Rusting (oxidation) is therefore faster.`
        ],
        final: `Surface area. <strong>Answer: A</strong>.`,
        others: `Temperature, pressure, and catalysts can affect rates in general, but the comparison here keeps conditions the same and changes only the size/shape of the iron — that is surface area.`
      }
    },
    {
      id: '5.8', part: 5, number: '5.8', topic: 'Energy changes in reactions',
      question: `In the diagram, energy of products ... energy of reactants`,
      choices: [
        { id: 'A', text: `≥` },
        { id: 'B', text: `>` },
        { id: 'C', text: `≤` },
        { id: 'D', text: `<` }
      ],
      correctAnswer: 'B',
      hint: `Read the diagram: compare the height of the product plateau (4) with the reactant plateau (2).`,
      figure: { src: 'assets/images/q5-8-diagram.png', alt: 'Energy profile: reactant plateau 2 at lower energy, peak 3, product plateau 4 at higher energy than the reactants.', caption: 'Energy diagram for Question 5.8 (from the source PDF).' },
      solution: {
        ask: `Use the diagram to compare product energy with reactant energy.`,
        given: `Energy diagram: 2 = reactants, 3 = peak, 4 = products.`,
        concept: `Endothermic reaction profiles.`,
        rule: `In an endothermic profile, the product plateau is higher than the reactant plateau.`,
        why: `The arrow 1 runs from the reactant level up to the peak, and the product level (4) sits above the reactant level (2).`,
        steps: [
          `Reactant energy level = 2 (lower).`,
          `Product energy level = 4 (higher).`,
          `Therefore energy of products <strong>></strong> energy of reactants.`
        ],
        final: `Energy of products > energy of reactants. <strong>Answer: B</strong>.`,
        others: `D (<) would describe an exothermic profile with products lower. A (≥) and C (≤) allow equality, but the diagram clearly shows the products at a higher level, not equal.`
      }
    },
    {
      id: '5.9', part: 5, number: '5.9', topic: 'Factors affecting rate',
      question: `In diagram, as the temperature increases, the ... increases`,
      choices: [
        { id: 'A', text: `Reaction volume` },
        { id: 'B', text: `Reaction pressure` },
        { id: 'C', text: `catalysts` },
        { id: 'D', text: `Number of collisions` }
      ],
      correctAnswer: 'D',
      hint: `The graph plots relative reaction rate against temperature (K). Higher temperature gives particles more kinetic energy. What happens to their collisions?`,
      figure: { src: 'assets/images/q5-9-graph.png', alt: 'Graph of relative reaction rate against temperature (K) showing an upward curve through points (290K, 2), (310K, 8), (320K, 16), and (330K, 32).', caption: 'Rate–temperature graph for Question 5.9 (from the source PDF).' },
      solution: {
        ask: `What increases with temperature, according to the graph and collision theory?`,
        given: `Graph of relative reaction rate vs T(K), rising from (290 K, 2) to (330 K, 32).`,
        concept: `Effect of temperature on reaction rate / collision theory.`,
        rule: `Higher T → greater average kinetic energy → more frequent and more energetic collisions → higher rate.`,
        why: `The rate rises sharply with temperature because a larger fraction of particles collide with enough energy.`,
        steps: [
          `At higher T, particles move faster.`,
          `They collide more often and with more energy.`,
          `More effective collisions per second → rate increases.`,
          `Among the choices, the quantity that increases is the <strong>number of collisions</strong>.`
        ],
        final: `Number of collisions. <strong>Answer: D</strong>.`,
        others: `Temperature does not necessarily increase reaction volume or pressure in this graph, and it does not create catalysts. Those are not the collision-theory explanation for the rising rate.`
      }
    },
    {
      id: '5.10', part: 5, number: '5.10', topic: 'Collision theory',
      question: `Which is correct for effective collisions ...`,
      choices: [
        { id: 'A', text: `No reaction happens` },
        { id: 'B', text: `Happens to products` },
        { id: 'C', text: `One catalyst` },
        { id: 'D', text: `Start of reaction` }
      ],
      correctAnswer: 'D',
      hint: `An effective collision has enough energy and the right orientation; it produces the activated complex that begins the chemical change.`,
      solution: {
        ask: `Choose the correct description of an effective collision.`,
        given: `Options about what an effective collision does.`,
        concept: `Effective collisions.`,
        rule: `An effective collision forms the activated complex and starts the reaction.`,
        why: `Only collisions with sufficient energy and correct orientation lead to product formation.`,
        steps: [
          `Effective collisions are not “no reaction” (A) — they are the reactive ones.`,
          `They begin the reaction by forming the activated complex (D); they are not a catalyst (C).`,
          `B says “happens to products”, which does not describe the collision event correctly.`
        ],
        final: `Start of reaction. <strong>Answer: D</strong>.`,
        others: `A is the opposite of an effective collision. C confuses a collision with a catalyst. B describes the final outcome loosely, but the source’s stated role of an effective collision is to start the reaction by forming the activated complex.`
      }
    },
    {
      id: '5.11', part: 5, number: '5.11', topic: 'Factors affecting rate',
      question: `In the diagram, which is the most effective enzyme?`,
      choices: [
        { id: 'A', text: `1` },
        { id: 'B', text: `2` },
        { id: 'C', text: `3` },
        { id: 'D', text: `4` }
      ],
      correctAnswer: 'D',
      hint: `Enzymes are biological catalysts. The most effective catalyst lowers the activation energy the most.`,
      figure: { src: 'assets/images/q5-11-diagram.png', alt: 'Four reaction pathways over an energy barrier: curves 1, 2, 3, and 4 with successively lower peaks; curve 4 has the lowest activation-energy arrow.', caption: 'Enzyme/catalyst energy diagram for Question 5.11 (from the source PDF).' },
      solution: {
        ask: `Which numbered pathway shows the most effective enzyme?`,
        given: `Four curves with different peak heights from the same reactant level.`,
        concept: `Catalysts/enzymes lower activation energy.`,
        rule: `A more effective catalyst provides a pathway with a lower activation energy.`,
        why: `Activation energy is the vertical distance from the shared reactant level to each curve’s peak.`,
        steps: [
          `Path 1 has the highest peak (largest E<sub>a</sub>).`,
          `Paths 2 and 3 are lower.`,
          `Path 4 has the lowest peak and shortest activation-energy arrow.`,
          `More molecules can overcome the smaller barrier, so path <strong>4</strong> is most effective.`
        ],
        final: `4. <strong>Answer: D</strong>.`,
        others: `1, 2, and 3 have higher activation-energy barriers than 4, so they represent less effective catalytic pathways (or the uncatalyzed route for 1).`
      }
    },
    {
      id: '5.12', part: 5, number: '5.12', topic: 'Factors affecting rate',
      question: `In food industry, conservatives are added to ...`,
      choices: [
        { id: 'A', text: `Lower activation energy` },
        { id: 'B', text: `Increase combustion energy` },
        { id: 'C', text: `Food oxidation` },
        { id: 'D', text: `It is inhibitor` }
      ],
      correctAnswer: 'D',
      hint: `Preservatives slow down spoilage. What do we call a substance that slows a reaction?`,
      solution: {
        ask: `What is the role of preservatives (“conservatives”) added to food?`,
        given: `Food industry context.`,
        concept: `Inhibitors and reaction rate.`,
        rule: `An inhibitor slows a reaction rate; in food, it slows spoilage reactions.`,
        why: `Preservatives work by inhibiting the chemical and microbial processes that spoil food.`,
        steps: [
          `Preservatives do not speed up reactions (so not lower E<sub>a</sub>).`,
          `They slow down reactions that cause spoilage.`,
          `A substance that slows a reaction is an <strong>inhibitor</strong>.`
        ],
        final: `It is an inhibitor. <strong>Answer: D</strong>.`,
        others: `A (lower activation energy) would speed up a reaction and is what a catalyst does. B is unrelated to preservation. C—increasing food oxidation would make spoilage worse, not prevent it.`
      }
    },
    {
      id: '5.13', part: 5, number: '5.13', topic: 'Factors affecting rate',
      question: `Which does not affect the rate of reaction?`,
      choices: [
        { id: 'A', text: `Nature of reactants` },
        { id: 'B', text: `Nature of products` },
        { id: 'C', text: `Temperature` },
        { id: 'D', text: `Concentration` }
      ],
      correctAnswer: 'B',
      hint: `Rate depends on how reactants collide and how often. Which option concerns what is made rather than how the reaction proceeds?`,
      solution: {
        ask: `Identify the factor that does not affect reaction rate.`,
        given: `Four factors.`,
        concept: `Factors affecting reaction rate.`,
        rule: `Rate depends on nature of reactants, concentration, surface area, temperature, pressure (for gases), and catalysts.`,
        why: `The nature of the products does not control how fast reactants form them; the reaction pathway and reactant collisions do.`,
        steps: [
          `A, C, and D are standard rate factors.`,
          `The products are what form after the rate-determining collisions; their identity does not determine the rate (the products can differ in stability, but rate is set by the reaction pathway).`,
          `So <strong>nature of products</strong> is the answer.`
        ],
        final: `Nature of products. <strong>Answer: B</strong>.`,
        others: `Nature of reactants (A), temperature (C), and concentration (D) directly affect collision frequency/energy and therefore rate.`
      }
    },
    {
      id: '5.14', part: 5, number: '5.14', topic: 'Collision theory',
      question: `Activated complex is ...`,
      choices: [
        { id: 'A', text: `Catalyst` },
        { id: 'B', text: `Unstable state` },
        { id: 'C', text: `Stable state` },
        { id: 'D', text: `One of products` }
      ],
      correctAnswer: 'B',
      hint: `It is the short-lived, high-energy arrangement at the top of the energy barrier.`,
      solution: {
        ask: `What is an activated complex?`,
        given: `Definition.`,
        concept: `Activated complex / transition state.`,
        rule: `Activated complex = short-lived, unstable arrangement of atoms at the peak of the energy barrier, between reactants and products.`,
        why: `It exists only momentarily as old bonds break and new bonds form.`,
        steps: [
          `At the top of the energy barrier, the activated complex is a high-energy, unstable state.`
        ],
        final: `Unstable state. <strong>Answer: B</strong>.`,
        others: `A catalyst lowers the barrier; it is not the activated complex. C is wrong because the activated complex is unstable. D is wrong because it is a transitional arrangement, not a final product.`
      }
    },
    {
      id: '5.15', part: 5, number: '5.15', topic: 'Rate law & order',
      question: `What is the reaction order if R = [A][B]<sup>2</sup>`,
      choices: [
        { id: 'A', text: `First` },
        { id: 'B', text: `Second` },
        { id: 'C', text: `Third` },
        { id: 'D', text: `Fourth` }
      ],
      correctAnswer: 'C',
      hint: `Add the exponents of all concentration terms in the rate law: the exponent of [A] is 1 and the exponent of [B] is 2.`,
      solution: {
        ask: `Find the overall reaction order for R = [A][B]<sup>2</sup>.`,
        given: `Rate law R = k[A][B]<sup>2</sup> (k omitted in the statement).`,
        concept: `Overall reaction order.`,
        rule: `Overall order = sum of the exponents in the rate law.`,
        why: `[A] has an implied exponent of 1, and [B] has exponent 2.`,
        steps: [
          `Order with respect to A = 1.`,
          `Order with respect to B = 2.`,
          `Overall order = 1 + 2 = <strong>3</strong>.`
        ],
        final: `Third order. <strong>Answer: C</strong>.`,
        others: `A (first) would ignore [B]. B (second) would be order 2, not 1 + 2. D (fourth) would require exponents summing to 4.`
      }
    },
    {
      id: '5.16', part: 5, number: '5.16', topic: 'Rate law & order',
      question: `Rate is .... Proportional to reactants conc.`,
      choices: [
        { id: 'A', text: `Directly` },
        { id: 'B', text: `Inversely` },
        { id: 'C', text: `Directly with square` },
        { id: 'D', text: `Inversely with square` }
      ],
      correctAnswer: 'A',
      hint: `In the simplest first-order case, doubling the reactant concentration doubles the rate.`,
      solution: {
        ask: `How is reaction rate related to reactant concentration in a first-order rate law?`,
        given: `Statement from the rate-law notes: R = k[A].`,
        concept: `First-order rate law.`,
        rule: `R ∝ [A] (directly proportional).`,
        why: `If [A] doubles, R doubles; if [A] triples, R triples. That is direct proportionality.`,
        steps: [
          `For R = k[A], the rate ratio equals the concentration ratio.`,
          `Therefore rate is <strong>directly</strong> proportional to reactant concentration (as stated in the source).`
        ],
        final: `Directly. <strong>Answer: A</strong>.`,
        others: `B (inversely) would mean rate falls as concentration rises, which is false. C and D include squaring, which would apply only if the rate law had [A]², not in the basic first-order relationship described here.`
      }
    },
    {
      id: '5.17', part: 5, number: '5.17', topic: 'Rate law & order',
      question: `Which can affect the value of rate constant (k)`,
      choices: [
        { id: 'A', text: `Reactants conc.` },
        { id: 'B', text: `Products conc.` },
        { id: 'C', text: `Temperature` },
        { id: 'D', text: `Catalysts` }
      ],
      correctAnswer: 'C',
      hint: `Concentration changes affect the rate, not the rate constant itself. Which factor changes k by changing the energy of the collisions?`,
      sourceNote: `The source states that k is affected by temperature only. Modern kinetics also notes that a catalyst changes the rate constant by lowering Ea; this bank follows the source key (C) for this question.`,
      solution: {
        ask: `Which factor changes the rate constant k in this textbook treatment?`,
        given: `Options: concentrations, temperature, catalysts.`,
        concept: `Rate constant and temperature.`,
        rule: `k is a constant for a given reaction at a given temperature; changing T changes k.`,
        why: `Concentration changes affect the rate through the concentration terms, but k itself stays constant at constant T in the rate law R = k[A]<sup>m</sup>[B]<sup>n</sup>.`,
        steps: [
          `Changing [A] or [B] changes R but not k at a fixed temperature.`,
          `Raising T increases the fraction of collisions with enough energy and changes k.`,
          `Per the source, the answer is <strong>temperature</strong>.`
        ],
        final: `Temperature. <strong>Answer: C</strong>.`,
        others: `Reactant concentration (A) and product concentration (B) do not change k. Catalysts provide a lower-energy pathway; the source treats catalysts as affecting the reaction pathway separately and states that k depends on temperature only, so C is the printed key.`
      }
    },
    {
      id: '5.18', part: 5, number: '5.18', topic: 'Rate law & order',
      question: `Which is not a unit of rate constant (k)`,
      choices: [
        { id: 'A', text: `L/mol.s` },
        { id: 'B', text: `L/mol` },
        { id: 'C', text: `s<sup>-1</sup>` },
        { id: 'D', text: `L<sup>2</sup>/mol<sup>2</sup>.s` }
      ],
      correctAnswer: 'B',
      hint: `Rate has units mol/L·s. Check which option is missing the time unit entirely.`,
      solution: {
        ask: `Identify the option that cannot be a unit of the rate constant k.`,
        given: `Four candidate units.`,
        concept: `Units of the rate constant depend on reaction order.`,
        rule: `For R (mol/L·s) = k[A]<sup>m</sup>[B]<sup>n</sup>, units of k = (mol/L·s) ÷ (mol/L)<sup>(m+n)</sup>.`,
        why: `Since rate always includes per time, k’s unit must contain a time unit (unless order is such that a leftover s appears in the numerator, still time). A unit of L/mol has no time factor.`,
        steps: [
          `A (L/mol·s) fits overall order 2.`,
          `C (s<sup>−1</sup>) fits overall order 1.`,
          `D (L²/mol²·s) fits overall order 3.`,
          `B (L/mol) has no time unit, so it cannot be a rate-constant unit.`
        ],
        final: `L/mol is not a unit of k. <strong>Answer: B</strong>.`,
        others: `A, C, and D correspond to valid rate-constant units for second-, first-, and third-order reactions respectively. Only B lacks the time dimension.`
      }
    },
    {
      id: '5.19', part: 5, number: '5.19', topic: 'Rate law & order',
      question: `Exponent of reactant A in the rate equation represents ...`,
      choices: [
        { id: 'A', text: `Concentration of A` },
        { id: 'B', text: `Mass number of A` },
        { id: 'C', text: `Order respect to A` },
        { id: 'D', text: `Atomic number of A` }
      ],
      correctAnswer: 'C',
      hint: `In R = k[A]<sup>m</sup>, the power m tells how sensitive the rate is to [A].`,
      solution: {
        ask: `What does the exponent of [A] in a rate law represent?`,
        given: `Rate law R = k[A]<sup>m</sup>...`,
        concept: `Reaction order with respect to a reactant.`,
        rule: `The exponent of a reactant’s concentration in the rate law is the order with respect to that reactant.`,
        why: `It indicates how the rate changes when that reactant’s concentration changes.`,
        steps: [
          `In R = k[A]<sup>m</sup>, m = order with respect to A.`,
          `It is not the concentration value itself, nor a nuclear property (mass/atomic number).`
        ],
        final: `Order with respect to A. <strong>Answer: C</strong>.`,
        others: `A confuses the concentration [A] with its exponent. B and D are nuclear/atomic descriptors unrelated to rate laws.`
      }
    },
    {
      id: '5.20', part: 5, number: '5.20', topic: 'Rate law & order',
      question: `The rate law is R = [A][B]<sup>3</sup>. What is the reaction order`,
      choices: [
        { id: 'A', text: `First` },
        { id: 'B', text: `Second` },
        { id: 'C', text: `Third` },
        { id: 'D', text: `Fourth` }
      ],
      correctAnswer: 'D',
      hint: `Add the exponent of [A] (1) to the exponent of [B] (3).`,
      solution: {
        ask: `Find the overall reaction order for R = [A][B]<sup>3</sup>.`,
        given: `Rate law R = k[A][B]<sup>3</sup>.`,
        concept: `Overall reaction order.`,
        rule: `Overall order = sum of all exponents in the rate law.`,
        why: `The rate depends on [A] to the first power and [B] to the third power.`,
        steps: [
          `Exponent of A = 1.`,
          `Exponent of B = 3.`,
          `Overall order = 1 + 3 = <strong>4</strong>.`
        ],
        final: `Fourth order. <strong>Answer: D</strong>.`,
        others: `A, B, and C ignore one or both exponents. Note the overall order is 4 even though only two reactants appear.`
      }
    },
    {
      id: '5.21', part: 5, number: '5.21', topic: 'Rate law & order',
      question: `The rate law is R = [H<sub>2</sub>][NO]<sup>2</sup> the reaction is classified as ...order`,
      choices: [
        { id: 'A', text: `First` },
        { id: 'B', text: `Second` },
        { id: 'C', text: `Third` },
        { id: 'D', text: `Fourth` }
      ],
      correctAnswer: 'C',
      hint: `Add the implied exponent 1 on [H<sub>2</sub>] to the exponent 2 on [NO].`,
      solution: {
        ask: `Classify the overall order of the reaction with R = k[H<sub>2</sub>][NO]<sup>2</sup>.`,
        given: `Rate law R = k[H<sub>2</sub>][NO]<sup>2</sup>.`,
        concept: `Overall reaction order.`,
        rule: `Overall order = sum of exponents in the rate law.`,
        why: `[H<sub>2</sub>] is first order and [NO] is second order.`,
        steps: [
          `Order in H<sub>2</sub> = 1.`,
          `Order in NO = 2.`,
          `Total order = 1 + 2 = <strong>3</strong>.`
        ],
        final: `Third order. <strong>Answer: C</strong>.`,
        others: `A (1) would ignore [NO]; B (2) would be the order in NO alone; D (4) has no basis in the given exponents.`
      }
    },
    {
      id: '5.22', part: 5, number: '5.22', topic: 'Rate law & order',
      question: `Rate law for the reaction 2NO<sub>(g)</sub> + O<sub>2(g)</sub> → 2NO<sub>2(g)</sub> is ...`,
      choices: [
        { id: 'A', text: `R = k[NO]<sup>3</sup>[O<sub>2</sub>]<sup>2</sup>` },
        { id: 'B', text: `R = k[NO][O<sub>2</sub>]<sup>3</sup>` },
        { id: 'C', text: `R = k[NO]<sup>2</sup>[O<sub>2</sub>]` },
        { id: 'D', text: `None` }
      ],
      correctAnswer: 'D',
      hint: `Can a rate law be written directly from the coefficients of an overall balanced equation?`,
      solution: {
        ask: `Choose the correct rate law for 2NO(g) + O<sub>2</sub>(g) → 2NO<sub>2</sub>(g).`,
        given: `Overall balanced equation with coefficients 2 and 1.`,
        concept: `Determining rate laws experimentally.`,
        rule: `For an overall reaction, the rate law must be determined experimentally; exponents are not generally the stoichiometric coefficients.`,
        why: `The reaction may occur through several elementary steps, so its rate depends on the slow step and mechanism, not simply on the overall equation.`,
        steps: [
          `The equation 2NO + O<sub>2</sub> → 2NO<sub>2</sub> is an overall reaction.`,
          `Without experimental rate data or a proven mechanism, no rate law can be deduced from coefficients alone.`,
          `Therefore none of A, B, or C can be selected from the equation — the answer is <strong>None</strong>.`
        ],
        final: `None (rate law must be determined experimentally). <strong>Answer: D</strong>.`,
        others: `A, B, and C are guesses built from the coefficients 2 and 1. Rate-law exponents are determined by experiment, not just by balancing the overall equation. (In fact, the experimental rate law for this reaction is first order in NO and first order in O<sub>2</sub>, but that is not one of the options and must come from data, not the equation.)`
      }
    },
    {
      id: '5.23', part: 5, number: '5.23', topic: 'Rate law & order',
      question: `The rate law is R = k[A]<sup>m</sup>[B]<sup>2</sup> and the reaction is third order. What is the value of m ?`,
      choices: [
        { id: 'A', text: `1` },
        { id: 'B', text: `2` },
        { id: 'C', text: `3` },
        { id: 'D', text: `4` }
      ],
      correctAnswer: 'A',
      hint: `The overall order is the sum of exponents: m + 2 = 3.`,
      solution: {
        ask: `Find m if the reaction R = k[A]<sup>m</sup>[B]<sup>2</sup> is third order overall.`,
        given: `Overall order = 3; exponent of B = 2.`,
        concept: `Overall order from a rate law.`,
        rule: `m + 2 = 3`,
        why: `The overall order is the sum of the individual exponents.`,
        steps: [
          `m + 2 = 3`,
          `m = 3 − 2 = <strong>1</strong>`
        ],
        final: `m = 1. <strong>Answer: A</strong>.`,
        others: `B (m = 2) would give overall order 4. C (m = 3) would give 5. D (m = 4) would give 6.`
      }
    },
    {
      id: '5.24', part: 5, number: '5.24', topic: 'Chemical equilibrium',
      question: `The reaction in both directions forward and reverse is`,
      choices: [
        { id: 'A', text: `Complete reaction` },
        { id: 'B', text: `Reversible reaction` },
        { id: 'C', text: `Inactive reaction` },
        { id: 'D', text: `Unbalanced reaction` }
      ],
      correctAnswer: 'B',
      hint: `A reaction that can proceed in both forward and reverse directions is named for that ability.`,
      solution: {
        ask: `What is a reaction that proceeds in both forward and reverse directions called?`,
        given: `Definition.`,
        concept: `Reversible reactions.`,
        rule: `A reversible reaction can go in both directions (often shown with ⇌).`,
        why: `The term “reversible” directly means the reaction can proceed both forward and backward.`,
        steps: [
          `Both forward and reverse directions occur → <strong>reversible reaction</strong>.`
        ],
        final: `Reversible reaction. <strong>Answer: B</strong>.`,
        others: `A complete reaction goes essentially only to products. C (“inactive”) is not a reaction type. D refers to an equation that is not balanced, not to directionality.`
      }
    },
    {
      id: '5.25', part: 5, number: '5.25', topic: 'Chemical equilibrium',
      question: `The state at which both forward and reverse reactions have the same rate`,
      choices: [
        { id: 'A', text: `Chemical equilibrium` },
        { id: 'B', text: `Reaction rate` },
        { id: 'C', text: `Activated complex` },
        { id: 'D', text: `Unbalanced reaction` }
      ],
      correctAnswer: 'A',
      hint: `When forward and reverse rates are equal, concentrations stop changing — name that state.`,
      solution: {
        ask: `Identify the state where forward and reverse reaction rates are equal.`,
        given: `Definition.`,
        concept: `Chemical equilibrium.`,
        rule: `At equilibrium, rate<sub>forward</sub> = rate<sub>reverse</sub>; macroscopic concentrations remain constant.`,
        why: `This equal-rate condition is the defining characteristic of dynamic equilibrium.`,
        steps: [
          `Equal forward and reverse rates = <strong>chemical equilibrium</strong>.`
        ],
        final: `Chemical equilibrium. <strong>Answer: A</strong>.`,
        others: `B is the measure of concentration change per time. C is the high-energy transition state. D describes an unbalanced equation.`
      }
    },
    {
      id: '5.26', part: 5, number: '5.26', topic: 'Chemical equilibrium',
      question: `At Equilibrium ...`,
      choices: [
        { id: 'A', text: `Movement of reactant molecules stay the same` },
        { id: 'B', text: `Movement of product molecules stay the same` },
        { id: 'C', text: `Forward and reverse rates are different` },
        { id: 'D', text: `Forward and reverse rates are the same` }
      ],
      correctAnswer: 'D',
      hint: `Equilibrium is dynamic: both reactions continue, but at equal rates.`,
      solution: {
        ask: `Which statement correctly describes a system at equilibrium?`,
        given: `Four statements about rates/movement.`,
        concept: `Dynamic equilibrium.`,
        rule: `At equilibrium, forward rate = reverse rate; both reactions continue.`,
        why: `Reactant and product molecules are still interconverting, but at equal rates so net concentrations do not change.`,
        steps: [
          `A and B describe particles “staying the same”, which would be a static picture — equilibrium is dynamic.`,
          `C says rates are different — false; equal rates define equilibrium.`,
          `D correctly says forward and reverse rates are <strong>the same</strong>.`
        ],
        final: `Forward and reverse rates are the same. <strong>Answer: D</strong>.`,
        others: `A and B overlook that molecules keep reacting in both directions. C contradicts the definition of equilibrium.`
      }
    }
  ]);
})();
