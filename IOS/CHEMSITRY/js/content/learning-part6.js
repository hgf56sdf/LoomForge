/* Part 6 — Mixtures and Solutions: 10 concept-learning blocks. */
(function () {
  'use strict';

  window.CS.DATA.setLearning(6, [
    {
      id: 'b6-1', part: 6, number: 1, title: 'Mixtures: Homogeneous vs Heterogeneous', subtitle: 'What a mixture is and how to classify it', minutes: 8,
      explanation: [
        `A <strong>mixture</strong> is made of two or more substances physically mixed together. Unlike a compound, a mixture has a variable composition, its components keep their own properties, and it can be separated by physical methods.`,
        `In a <strong>homogeneous mixture</strong> (a solution), the composition is uniform and the components cannot be distinguished by eye — for example, salt water or air. In a <strong>heterogeneous mixture</strong>, the composition is not uniform and components can be seen or easily distinguished — for example, salad, nuts, or sand in water. Suspensions and colloids are heterogeneous.`
      ],
      definitions: [
        { term: 'Mixture', meaning: 'Two or more substances physically combined; components keep their properties and can be separated physically.' },
        { term: 'Homogeneous mixture', meaning: 'Uniform composition throughout; components cannot be distinguished by eye (e.g., salt water).' },
        { term: 'Heterogeneous mixture', meaning: 'Non-uniform composition; components are distinguishable (e.g., salad, sand and water).' },
        { term: 'Suspension', meaning: 'Heterogeneous mixture with large particles that settle on standing (e.g., muddy water).' },
        { term: 'Colloid', meaning: 'Heterogeneous mixture with medium-sized particles that do not settle easily and scatter light (e.g., milk, fog).' }
      ],
      formulas: [
        { expr: 'Mixture: variable composition, components keep properties, separated by physical means', meaning: 'Key criteria that distinguish a mixture from a compound.', symbols: 'A compound has a fixed ratio and new properties; a mixture does not.' }
      ],
      examples: [
        {
          problem: 'Classify each as homogeneous or heterogeneous: (a) mixed nuts, (b) salt dissolved in water, (c) salad, (d) air.',
          steps: [
            'Mixed nuts: visible different pieces → heterogeneous.',
            'Salt water: uniform, no visible salt → homogeneous.',
            'Salad: visibly different ingredients → heterogeneous.',
            'Air: uniform mixture of gases → homogeneous.'
          ],
          answer: '(a) heterogeneous, (b) homogeneous, (c) heterogeneous, (d) homogeneous.'
        }
      ],
      notes: [
        'A mixture is not the product of a chemical reaction; its components keep their identities.',
        'Mixtures do not have a fixed ratio — you can vary the amount of salt in water.',
        'Air is a homogeneous mixture of gases (mostly N₂ and O₂); carbonated drinks are gas-in-liquid mixtures.'
      ],
      mistakes: [
        'Saying mixtures always have a fixed composition (that describes compounds).',
        'Calling a homogeneous mixture a compound — salt water can still be separated by evaporation.',
        'Classifying milk, fog, or smoke as true homogeneous solutions; they are colloids with dispersed particles.'
      ],
      memorize: [
        'Mixture: physical combination, variable ratio, components keep properties.',
        'Homogeneous = uniform, one visible phase.',
        'Heterogeneous = non-uniform, components distinguishable; includes suspensions and colloids.'
      ],
      summary: 'Mixtures are physical combinations with variable composition. Homogeneous mixtures look uniform throughout, while heterogeneous mixtures have distinguishable components.',
      figure: { src: 'assets/images/learn-mixtures.png', alt: 'Diagram showing a mixture branching into heterogeneous mixture (clusters of red and green particles) and homogeneous mixture (evenly mixed red and green particles).', caption: 'Heterogeneous vs homogeneous mixture from the source notes.' }
    },
    {
      id: 'b6-2', part: 6, number: 2, title: 'Separating Mixtures', subtitle: 'Filtration, distillation, crystallization, chromatography, and sublimation', minutes: 9,
      explanation: [
        `Because mixture components keep their properties, they can be separated by physical methods that exploit differences in particle size, boiling point, solubility, or ability to sublime.`,
        `<strong>Filtration</strong> separates an insoluble solid from a liquid (sand and water, heterogeneous solid–liquid mixtures). <strong>Distillation</strong> separates homogeneous mixtures of liquids with different boiling points (or solvent from a dissolved solid). <strong>Crystallization</strong> recovers a dissolved solid from its solution. <strong>Chromatography</strong> separates dissolved components such as ink dyes. <strong>Sublimation</strong> separates a solid that changes directly to gas (e.g., iodine/camphor) from another solid.`,
        `For miscible liquids (liquids that mix completely, like ethanol and water), <strong>fractional distillation</strong> is used because simple filtration cannot separate them.`
      ],
      definitions: [
        { term: 'Filtration', meaning: 'Separating an insoluble solid from a liquid using filter paper.' },
        { term: 'Distillation', meaning: 'Separating liquids by differences in boiling point (vaporize then condense).' },
        { term: 'Fractional distillation', meaning: 'Distillation with a fractionating column to separate miscible liquids with close boiling points.' },
        { term: 'Crystallization', meaning: 'Recovering a pure solid from its solution by forming crystals.' },
        { term: 'Chromatography', meaning: 'Separating components (e.g., ink dyes) as they move at different rates through a stationary/mobile phase.' },
        { term: 'Sublimation', meaning: 'Solid → gas directly, without becoming liquid; used to separate subliming solids.' }
      ],
      formulas: [
        { expr: 'Method matches the property difference: filtration → particle size; distillation → boiling point; chromatography → differential migration; sublimation → solid-to-gas transition', meaning: 'Selection guide for separation methods.', symbols: 'Choose based on the type of mixture and property difference.' }
      ],
      examples: [
        {
          problem: 'Choose a method: (a) sand + water; (b) salt dissolved in water; (c) ink dyes; (d) ethanol + water (miscible liquids).',
          steps: [
            'Sand + water: insoluble solid in liquid → filtration.',
            'Salt + water: dissolved solid → crystallization or distillation (evaporate water).',
            'Ink dyes: chromatography.',
            'Ethanol + water: fractional distillation.'
          ],
          answer: '(a) filtration, (b) crystallization/distillation, (c) chromatography, (d) fractional distillation.'
        },
        {
          problem: 'Why can a mixture of sand and water be separated by filtration but salt water cannot?',
          steps: [
            'Sand particles are large and insoluble — trapped by filter paper.',
            'Salt is dissolved as individual ions and passes through the filter with water.'
          ],
          answer: 'Filtration requires an insoluble solid with larger particles.'
        }
      ],
      notes: [
        'Distillation separates miscible liquids by boiling point differences; fractional distillation is for miscible liquids.',
        'Chromatography is especially useful for separating small amounts of coloured components such as inks and dyes.',
        'Sublimation applies when one solid sublimes and the other does not.'
      ],
      mistakes: [
        'Trying to filter a true solution (dissolved solute passes through).',
        'Using simple filtration to separate miscible liquids — use distillation.',
        'Confusing crystallization (from solution) with sublimation (solid → gas).',
        'Forgetting that ink is separated by chromatography, not filtration or distillation.'
      ],
      memorize: [
        'Filtration: insoluble solid + liquid.',
        'Distillation: liquids by boiling point.',
        'Crystallization: dissolved solid from solution.',
        'Chromatography: ink/dye components.',
        'Sublimation: solid → gas directly.'
      ],
      summary: 'Mixture separation methods use physical property differences: filtration for insoluble solids, distillation for boiling-point differences, crystallization for dissolved solids, chromatography for dye components, and sublimation for solids that vaporize directly.'
    },
    {
      id: 'b6-3', part: 6, number: 3, title: 'Brownian Motion & the Tyndall Effect', subtitle: 'How colloids and suspensions behave', minutes: 7,
      explanation: [
        `<strong>Brownian motion</strong> is the random, zigzag movement of particles suspended in a fluid. It is caused by unbalanced collisions with fluid molecules and helps keep suspended particles from settling.`,
        `The <strong>Tyndall effect</strong> is the scattering of a beam of light by a medium containing small suspended particles. It makes a light beam visible in smoke, fog, dust, or a colloid. It can also be used to detect/estimate suspended particles because more suspended particles scatter more light.`,
        `These effects are characteristic of colloids/suspensions, not true solutions: dissolved ions and small molecules do not scatter light strongly enough to show a visible path.`
      ],
      definitions: [
        { term: 'Brownian motion', meaning: 'Random movement of particles suspended in a fluid, caused by collisions with fluid molecules.' },
        { term: 'Tyndall effect', meaning: 'Scattering of light by small suspended particles in a colloid or suspension.' }
      ],
      formulas: [
        { expr: 'Tyndall effect = light scattering by suspended particles (colloids/suspensions)', meaning: 'Distinguishes colloids from true solutions.', symbols: 'True solutions do not show a visible Tyndall path.' },
        { expr: 'Brownian motion = random movement of suspended particles in a fluid', meaning: 'Explains why fine particles do not simply settle out.', symbols: 'Caused by molecular collisions.' }
      ],
      examples: [
        {
          problem: 'A beam of sunlight is visible as it passes through a dusty room. Which effect is this?',
          steps: [
            'Dust particles suspended in air scatter the light.',
            'A visible light beam from scattering = Tyndall effect.'
          ],
          answer: 'Tyndall effect.'
        },
        {
          problem: 'A student shines a laser through salt water and through milk. Which shows a visible beam?',
          steps: [
            'Salt water is a true solution — ions are too small to scatter light noticeably.',
            'Milk is a colloid with larger dispersed particles — it scatters light.'
          ],
          answer: 'Milk shows the Tyndall effect; salt water does not.'
        }
      ],
      notes: [
        'Brownian motion = movement of particles; Tyndall effect = scattering of light by particles.',
        'The Tyndall effect can be used to determine the presence/amount of suspended particles.',
        'Polluted air, smoke, fog, and milk show Tyndall scattering; true solutions generally do not.'
      ],
      mistakes: [
        'Calling the random movement of particles “Tyndall effect” — that is Brownian motion.',
        'Calling light scattering “Brownian motion” — that is the Tyndall effect.',
        'Thinking true solutions like salt water show a strong Tyndall beam.'
      ],
      memorize: [
        'Brownian = random particle movement in a fluid.',
        'Tyndall = light scattering by suspended particles.',
        'Both are associated with colloids/suspensions, not true solutions.'
      ],
      summary: 'Brownian motion is the random jiggling of suspended particles caused by fluid-molecule collisions. The Tyndall effect is the scattering of light by those suspended particles, making a beam visible.'
    },
    {
      id: 'b6-4', part: 6, number: 4, title: 'Solutions & Types of Solutions', subtitle: 'Solute, solvent, alloys, and phase combinations', minutes: 8,
      explanation: [
        `A <strong>solution</strong> is a homogeneous mixture of two or more substances. The <strong>solute</strong> is the substance being dissolved (present in smaller amount), and the <strong>solvent</strong> is the dissolving medium (present in larger amount).`,
        `Solutions can be gases, liquids, or solids. Common types include gas in gas (air), gas in liquid (soft drinks, ammonia water), liquid in liquid (water + alcohol), liquid in solid (amalgam), solid in liquid (sea water), solid in solid (alloys like steel), gas in solid (smoke is often described as solid particles in gas; the source lists solid in gas for smoke), and solid in gas (smoke).`,
        `<strong>Alloys</strong> are homogeneous mixtures of metals or metals with nonmetals — for example, steel. They are made by mixing molten metals, so their components are evenly distributed.`
      ],
      definitions: [
        { term: 'Solution', meaning: 'A homogeneous mixture of solute and solvent, evenly dispersed.' },
        { term: 'Solute', meaning: 'Substance being dissolved; usually the component in smaller amount.' },
        { term: 'Solvent', meaning: 'Substance doing the dissolving; usually the component in larger amount.' },
        { term: 'Alloy', meaning: 'Homogeneous mixture of metals or metals with nonmetals (e.g., steel).' },
        { term: 'Amalgam', meaning: 'An alloy of mercury with another metal (liquid in solid type solution listed in the source).' }
      ],
      formulas: [
        { expr: 'Solution = solute + solvent (homogeneous, one phase)', meaning: 'Basic composition of a solution.', symbols: 'The solute and solvent can be solid, liquid, or gas.' }
      ],
      examples: [
        {
          problem: 'Identify the type of solution: (a) air, (b) ammonia dissolved in water, (c) sea water, (d) steel.',
          steps: [
            'Air: gas (O₂, CO₂, Ar) in gas (N₂) → gas in gas.',
            'Ammonia water: NH₃ gas in liquid water → gas in liquid.',
            'Sea water: dissolved salts (solids) in liquid water → solid in liquid.',
            'Steel: alloy of metals/nonmetal uniformly mixed → solid in solid homogeneous mixture.'
          ],
          answer: '(a) gas in gas; (b) gas in liquid; (c) solid in liquid; (d) solid-in-solid homogeneous mixture (alloy).'
        }
      ],
      notes: [
        'Air is a solution of gases; it is homogeneous.',
        'Sea water is a solid-in-liquid solution (salts dissolved in water).',
        'Ammonia added to water gives a gas-in-liquid solution.',
        'Smoke in the source Try It is classified as solid in gas.'
      ],
      mistakes: [
        'Calling sea water “liquid in liquid” — the dissolved salts are solids.',
        'Calling air “liquid in gas” — both the solvent and dissolved components are gases.',
        'Calling steel a heterogeneous mixture — alloys are homogeneous solid solutions.',
        'Forgetting that in a solution the solute is dispersed evenly and cannot be seen.'
      ],
      memorize: [
        'Solution = homogeneous mixture (solute + solvent).',
        'Air = gas in gas; ammonia water = gas in liquid; sea water = solid in liquid.',
        'Steel/alloys = homogeneous solid mixtures.'
      ],
      summary: 'A solution is a homogeneous solute–solvent mixture. Its type depends on the physical states of solute and solvent; alloys such as steel are homogeneous solid solutions.'
    },
    {
      id: 'b6-5', part: 6, number: 5, title: 'Concentration by Mass & Volume Percent', subtitle: 'Describing how much solute is present', minutes: 9,
      explanation: [
        `<strong>Concentration</strong> is a measure of the amount of solute in a specific amount of solvent or solution. It can be expressed as percent by mass, percent by volume, molarity, or molality.`,
        `<strong>Percent by mass</strong> compares the mass of solute to the total mass of solution (solute + solvent): % mass = (mass solute ÷ mass solution) × 100. <strong>Percent by volume</strong> compares the volume of solute to the total volume of solution: % volume = (volume solute ÷ volume solution) × 100.`,
        `A common mistake is using only the solvent mass/volume instead of the total solution. To prepare a percent-by-volume solution, add the solute volume plus enough solvent to reach the desired total volume.`
      ],
      definitions: [
        { term: 'Concentration', meaning: 'Amount of solute present in a specified amount of solvent or solution.' },
        { term: 'Percent by mass', meaning: 'Mass of solute per 100 parts of total solution mass.' },
        { term: 'Percent by volume', meaning: 'Volume of solute per 100 parts of total solution volume.' }
      ],
      formulas: [
        { expr: '% by mass = (mass of solute ÷ mass of solution) × 100', meaning: 'Mass percent; mass of solution = mass solute + mass solvent.', symbols: 'Use the same mass units for both; result is %. ' },
        { expr: '% by volume = (volume of solute ÷ volume of solution) × 100', meaning: 'Volume percent; volume of solution = total solution volume.', symbols: 'Use the same volume units for both; result is %.' }
      ],
      examples: [
        {
          problem: '5 g of solute is dissolved in 50 g of water. Find the mass percent.',
          steps: [
            'Mass of solution = 5 g + 50 g = 55 g.',
            '% by mass = (5 ÷ 55) × 100 = 9.09% ≈ 9%.'
          ],
          answer: '≈ 9% by mass.'
        },
        {
          problem: '9 mL of ethanol is present in 50 mL of solution. Find the volume percent.',
          steps: [
            '% by volume = (9 ÷ 50) × 100 = 18%.'
          ],
          answer: '18% by volume.'
        },
        {
          problem: 'Prepare 1000 mL of 5% by volume HCl. What volumes are needed?',
          steps: [
            'HCl volume = 0.05 × 1000 mL = 50 mL.',
            'Water volume = 1000 mL − 50 mL = 950 mL.'
          ],
          answer: 'Add 50 mL HCl to 950 mL water.'
        }
      ],
      notes: [
        'For mass percent, the denominator is the mass of the whole solution, not just the solvent.',
        'For volume percent, the denominator is the total volume of solution.',
        'Check units: if solute mass is in g and solvent mass in kg, convert first.',
        'In the source Try It 4.9, “200 mL H₂SO₄ in 1 L” is keyed as 16.66%, treating 1 L as water (total 1200 mL); the wording is flagged in the question note.'
      ],
      mistakes: [
        'Dividing by solvent mass only (e.g., 5/50 = 10% instead of 5/55 ≈ 9%).',
        'Mixing mL and L without converting.',
        'Preparing 1000 mL of 5% solution by adding 5 mL HCl to 950 mL water instead of 50 mL HCl to 950 mL water.'
      ],
      memorize: [
        '% mass = (mass solute ÷ total solution mass) × 100.',
        '% volume = (volume solute ÷ total solution volume) × 100.',
        'Solution mass = solute mass + solvent mass.'
      ],
      summary: 'Percent concentration compares the amount of solute with the total solution. For mass percent, add solute and solvent masses; for volume percent, use the total solution volume.'
    },
    {
      id: 'b6-6', part: 6, number: 6, title: 'Molarity & Dilution', subtitle: 'Moles per litre and the M₁V₁ = M₂V₂ equation', minutes: 10,
      explanation: [
        `<strong>Molarity (M)</strong> is the number of moles of solute per litre of solution: M = n/V(L). Its unit is mol/L, sometimes written mol·L⁻¹.`,
        `To find moles from molarity and volume: n = M × V(L). Always convert millilitres to litres first (100 mL = 0.100 L).`,
        `<strong>Dilution</strong> adds solvent to a solution, lowering its concentration while keeping the moles of solute unchanged. The key equation is <strong>M₁V₁ = M₂V₂</strong>. For “how much water is added,” first find the final total volume V₂, then subtract the initial volume V₁.`
      ],
      definitions: [
        { term: 'Molarity (M)', meaning: 'Moles of solute per litre of solution: mol/L.' },
        { term: 'Dilution', meaning: 'Adding solvent to lower concentration; moles of solute stay the same.' },
        { term: 'Standard/stock solution', meaning: 'The more concentrated solution used before dilution (M₁, V₁).' }
      ],
      formulas: [
        { expr: 'M = n ÷ V(L)', meaning: 'Molarity from moles and solution volume in litres.', symbols: 'M = molarity (mol/L); n = moles solute; V = litres of solution.' },
        { expr: 'n = M × V(L)', meaning: 'Moles of solute from molarity and volume.', symbols: 'V must be in litres.' },
        { expr: 'M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>', meaning: 'Dilution equation: moles of solute are conserved.', symbols: '1 = before dilution (stock); 2 = after dilution.' }
      ],
      examples: [
        {
          problem: 'Find the molarity of 10 g NaOH in 1 L solution. (Na = 23, O = 16, H = 1)',
          steps: [
            'MM(NaOH) = 23 + 16 + 1 = 40 g/mol.',
            'n = 10 g ÷ 40 g/mol = 0.25 mol.',
            'M = n/V = 0.25 mol ÷ 1 L = 0.25 M.'
          ],
          answer: '0.25 M.'
        },
        {
          problem: 'How many moles are in 100 mL of 0.2 M AgNO₃?',
          steps: [
            'V = 100 mL = 0.100 L.',
            'n = M × V = 0.2 mol/L × 0.100 L = 0.02 mol.'
          ],
          answer: '0.02 mol.'
        },
        {
          problem: 'What volume of 2 M KI is needed to prepare 0.2 L of 1 M KI?',
          steps: [
            'M₁V₁ = M₂V₂ → V₁ = (M₂V₂)/M₁.',
            'V₁ = (1 × 0.2) ÷ 2 = 0.1 L = 100 mL.'
          ],
          answer: '100 mL of 2 M KI.'
        },
        {
          problem: 'How much water is added to 300 mL of 5 M acid to make it 2 M?',
          steps: [
            'V₂ = M₁V₁/M₂ = (5 × 300)/2 = 750 mL (final total volume).',
            'Water added = 750 − 300 = 450 mL.'
          ],
          answer: '450 mL water.'
        }
      ],
      notes: [
        'Molarity is per litre of SOLUTION, not per litre of solvent.',
        '1 L = 1000 mL; 100 mL = 0.1 L; 250 mL = 0.25 L.',
        'In dilution problems, V₂ is the total final volume; subtract V₁ to get the volume of water added.',
        'The source question 6.32 asks “molarity” for 20 mol in 1000 g water, which is really molality; its key is 20.'
      ],
      mistakes: [
        'Using mL directly in M = n/V instead of converting to L.',
        'Using the solute mass instead of moles in the molarity formula.',
        'Reporting V₂ (750 mL in the example) when asked how much water was ADDED (450 mL).',
        'Multiplying M₁V₁ = M₂V₂ with mismatched units (keep both V in the same unit).'
      ],
      memorize: [
        'M = mol/L; n = M × V(L).',
        'M₁V₁ = M₂V₂ for dilution.',
        'Water added = V₂ − V₁.'
      ],
      summary: 'Molarity is moles of solute per litre of solution. Dilution conserves solute moles (M₁V₁ = M₂V₂), and “water added” is the final volume minus the initial volume.'
    },
    {
      id: 'b6-7', part: 6, number: 7, title: 'Molality & Linking Concentration Units', subtitle: 'Moles per kilogram of solvent', minutes: 8,
      explanation: [
        `<strong>Molality (m)</strong> is the number of moles of solute per kilogram of solvent: m = moles solute ÷ kg solvent. Its unit is mol/kg.`,
        `Molality differs from molarity: molarity uses litres of <em>solution</em>, while molality uses kilograms of <em>solvent</em>. Because mass does not change with temperature, molality is useful for colligative-property calculations.`,
        `To find molality: convert grams of solute to moles, convert grams of solvent to kilograms, then divide. To find moles from molarity, rearrange n = M × V(L).`
      ],
      definitions: [
        { term: 'Molality (m)', meaning: 'Moles of solute per kilogram of solvent; unit mol/kg.' },
        { term: 'Mole fraction', meaning: 'Moles of one component divided by total moles of all components (unitless).' },
        { term: 'Molarity (M)', meaning: 'Moles of solute per litre of solution (mol/L).' }
      ],
      formulas: [
        { expr: 'm = moles of solute ÷ mass of solvent (kg)', meaning: 'Molality definition.', symbols: 'm = molality (mol/kg); solvent mass must be in kg (1 kg = 1000 g).' },
        { expr: 'moles = mass (g) ÷ molar mass (g/mol)', meaning: 'Convert solute grams to moles before finding molality.', symbols: 'MM = molar mass.' }
      ],
      examples: [
        {
          problem: '50 g of C₁₀H₈ (M = 128 g/mol) is dissolved in 500 g of toluene. Find the molality.',
          steps: [
            'Moles C₁₀H₈ = 50 g ÷ 128 g/mol = 0.3906 mol.',
            'Solvent mass = 500 g = 0.500 kg.',
            'm = 0.3906 mol ÷ 0.500 kg = 0.781 mol/kg ≈ 0.78 m.'
          ],
          answer: '≈ 0.78 m.'
        },
        {
          problem: '20 mol of solute is dissolved in 1000 g of water. Find the molality.',
          steps: [
            '1000 g = 1 kg.',
            'm = 20 mol ÷ 1 kg = 20 mol/kg.'
          ],
          answer: '20 m (mol/kg).'
        }
      ],
      notes: [
        'Moles of solute in 1 kg of solvent is molality (source definition).',
        'Mol/kg is the unit of molality.',
        'When a question gives “moles per 1000 g water,” that is molality, even if the wording says molarity.'
      ],
      mistakes: [
        'Using litres of solution instead of kg of solvent.',
        'Forgetting to convert 500 g solvent to 0.500 kg (using 500 gives an answer 1000 times too small).',
        'Using the molar mass value directly as moles without dividing the given mass by it.'
      ],
      memorize: [
        'Molality = mol solute ÷ kg solvent; unit mol/kg.',
        'Molarity = mol solute ÷ L solution; unit mol/L.',
        '1 kg = 1000 g.'
      ],
      summary: 'Molality expresses moles of solute per kilogram of solvent. It differs from molarity because it uses mass of solvent, not volume of solution.'
    },
    {
      id: 'b6-8', part: 6, number: 8, title: 'Dissolving, Solubility & Henry’s Law', subtitle: 'How solids and gases dissolve', minutes: 9,
      explanation: [
        `<strong>Dissolving</strong> is the process in which solute particles are surrounded by solvent particles and dispersed evenly. The heat of dissolving is the total energy change when a solution forms.`,
        `The rate of dissolving increases with more solute surface area, stirring, and higher temperature. Solubility is the maximum amount of solute that dissolves in a given amount of solvent at a given temperature. For most solids, solubility increases with temperature; for gases, solubility <em>decreases</em> with increasing temperature.`,
        `<strong>Henry’s law:</strong> at constant temperature, the solubility of a gas in a liquid is directly proportional to the pressure of that gas above the liquid: S₂/S₁ = P₂/P₁ (or S = kP).`
      ],
      definitions: [
        { term: 'Dissolving', meaning: 'Process by which solute particles are surrounded by solvent particles and become evenly dispersed.' },
        { term: 'Solubility', meaning: 'Maximum amount of solute that can dissolve in a specified amount of solvent at a given temperature.' },
        { term: 'Henry’s law', meaning: 'Gas solubility in a liquid is directly proportional to the gas pressure above the liquid at constant temperature.' }
      ],
      formulas: [
        { expr: 'Henry’s law: S<sub>2</sub> / S<sub>1</sub> = P<sub>2</sub> / P<sub>1</sub>', meaning: 'Relates gas solubility to pressure at constant temperature.', symbols: 'S = solubility (e.g., g/L); P = pressure of gas above the liquid; 1 = initial, 2 = final.' },
        { expr: 'S<sub>2</sub> = S<sub>1</sub> × (P<sub>2</sub> / P<sub>1</sub>)', meaning: 'Solve for the new solubility.', symbols: 'If pressure increases, solubility increases proportionally.' }
      ],
      examples: [
        {
          problem: 'A gas has solubility 0.5 g/L at 10 kPa. Find its solubility at 100 kPa.',
          steps: [
            'S₂ = S₁ × (P₂/P₁) = 0.5 g/L × (100/10).',
            'S₂ = 0.5 × 10 = 5 g/L.'
          ],
          answer: '5 g/L.'
        },
        {
          problem: 'A gas has solubility 20 g/L at 40 Pa. Find the pressure at which solubility is 10 g/L.',
          steps: [
            'P₂ = S₂ × P₁ / S₁ = 10 × 40 / 20.',
            'P₂ = 20 (same pressure unit as given, Pa).'
          ],
          answer: '20 Pa.'
        },
        {
          problem: 'Which substance has the highest solubility at high temperature from the graph: E, F, G, or H?',
          steps: [
            'Look at the high-temperature (right) end of the graph.',
            'Curve H is highest, and E stays low and nearly flat.'
          ],
          answer: 'H.'
        }
      ],
      notes: [
        'Solubility of most solids increases with temperature; solubility of gases decreases with increasing temperature.',
        'Carbonated drinks stay fizzy when cold and pressurized; warming or lowering pressure releases CO₂.',
        'Rate of dissolving (stirring, surface area, temperature) is different from solubility (maximum amount that can dissolve).',
        'Source question 6.37 uses Pa in the question/choices but kPa in the printed solution; the ratio and key (20) are unchanged.'
      ],
      mistakes: [
        'Thinking gas solubility increases with temperature — it decreases.',
        'Using the reciprocal pressure ratio in Henry’s law (solubility rises with pressure, so multiply by P₂/P₁).',
        'Confusing solubility with rate of dissolving: stirring speeds dissolving but does not raise equilibrium solubility.',
        'Reading the highest curve at low temperature instead of at high temperature in question 6.35.'
      ],
      memorize: [
        'Dissolving rate ↑ with stirring, surface area, and temperature.',
        'Solid solubility usually ↑ with temperature; gas solubility ↓ with temperature.',
        'Henry’s law: S ∝ P; S₂/S₁ = P₂/P₁.'
      ],
      summary: 'Dissolving disperses solute particles among solvent particles; solubility is the maximum dissolved amount. Gas solubility follows Henry’s law (S ∝ P) and decreases as temperature rises.',
      figure: { src: 'assets/images/q6-35-graph.png', alt: 'Solubility curves for E, F, G, and H: E is low and nearly flat, while F, G, and H rise with temperature and H is highest at high temperature.', caption: 'Solubility graph for substances E, F, G, and H (source question 6.35).' }
    },
    {
      id: 'b6-9', part: 6, number: 9, title: 'Colligative Properties I: Vapor Pressure, Boiling & Freezing', subtitle: 'Effects that depend on the number of solute particles', minutes: 10,
      explanation: [
        `<strong>Colligative properties</strong> depend on the <em>number</em> of solute particles in solution, not on their identity. The four are vapor pressure lowering, boiling point elevation, freezing point depression, and osmotic pressure.`,
        `<strong>Vapor pressure lowering:</strong> adding a nonvolatile solute reduces the number of solvent particles able to escape, so vapor pressure decreases as solute particle count increases. Ionic compounds that produce more ions have a larger effect (1 mol AlCl₃ > 1 mol NaCl because AlCl₃ gives 4 ions vs 2).`,
        `<strong>Boiling point elevation:</strong> ΔT<sub>b</sub> = K<sub>b</sub> × m. The solution boils at a higher temperature than the pure solvent; boiling occurs when vapor pressure equals atmospheric pressure. K<sub>b</sub> depends on the solvent.`,
        `<strong>Freezing point depression:</strong> ΔT<sub>f</sub> = K<sub>f</sub> × m. The solution freezes at a lower temperature than the pure solvent. Adding salt to icy roads lowers the freezing point, so ice melts.`
      ],
      definitions: [
        { term: 'Colligative property', meaning: 'Property depending on the number of solute particles, not their identity (vapor pressure lowering, boiling point elevation, freezing point depression, osmotic pressure).' },
        { term: 'Vapor pressure', meaning: 'Pressure of vapor in equilibrium with its liquid; lowered by adding a nonvolatile solute.' },
        { term: 'Boiling point elevation (ΔT<sub>b</sub>)', meaning: 'Increase in boiling point of a solution compared with pure solvent: ΔT<sub>b</sub> = K<sub>b</sub> × m.' },
        { term: 'Freezing point depression (ΔT<sub>f</sub>)', meaning: 'Decrease in freezing point of a solution compared with pure solvent: ΔT<sub>f</sub> = K<sub>f</sub> × m.' },
        { term: 'K<sub>b</sub> / K<sub>f</sub>', meaning: 'Boiling-point elevation constant / freezing-point depression constant; each depends on the solvent.' }
      ],
      formulas: [
        { expr: 'ΔT<sub>b</sub> = K<sub>b</sub> × m', meaning: 'Boiling point elevation for a non-electrolyte solution.', symbols: 'ΔT<sub>b</sub> = boiling point elevation (°C); K<sub>b</sub> = ebullioscopic constant (°C/m), solvent-dependent; m = molality (mol/kg).' },
        { expr: 'ΔT<sub>f</sub> = K<sub>f</sub> × m', meaning: 'Freezing point depression for a non-electrolyte solution.', symbols: 'ΔT<sub>f</sub> = freezing point depression (°C); K<sub>f</sub> = cryoscopic constant (°C/m); m = molality.' },
        { expr: 'T<sub>b</sub>(solution) = T<sub>b</sub>(solvent) + ΔT<sub>b</sub>; T<sub>f</sub>(solution) = T<sub>f</sub>(solvent) − ΔT<sub>f</sub>', meaning: 'Boiling rises; freezing falls.', symbols: 'For electrolytes, multiply m by the number of ions (van’t Hoff factor) as an extension.' }
      ],
      examples: [
        {
          problem: 'A 0.5 m solution has K<sub>b</sub> = 0.5 °C/m. Find the boiling point elevation.',
          steps: [
            'ΔT<sub>b</sub> = K<sub>b</sub> × m = 0.5 °C/m × 0.5 m.',
            'ΔT<sub>b</sub> = 0.25 °C.'
          ],
          answer: '0.25 °C.'
        },
        {
          problem: '0.1 mol naphthalene is dissolved in 0.2 kg benzene (T<sub>f</sub>° = 5.5°C, K<sub>f</sub> = 5.12°C/m). Find the solution’s freezing point.',
          steps: [
            'm = 0.1 mol ÷ 0.2 kg = 0.5 mol/kg.',
            'ΔT<sub>f</sub> = K<sub>f</sub> × m = 5.12 × 0.5 = 2.56°C.',
            'T<sub>f</sub> = 5.5 − 2.56 = 2.94°C.'
          ],
          answer: '2.94°C.'
        },
        {
          problem: 'Which has the larger colligative effect: 1 mol NaCl or 1 mol AlCl₃?',
          steps: [
            'NaCl → Na⁺ + Cl⁻ → 2 particles per mol.',
            'AlCl₃ → Al³⁺ + 3Cl⁻ → 4 particles per mol.',
            'More particles → larger effect.'
          ],
          answer: '1 mol AlCl₃.'
        }
      ],
      notes: [
        'Colligative properties depend on the number of particles; 1 mol AlCl₃ has a larger effect than 1 mol NaCl because it yields 4 ions vs 2.',
        'Density and atmospheric pressure are NOT colligative properties.',
        'When vapor pressure equals atmospheric pressure, the liquid boils.',
        'K<sub>b</sub> and K<sub>f</sub> depend on the solvent, not on the amount of solute.',
        'A nonvolatile solute raises the boiling point and lowers the freezing point.'
      ],
      mistakes: [
        'Using molarity instead of molality in ΔT<sub>b</sub> = K<sub>b</sub>m and ΔT<sub>f</sub> = K<sub>f</sub>m.',
        'Forgetting to subtract ΔT<sub>f</sub> from the pure solvent’s freezing point (freezing point goes down).',
        'Adding ΔT<sub>b</sub> when asked for boiling-point elevation (ΔT<sub>b</sub> itself is just the change).',
        'Treating equal moles of NaCl and AlCl₃ as equal colligative effects despite different ion counts.',
        'Listing density or atmospheric pressure as colligative properties.'
      ],
      memorize: [
        'Four colligative properties: vapor pressure lowering, boiling point elevation, freezing point depression, osmotic pressure.',
        'ΔT<sub>b</sub> = K<sub>b</sub>m (boiling ↑); ΔT<sub>f</sub> = K<sub>f</sub>m (freezing ↓).',
        'More ions → larger effect (NaCl = 2, AlCl₃ = 4).',
        'K<sub>b</sub>, K<sub>f</sub> depend on solvent.'
      ],
      summary: 'Colligative properties depend on solute particle count. Nonvolatile solutes lower vapor pressure, raise boiling point (ΔT<sub>b</sub> = K<sub>b</sub>m), and lower freezing point (ΔT<sub>f</sub> = K<sub>f</sub>m); salts with more ions have larger effects.'
    },
    {
      id: 'b6-10', part: 6, number: 10, title: 'Osmosis, Osmotic Pressure & Part 6 Review', subtitle: 'Solvent movement through a semipermeable membrane', minutes: 8,
      explanation: [
        `<strong>Osmosis</strong> is the movement of solvent particles through a semipermeable membrane from a region of lower solute concentration (more dilute) to a region of higher solute concentration (more concentrated).`,
        `<strong>Osmotic pressure</strong> is the additional pressure that must be applied to the more concentrated solution to stop osmosis. It is one of the four colligative properties and depends on the number of solute particles.`,
        `Part 6 ties together mixtures, separation methods, solution types, concentration units, solubility, Henry’s law, and colligative properties. In calculations, always identify the concentration unit the question requires and convert mass/volume units first.`
      ],
      definitions: [
        { term: 'Osmosis', meaning: 'Movement of solvent particles through a semipermeable membrane from lower to higher solute concentration.' },
        { term: 'Osmotic pressure', meaning: 'Additional pressure required to prevent osmosis across a semipermeable membrane; a colligative property.' },
        { term: 'Semipermeable membrane', meaning: 'Membrane that allows solvent particles to pass but blocks solute particles.' }
      ],
      formulas: [
        { expr: 'Osmosis: solvent moves from lower solute concentration → higher solute concentration', meaning: 'Direction of solvent flow through a semipermeable membrane.', symbols: 'Lower concentration = more dilute; higher concentration = more concentrated.' },
        { expr: 'Colligative property = f(number of solute particles)', meaning: 'Unifying idea for vapor pressure lowering, boiling point elevation, freezing point depression, and osmotic pressure.', symbols: 'Identity of solute particles matters only through how many particles form.' }
      ],
      examples: [
        {
          problem: 'A bag contains a concentrated sugar solution and is placed in pure water. Which way does water move?',
          steps: [
            'Pure water has lower solute concentration than the sugar solution.',
            'Water moves through the membrane toward the sugar solution.'
          ],
          answer: 'Water moves into the bag (toward higher solute concentration).'
        },
        {
          problem: 'Classify each as colligative or not: boiling point elevation, density, osmotic pressure, freezing point depression, atmospheric pressure.',
          steps: [
            'Colligative: boiling point elevation, osmotic pressure, freezing point depression (and vapor pressure lowering).',
            'Not colligative: density, atmospheric pressure.'
          ],
          answer: 'Three colligative; density and atmospheric pressure are not.'
        }
      ],
      notes: [
        'Osmosis moves solvent (not solute) from lower to higher concentration of solute.',
        'Osmotic pressure is included among colligative properties; atmospheric pressure is not.',
        'Part 6 review: mixtures (homogeneous/heterogeneous), separation methods, Brownian motion/Tyndall effect, solution types, mass/volume percent, molarity/dilution, molality, Henry’s law, and colligative properties.',
        'Molarity uses L solution; molality uses kg solvent; mass percent uses total solution mass; volume percent uses total solution volume.'
      ],
      mistakes: [
        'Thinking water moves from higher to lower solute concentration during osmosis — it moves toward higher solute concentration.',
        'Confusing osmotic pressure (colligative) with atmospheric pressure (not colligative).',
        'Mixing up the concentration units when choosing a formula.',
        'Forgetting that “molar” means per 1 mole and “molal” means per 1 kg solvent.'
      ],
      memorize: [
        'Osmosis: solvent moves from dilute → concentrated through a semipermeable membrane.',
        'Osmotic pressure = colligative property.',
        'Part 6 concentration map: M = mol/L solution; m = mol/kg solvent; % mass = mass solute/mass solution × 100; % volume = volume solute/volume solution × 100.',
        'Henry: S ∝ P (gas solubility).'
      ],
      summary: 'Osmosis is solvent flow through a semipermeable membrane toward higher solute concentration, and osmotic pressure is the pressure needed to stop it. It completes the four colligative properties and the Part 6 review.'
    }
  ]);
})();
