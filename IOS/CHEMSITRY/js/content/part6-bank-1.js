/* Part 6 — Mixtures and Solutions: Question Bank 6.1–6.32. */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;

  add([
    {
      id: '6.1', part: 6, number: '6.1', topic: 'Mixtures',
      question: `One of the mixture properties ....`,
      choices: [
        { id: 'A', text: `Components keep their properties` },
        { id: 'B', text: `Product of a chemical reaction` },
        { id: 'C', text: `Components are mixed with a fixed ratio` },
        { id: 'D', text: `Should be separated by chemical means` }
      ],
      correctAnswer: 'A',
      hint: `A mixture is a physical combination, not a chemical reaction. Do its components keep their own identities and properties?`,
      solution: {
        ask: `Choose a property of a mixture.`,
        given: `Statements A–D.`,
        concept: `Definition of a mixture.`,
        rule: `In a mixture, components are physically combined, keep their properties, and can be separated by physical means; composition is variable.`,
        why: `No chemical bonds form between the components of a mixture, so each substance retains its properties.`,
        steps: [
          `A is true: components keep their properties.`,
          `B is false: a mixture is not the product of a chemical reaction.`,
          `C is false: mixture composition can vary (not a fixed ratio).`,
          `D is false: mixtures are separated by physical methods.`
        ],
        final: `Components keep their properties. <strong>Answer: A</strong>.`,
        others: `B describes a compound, C describes a compound’s fixed composition, and D is wrong because physical separation methods (filtration, distillation, etc.) are used for mixtures.`
      }
    },
    {
      id: '6.2', part: 6, number: '6.2', topic: 'Mixtures',
      question: `One property of homogeneous mixtures ...`,
      choices: [
        { id: 'A', text: `Components cannot be distinguished` },
        { id: 'B', text: `Components separate by time` },
        { id: 'C', text: `Tyndall effect takes place in it` },
        { id: 'D', text: `Brownian motion takes place in it` }
      ],
      correctAnswer: 'A',
      hint: `“Homogeneous” means uniform throughout. Can you see separate phases or components?`,
      solution: {
        ask: `Choose a property of homogeneous mixtures.`,
        given: `Statements A–D.`,
        concept: `Homogeneous mixtures (solutions).`,
        rule: `A homogeneous mixture has uniform composition; components are evenly dispersed and cannot be distinguished by eye.`,
        why: `The mixture is the same throughout, with no visible boundaries between components.`,
        steps: [
          `A matches the definition: components cannot be distinguished.`,
          `B is false: homogeneous mixtures do not separate just by standing.`,
          `C and D describe colloids/suspensions, not true solutions.`
        ],
        final: `Components cannot be distinguished. <strong>Answer: A</strong>.`,
        others: `B is wrong because solutions are stable. Tyndall effect (C) and Brownian motion (D) are associated with colloids or suspensions, not homogeneous solutions.`
      }
    },
    {
      id: '6.3', part: 6, number: '6.3', topic: 'Mixtures',
      question: `Which is a homogeneous mixture?`,
      choices: [
        { id: 'A', text: `Mixed nuts` },
        { id: 'B', text: `Salad` },
        { id: 'C', text: `Fruits` },
        { id: 'D', text: `Salt dissolved in water` }
      ],
      correctAnswer: 'D',
      hint: `Which example looks the same throughout, with no visible separate pieces?`,
      solution: {
        ask: `Identify the homogeneous mixture among the options.`,
        given: `Mixed nuts, salad, fruits, salt dissolved in water.`,
        concept: `Homogeneous vs heterogeneous mixtures.`,
        rule: `A homogeneous mixture is uniform throughout with no visible boundaries.`,
        why: `Salt dissolves completely in water to form a single clear phase (salt water).`,
        steps: [
          `Mixed nuts, salad, and fruits are heterogeneous — you can see separate pieces.`,
          `Salt dissolved in water is uniform throughout → homogeneous.`
        ],
        final: `Salt dissolved in water. <strong>Answer: D</strong>.`,
        others: `A, B, and C are all heterogeneous mixtures because their components are visibly distinct.`
      }
    },
    {
      id: '6.4', part: 6, number: '6.4', topic: 'Mixtures',
      question: `We hear a fizzing sound when opening a soft drink can because of the escape of .... gas`,
      choices: [
        { id: 'A', text: `CO<sub>2</sub>` },
        { id: 'B', text: `H<sub>2</sub>O` },
        { id: 'C', text: `O<sub>2</sub>` },
        { id: 'D', text: `H<sub>2</sub>` }
      ],
      correctAnswer: 'A',
      hint: `Carbonated soft drinks are pressurized with a gas that dissolves in water and escapes as bubbles on opening.`,
      solution: {
        ask: `Identify the gas that escapes from a soft drink can and causes fizzing.`,
        given: `Opening a carbonated soft drink.`,
        concept: `Solutions of gases in liquids; carbonation.`,
        rule: `Carbonated drinks contain dissolved carbon dioxide, CO<sub>2</sub>, under pressure.`,
        why: `When the can is opened, pressure drops and dissolved CO<sub>2</sub> comes out of solution as bubbles, producing the fizzing sound.`,
        steps: [
          `Soft drinks are carbonated with CO<sub>2</sub>(g) dissolved in the liquid.`,
          `Opening lowers pressure; CO<sub>2</sub> escapes.`
        ],
        final: `CO<sub>2</sub>. <strong>Answer: A</strong>.`,
        others: `H<sub>2</sub>O is the solvent (a liquid, not the fizzing gas), O<sub>2</sub> is not used for carbonation, and H<sub>2</sub> is not present in soft drinks.`
      }
    },
    {
      id: '6.5', part: 6, number: '6.5', topic: 'Separating mixtures',
      question: `A way to separate heterogeneous mixtures of solid and liquid is ...`,
      choices: [
        { id: 'A', text: `Filtration` },
        { id: 'B', text: `Distillation` },
        { id: 'C', text: `Crystallization` },
        { id: 'D', text: `Sublimation` }
      ],
      correctAnswer: 'A',
      hint: `Which method uses a filter paper to trap insoluble solid particles while liquid passes through?`,
      solution: {
        ask: `Choose the method for separating an insoluble solid from a liquid.`,
        given: `Heterogeneous mixture of solid and liquid.`,
        concept: `Separation of mixtures by filtration.`,
        rule: `Filtration separates insoluble solids from liquids using a filter; solid is trapped, liquid passes through as filtrate.`,
        why: `Particle-size difference allows the filter to retain solid particles.`,
        steps: [
          `Insoluble solid particles are too large to pass through filter paper.`,
          `The liquid passes through.`,
          `This is <strong>filtration</strong>.`
        ],
        final: `Filtration. <strong>Answer: A</strong>.`,
        others: `B (distillation) separates miscible liquids or solvent from dissolved solid by boiling-point differences. C (crystallization) recovers a dissolved solid from solution. D (sublimation) separates a solid that vaporizes directly. None is the standard method for an insoluble solid–liquid mixture.`
      }
    },
    {
      id: '6.6', part: 6, number: '6.6', topic: 'Separating mixtures',
      question: `Sand and water can be separated by ....`,
      choices: [
        { id: 'A', text: `Sublimation` },
        { id: 'B', text: `Distillation` },
        { id: 'C', text: `Crystallization` },
        { id: 'D', text: `Filtration` }
      ],
      correctAnswer: 'D',
      hint: `Sand does not dissolve in water and can be trapped by filter paper.`,
      solution: {
        ask: `Which method separates sand from water?`,
        given: `Sand (insoluble solid) + water (liquid).`,
        concept: `Filtration.`,
        rule: `Filtration separates an insoluble solid from a liquid.`,
        why: `Sand particles are trapped by the filter while water passes through.`,
        steps: [
          `Sand and water form a heterogeneous mixture.`,
          `Pour through filter paper: sand stays, water passes.`,
          `Method = <strong>filtration</strong>.`
        ],
        final: `Filtration. <strong>Answer: D</strong>.`,
        others: `A (sublimation) needs a solid that turns directly to gas. B (distillation) is for separating liquids by boiling point or recovering dissolved solids, not necessary here. C (crystallization) is for dissolved solids.`
      }
    },
    {
      id: '6.7', part: 6, number: '6.7', topic: 'Separating mixtures',
      question: `Ink components can be separated by..`,
      choices: [
        { id: 'A', text: `Filtration` },
        { id: 'B', text: `Crystallization` },
        { id: 'C', text: `Chromatography` },
        { id: 'D', text: `Distillation` }
      ],
      correctAnswer: 'C',
      hint: `Which technique uses a solvent moving up paper or another stationary phase to separate coloured dyes?`,
      solution: {
        ask: `Identify the method used to separate components of ink.`,
        given: `Ink is a mixture of coloured components.`,
        concept: `Chromatography.`,
        rule: `Chromatography separates components based on how differently they move between stationary and mobile phases.`,
        why: `Different ink dyes travel at different rates with the solvent, producing separate spots.`,
        steps: [
          `Spot ink on chromatography paper and let solvent rise.`,
          `Components move different distances and separate.`,
          `This is <strong>chromatography</strong>.`
        ],
        final: `Chromatography. <strong>Answer: C</strong>.`,
        others: `Filtration, crystallization, and distillation do not separate the dissolved coloured dyes of ink in this way.`
      }
    },
    {
      id: '6.8', part: 6, number: '6.8', topic: 'Separating mixtures',
      question: `The change from solid to gas directly without melting and used as a separation method is ...`,
      choices: [
        { id: 'A', text: `Sublimation` },
        { id: 'B', text: `Distillation` },
        { id: 'C', text: `Crystallization` },
        { id: 'D', text: `Filtration` }
      ],
      correctAnswer: 'A',
      hint: `Which process goes solid → gas directly, without passing through the liquid state?`,
      solution: {
        ask: `Name the separation method based on solid-to-gas change without melting.`,
        given: `Definition.`,
        concept: `Sublimation.`,
        rule: `Sublimation = a solid changes directly to a gas without becoming liquid.`,
        why: `Some solids (e.g., iodine, camphor) sublime and can be separated from non-subliming solids this way.`,
        steps: [
          `Solid → gas directly = <strong>sublimation</strong>.`
        ],
        final: `Sublimation. <strong>Answer: A</strong>.`,
        others: `Distillation involves boiling/condensation of liquids. Crystallization forms crystals from solution. Filtration separates solids from liquids. None is the direct solid-to-gas change.`
      }
    },
    {
      id: '6.9', part: 6, number: '6.9', topic: 'Colloids & Tyndall effect',
      question: `The random movement of particles that are suspended in fluids ....`,
      choices: [
        { id: 'A', text: `Circular motion` },
        { id: 'B', text: `Fluid motion` },
        { id: 'C', text: `Vibrational motion` },
        { id: 'D', text: `Brownian motion` }
      ],
      correctAnswer: 'D',
      hint: `It is named after the botanist Robert Brown, who observed pollen grains jiggling in water.`,
      solution: {
        ask: `Name the random movement of suspended particles in a fluid.`,
        given: `Definition.`,
        concept: `Brownian motion.`,
        rule: `Brownian motion = random movement of particles suspended in a fluid, caused by collisions with fluid molecules.`,
        why: `Uneven collisions from fluid molecules make suspended particles jiggle randomly, preventing settling.`,
        steps: [
          `Random, zigzag movement of suspended particles = <strong>Brownian motion</strong>.`
        ],
        final: `Brownian motion. <strong>Answer: D</strong>.`,
        others: `A, B, and C do not name this specific phenomenon. Brownian motion is random (not circular or vibrational) and refers to the suspended particles’ motion, not bulk fluid flow.`
      }
    },
    {
      id: '6.10', part: 6, number: '6.10', topic: 'Colloids & Tyndall effect',
      question: `Which is scattering of a beam of light by a medium containing small suspended particles`,
      choices: [
        { id: 'A', text: `Tyndall effect` },
        { id: 'B', text: `Brownian motion` },
        { id: 'C', text: `Electrostatic` },
        { id: 'D', text: `Osmosis` }
      ],
      correctAnswer: 'A',
      hint: `Think of a visible beam of sunlight entering a dusty room or fog. Which effect makes the beam visible?`,
      solution: {
        ask: `Identify the scattering of light by small suspended particles.`,
        given: `Definition.`,
        concept: `Tyndall effect.`,
        rule: `Tyndall effect = scattering of a light beam by a medium containing small suspended particles (colloids/suspensions).`,
        why: `Suspended particles scatter light in different directions, making the beam visible.`,
        steps: [
          `Light beam scattered by suspended particles = <strong>Tyndall effect</strong>.`
        ],
        final: `Tyndall effect. <strong>Answer: A</strong>.`,
        others: `Brownian motion is random particle movement, not light scattering. Electrostatic refers to electric charges. Osmosis is solvent movement through a semipermeable membrane.`
      }
    },
    {
      id: '6.11', part: 6, number: '6.11', topic: 'Colloids & Tyndall effect',
      question: `Which is correct for Tyndall effect`,
      choices: [
        { id: 'A', text: `Light decomposition` },
        { id: 'B', text: `Random movement` },
        { id: 'C', text: `Light scattering` },
        { id: 'D', text: `Quick movement` }
      ],
      correctAnswer: 'C',
      hint: `What happens to light when it passes through fog, smoke, or a colloid?`,
      solution: {
        ask: `Choose the statement that correctly describes the Tyndall effect.`,
        given: `Options A–D.`,
        concept: `Tyndall effect.`,
        rule: `Tyndall effect = scattering of light by suspended particles.`,
        why: `Colloidal particles are large enough to scatter visible light, so a beam becomes visible.`,
        steps: [
          `Tyndall effect is <strong>light scattering</strong>.`
        ],
        final: `Light scattering. <strong>Answer: C</strong>.`,
        others: `Random movement (B) and quick movement (D) describe particle motion (Brownian motion), not light behaviour. A (light decomposition) is not the definition.`
      }
    },
    {
      id: '6.12', part: 6, number: '6.12', topic: 'Colloids & Tyndall effect',
      question: `Which is used to determine the amount of scattered particles?`,
      choices: [
        { id: 'A', text: `Tyndall effect` },
        { id: 'B', text: `Brownian motion` },
        { id: 'C', text: `Electrostatic` },
        { id: 'D', text: `Osmosis` }
      ],
      correctAnswer: 'A',
      hint: `The intensity of scattered light depends on how many suspended particles are present. Which effect is based on light scattering?`,
      solution: {
        ask: `Which phenomenon is used to determine the amount of suspended/scattered particles?`,
        given: `Options A–D.`,
        concept: `Applications of the Tyndall effect.`,
        rule: `Scattering of light by suspended particles (Tyndall effect) can be used to detect and estimate suspended particles in a medium.`,
        why: `More suspended particles scatter more light, so the Tyndall effect provides a way to assess their amount.`,
        steps: [
          `Light scattering by suspended particles is the Tyndall effect.`,
          `Its intensity relates to the amount/concentration of suspended particles.`
        ],
        final: `Tyndall effect. <strong>Answer: A</strong>.`,
        others: `Brownian motion (B) describes random movement of particles, not a light-based measurement. Electrostatic (C) and osmosis (D) are unrelated to counting scattered particles.`
      }
    },
    {
      id: '6.13', part: 6, number: '6.13', topic: 'Solutions & types',
      question: `Which is considered a solution?`,
      choices: [
        { id: 'A', text: `Homogeneous mixture` },
        { id: 'B', text: `Heterogeneous mixture` },
        { id: 'C', text: `Suspension` },
        { id: 'D', text: `Colloidal solution` }
      ],
      correctAnswer: 'A',
      hint: `A solution is uniform throughout: solute particles are evenly dispersed and not visible.`,
      solution: {
        ask: `Which type of mixture is a solution?`,
        given: `Options A–D.`,
        concept: `Solutions.`,
        rule: `A solution is a homogeneous mixture of two or more substances, with particles evenly dispersed.`,
        why: `Solutions are uniform and do not show Tyndall scattering or settle on standing.`,
        steps: [
          `Solution = <strong>homogeneous mixture</strong> (solute + solvent, one phase).`
        ],
        final: `Homogeneous mixture. <strong>Answer: A</strong>.`,
        others: `B (heterogeneous) has visibly separate components. C (suspension) has large particles that settle. D (colloid) is microscopically heterogeneous and scatters light.`
      }
    },
    {
      id: '6.14', part: 6, number: '6.14', topic: 'Solutions & types',
      question: `Air is a solution of the type ....`,
      choices: [
        { id: 'A', text: `Liquid in liquid` },
        { id: 'B', text: `Gas in gas` },
        { id: 'C', text: `Liquid in gas` },
        { id: 'D', text: `Solid in liquid` }
      ],
      correctAnswer: 'B',
      hint: `Air is a mixture of gases such as N<sub>2</sub>, O<sub>2</sub>, CO<sub>2</sub>, and Ar.`,
      solution: {
        ask: `Classify air as a solution.`,
        given: `Air = mixture of nitrogen, oxygen, carbon dioxide, argon, etc.`,
        concept: `Types of solutions.`,
        rule: `In air, both the solvent (mostly N<sub>2</sub>) and the other components are gases → gas in gas.`,
        why: `Air is a homogeneous mixture of gases.`,
        steps: [
          `Nitrogen is the major component (solvent) and oxygen/other gases are dissolved in it.`,
          `Gas dissolved in gas → <strong>gas in gas</strong>.`
        ],
        final: `Gas in gas. <strong>Answer: B</strong>.`,
        others: `A (liquid in liquid) would be like water + alcohol. C (liquid in gas) would be mist/aerosol. D (solid in liquid) would be salt water.`
      }
    },
    {
      id: '6.15', part: 6, number: '6.15', topic: 'Solutions & types',
      question: `Adding ammonia to water is ....`,
      choices: [
        { id: 'A', text: `Gas in liquid` },
        { id: 'B', text: `Liquid in solid` },
        { id: 'C', text: `Solid in solid` },
        { id: 'D', text: `Gas in gas` }
      ],
      correctAnswer: 'A',
      hint: `At room conditions, ammonia is a gas and water is a liquid.`,
      solution: {
        ask: `Classify the solution formed when ammonia is added to water.`,
        given: `Ammonia (gas) + water (liquid).`,
        concept: `Types of solutions.`,
        rule: `A gas dissolved in a liquid forms a gas-in-liquid solution.`,
        why: `Ammonia gas dissolves in water, which acts as the solvent.`,
        steps: [
          `Solute = NH<sub>3</sub> gas; solvent = water liquid.`,
          `Type = <strong>gas in liquid</strong>.`
        ],
        final: `Gas in liquid. <strong>Answer: A</strong>.`,
        others: `B (liquid in solid), C (solid in solid), and D (gas in gas) do not match the phases of ammonia (gas) and water (liquid).`
      }
    },
    {
      id: '6.16', part: 6, number: '6.16', topic: 'Solutions & types',
      question: `Sea water is considered .....`,
      choices: [
        { id: 'A', text: `Liquid in liquid` },
        { id: 'B', text: `Gas in gas` },
        { id: 'C', text: `Liquid in gas` },
        { id: 'D', text: `Solid in liquid` }
      ],
      correctAnswer: 'D',
      hint: `Sea water is salt (solid) dissolved in water (liquid).`,
      solution: {
        ask: `Classify sea water as a solution.`,
        given: `Sea water = dissolved salts + water.`,
        concept: `Types of solutions.`,
        rule: `A solid solute dissolved in a liquid solvent gives a solid-in-liquid solution.`,
        why: `Salts are solids at room conditions and water is the liquid solvent.`,
        steps: [
          `Solute: dissolved salts (solids); solvent: water (liquid).`,
          `Type = <strong>solid in liquid</strong>.`
        ],
        final: `Solid in liquid. <strong>Answer: D</strong>.`,
        others: `A would be two miscible liquids; B a gas mixture; C a liquid dispersed in gas (mist). Sea salt is solid in liquid water.`
      }
    },
    {
      id: '6.17', part: 6, number: '6.17', topic: 'Solutions & types',
      question: `Steel alloy is ....`,
      choices: [
        { id: 'A', text: `Homogeneous mixture` },
        { id: 'B', text: `Colloid mixture` },
        { id: 'C', text: `Heterogeneous mixture` },
        { id: 'D', text: `Suspension` }
      ],
      correctAnswer: 'A',
      hint: `An alloy is made by mixing molten metals so the atoms are uniformly distributed.`,
      solution: {
        ask: `Classify steel alloy.`,
        given: `Steel is an alloy (mostly iron with carbon and other elements).`,
        concept: `Alloys as solid solutions.`,
        rule: `Alloys are homogeneous mixtures of metals (or metals with nonmetals) in which atoms are evenly distributed.`,
        why: `Steel is made from molten metals, so its components form a uniform solid solution.`,
        steps: [
          `Alloy = homogeneous mixture (solid solution) of metallic elements.`,
          `Steel → <strong>homogeneous mixture</strong>.`
        ],
        final: `Homogeneous mixture. <strong>Answer: A</strong>.`,
        others: `B (colloid) and D (suspension) describe dispersed particles in a medium, not an alloy’s uniform solid solution. C (heterogeneous) would show separate phases; steel is uniform.`
      }
    },
    {
      id: '6.18', part: 6, number: '6.18', topic: 'Concentration',
      question: `A measure for the amount of solute in a specific amount of solvent or solution`,
      choices: [
        { id: 'A', text: `Volume of solution` },
        { id: 'B', text: `Mass of solution` },
        { id: 'C', text: `Concentration` },
        { id: 'D', text: `Solubility of solution` }
      ],
      correctAnswer: 'C',
      hint: `Percent by mass, percent by volume, molarity, and molality are all expressions of which quantity?`,
      solution: {
        ask: `Identify the term for the amount of solute in a given amount of solvent or solution.`,
        given: `Definition.`,
        concept: `Concentration.`,
        rule: `Concentration expresses the amount of solute per specified amount of solvent or solution.`,
        why: `Molarity, molality, percent by mass, and percent by volume are all concentration expressions.`,
        steps: [
          `Amount of solute in a specific amount of solvent/solution = <strong>concentration</strong>.`
        ],
        final: `Concentration. <strong>Answer: C</strong>.`,
        others: `Volume and mass of solution (A, B) are bulk properties, not measures of solute content. Solubility (D) is the maximum amount that can dissolve at given conditions, not the actual amount present.`
      }
    },
    {
      id: '6.19', part: 6, number: '6.19', topic: 'Concentration',
      question: `What is the percentage by mass of 5g of solute in 50g of water?`,
      choices: [
        { id: 'A', text: `5%` },
        { id: 'B', text: `9%` },
        { id: 'C', text: `10%` },
        { id: 'D', text: `12%` }
      ],
      correctAnswer: 'B',
      hint: `Percent by mass = mass of solute ÷ mass of SOLUTION × 100. The solution mass is solute + solvent.`,
      solution: {
        ask: `Find the mass percent of a solution containing 5 g solute in 50 g water.`,
        given: `mass solute = 5 g; mass water = 50 g.`,
        concept: `Percent by mass.`,
        rule: `% by mass = (mass solute ÷ total mass of solution) × 100`,
        why: `Total solution mass = solute + solvent = 5 g + 50 g = 55 g.`,
        steps: [
          `Mass of solution = 5 g + 50 g = 55 g.`,
          `% by mass = (5 g ÷ 55 g) × 100`,
          `% by mass ≈ 9.09% ≈ <strong>9%</strong>`
        ],
        final: `9% by mass. <strong>Answer: B</strong>.`,
        others: `C (10%) wrongly divides 5 by 50 (using only water mass) instead of 55. A (5%) treats the mass value as a percent. D (12%) does not match 5/55.`
      }
    },
    {
      id: '6.20', part: 6, number: '6.20', topic: 'Concentration',
      question: `What is the concentration of a solution contains 9mL of ethanol in 50mL of solution?`,
      choices: [
        { id: 'A', text: `9%` },
        { id: 'B', text: `18%` },
        { id: 'C', text: `25%` },
        { id: 'D', text: `36%` }
      ],
      correctAnswer: 'B',
      hint: `Use percent by volume = (volume of solute ÷ volume of solution) × 100.`,
      solution: {
        ask: `Calculate the percent by volume of 9 mL ethanol in 50 mL solution.`,
        given: `volume ethanol = 9 mL; volume solution = 50 mL.`,
        concept: `Percent by volume.`,
        rule: `% by volume = (volume solute ÷ volume solution) × 100`,
        why: `Both volumes are given in mL, so the ratio is directly usable.`,
        steps: [
          `% volume = (9 mL ÷ 50 mL) × 100`,
          `% volume = 0.18 × 100 = <strong>18%</strong>`
        ],
        final: `18% by volume. <strong>Answer: B</strong>.`,
        others: `A (9%) just repeats the solute volume. C (25%) and D (36%) do not equal 9/50 × 100.`
      }
    },
    {
      id: '6.21', part: 6, number: '6.21', topic: 'Concentration',
      question: `To prepare 1000 mL of 5% by volume HCl, you have to ....`,
      choices: [
        { id: 'A', text: `Add 50 mL HCl to 950 mL water` },
        { id: 'B', text: `Add 950 mL HCl to 5mL water` },
        { id: 'C', text: `Add 5 mL HCl to 950 mL water` },
        { id: 'D', text: `Add 5 mL HCl to 1000 mL water` }
      ],
      correctAnswer: 'A',
      hint: `5% by volume means 5 mL HCl in every 100 mL of solution. Scale that to 1000 mL total.`,
      solution: {
        ask: `Choose the correct recipe for 1000 mL of 5% by volume HCl.`,
        given: `Target volume = 1000 mL; concentration = 5% by volume.`,
        concept: `Preparing solutions by volume percent.`,
        rule: `volume HCl = (% / 100) × total volume`,
        why: `5% means 5 parts HCl per 100 parts solution; for 1000 mL, 5/100 × 1000 = 50 mL HCl is needed. The rest (950 mL) is water.`,
        steps: [
          `HCl volume = 0.05 × 1000 mL = 50 mL.`,
          `Water volume = 1000 mL − 50 mL = 950 mL.`,
          `Recipe: <strong>50 mL HCl + 950 mL water</strong>.`
        ],
        final: `Add 50 mL HCl to 950 mL water. <strong>Answer: A</strong>.`,
        others: `B reverses the amounts. C uses 5 mL HCl (which gives 0.5%, not 5%). D also uses only 5 mL HCl and adds too much water, making the concentration too low.`
      }
    },
    {
      id: '6.22', part: 6, number: '6.22', topic: 'Concentration',
      question: `Which unit represents molarity?`,
      choices: [
        { id: 'A', text: `Mol / mL` },
        { id: 'B', text: `mL / mol` },
        { id: 'C', text: `L / mol` },
        { id: 'D', text: `Mol / L` }
      ],
      correctAnswer: 'D',
      hint: `Molarity is moles of solute per litre of solution.`,
      solution: {
        ask: `Choose the unit of molarity.`,
        given: `Definition of molarity.`,
        concept: `Molarity units.`,
        rule: `Molarity (M) = moles of solute ÷ litres of solution = mol/L.`,
        why: `“Molar” means moles per litre of solution.`,
        steps: [
          `Molarity = mol solute / L solution → unit <strong>mol/L</strong>.`
        ],
        final: `Mol / L. <strong>Answer: D</strong>.`,
        others: `A (mol/mL) would be 1000 times larger than M and is not standard. B and C are reciprocal units (volume per mole), not moles per volume.`
      }
    },
    {
      id: '6.23', part: 6, number: '6.23', topic: 'Molarity & dilution',
      question: `What is the molarity of 0.5 mol of HCl and 10 L of volume`,
      choices: [
        { id: 'A', text: `0.005 M` },
        { id: 'B', text: `0.05 M` },
        { id: 'C', text: `0.5 M` },
        { id: 'D', text: `5 M` }
      ],
      correctAnswer: 'B',
      hint: `M = moles ÷ litres of solution.`,
      solution: {
        ask: `Calculate the molarity of 0.5 mol HCl in 10 L of solution.`,
        given: `n = 0.5 mol; V = 10 L.`,
        concept: `Molarity calculation.`,
        rule: `M = n / V(L)`,
        why: `Molarity is moles of solute per litre of solution.`,
        steps: [
          `M = 0.5 mol ÷ 10 L`,
          `M = <strong>0.05 mol/L = 0.05 M</strong>`
        ],
        final: `0.05 M. <strong>Answer: B</strong>.`,
        others: `A (0.005) misplaces a decimal; C (0.5) forgets to divide by 10; D (5) would be 0.5 mol in 0.1 L.`
      }
    },
    {
      id: '6.24', part: 6, number: '6.24', topic: 'Molarity & dilution',
      question: `What is the molarity of a 8 L solution with 4 mol of table salt NaCl`,
      choices: [
        { id: 'A', text: `0.5 M` },
        { id: 'B', text: `2.5 M` },
        { id: 'C', text: `4 M` },
        { id: 'D', text: `1.2 M` }
      ],
      correctAnswer: 'A',
      hint: `Divide 4 mol by 8 L.`,
      solution: {
        ask: `Find the molarity of 4 mol NaCl dissolved to make 8 L of solution.`,
        given: `n = 4 mol; V = 8 L.`,
        concept: `Molarity.`,
        rule: `M = n / V(L)`,
        why: `Molarity compares moles of solute to litres of solution.`,
        steps: [
          `M = 4 mol ÷ 8 L = <strong>0.5 M</strong>.`
        ],
        final: `0.5 M. <strong>Answer: A</strong>.`,
        others: `B (2.5), C (4), and D (1.2) do not result from 4 ÷ 8. C just repeats the mole value as if it were molarity.`
      }
    },
    {
      id: '6.25', part: 6, number: '6.25', topic: 'Molarity & dilution',
      question: `Find the molarity of a solution made by dissolving 10 g of NaOH in 1L of solution (Na=23, O=16, H=1)`,
      choices: [
        { id: 'A', text: `0.25 M` },
        { id: 'B', text: `0.5 M` },
        { id: 'C', text: `0.75 M` },
        { id: 'D', text: `1.5 M` }
      ],
      correctAnswer: 'A',
      hint: `First find the molar mass of NaOH, convert 10 g to moles, then divide by 1 L.`,
      solution: {
        ask: `Calculate the molarity of 10 g NaOH in 1 L of solution.`,
        given: `mass = 10 g; V = 1 L; Na = 23, O = 16, H = 1.`,
        concept: `Molarity from mass of solute.`,
        rule: `MM(NaOH) = 40 g/mol; n = m/MM; M = n/V(L).`,
        why: `Molarity uses moles, so the mass must first be converted to moles.`,
        steps: [
          `MM NaOH = 23 + 16 + 1 = 40 g/mol.`,
          `n = 10 g ÷ 40 g/mol = 0.25 mol.`,
          `M = 0.25 mol ÷ 1 L = <strong>0.25 M</strong>.`
        ],
        final: `0.25 M. <strong>Answer: A</strong>.`,
        others: `B (0.5 M) would be 20 g NaOH per litre; C (0.75 M) would be 30 g; D (1.5 M) would be 60 g per litre.`
      }
    },
    {
      id: '6.26', part: 6, number: '6.26', topic: 'Molarity & dilution',
      question: `Calculate the number of moles in a 0.5 L solution of a concentration of 2.4 M`,
      choices: [
        { id: 'A', text: `1.2 mol` },
        { id: 'B', text: `2.4 mol` },
        { id: 'C', text: `4.8 mol` },
        { id: 'D', text: `7.2 mol` }
      ],
      correctAnswer: 'A',
      hint: `Rearrange M = n/V to n = M × V(L).`,
      solution: {
        ask: `Find the moles of solute in 0.5 L of 2.4 M solution.`,
        given: `V = 0.5 L; M = 2.4 mol/L.`,
        concept: `Moles from molarity and volume.`,
        rule: `n = M × V(L)`,
        why: `2.4 mol per litre × 0.5 L gives the moles in half a litre.`,
        steps: [
          `n = 2.4 mol/L × 0.5 L`,
          `n = <strong>1.2 mol</strong>`
        ],
        final: `1.2 mol. <strong>Answer: A</strong>.`,
        others: `B repeats the molarity as moles. C (4.8) would be 2 L of 2.4 M. D (7.2) would be 3 L.`
      }
    },
    {
      id: '6.27', part: 6, number: '6.27', topic: 'Molarity & dilution',
      question: `Calculate the number of moles in 100 mL of 0.2 M solution of silver nitrate`,
      choices: [
        { id: 'A', text: `0.01` },
        { id: 'B', text: `0.02` },
        { id: 'C', text: `0.1` },
        { id: 'D', text: `0.2` }
      ],
      correctAnswer: 'B',
      hint: `Convert 100 mL to litres (0.1 L) before using n = M × V.`,
      solution: {
        ask: `Find the moles in 100 mL of 0.2 M AgNO<sub>3</sub> solution.`,
        given: `V = 100 mL = 0.100 L; M = 0.2 mol/L.`,
        concept: `Moles from molarity; volume unit conversion.`,
        rule: `n = M × V(L); 1 L = 1000 mL`,
        why: `Molarity uses litres, so 100 mL must be converted to 0.1 L.`,
        steps: [
          `V = 100 mL ÷ 1000 = 0.1 L.`,
          `n = 0.2 mol/L × 0.1 L = <strong>0.02 mol</strong>.`
        ],
        final: `0.02 mol. <strong>Answer: B</strong>.`,
        others: `A (0.01) would be 50 mL of 0.2 M or 100 mL of 0.1 M. C (0.1) is the volume in litres, not moles. D (0.2) is the molarity value.`
      }
    },
    {
      id: '6.28', part: 6, number: '6.28', topic: 'Molarity & dilution',
      question: `What is the volume of a standard solution of KI of 2 M needed to prepare 0.2 L of 1 M solution?`,
      choices: [
        { id: 'A', text: `100 mL` },
        { id: 'B', text: `200 mL` },
        { id: 'C', text: `300 mL` },
        { id: 'D', text: `400 mL` }
      ],
      correctAnswer: 'A',
      hint: `Use M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>: (2 M)(V<sub>1</sub>) = (1 M)(0.2 L).`,
      solution: {
        ask: `Find the volume of 2 M KI stock needed to make 0.2 L of 1 M KI.`,
        given: `M<sub>1</sub> = 2 M; M<sub>2</sub> = 1 M; V<sub>2</sub> = 0.2 L.`,
        concept: `Dilution: M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>.`,
        rule: `V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub> / M<sub>1</sub>`,
        why: `Dilution adds solvent, so moles of solute stay the same: M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>.`,
        steps: [
          `V<sub>1</sub> = (1 M × 0.2 L) ÷ 2 M`,
          `V<sub>1</sub> = 0.1 L = <strong>100 mL</strong>`
        ],
        final: `100 mL of 2 M KI. <strong>Answer: A</strong>.`,
        others: `B (200 mL) is the final volume V<sub>2</sub>. C (300 mL) and D (400 mL) would contain too many moles of KI and give a concentration above 1 M after dilution to 0.2 L.`
      }
    },
    {
      id: '6.29', part: 6, number: '6.29', topic: 'Molarity & dilution',
      question: `How much water should be added to 300 mL of acid solution of 5 M to be 2 M in concentration?`,
      choices: [
        { id: 'A', text: `750 mL` },
        { id: 'B', text: `450 mL` },
        { id: 'C', text: `250 mL` },
        { id: 'D', text: `120 mL` }
      ],
      correctAnswer: 'B',
      hint: `First find the final total volume using M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>. Then subtract the initial 300 mL to find the water ADDED.`,
      solution: {
        ask: `Find the volume of water to add to 300 mL of 5 M acid to make it 2 M.`,
        given: `M<sub>1</sub> = 5 M; V<sub>1</sub> = 300 mL; M<sub>2</sub> = 2 M.`,
        concept: `Dilution.`,
        rule: `M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>; water added = V<sub>2</sub> − V<sub>1</sub>.`,
        why: `The final volume V<sub>2</sub> includes the original 300 mL plus the water added.`,
        steps: [
          `V<sub>2</sub> = M<sub>1</sub>V<sub>1</sub> / M<sub>2</sub> = (5 × 300) / 2 = 750 mL.`,
          `Water added = 750 mL − 300 mL = <strong>450 mL</strong>.`
        ],
        final: `450 mL of water. <strong>Answer: B</strong>.`,
        others: `A (750 mL) is the final total volume, not the water added. C and D would give final volumes of 550 mL and 420 mL, which do not produce a 2 M solution.`
      }
    },
    {
      id: '6.30', part: 6, number: '6.30', topic: 'Molality',
      question: `Moles of solute in 1 kg of solvent is ...`,
      choices: [
        { id: 'A', text: `Molarity` },
        { id: 'B', text: `Molality` },
        { id: 'C', text: `Mole fraction` },
        { id: 'D', text: `Percentage by mass` }
      ],
      correctAnswer: 'B',
      hint: `Which concentration unit uses kilograms of SOLVENT rather than litres of solution?`,
      solution: {
        ask: `Name the concentration unit defined as moles of solute per 1 kg of solvent.`,
        given: `Definition.`,
        concept: `Molality.`,
        rule: `Molality (m) = moles of solute ÷ kilograms of solvent.`,
        why: `Unlike molarity (per litre of solution), molality uses mass of solvent and is temperature-independent.`,
        steps: [
          `Moles solute per 1 kg solvent = <strong>molality</strong>.`
        ],
        final: `Molality. <strong>Answer: B</strong>.`,
        others: `Molarity (A) is moles per litre of solution. Mole fraction (C) is a ratio of moles of one component to total moles. Percentage by mass (D) is mass solute per 100 g solution.`
      }
    },
    {
      id: '6.31', part: 6, number: '6.31', topic: 'Molality',
      question: `Mol/kg is the unit of ...`,
      choices: [
        { id: 'A', text: `Mole fraction` },
        { id: 'B', text: `Molarity` },
        { id: 'C', text: `Molality` },
        { id: 'D', text: `Percentage by mass` }
      ],
      correctAnswer: 'C',
      hint: `Look at the denominator: kg of what? The unit mol/kg belongs to which concentration term?`,
      solution: {
        ask: `Identify the quantity measured in mol/kg.`,
        given: `Unit: mol/kg.`,
        concept: `Units of concentration.`,
        rule: `Molality = mol solute / kg solvent → unit mol/kg (m).`,
        why: `Mol/kg is the defining unit of molality.`,
        steps: [
          `mol/kg = <strong>molality</strong>.`
        ],
        final: `Molality. <strong>Answer: C</strong>.`,
        others: `Molarity (B) has units mol/L. Mole fraction (A) is unitless. Percentage by mass (D) is a percent, not mol/kg.`
      }
    },
    {
      id: '6.32', part: 6, number: '6.32', topic: 'Molality',
      question: `Calculate molarity of a solution contains 20 mole in 1000g of water`,
      choices: [
        { id: 'A', text: `10` },
        { id: 'B', text: `15` },
        { id: 'C', text: `20` },
        { id: 'D', text: `40` }
      ],
      correctAnswer: 'C',
      hint: `The data are moles of solute and grams of solvent. Convert 1000 g to kg and divide moles by kg.`,
      sourceNote: `The source question says “molarity,” but moles of solute per 1000 g of water is actually the molality calculation. Source key C (20) is retained.`,
      solution: {
        ask: `Calculate the concentration value for 20 mol solute in 1000 g water (source wording: “molarity”).`,
        given: `n = 20 mol; mass of water = 1000 g = 1 kg.`,
        concept: `Molality (per kg solvent) — source calls it molarity.`,
        rule: `Molality = moles solute ÷ kg solvent`,
        why: `The denominator is given as mass of solvent (1000 g = 1 kg), so the calculation is molality; the source expects 20.`,
        steps: [
          `1 kg water; 20 mol solute.`,
          `m = 20 mol ÷ 1 kg = <strong>20 mol/kg</strong>.`,
          `Source answer: C (20).`
        ],
        final: `20. <strong>Answer: C</strong>.`,
        others: `A (10) would use 2 kg solvent; B (15) and D (40) do not match 20 ÷ 1. Without the solution volume or density, true molarity cannot be found, which is flagged in the source note.`
      }
    }
  ]);
})();
