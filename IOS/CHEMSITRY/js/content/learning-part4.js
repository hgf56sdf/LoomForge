/* Part 4 — Chemical Calculations: 10 concept-learning blocks. */
(function () {
  'use strict';

  window.CS.DATA.setLearning(4, [
    {
      id: 'b4-1', part: 4, number: 1, title: 'The Mole, Avogadro’s Number & Molar Mass', subtitle: 'Counting particles by weighing them', minutes: 8,
      explanation: [
        `Atoms and molecules are far too small to count one by one, so chemists count in <strong>moles</strong>. A mole is the SI unit for the <em>amount of substance</em>.`,
        `One mole contains exactly the same number of particles as there are carbon atoms in 12 g of carbon-12. That number is <strong>Avogadro’s number</strong>, <strong>N<sub>A</sub> = 6.02 × 10<sup>23</sup></strong> particles per mole.`,
        `The <strong>molar mass (MM)</strong> is the mass of 1 mol of a pure substance, measured in g/mol. It equals the sum of the atomic masses of all atoms in the formula. Because the mole counts particles, 1 mol of sodium and 1 mol of aluminum contain the <em>same number</em> of atoms even though their masses differ.`
      ],
      definitions: [
        { term: 'Mole (mol)', meaning: 'The amount of substance that contains 6.02 × 10²³ representative particles (atoms, ions, molecules, or formula units).' },
        { term: 'Avogadro’s number (N<sub>A</sub>)', meaning: '6.02 × 10²³ particles per mole.' },
        { term: 'Molar mass (MM)', meaning: 'The mass of 1 mol of a substance in g/mol; obtained by adding atomic masses in the formula.' },
        { term: 'Representative particle', meaning: 'The particle being counted: atoms for elements like Na or Fe, molecules for H₂O or CO₂, formula units for ionic salts like NaCl.' }
      ],
      formulas: [
        { expr: '1 mol = 6.02 × 10<sup>23</sup> particles', meaning: 'Definition of a mole in terms of Avogadro’s number.', symbols: 'mol = mole; particles may mean atoms, molecules, ions, or formula units.' },
        { expr: 'MM(A<sub>x</sub>B<sub>y</sub>) = x·M(A) + y·M(B)', meaning: 'Molar mass of a compound from its formula.', symbols: 'M = atomic molar mass in g/mol; x, y = subscripts from the formula.' }
      ],
      examples: [
        {
          problem: 'Calculate the molar mass of acetic acid, CH<sub>3</sub>COOH (C = 12, H = 1, O = 16).',
          steps: [
            'Count the atoms: CH<sub>3</sub>COOH = C<sub>2</sub>H<sub>4</sub>O<sub>2</sub> → 2 C, 4 H, 2 O.',
            'C: 2 × 12 = 24; H: 4 × 1 = 4; O: 2 × 16 = 32.',
            'Add: 24 + 4 + 32 = 60 g/mol.'
          ],
          answer: 'MM = 60 g/mol.'
        },
        {
          problem: 'Which has more atoms: 1 mol of Na or 1 mol of Al?',
          steps: [
            '1 mol Na = 6.02 × 10²³ Na atoms.',
            '1 mol Al = 6.02 × 10²³ Al atoms.',
            'The masses differ (23 g vs 27 g), but the numbers of atoms are the same.'
          ],
          answer: 'Neither — both contain the same number of atoms.'
        }
      ],
      notes: [
        'Molar mass has units g/mol; it is numerically equal to the formula mass in atomic mass units (u).',
        'For diatomic gases, use the molecular formula: O₂ = 2 × 16 = 32 g/mol, not 16 g/mol.',
        '“1 mol of oxygen” is ambiguous in speech; always write O atoms or O₂ molecules to be clear.'
      ],
      mistakes: [
        'Using atomic mass instead of molar mass of the molecule (e.g., using 16 g/mol for O₂).',
        'Thinking equal masses of two elements contain equal moles — equal masses contain different moles when molar masses differ.',
        'Thinking a heavier atom means more atoms in 1 mol. One mole always counts the same number.'
      ],
      memorize: [
        'N<sub>A</sub> = 6.02 × 10²³ mol⁻¹.',
        'Molar mass = sum of atomic masses in the formula (g/mol).',
        '1 mol of any substance contains the same number of representative particles.'
      ],
      summary: 'The mole is the chemist’s counting unit. One mole contains 6.02 × 10²³ particles, and its mass in grams is the molar mass calculated from the formula.'
    },
    {
      id: 'b4-2', part: 4, number: 2, title: 'Mass–Mole–Particle Conversions', subtitle: 'Moving between grams, moles, and number of particles', minutes: 9,
      explanation: [
        `Most calculations go through the mole. To convert between mass and moles, divide or multiply by molar mass. To convert between moles and particles, multiply or divide by Avogadro’s number.`,
        `Think of the mole as the central station: <strong>mass ↔ moles ↔ particles</strong>. You cannot convert grams directly to particles in one step — go through moles.`
      ],
      definitions: [
        { term: 'Number of moles (n)', meaning: 'Amount of substance in mol; n = m ÷ MM.' },
        { term: 'Molar mass (MM)', meaning: 'Mass per mole, g/mol; the bridge between mass and moles.' },
        { term: 'Avogadro’s number (N<sub>A</sub>)', meaning: 'Particles per mole, 6.02 × 10²³ mol⁻¹; the bridge between moles and particles.' }
      ],
      formulas: [
        { expr: 'n = m ÷ MM', meaning: 'Mass to moles; rearrange as m = n × MM for moles to mass.', symbols: 'n = moles (mol); m = mass (g); MM = molar mass (g/mol).' },
        { expr: 'N = n × N<sub>A</sub>', meaning: 'Moles to number of particles; rearrange as n = N ÷ N<sub>A</sub>.', symbols: 'N = number of particles; N<sub>A</sub> = 6.02 × 10²³ mol⁻¹.' }
      ],
      examples: [
        {
          problem: 'How many moles are in 66 g of CO<sub>2</sub>? (C = 12, O = 16)',
          steps: [
            'MM(CO₂) = 12 + 2(16) = 44 g/mol.',
            'n = m ÷ MM = 66 g ÷ 44 g/mol = 1.5 mol.'
          ],
          answer: '1.5 mol CO₂.'
        },
        {
          problem: 'What is the mass of 2 mol of potassium? (K = 39 g/mol)',
          steps: [
            'm = n × MM.',
            'm = 2 mol × 39 g/mol = 78 g.'
          ],
          answer: '78 g K.'
        },
        {
          problem: 'How many molecules are in 0.25 mol of CO₂?',
          steps: [
            'N = n × N<sub>A</sub>.',
            'N = 0.25 × 6.02 × 10²³ = 1.505 × 10²³ molecules.'
          ],
          answer: '1.505 × 10²³ CO₂ molecules.'
        }
      ],
      notes: [
        'Always show units and cancel them: g ÷ (g/mol) leaves mol.',
        'For ionic compounds, “particles” means formula units; for covalent compounds, molecules; for metals, atoms.'
      ],
      mistakes: [
        'Multiplying by molar mass when converting mass to moles instead of dividing.',
        'Using Avogadro’s number with the wrong particle type (for example, counting O atoms when the question asks for O₂ molecules).',
        'Forgetting to include all atoms when finding molar mass (e.g., H₂O is 18, not 17).'
      ],
      memorize: [
        'mass → moles: divide by MM.',
        'moles → mass: multiply by MM.',
        'moles → particles: multiply by 6.02 × 10²³.'
      ],
      summary: 'All mass–particle conversions pass through moles. Use n = m/MM and N = nN<sub>A</sub>, checking units at every step.'
    },
    {
      id: 'b4-3', part: 4, number: 3, title: 'Molar Mass & Percentage Composition', subtitle: 'Finding the mass percent of each element in a compound', minutes: 8,
      explanation: [
        `Percentage composition tells what fraction of a compound’s mass comes from each element. It is calculated from the formula and atomic masses.`,
        `For a sample, you can also find the mass of one element by subtracting the masses of the other elements from the total mass, just as in the source questions with CO₂ and MgO.`
      ],
      definitions: [
        { term: 'Percentage composition', meaning: 'The percent by mass of each element in a compound.' },
        { term: 'Percentage by mass', meaning: '(mass of component ÷ total mass) × 100.' }
      ],
      formulas: [
        { expr: '% element = (mass of element in 1 mol ÷ molar mass of compound) × 100', meaning: 'Percent composition from a formula.', symbols: 'mass of element = subscript × atomic mass; denominator = total molar mass.' },
        { expr: '% X in sample = (mass of X ÷ total sample mass) × 100', meaning: 'Percent composition from experimental masses.', symbols: 'masses must be in the same unit (g).' }
      ],
      examples: [
        {
          problem: 'Find the percent by mass of carbon in CO₂. (C = 12, O = 16)',
          steps: [
            'MM(CO₂) = 12 + 2(16) = 44 g/mol.',
            'Mass of C in 1 mol = 12 g.',
            '% C = (12 ÷ 44) × 100 = 27.3%.'
          ],
          answer: '27.3% C by mass.'
        },
        {
          problem: 'A 20 g sample of MgO contains 12 g Mg. What is the % of oxygen?',
          steps: [
            'Mass O = 20 g − 12 g = 8 g.',
            '% O = (8 ÷ 20) × 100 = 40%.'
          ],
          answer: '40% O.'
        }
      ],
      notes: [
        'The percentages of all elements in a compound must add up to 100% (ignoring rounding).',
        'The percent of an element is fixed for a pure compound, no matter the sample size.'
      ],
      mistakes: [
        'Dividing by the mass of another element or by the solvent mass instead of the total mass.',
        'Forgetting a subscript (e.g., using one O instead of two O atoms in CO₂).'
      ],
      memorize: [
        '% element = (mass of element ÷ total mass) × 100.',
        'All element percentages in a compound sum to 100%.'
      ],
      summary: 'Percentage composition compares the mass contributed by each element with the compound’s total mass (or molar mass).'
    },
    {
      id: 'b4-4', part: 4, number: 4, title: 'Empirical & Molecular Formulas', subtitle: 'From simplest ratio to actual molecule', minutes: 10,
      explanation: [
        `The <strong>empirical formula (EF)</strong> shows the simplest whole-number ratio of atoms in a compound. The <strong>molecular formula (MF)</strong> shows the actual number of atoms in one molecule.`,
        `The molecular formula is a whole-number multiple of the empirical formula: MF = (EF)<sub>n</sub>. If the empirical and molecular formulas are the same, the subscripts are already in the simplest ratio.`,
        `To find an empirical formula from percent composition: assume 100 g, convert each mass to moles, divide by the smallest mole value, and multiply to get whole numbers if needed.`
      ],
      definitions: [
        { term: 'Empirical formula', meaning: 'Simplest whole-number ratio of atoms in a compound.' },
        { term: 'Molecular formula', meaning: 'Actual number of atoms of each element in one molecule; a whole-number multiple of the empirical formula.' },
        { term: 'Whole-number multiplier (n)', meaning: 'MF molar mass ÷ EF molar mass.' }
      ],
      formulas: [
        { expr: 'n = (molar mass of compound) ÷ (molar mass of empirical formula)', meaning: 'Find how many empirical units fit into the molecule.', symbols: 'n is a positive integer (1, 2, 3, …); MF = (EF)<sub>n</sub>.' },
        { expr: 'MF = (EF)<sub>n</sub>', meaning: 'Build the molecular formula from the empirical formula.', symbols: 'EF = empirical formula; n = whole-number multiplier.' }
      ],
      examples: [
        {
          problem: 'A compound has EF = CH<sub>2</sub> and molar mass 28 g/mol. Find its MF. (C = 12, H = 1)',
          steps: [
            'Mass of EF = 12 + 2(1) = 14 g/mol.',
            'n = 28 ÷ 14 = 2.',
            'MF = (CH₂)₂ = C₂H₄.'
          ],
          answer: 'C₂H₄.'
        },
        {
          problem: 'Which is the simplest form of C<sub>6</sub>H<sub>12</sub>?',
          steps: [
            'Greatest common factor of 6 and 12 is 6.',
            'Divide both subscripts by 6: CH₂.'
          ],
          answer: 'CH₂.'
        },
        {
          problem: 'Why do CH<sub>3</sub>CHO and C<sub>3</sub>H<sub>7</sub>COOH have the same empirical formula?',
          steps: [
            'CH₃CHO = C₂H₄O → divide by 2 → CH₂O.',
            'C₃H₇COOH = C₄H₈O₂ → divide by 4 → CH₂O.',
            'Both reduce to the same simplest ratio.'
          ],
          answer: 'Both have EF = CH₂O.'
        }
      ],
      notes: [
        'H₂O₂ reduces to HO; C₆H₆ reduces to CH; C₆H₁₂ reduces to CH₂.',
        'Different compounds can share an empirical formula while having different molecular formulas and properties.'
      ],
      mistakes: [
        'Calling the molecular formula the empirical formula without checking whether subscripts can be reduced.',
        'Using n = molar mass of compound ÷ atomic mass instead of ÷ molar mass of the empirical formula.',
        'Changing the subscripts chemically (e.g., turning C₂H₄ into C₃H₆) instead of only multiplying the whole formula by n.'
      ],
      memorize: [
        'EF = simplest ratio; MF = actual atom count.',
        'n = compound molar mass ÷ EF molar mass.',
        'MF = (EF) × n.'
      ],
      summary: 'Empirical formulas give the simplest atom ratio; molecular formulas are whole-number multiples of them and are found using molar mass.'
    },
    {
      id: 'b4-5', part: 4, number: 5, title: 'Hydrated Salts & Water of Crystallization', subtitle: 'Salts that carry a fixed amount of water in their crystals', minutes: 8,
      explanation: [
        `Some ionic salts crystallize with water molecules built into their crystal structures. This water is called <strong>water of crystallization</strong>, and the salt is a <strong>hydrate</strong>.`,
        `For example, MgSO<sub>4</sub>·7H<sub>2</sub>O is magnesium sulfate heptahydrate. Heating a hydrate drives off the water, leaving the anhydrous salt. The mass lost equals the mass of water of crystallization.`
      ],
      definitions: [
        { term: 'Hydrated salt (hydrate)', meaning: 'A salt whose crystal structure contains a fixed number of water molecules.' },
        { term: 'Anhydrous salt', meaning: 'A salt with no water of crystallization remaining.' },
        { term: 'Water of crystallization', meaning: 'Water molecules chemically held within a hydrate’s crystal lattice in a definite ratio.' }
      ],
      formulas: [
        { expr: 'mass of water = mass of hydrate − mass of anhydrous salt', meaning: 'Find water driven off by heating.', symbols: 'all masses in grams.' },
        { expr: 'MgSO<sub>4</sub>·7H<sub>2</sub>O = magnesium sulfate heptahydrate', meaning: 'Example of hydrate notation.', symbols: '“·” separates the salt formula from its water of crystallization; hepta = 7.' }
      ],
      examples: [
        {
          problem: '10 g of a hydrated salt gives 8.3 g of anhydrous salt on heating. Find the mass of water lost.',
          steps: [
            'Mass of water = mass of hydrate − mass of anhydrous salt.',
            'Mass of water = 10 g − 8.3 g = 1.7 g.'
          ],
          answer: '1.7 g of water.'
        },
        {
          problem: 'Name MgSO<sub>4</sub>·7H<sub>2</sub>O.',
          steps: [
            'SO₄²⁻ = sulfate; Mg²⁺ salt = magnesium sulfate.',
            '7 water molecules = heptahydrate.',
            'Full name: magnesium sulfate heptahydrate.'
          ],
          answer: 'Magnesium sulfate heptahydrate.'
        }
      ],
      notes: [
        'Heating removes water from a hydrate; it does not increase water of crystallization.',
        'Do not confuse sulfate (SO₄²⁻), sulfite (SO₃²⁻), and sulfide (S²⁻).',
        'Prefixes: mono- 1, di- 2, tri- 3, tetra- 4, penta- 5, hexa- 6, hepta- 7, octa- 8.'
      ],
      mistakes: [
        'Calling MgSO₄·7H₂O “magnesium sulfide” or “sulfite” — the ion is sulfate.',
        'Adding water mass to the anhydrous mass when asked for water lost; subtract instead.',
        'Thinking all hydrate water is removed at room temperature; it is removed by heating or defined conditions.'
      ],
      memorize: [
        'Hydrate = salt + fixed water of crystallization.',
        'Heating a hydrate → anhydrous salt + water vapor.',
        'MgSO₄·7H₂O = magnesium sulfate heptahydrate.'
      ],
      summary: 'Hydrates contain a fixed ratio of water in their crystals. On heating, the water is lost and the mass difference gives the water of crystallization.'
    },
    {
      id: 'b4-6', part: 4, number: 6, title: 'Stoichiometry & Limiting Reactants', subtitle: 'Using balanced equations to predict amounts', minutes: 10,
      explanation: [
        `A balanced chemical equation gives the <strong>mole ratio</strong> in which reactants combine and products form. Stoichiometry uses that ratio to convert from moles of one substance to moles (and then mass) of another.`,
        `When reactants are not present in the exact ratio, the <strong>limiting reactant</strong> is used up first and determines how much product can form. The other reactant is in <strong>excess</strong> and remains after the reaction stops.`
      ],
      definitions: [
        { term: 'Stoichiometry', meaning: 'Calculation of the amounts of reactants and products in a chemical reaction using a balanced equation.' },
        { term: 'Mole ratio', meaning: 'Ratio of coefficients of two substances in a balanced equation.' },
        { term: 'Limiting reactant', meaning: 'Reactant completely consumed that limits the amount of product formed.' },
        { term: 'Excess reactant', meaning: 'Reactant that is not completely used up and remains after the reaction stops.' }
      ],
      formulas: [
        { expr: 'moles A → moles B: n<sub>B</sub> = n<sub>A</sub> × (coefficient of B ÷ coefficient of A)', meaning: 'Use the balanced equation’s mole ratio.', symbols: 'n = moles; coefficients come from the balanced equation.' },
        { expr: 'mass = moles × molar mass', meaning: 'Convert the target substance from moles to grams.', symbols: 'm in g; MM in g/mol.' }
      ],
      examples: [
        {
          problem: 'How many grams of CO₂ form when 4 g of CH₄ burns? CH₄ + 2O₂ → CO₂ + 2H₂O (C = 12, H = 1, O = 16)',
          steps: [
            'MM(CH₄) = 16 g/mol; n(CH₄) = 4 ÷ 16 = 0.25 mol.',
            'Mole ratio CH₄ : CO₂ = 1 : 1 → n(CO₂) = 0.25 mol.',
            'MM(CO₂) = 44 g/mol; mass = 0.25 × 44 = 11 g.'
          ],
          answer: '11 g CO₂.'
        },
        {
          problem: 'How many grams of O₂ are produced from 3 mol H₂O? 2H₂O → 2H₂ + O₂ (O = 16)',
          steps: [
            'Mole ratio H₂O : O₂ = 2 : 1 → n(O₂) = 3 × 1/2 = 1.5 mol.',
            'MM(O₂) = 32 g/mol.',
            'mass = 1.5 × 32 = 48 g.'
          ],
          answer: '48 g O₂.'
        }
      ],
      notes: [
        'Always balance the equation before using coefficients.',
        'If the quantities of both reactants are given, identify the limiting reactant before calculating product.',
        'The amount of product calculated from the limiting reactant is the theoretical yield.'
      ],
      mistakes: [
        'Using masses directly as mole ratios instead of converting to moles.',
        'Using an unbalanced equation.',
        'Forgetting that the coefficient of O₂ is 1 in some equations, or ignoring coefficients of 2 when calculating mass.'
      ],
      memorize: [
        'Balanced equation → mole ratio → moles → mass.',
        'Limiting reactant runs out first; excess reactant is left over.',
        'Theoretical yield comes from the limiting reactant.'
      ],
      summary: 'Stoichiometry converts between substances using mole ratios from balanced equations. The limiting reactant controls the maximum product; excess reactant remains afterward.'
    },
    {
      id: 'b4-7', part: 4, number: 7, title: 'Gas Laws I — Boyle, Charles, Gay-Lussac & Temperature Scales', subtitle: 'Pressure, volume, and temperature relationships', minutes: 10,
      explanation: [
        `Gases respond predictably to changes in pressure (P), volume (V), and absolute temperature (T). Each simple gas law holds one variable constant.`,
        `<strong>Boyle’s law:</strong> at constant T, V is inversely proportional to P (P₁V₁ = P₂V₂). <strong>Charles’s law:</strong> at constant P, V is directly proportional to T in kelvin (V₁/T₁ = V₂/T₂). <strong>Gay-Lussac’s law:</strong> at constant V, P is directly proportional to T (P₁/T₁ = P₂/T₂).`,
        `Temperature must be in kelvin for gas laws: T<sub>K</sub> = T<sub>C</sub> + 273. Absolute zero is 0 K = −273°C.`
      ],
      definitions: [
        { term: 'Boyle’s law', meaning: 'At constant temperature, gas volume is inversely proportional to pressure: P₁V₁ = P₂V₂.' },
        { term: 'Charles’s law', meaning: 'At constant pressure, gas volume is directly proportional to absolute temperature: V₁/T₁ = V₂/T₂.' },
        { term: 'Gay-Lussac’s law', meaning: 'At constant volume, gas pressure is directly proportional to absolute temperature: P₁/T₁ = P₂/T₂.' },
        { term: 'Absolute zero', meaning: '0 K = −273°C, the lowest possible temperature.' }
      ],
      formulas: [
        { expr: 'Boyle: P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> (T constant)', meaning: 'Inverse P–V relationship.', symbols: 'P = pressure; V = volume; 1 = initial, 2 = final.' },
        { expr: 'Charles: V<sub>1</sub> / T<sub>1</sub> = V<sub>2</sub> / T<sub>2</sub> (P constant)', meaning: 'Direct V–T relationship.', symbols: 'T must be in kelvin.' },
        { expr: 'Gay-Lussac: P<sub>1</sub> / T<sub>1</sub> = P<sub>2</sub> / T<sub>2</sub> (V constant)', meaning: 'Direct P–T relationship.', symbols: 'T must be in kelvin.' },
        { expr: 'T<sub>K</sub> = T<sub>C</sub> + 273', meaning: 'Convert Celsius to kelvin.', symbols: 'T<sub>C</sub> = Celsius temperature; T<sub>K</sub> = kelvin temperature.' }
      ],
      examples: [
        {
          problem: 'A gas occupies 70 cm³ at 100 Pa. Find its volume at 200 Pa (constant T).',
          steps: [
            'Boyle’s law: P₁V₁ = P₂V₂.',
            'V₂ = (100 × 70) ÷ 200 = 35 cm³.'
          ],
          answer: '35 cm³.'
        },
        {
          problem: 'A balloon has volume 2 L at 300 K. Find its volume at 150 K (constant P).',
          steps: [
            'Charles’s law: V₂ = V₁ × T₂/T₁.',
            'V₂ = 2 L × (150/300) = 1 L.'
          ],
          answer: '1 L.'
        },
        {
          problem: 'A tire is at 5 atm and 200 K. Find its pressure at 300 K (constant V).',
          steps: [
            'Gay-Lussac: P₂ = P₁ × T₂/T₁.',
            'P₂ = 5 × (300/200) = 7.5 atm.'
          ],
          answer: '7.5 atm.'
        }
      ],
      notes: [
        'If you double absolute temperature at constant P, volume doubles; if you halve absolute temperature, volume halves.',
        'Always convert °C to K before substituting into a gas law.',
        'Thermometers commonly use liquids such as alcohol (or mercury) because they expand uniformly with temperature.',
        'Graphs: Boyle → downward curve of P vs V; Charles → straight rising line for V vs T; Gay-Lussac → straight rising line for P vs T.'
      ],
      mistakes: [
        'Substituting Celsius temperatures directly into gas-law ratios.',
        'Using Boyle’s law when temperature changes, or Charles’s law when pressure changes.',
        'Choosing a straight-line graph for an inverse relationship, or a curved graph for a direct relationship.',
        'Mixing units (mL with L, Pa with kPa) without converting.',
        'Forgetting that “pressure cooker” applications use the P–T relationship at constant volume (Gay-Lussac).'
      ],
      memorize: [
        'Boyle: P and V opposite (T fixed) → P₁V₁ = P₂V₂.',
        'Charles: V and T together (P fixed) → V₁/T₁ = V₂/T₂.',
        'Gay-Lussac: P and T together (V fixed) → P₁/T₁ = P₂/T₂.',
        'T<sub>K</sub> = °C + 273.'
      ],
      summary: 'The three simple gas laws link P, V, and T in pairs. Boyle is inverse (P–V), Charles is direct (V–T), and Gay-Lussac is direct (P–T); kelvin temperature is essential.',
      figure: { src: 'assets/images/learn-gas-graphs.png', alt: 'Two graphs: pressure against volume showing a downward curve (Boyle’s law), and volume against temperature showing a straight rising line (Charles’s law).', caption: 'Boyle’s law (left) and Charles’s law (right) graphs from the source.' }
    },
    {
      id: 'b4-8', part: 4, number: 8, title: 'Gas Laws II — Combined & Ideal Gas Laws', subtitle: 'When more than one variable changes', minutes: 9,
      explanation: [
        `When pressure, volume, and temperature all change for a fixed amount of gas, use the <strong>combined (general) gas law</strong>: P₁V₁/T₁ = P₂V₂/T₂.`,
        `When the amount of gas is expressed in moles, use the <strong>ideal gas law</strong>: PV = nRT. At STP (0°C, 1 atm), 1 mol of an ideal gas occupies about 22.4 L. Avogadro’s principle says equal volumes of gases at the same T and P contain the same number of particles.`
      ],
      definitions: [
        { term: 'Combined gas law', meaning: 'P₁V₁/T₁ = P₂V₂/T₂ for a fixed amount of gas.' },
        { term: 'Ideal gas law', meaning: 'PV = nRT, relating pressure, volume, moles, and absolute temperature.' },
        { term: 'STP', meaning: 'Standard temperature and pressure: 0°C (273 K) and 1 atm.' },
        { term: 'Avogadro’s principle', meaning: 'Equal volumes of gases at the same temperature and pressure contain equal numbers of particles.' }
      ],
      formulas: [
        { expr: 'P<sub>1</sub>V<sub>1</sub> / T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> / T<sub>2</sub>', meaning: 'Combined gas law for a fixed amount of gas.', symbols: 'P = pressure; V = volume; T = kelvin temperature; 1 initial, 2 final.' },
        { expr: 'PV = nRT', meaning: 'Ideal gas law.', symbols: 'n = moles; R = 0.082 L·atm/(mol·K) when P in atm and V in L; T in K.' },
        { expr: 'V<sub>m</sub> = 22.4 L/mol at STP', meaning: 'Molar volume of an ideal gas at STP.', symbols: 'V<sub>m</sub> = molar volume.' }
      ],
      examples: [
        {
          problem: 'A gas has V = 5 L, P = 1 atm, T = 500 K. Find V at 100 atm and 1000 K.',
          steps: [
            'V₂ = (P₁V₁T₂) ÷ (T₁P₂).',
            'V₂ = (1 × 5 × 1000) ÷ (500 × 100) = 5000 ÷ 50,000 = 0.1 L.'
          ],
          answer: '0.1 L.'
        },
        {
          problem: 'What volume does 2.5 mol H₂ occupy at STP? (R = 0.082 L·atm/mol·K)',
          steps: [
            'PV = nRT → V = nRT/P.',
            'V = (2.5 × 0.082 × 273) ÷ 1 ≈ 56 L.'
          ],
          answer: '≈ 56 L.'
        }
      ],
      notes: [
        'PV/T is constant only when the amount of gas (moles) is fixed; PV/n = RT is constant at fixed temperature.',
        'If pressure doubles and absolute temperature is halved, volume becomes one quarter: V₂ = V₁ × (1/2) × (1/2).',
        'Use R = 0.082 L·atm/(mol·K) when P is in atm and V in L.'
      ],
      mistakes: [
        'Using °C instead of K in the combined or ideal gas law.',
        'Forgetting to convert mL to L or kPa to atm when required by R.',
        'Treating volume as directly proportional to pressure (Boyle’s law says inverse).',
        'Using PV/T = constant when moles of gas change.'
      ],
      memorize: [
        'P₁V₁/T₁ = P₂V₂/T₂.',
        'PV = nRT; R = 0.082 L·atm/(mol·K).',
        '1 mol gas at STP = 22.4 L.',
        'Same T and P + same V → same number of particles.'
      ],
      summary: 'The combined gas law handles simultaneous P, V, and T changes; the ideal gas law includes the amount of gas in moles and predicts 22.4 L/mol at STP.'
    },
    {
      id: 'b4-9', part: 4, number: 9, title: 'Gas Stoichiometry, Yield, KMT, Diffusion & Gas Pressure', subtitle: 'Volumes in reactions, particle motion, and pressure measurements', minutes: 10,
      explanation: [
        `For gases at the same temperature and pressure, the coefficients in a balanced equation give <strong>volume ratios</strong> as well as mole ratios. For example, 1 volume of O₂ produces 2 volumes of CO in 2C + O₂ → 2CO.`,
        `<strong>Theoretical yield</strong> is the maximum amount of product calculated from stoichiometry; <strong>actual yield</strong> is the amount obtained in practice. <strong>Percent yield = (actual ÷ theoretical) × 100.</strong>`,
        `<strong>Kinetic molecular theory (KMT)</strong> says a gas consists of tiny particles in constant random motion, separated by large distances, with negligible volume and attractions. The average kinetic energy is proportional to absolute temperature; KE = ½mv² depends on mass and velocity.`,
        `<strong>Diffusion</strong> is gas movement from high to low concentration; <strong>Graham’s law</strong> says rate ∝ 1/√M. Pressure = force/area (1 Pa = 1 N/m²). A barometer measures atmospheric pressure; a manometer measures the pressure of a trapped gas. <strong>Dalton’s law:</strong> P<sub>total</sub> = sum of partial pressures.`
      ],
      definitions: [
        { term: 'Theoretical yield', meaning: 'Maximum product amount predicted by stoichiometry (from the limiting reactant).' },
        { term: 'Actual yield', meaning: 'Amount of product actually obtained experimentally.' },
        { term: 'Percent yield', meaning: '(actual yield ÷ theoretical yield) × 100.' },
        { term: 'Diffusion', meaning: 'Movement of gas particles from high concentration to low concentration.' },
        { term: 'Graham’s law', meaning: 'Rate of diffusion is inversely proportional to the square root of molar mass.' },
        { term: 'Pressure', meaning: 'Force per unit area: P = F/A; SI unit pascal (Pa) = N/m².' },
        { term: 'Partial pressure', meaning: 'Pressure exerted by one gas in a mixture as if it occupied the container alone.' },
        { term: 'Barometer / manometer', meaning: 'Barometer measures atmospheric pressure; manometer measures pressure of a trapped gas.' }
      ],
      formulas: [
        { expr: '% yield = (actual yield ÷ theoretical yield) × 100', meaning: 'Measures how close actual product is to the calculated maximum.', symbols: 'actual and theoretical yields in the same mass unit.' },
        { expr: 'Rate<sub>A</sub> / Rate<sub>B</sub> = √(M<sub>B</sub> / M<sub>A</sub>)', meaning: 'Graham’s law of diffusion.', symbols: 'M = molar mass; lighter gas diffuses faster.' },
        { expr: 'P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + P<sub>3</sub> + …', meaning: 'Dalton’s law of partial pressures.', symbols: 'P<sub>i</sub> = partial pressure of each gas in the mixture.' },
        { expr: 'P = F / A; 1 Pa = 1 N/m²', meaning: 'Definition of pressure and pascal.', symbols: 'F = force in newtons; A = area in m².' }
      ],
      examples: [
        {
          problem: '20 g of AgCl is obtained with a 50% yield. What is the theoretical yield?',
          steps: [
            '50% = (20 g ÷ theoretical yield) × 100.',
            'theoretical yield = 20 g ÷ 0.50 = 40 g.'
          ],
          answer: '40 g.'
        },
        {
          problem: 'Which diffuses at the same rate as C₂H₄ (28 g/mol)? Options: N₂ (28), O₂ (32), CO₂ (44), H₂ (2).',
          steps: [
            'Equal rates require equal molar masses (Graham’s law).',
            'M(N₂) = 28 g/mol = M(C₂H₄).'
          ],
          answer: 'N₂.'
        },
        {
          problem: 'A mixture has total pressure 2 atm, CO₂ 1 atm, N₂ 0.7 atm. Find P(O₂).',
          steps: [
            'P<sub>total</sub> = P(CO₂) + P(N₂) + P(O₂).',
            'P(O₂) = 2 − 1 − 0.7 = 0.3 atm.'
          ],
          answer: '0.3 atm.'
        }
      ],
      notes: [
        'Percent yield cannot normally exceed 100%; less than 100% is typical because of losses or side reactions.',
        'Partial pressure depends on moles, volume, and temperature — not on the type of gas (for ideal gases).',
        'A gas with lower molar mass diffuses faster: H₂ diffuses much faster than CO₂.',
        'For gases, volumes can be used in stoichiometry only at the same T and P.'
      ],
      mistakes: [
        'Using actual yield as theoretical yield in the percent-yield formula.',
        'Putting molar mass instead of its square root in Graham’s law.',
        'Using the wrong unit for pascal (N/m², not N/m or N·m).',
        'Confusing barometer (atmospheric pressure) with manometer (trapped gas pressure).',
        'Forgetting to subtract the known partial pressures from the total.'
      ],
      memorize: [
        '% yield = actual/theoretical × 100.',
        'Graham: lighter gas diffuses faster; rate ∝ 1/√M.',
        'Dalton: P<sub>total</sub> = sum of partial pressures.',
        '1 Pa = 1 N/m²; barometer → atmospheric pressure; manometer → trapped gas.'
      ],
      summary: 'Gas stoichiometry uses volume ratios; yield compares actual and theoretical product; KMT explains gas motion; Graham’s law compares diffusion rates; pressure and Dalton’s law describe gas mixtures.'
    },
    {
      id: 'b4-10', part: 4, number: 10, title: 'Energy Changes, Enthalpy & Hess’s Law', subtitle: 'Exothermic and endothermic reactions, calorimetry ideas, and formation enthalpy', minutes: 10,
      explanation: [
        `<strong>Chemical potential energy</strong> is energy stored in matter because of its structure. During a reaction, bonds break and form, changing the system’s <strong>enthalpy (H)</strong>.`,
        `An <strong>exothermic</strong> reaction releases heat: ΔH is negative and the products have lower enthalpy than the reactants. An <strong>endothermic</strong> reaction absorbs heat: ΔH is positive and the products have higher enthalpy. Cold packs absorb heat as ammonium nitrate dissolves (endothermic); combustion and freezing release heat (exothermic).`,
        `The <strong>calorie</strong> is the heat needed to raise 1 g of pure water by 1°C (1 cal ≈ 4.184 J). <strong>Molar heat of vaporization</strong> is the heat needed to vaporize 1 mol of liquid; condensation is the reverse and has the opposite sign with the same magnitude.`,
        `<strong>Hess’s law</strong> says the total enthalpy change of a reaction is the same regardless of the pathway: you can add known thermochemical equations to get an unknown ΔH. The standard enthalpy of formation (ΔH<sub>f</sub>°) of an element in its standard state is 0 kJ/mol.`
      ],
      definitions: [
        { term: 'Enthalpy (H)', meaning: 'Heat content of a system at constant pressure.' },
        { term: 'Exothermic', meaning: 'Reaction that releases heat; ΔH < 0; E<sub>products</sub> < E<sub>reactants</sub>.' },
        { term: 'Endothermic', meaning: 'Reaction that absorbs heat; ΔH > 0; E<sub>products</sub> > E<sub>reactants</sub>.' },
        { term: 'Calorie (cal)', meaning: 'Heat needed to raise 1 g of pure water by 1°C; 1 cal ≈ 4.184 J.' },
        { term: 'Molar heat of vaporization', meaning: 'Enthalpy change to vaporize 1 mol of a liquid.' },
        { term: 'Molar heat of condensation', meaning: 'Enthalpy change to condense 1 mol of a gas; equal in magnitude and opposite in sign to vaporization.' },
        { term: 'Hess’s law', meaning: 'Total enthalpy change depends only on initial and final states, not the reaction pathway.' },
        { term: 'Standard enthalpy of formation (ΔH<sub>f</sub>°)', meaning: 'Enthalpy change when 1 mol of compound forms from its elements in standard states.' }
      ],
      formulas: [
        { expr: 'ΔH<sub>rxn</sub> = H<sub>products</sub> − H<sub>reactants</sub>', meaning: 'Sign tells whether a reaction releases (negative) or absorbs (positive) heat.', symbols: 'H = enthalpy; Δ means change.' },
        { expr: 'q = n × ΔH', meaning: 'Scale a molar enthalpy by the number of moles.', symbols: 'q = heat/enthalpy change; n = moles; ΔH in kJ/mol.' },
        { expr: 'ΔH<sub>cond</sub> = −ΔH<sub>vap</sub>', meaning: 'Condensation is the reverse of vaporization.', symbols: 'magnitudes equal; signs opposite.' },
        { expr: 'ΔH<sub>f</sub>°(element, standard state) = 0 kJ/mol', meaning: 'Reference value for formation enthalpies.', symbols: 'standard state = most stable form at standard conditions.' }
      ],
      examples: [
        {
          problem: '2C(s) + O₂(g) → 2CO(g) + 52 kcal. How much heat is released from 6 g of carbon? (C = 12)',
          steps: [
            'n(C) = 6 g ÷ 12 g/mol = 0.5 mol.',
            'Equation: 2 mol C → 52 kcal, so 1 mol C → 26 kcal.',
            'Heat = 0.5 × 26 = 13 kcal.'
          ],
          answer: '13 kcal.'
        },
        {
          problem: 'ΔH<sub>cond</sub> = −24 kJ/mol for NH₃. Find the heat for 2.3 mol.',
          steps: [
            'q = n × ΔH = 2.3 mol × (−24 kJ/mol) = −55.2 kJ.'
          ],
          answer: '−55.2 kJ (55.2 kJ released).'
        },
        {
          problem: 'Which change is endothermic: water freezing or naphthalene melting?',
          steps: [
            'Freezing (liquid → solid) releases heat: exothermic.',
            'Melting (solid → liquid) requires heat: endothermic.'
          ],
          answer: 'Naphthalene melting, C₁₀H₈(s) → C₁₀H₈(l).'
        }
      ],
      notes: [
        'A cold compress must be endothermic (positive ΔH); a hot pack is exothermic (negative ΔH).',
        'Molar quantities are always per 1 mol of substance.',
        'Signs matter: −55.2 kJ and +55.2 kJ describe opposite directions of energy flow, even though the magnitude is the same.',
        'Heat flows spontaneously from a hotter object to a colder one.',
        'Combustion is strongly exothermic; vaporization, fusion/melting, and sublimation are endothermic.',
        'Hess’s law is used when a reaction is too slow or impractical to measure directly.'
      ],
      mistakes: [
        'Ignoring the sign of ΔH when identifying exothermic vs endothermic.',
        'Forgetting to multiply a molar enthalpy by the number of moles.',
        'Using both moles (2 mol C) and the given heat (52 kcal) for only 0.5 mol carbon without scaling.',
        'Thinking condensation has a different magnitude from vaporization — only the sign reverses.',
        'Assigning a nonzero standard enthalpy of formation to an element in its standard state.'
      ],
      memorize: [
        'Exothermic: ΔH < 0, heat released. Endothermic: ΔH > 0, heat absorbed.',
        'ΔH<sub>cond</sub> = −ΔH<sub>vap</sub>.',
        'Hess’s law: ΔH is path-independent.',
        'ΔH<sub>f</sub>° of an element in its standard state = 0 kJ/mol.',
        '1 cal raises 1 g water by 1°C.'
      ],
      summary: 'Enthalpy changes tell whether a reaction releases or absorbs heat. Molar enthalpies scale with moles, Hess’s law adds reaction enthalpies, and elements in standard states have zero formation enthalpy.'
    }
  ]);
})();
