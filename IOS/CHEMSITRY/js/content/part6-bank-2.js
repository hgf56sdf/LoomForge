/* Part 6 — Mixtures and Solutions: Question Bank 6.33–6.51. */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;

  add([
    {
      id: '6.33', part: 6, number: '6.33', topic: 'Dissolving & solubility',
      question: `Dissolving is ...`,
      choices: [
        { id: 'A', text: `Solvent particles surrounding solute particles` },
        { id: 'B', text: `Solute particles surrounding solvent particles` },
        { id: 'C', text: `Solute and solvent particles are separated` },
        { id: 'D', text: `Precipitation of solute particles` }
      ],
      correctAnswer: 'A',
      hint: `When a solute dissolves, which particles surround and separate the solute particles?`,
      solution: {
        ask: `Choose the correct description of dissolving.`,
        given: `Definition from the source: “the process by which solute particles are surrounded by solvent particles.”`,
        concept: `Dissolving at the particle level.`,
        rule: `Dissolving = solvent particles surround solute particles and pull them into solution.`,
        why: `Solvent–solute interactions replace solute–solute and solvent–solvent interactions, dispersing solute particles evenly.`,
        steps: [
          `Solvent particles surround solute particles → <strong>dissolving</strong>.`,
          `The reverse wording (B) swaps solute and solvent roles.`
        ],
        final: `Solvent particles surrounding solute particles. <strong>Answer: A</strong>.`,
        others: `B reverses the roles: the more abundant solvent surrounds the solute. C describes separation without solvation. D describes precipitation, the opposite of dissolving.`
      }
    },
    {
      id: '6.34', part: 6, number: '6.34', topic: 'Dissolving & solubility',
      question: `Which is not a way to increase the dissolving rate`,
      choices: [
        { id: 'A', text: `Stirring` },
        { id: 'B', text: `Solvent not touching the solute` },
        { id: 'C', text: `Increase of surface area` },
        { id: 'D', text: `Increase temperature` }
      ],
      correctAnswer: 'B',
      hint: `Dissolving requires contact between solvent and solute. Which option prevents that contact?`,
      solution: {
        ask: `Identify the option that does NOT increase dissolving rate.`,
        given: `Factors affecting rate of dissolving.`,
        concept: `Rate of dissolving.`,
        rule: `Stirring, increasing surface area, and increasing temperature increase dissolving rate; solute and solvent must touch.`,
        why: `If solvent does not touch the solute, no dissolving can occur at the contact surface.`,
        steps: [
          `Stirring (A), more surface area (C), and higher temperature (D) all speed dissolving.`,
          `Solvent not touching the solute (B) prevents dissolving rather than increasing it.`
        ],
        final: `Solvent not touching the solute. <strong>Answer: B</strong>.`,
        others: `A moves fresh solvent to the surface, C exposes more solute, and D increases particle motion — all speed up dissolving.`
      }
    },
    {
      id: '6.35', part: 6, number: '6.35', topic: 'Dissolving & solubility',
      question: `Substance with the higher solubility with temperature is.....`,
      choices: [
        { id: 'A', text: `E` },
        { id: 'B', text: `F` },
        { id: 'C', text: `G` },
        { id: 'D', text: `H` }
      ],
      correctAnswer: 'D',
      hint: `Look at the right-hand side of the solubility graph (high temperature) and find which curve reaches the highest solubility.`,
      figure: { src: 'assets/images/q6-35-graph.png', alt: 'Solubility curves for substances E, F, G, and H plotted against temperature. E is nearly flat and low; F, G, and H rise with temperature, with H reaching the highest solubility at high temperature.', caption: 'Solubility graph for Question 6.35 (from the source PDF).' },
      solution: {
        ask: `Which substance has the highest solubility at high temperature according to the graph?`,
        given: `Solubility vs temperature graph with curves E, F, G, H.`,
        concept: `Reading solubility curves.`,
        rule: `Higher position on the vertical (solubility) axis at a given temperature means higher solubility.`,
        why: `At the high-temperature end, curve H lies above all the other curves.`,
        steps: [
          `E is low and nearly flat (does not increase much with T).`,
          `F, G, and H all rise, but H is the top curve at high temperature.`,
          `Therefore H has the highest solubility at high temperature.`
        ],
        final: `H. <strong>Answer: D</strong>.`,
        others: `E has low solubility, F is below G and H, and G is below H at the high-temperature end shown.`
      }
    },
    {
      id: '6.36', part: 6, number: '6.36', topic: 'Henry’s law',
      question: `Solubility of a gas is directly proportional to its pressure on the surface of liquid ...`,
      choices: [
        { id: 'A', text: `Boyl's law` },
        { id: 'B', text: `Henry's law` },
        { id: 'C', text: `Charl's law` },
        { id: 'D', text: `Gay Lussac law` }
      ],
      correctAnswer: 'B',
      hint: `Which law relates gas solubility in a liquid to the partial pressure of that gas above the liquid?`,
      solution: {
        ask: `Name the law stating that gas solubility is directly proportional to its pressure above the liquid.`,
        given: `Definition.`,
        concept: `Henry’s law.`,
        rule: `S ∝ P (at constant temperature); S<sub>2</sub>/S<sub>1</sub> = P<sub>2</sub>/P<sub>1</sub>.`,
        why: `Henry’s law specifically describes the pressure–solubility relationship for gases.`,
        steps: [
          `Gas solubility directly proportional to pressure → <strong>Henry’s law</strong>.`
        ],
        final: `Henry’s law. <strong>Answer: B</strong>.`,
        others: `Boyle’s, Charles’s, and Gay-Lussac’s laws relate P, V, and T of a gas, not the solubility of a gas in a liquid.`
      }
    },
    {
      id: '6.37', part: 6, number: '6.37', topic: 'Henry’s law',
      question: `Solubility of a gas is 20 g/L at 40 Pa. what is the pressure when the solubility is 10 g/L`,
      choices: [
        { id: 'A', text: `20 Pa` },
        { id: 'B', text: `200 Pa` },
        { id: 'C', text: `400 Pa` },
        { id: 'D', text: `800 Pa` }
      ],
      correctAnswer: 'A',
      hint: `By Henry’s law, S<sub>1</sub>/P<sub>1</sub> = S<sub>2</sub>/P<sub>2</sub>. Halving the solubility halves the pressure.`,
      sourceNote: `The question and choices use Pa, while the source’s worked solution writes kPa. The ratio and choice A (20) are unchanged; units here follow the printed question (Pa).`,
      solution: {
        ask: `Find the pressure at which gas solubility is 10 g/L, given 20 g/L at 40 Pa.`,
        given: `S<sub>1</sub> = 20 g/L; P<sub>1</sub> = 40 Pa; S<sub>2</sub> = 10 g/L; constant temperature.`,
        concept: `Henry’s law.`,
        rule: `S<sub>2</sub>/S<sub>1</sub> = P<sub>2</sub>/P<sub>1</sub> → P<sub>2</sub> = S<sub>2</sub>P<sub>1</sub>/S<sub>1</sub>`,
        why: `Gas solubility is directly proportional to pressure at constant temperature.`,
        steps: [
          `P<sub>2</sub> = (S<sub>2</sub> × P<sub>1</sub>) ÷ S<sub>1</sub>`,
          `P<sub>2</sub> = (10 × 40) ÷ 20`,
          `P<sub>2</sub> = <strong>20 Pa</strong>`
        ],
        final: `20 Pa. <strong>Answer: A</strong>.`,
        others: `B (200) and C (400) use incorrect ratios. D (800) would correspond to a much higher solubility, not half. Check: halving solubility at proportional pressure halves 40 Pa to 20 Pa.`
      }
    },
    {
      id: '6.38', part: 6, number: '6.38', topic: 'Henry’s law',
      question: `Solubility of a gas in liquid increases by ...`,
      choices: [
        { id: 'A', text: `Decrease of pressure` },
        { id: 'B', text: `Increase of stirring` },
        { id: 'C', text: `Lowering temperature.` },
        { id: 'D', text: `Increase of volume` }
      ],
      correctAnswer: 'C',
      hint: `For most gases, dissolving is exothermic. What happens to gas solubility when the liquid is cooled?`,
      solution: {
        ask: `Which change increases the solubility of a gas in a liquid?`,
        given: `Gas solubility behaviour.`,
        concept: `Effect of temperature on gas solubility.`,
        rule: `Gas solubility increases with increasing pressure and decreases with increasing temperature; therefore lowering temperature increases solubility.`,
        why: `Cooling lowers the kinetic energy of dissolved gas molecules, making them less likely to escape; gas solubility is greater at lower temperature.`,
        steps: [
          `Decreasing pressure (A) decreases gas solubility (Henry’s law).`,
          `Stirring (B) affects dissolving rate, not equilibrium solubility.`,
          `Lowering temperature (C) increases gas solubility.`,
          `Volume change (D) is not the controlling variable for solubility.`
        ],
        final: `Lowering temperature. <strong>Answer: C</strong>.`,
        others: `A decreases solubility by Henry’s law. B speeds dissolving but does not increase the equilibrium amount dissolved. D is not a factor in Henry’s law.`
      }
    },
    {
      id: '6.39', part: 6, number: '6.39', topic: 'Henry’s law',
      question: `How to make carbon dioxide dissolve in liquid`,
      choices: [
        { id: 'A', text: `Stirring` },
        { id: 'B', text: `Low pressure` },
        { id: 'C', text: `High temperature` },
        { id: 'D', text: `Low temperature` }
      ],
      correctAnswer: 'D',
      hint: `Gas solubility increases at lower temperature and higher pressure. Which option matches one of those?`,
      solution: {
        ask: `Choose the condition that helps CO<sub>2</sub> dissolve in a liquid.`,
        given: `Gas solubility and temperature/pressure.`,
        concept: `Henry’s law and temperature effect.`,
        rule: `Gas solubility increases when temperature decreases and pressure increases.`,
        why: `Cooling keeps more CO<sub>2</sub> dissolved; this is why carbonated drinks are kept cold and pressurized.`,
        steps: [
          `Low temperature increases gas solubility.`,
          `High pressure would also help, but “low pressure” (B) does not.`,
          `High temperature (C) decreases solubility; stirring (A) only speeds the process, not the dissolved amount at equilibrium.`,
          `Best choice: <strong>low temperature</strong>.`
        ],
        final: `Low temperature. <strong>Answer: D</strong>.`,
        others: `A affects rate, not solubility. B lowers dissolved gas (Henry’s law). C drives dissolved gas out because gas solubility decreases at higher temperature.`
      }
    },
    {
      id: '6.40', part: 6, number: '6.40', topic: 'Colligative properties',
      question: `Which is not one of the colligative properties of solutions`,
      choices: [
        { id: 'A', text: `Boiling point elevation` },
        { id: 'B', text: `Osmotic pressure` },
        { id: 'C', text: `Density` },
        { id: 'D', text: `Depression of freezing point` }
      ],
      correctAnswer: 'C',
      hint: `Colligative properties depend on the number of solute particles, not on the solute’s identity. Which option is a general physical property of matter unrelated to particle count?`,
      solution: {
        ask: `Identify the property that is NOT colligative.`,
        given: `Four properties.`,
        concept: `Colligative properties.`,
        rule: `Colligative properties: vapor pressure lowering, boiling point elevation, freezing point depression, osmotic pressure. They depend on the number of solute particles.`,
        why: `Density depends on mass and volume and the identity of the substance, not just the number of solute particles.`,
        steps: [
          `A, B, and D are colligative properties from the four listed in the source.`,
          `C (density) is not colligative — it does not depend simply on solute particle count.`
        ],
        final: `Density. <strong>Answer: C</strong>.`,
        others: `Boiling point elevation, osmotic pressure, and freezing point depression all depend on the concentration of solute particles and are colligative properties.`
      }
    },
    {
      id: '6.41', part: 6, number: '6.41', topic: 'Colligative properties',
      question: `Which is not one of the colligative properties of solutions`,
      choices: [
        { id: 'A', text: `Osmotic pressure` },
        { id: 'B', text: `Vapor pressure lowering` },
        { id: 'C', text: `Atmospheric pressure` },
        { id: 'D', text: `Boiling point elevation` }
      ],
      correctAnswer: 'C',
      hint: `Which of these is a property of the atmosphere rather than a change caused by adding solute to a solvent?`,
      solution: {
        ask: `Identify the property that is NOT colligative.`,
        given: `Four properties.`,
        concept: `Colligative properties.`,
        rule: `Colligative properties include vapor pressure lowering, boiling point elevation, freezing point depression, and osmotic pressure.`,
        why: `Atmospheric pressure is caused by the weight of air; it is not a solution colligative property.`,
        steps: [
          `A, B, and D are colligative properties.`,
          `C (atmospheric pressure) is unrelated to solute particle concentration in a solution.`
        ],
        final: `Atmospheric pressure. <strong>Answer: C</strong>.`,
        others: `Osmotic pressure, vapor pressure lowering, and boiling point elevation all depend on the number of solute particles in solution.`
      }
    },
    {
      id: '6.42', part: 6, number: '6.42', topic: 'Colligative properties',
      question: `Vapor pressure ........ number of solute particles in solvent`,
      choices: [
        { id: 'A', text: `Increase by increase of` },
        { id: 'B', text: `Not affected by` },
        { id: 'C', text: `Decrease by increase` },
        { id: 'D', text: `Decrease by decrease` }
      ],
      correctAnswer: 'C',
      hint: `Solute particles occupy part of the liquid surface and make it harder for solvent particles to escape. What happens to vapor pressure as solute amount increases?`,
      solution: {
        ask: `How does vapor pressure change as the number of solute particles increases?`,
        given: `Colligative property: vapor pressure lowering.`,
        concept: `Vapor pressure lowering.`,
        rule: `Adding nonvolatile solute particles lowers vapor pressure; more solute particles → greater lowering.`,
        why: `Solute particles block part of the surface and reduce the number of solvent particles that can escape into the vapor phase.`,
        steps: [
          `More solute particles at the surface → fewer solvent particles escape → lower vapor pressure.`,
          `So vapor pressure <strong>decreases by increase</strong> of solute particles.`
        ],
        final: `Decrease by increase. <strong>Answer: C</strong>.`,
        others: `A is the opposite. B is wrong because vapor pressure does depend on solute particle count. D reverses the relationship: decreasing solute particles raises vapor pressure.`
      }
    },
    {
      id: '6.43', part: 6, number: '6.43', topic: 'Colligative properties',
      question: `Effect of 1mol NaCl is lower than the effect of.....`,
      choices: [
        { id: 'A', text: `1 mol KCl` },
        { id: 'B', text: `1 mol MgO` },
        { id: 'C', text: `1 mol HBr` },
        { id: 'D', text: `1 mol AlCl<sub>3</sub>` }
      ],
      correctAnswer: 'D',
      hint: `Colligative effects depend on the number of ions produced per formula unit. Count ions for each salt: NaCl → 2, AlCl<sub>3</sub> → ?`,
      solution: {
        ask: `Which 1 mol sample has a greater colligative effect than 1 mol NaCl?`,
        given: `1 mol each of KCl, MgO, HBr, AlCl<sub>3</sub>; compare with 1 mol NaCl.`,
        concept: `Van’t Hoff factor / number of ions and colligative properties.`,
        rule: `The effect depends on the number of dissolved particles: NaCl → Na<sup>+</sup> + Cl<sup>−</sup> = 2 particles per formula unit.`,
        why: `A compound that produces more ions per formula unit has a larger colligative effect at the same molar amount.`,
        steps: [
          `NaCl → Na<sup>+</sup> + Cl<sup>−</sup>: 2 ions per mol.`,
          `KCl → 2 ions; MgO → 2 ions (Mg<sup>2+</sup> + O<sup>2−</sup>); HBr → 2 ions.`,
          `AlCl<sub>3</sub> → Al<sup>3+</sup> + 3Cl<sup>−</sup>: <strong>4 ions per mol</strong>.`,
          `Therefore 1 mol AlCl<sub>3</sub> has a larger effect than 1 mol NaCl.`
        ],
        final: `1 mol AlCl<sub>3</sub>. <strong>Answer: D</strong>.`,
        others: `KCl, MgO, and HBr each produce 2 ions per formula unit like NaCl, so at 1 mol their ideal colligative effects are comparable, not larger.`
      }
    },
    {
      id: '6.44', part: 6, number: '6.44', topic: 'Colligative properties',
      question: `the difference between the solution boiling point and the pure solvent boiling point is ...`,
      choices: [
        { id: 'A', text: `Boiling point depression` },
        { id: 'B', text: `Freezing point of solvent` },
        { id: 'C', text: `Boiling point elevation` },
        { id: 'D', text: `Boiling point of solute` }
      ],
      correctAnswer: 'C',
      hint: `A solution boils at a higher temperature than the pure solvent. What is the increase called?`,
      solution: {
        ask: `Name the difference between the boiling point of a solution and that of the pure solvent.`,
        given: `Definition.`,
        concept: `Boiling point elevation.`,
        rule: `ΔT<sub>b</sub> = T<sub>b</sub>(solution) − T<sub>b</sub>(pure solvent) = K<sub>b</sub> × m.`,
        why: `Adding a nonvolatile solute raises the boiling point; the increase is boiling point elevation.`,
        steps: [
          `T<sub>b</sub>(solution) > T<sub>b</sub>(pure solvent)`,
          `Difference = <strong>boiling point elevation</strong>.`
        ],
        final: `Boiling point elevation. <strong>Answer: C</strong>.`,
        others: `A (“boiling point depression”) is not a real colligative effect — boiling point is elevated, not depressed. B is just the solvent’s boiling/freezing reference, and D is not the difference described.`
      }
    },
    {
      id: '6.45', part: 6, number: '6.45', topic: 'Colligative properties',
      question: `A solution of 0.5 m and K<sub>b</sub> = 0.5 °C/m. What is the b.p elevation?`,
      choices: [
        { id: 'A', text: `0 °C` },
        { id: 'B', text: `0.25 °C` },
        { id: 'C', text: `0.5 °C` },
        { id: 'D', text: `0.75 °C` }
      ],
      correctAnswer: 'B',
      hint: `Use ΔT<sub>b</sub> = K<sub>b</sub> × m.`,
      solution: {
        ask: `Calculate the boiling point elevation for a 0.5 m solution with K<sub>b</sub> = 0.5 °C/m.`,
        given: `m = 0.5 mol/kg; K<sub>b</sub> = 0.5 °C/m.`,
        concept: `Boiling point elevation calculation.`,
        rule: `ΔT<sub>b</sub> = K<sub>b</sub> × m`,
        why: `Boiling point elevation is proportional to molality for a non-electrolyte (as presented in the source).`,
        steps: [
          `ΔT<sub>b</sub> = 0.5 °C/m × 0.5 m`,
          `ΔT<sub>b</sub> = <strong>0.25 °C</strong>`
        ],
        final: `0.25 °C. <strong>Answer: B</strong>.`,
        others: `C (0.5 °C) just repeats the two given numbers instead of multiplying. A (0 °C) would mean no elevation. D (0.75 °C) is the sum, not the product.`
      }
    },
    {
      id: '6.46', part: 6, number: '6.46', topic: 'Colligative properties',
      question: `When the vapor pressure equals the atmospheric pressure ...`,
      choices: [
        { id: 'A', text: `Melting` },
        { id: 'B', text: `Dissolving` },
        { id: 'C', text: `Freezing point depression` },
        { id: 'D', text: `Boiling` }
      ],
      correctAnswer: 'D',
      hint: `What happens to a liquid when its vapor pressure reaches the surrounding atmospheric pressure?`,
      solution: {
        ask: `Identify the process that occurs when vapor pressure equals atmospheric pressure.`,
        given: `Vapor pressure = atmospheric pressure.`,
        concept: `Boiling.`,
        rule: `A liquid boils when its vapor pressure equals the external atmospheric pressure.`,
        why: `At that point bubbles of vapor can form throughout the liquid, not just at the surface.`,
        steps: [
          `Vapor pressure = atmospheric pressure → <strong>boiling</strong>.`
        ],
        final: `Boiling. <strong>Answer: D</strong>.`,
        others: `Melting and freezing involve solid–liquid equilibrium. Dissolving is solute dispersion. Freezing point depression is a colligative effect, not the definition of boiling.`
      }
    },
    {
      id: '6.47', part: 6, number: '6.47', topic: 'Colligative properties',
      question: `Boiling point elevation constant depends on ...`,
      choices: [
        { id: 'A', text: `Solute nature` },
        { id: 'B', text: `Solvent nature` },
        { id: 'C', text: `Solution molarity` },
        { id: 'D', text: `Solution molality` },
      ],
      correctAnswer: 'B',
      hint: `K<sub>b</sub> is a property of the solvent itself (for water it is 0.512 °C/m, for benzene 2.53 °C/m).`,
      solution: {
        ask: `What does the boiling point elevation constant K<sub>b</sub> depend on?`,
        given: `Definition of K<sub>b</sub>.`,
        concept: `Boiling point elevation constant.`,
        rule: `K<sub>b</sub> depends on the nature/identity of the solvent, not on solute identity or solution concentration.`,
        why: `Different solvents have different vapor pressures and enthalpies of vaporization, so each has its own K<sub>b</sub>.`,
        steps: [
          `K<sub>b</sub> is a solvent-specific constant (source note: “The constant K<sub>b</sub> changes with solvent.”).`,
          `It does not depend on solute nature, molarity, or molality; those affect ΔT<sub>b</sub> through the equation ΔT<sub>b</sub> = K<sub>b</sub> × m.`
        ],
        final: `Solvent nature. <strong>Answer: B</strong>.`,
        others: `A (solute nature) does not matter for ideal dilute solutions beyond particle count. C and D (concentration) affect the elevation ΔT<sub>b</sub>, not the constant K<sub>b</sub> itself.`
      }
    },
    {
      id: '6.48', part: 6, number: '6.48', topic: 'Colligative properties',
      question: `the difference between the solution freezing point and the pure solvent freezing point ...`,
      choices: [
        { id: 'A', text: `Boiling point depression` },
        { id: 'B', text: `Boiling point of solvent` },
        { id: 'C', text: `Freezing point depression` },
        { id: 'D', text: `Boiling point elevation` }
      ],
      correctAnswer: 'C',
      hint: `A solution freezes at a lower temperature than the pure solvent. What is this lowering called?`,
      solution: {
        ask: `Name the difference between the freezing point of a solution and that of the pure solvent.`,
        given: `Definition.`,
        concept: `Freezing point depression.`,
        rule: `ΔT<sub>f</sub> = T<sub>f</sub>(pure solvent) − T<sub>f</sub>(solution) = K<sub>f</sub> × m.`,
        why: `Adding a nonvolatile solute lowers the freezing point; the difference is freezing point depression.`,
        steps: [
          `Solution freezing point is lower than pure solvent freezing point.`,
          `The lowering is called <strong>freezing point depression</strong>.`
        ],
        final: `Freezing point depression. <strong>Answer: C</strong>.`,
        others: `A (“boiling point depression”) is not the term. B is just the solvent’s boiling point reference. D describes the boiling-point effect, not freezing.`
      }
    },
    {
      id: '6.49', part: 6, number: '6.49', topic: 'Colligative properties',
      question: `Adding solid salt to ice on roads in winter will ...`,
      choices: [
        { id: 'A', text: `Increase of F.p of ice and hardness of road` },
        { id: 'B', text: `Decrease the ice temperature and more hardness` },
        { id: 'C', text: `Increase of ice temperature and melts` },
        { id: 'D', text: `F.p depression of ice and melts` }
      ],
      correctAnswer: 'D',
      hint: `Salt lowers the freezing point of water. When salt is spread on icy roads, does that help the ice melt or freeze harder?`,
      solution: {
        ask: `What effect does adding solid salt have on ice on winter roads?`,
        given: `Salt (e.g., NaCl) added to ice.`,
        concept: `Freezing point depression and everyday applications.`,
        rule: `Adding solute lowers the freezing point of water.`,
        why: `The salt–water mixture has a lower freezing point than pure ice; at the ambient temperature the ice melts, helping clear the road.`,
        steps: [
          `Salt dissolves in the thin water layer on ice.`,
          `Solute particles lower the freezing point (freezing point depression).`,
          `Ice melts at a lower temperature → road clears.`
        ],
        final: `Freezing point depression of ice and melts. <strong>Answer: D</strong>.`,
        others: `A says freezing point increases, which is wrong. B says ice gets harder/colder, the opposite of de-icing. C says ice temperature increases and melts; although melting occurs, the scientifically stated mechanism is freezing point depression (D).`
      }
    },
    {
      id: '6.50', part: 6, number: '6.50', topic: 'Colligative properties',
      question: `when dissolving nonvolatile substance in a pure solvent ....`,
      choices: [
        { id: 'A', text: `B.p decreases and F.p increases` },
        { id: 'B', text: `B.p increases and F.p decreases` },
        { id: 'C', text: `B.p will not change` },
        { id: 'D', text: `Both B.p and F.p decrease` }
      ],
      correctAnswer: 'B',
      hint: `Adding a nonvolatile solute lowers vapor pressure. Lower vapor pressure means the liquid must be heated MORE to boil and cooled MORE to freeze.`,
      solution: {
        ask: `How does dissolving a nonvolatile solute affect the boiling point (B.p) and freezing point (F.p) of a solvent?`,
        given: `Nonvolatile solute added to pure solvent.`,
        concept: `Colligative effects on boiling and freezing points.`,
        rule: `Nonvolatile solute → vapor pressure lowers → boiling point increases and freezing point decreases.`,
        why: `Fewer solvent molecules escape, so a higher temperature is needed to reach atmospheric pressure (boil); the solid forms at a lower temperature.`,
        steps: [
          `Vapor pressure lowering occurs.`,
          `B.p increases (boiling point elevation).`,
          `F.p decreases (freezing point depression).`
        ],
        final: `B.p increases and F.p decreases. <strong>Answer: B</strong>.`,
        others: `A reverses both changes. C ignores boiling point elevation. D correctly says F.p decreases but wrongly says B.p also decreases.`
      }
    },
    {
      id: '6.51', part: 6, number: '6.51', topic: 'Colligative properties',
      question: `movement of solvent particles from lower to higher concentration is ...`,
      choices: [
        { id: 'A', text: `Molarity` },
        { id: 'B', text: `Dilution` },
        { id: 'C', text: `Osmosis` },
        { id: 'D', text: `Solubility` }
      ],
      correctAnswer: 'C',
      hint: `Which process moves solvent through a semipermeable membrane from a dilute solution (lower solute concentration) to a concentrated solution?`,
      solution: {
        ask: `Name the movement of solvent particles from lower to higher solute concentration.`,
        given: `Definition.`,
        concept: `Osmosis.`,
        rule: `Osmosis = movement of solvent particles through a semipermeable membrane from lower to higher solute concentration.`,
        why: `The solvent moves toward the side with more solute particles, equalizing the concentrations.`,
        steps: [
          `Solvent movement from lower to higher concentration (through a semipermeable membrane) = <strong>osmosis</strong>.`
        ],
        final: `Osmosis. <strong>Answer: C</strong>.`,
        others: `Molarity (A) is a concentration unit. Dilution (B) is adding solvent to lower concentration. Solubility (D) is the maximum amount of solute that can dissolve.`
      }
    }
  ]);
})();
