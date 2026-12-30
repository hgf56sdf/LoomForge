/* Part 4 — Chemical Calculations: Question Bank 4.41–4.79 (original numbering preserved). */
(function () {
  'use strict';
  const add = window.CS.DATA.addQuestions;
  const NO_ENERGY = `No numerical calculation is needed; the answer follows from the definition or the balanced equation.`;

  add([
    {
      id: '4.41', part: 4, number: '4.41', topic: 'Gas laws',
      question: `Two containers with different gases at same pressure and temperature V<sub>1</sub> = 1L, V<sub>2</sub> = 1000 ml, so number of particles ...`,
      choices: [
        { id: 'A', text: `Bigger in A container` },
        { id: 'B', text: `Bigger in B container` },
        { id: 'C', text: `In B is double amount` },
        { id: 'D', text: `Same in both` }
      ],
      correctAnswer: 'D',
      hint: `Convert 1000 mL to litres first. Then think about Avogadro’s principle: equal volumes of different gases at the same T and P contain equal numbers of particles.`,
      solution: {
        ask: `Compare the number of gas particles in two containers with the same P and T.`,
        given: `P and T are identical; V<sub>1</sub> = 1 L; V<sub>2</sub> = 1000 mL.`,
        concept: `Avogadro’s principle / ideal gas law.`,
        rule: `At the same T and P, equal volumes contain equal numbers of particles (n = PV/RT).`,
        why: `First make the volumes consistent: 1000 mL = 1 L, so both containers have the same volume.`,
        steps: [
          `V<sub>2</sub> = 1000 mL ÷ 1000 = 1 L = V<sub>1</sub>.`,
          `P, V, and T are the same for both gases.`,
          `From n = PV/RT, the number of moles (and therefore particles) is the same in both containers.`
        ],
        final: `The number of particles is the same in both. <strong>Answer: D</strong>.`,
        others: `A and B wrongly make the particle count depend on which container or gas is present. C mistakes 1000 mL for twice 1 L; 1000 mL is exactly 1 L.`
      }
    },
    {
      id: '4.42', part: 4, number: '4.42', topic: 'Gas laws',
      question: `Product of pressure times volume of a gas divided by its temperature is a constant value ..`,
      choices: [
        { id: 'A', text: `General law of gases` },
        { id: 'B', text: `Boyle's law` },
        { id: 'C', text: `Charl's law` },
        { id: 'D', text: `Ideal gas law` }
      ],
      correctAnswer: 'A',
      hint: `PV/T = constant combines two simpler gas laws. Which law is called the combined or general gas law?`,
      solution: {
        ask: `Identify the law expressed by PV/T = constant.`,
        given: `For a fixed amount of gas, PV/T is constant.`,
        concept: `Combined (general) gas law.`,
        rule: `P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>`,
        why: `It comes from combining Boyle’s law (P–V at constant T) and Charles’s law (V–T at constant P).`,
        steps: [
          `Boyle’s law gives PV = constant when T is fixed.`,
          `Charles’s law gives V/T = constant when P is fixed.`,
          `Combining both for a fixed amount of gas gives PV/T = constant — the <strong>general (combined) gas law</strong>.`
        ],
        final: `General law of gases. <strong>Answer: A</strong>.`,
        others: `B and C each describe only one pair of variables. D (ideal gas law) is PV = nRT; when n is fixed, PV/T = nR is constant, but the statement “product of pressure times volume divided by temperature is constant” is the combined/general gas law as presented in the source.`
      }
    },
    {
      id: '4.43', part: 4, number: '4.43', topic: 'Gas laws',
      question: `What is the new volume of a gas if its pressure is doubled and its temperature becomes half of its original value?`,
      choices: [
        { id: 'A', text: `No change` },
        { id: 'B', text: `Becomes quarter` },
        { id: 'C', text: `Becomes half` },
        { id: 'D', text: `Doubles` }
      ],
      correctAnswer: 'B',
      hint: `Use V<sub>2</sub> = V<sub>1</sub> × (T<sub>2</sub>/T<sub>1</sub>) × (P<sub>1</sub>/P<sub>2</sub>). Put in the factors for doubled pressure and halved temperature.`,
      solution: {
        ask: `Find the new volume when P doubles and T is halved.`,
        given: `P<sub>2</sub> = 2P<sub>1</sub>; T<sub>2</sub> = T<sub>1</sub>/2; n is constant.`,
        concept: `Combined gas law.`,
        rule: `V<sub>2</sub> = V<sub>1</sub> × (T<sub>2</sub>/T<sub>1</sub>) × (P<sub>1</sub>/P<sub>2</sub>)`,
        why: `Volume is directly proportional to T and inversely proportional to P.`,
        steps: [
          `T<sub>2</sub>/T<sub>1</sub> = 1/2`,
          `P<sub>1</sub>/P<sub>2</sub> = 1/2`,
          `V<sub>2</sub> = V<sub>1</sub> × (1/2) × (1/2) = <strong>V<sub>1</sub>/4</strong>`
        ],
        final: `The volume becomes one quarter of its original value. <strong>Answer: B</strong>.`,
        others: `A would need the two effects to cancel. C accounts for only one of the two halving effects. D treats both changes as increasing volume, when each actually decreases it.`
      }
    },
    {
      id: '4.44', part: 4, number: '4.44', topic: 'Gas laws',
      question: `What is the volume of 2.5 mol of hydrogen gas at STP?`,
      choices: [
        { id: 'A', text: `44.8L` },
        { id: 'B', text: `56L` },
        { id: 'C', text: `67.2L` },
        { id: 'D', text: `90L` }
      ],
      correctAnswer: 'B',
      hint: `At STP, 1 mol of an ideal gas occupies about 22.4 L. Multiply by 2.5 mol. (Or use V = nRT/P with T = 273 K and P = 1 atm.)`,
      solution: {
        ask: `Find the volume of 2.5 mol H<sub>2</sub> at STP.`,
        given: `n = 2.5 mol; STP: T = 273 K, P = 1 atm; R = 0.082 L·atm/(mol·K).`,
        concept: `Ideal gas law / molar volume at STP.`,
        rule: `V = nRT/P (or V = n × 22.4 L at STP)`,
        why: `STP fixes temperature and pressure, so volume depends only on the number of moles.`,
        steps: [
          `Using the ideal gas law: V = (2.5 × 0.082 × 273) ÷ 1`,
          `V ≈ 55.97 L ≈ <strong>56 L</strong>`,
          `Check with molar volume: 2.5 × 22.4 = 56 L.`
        ],
        final: `The volume is 56 L. <strong>Answer: B</strong>.`,
        others: `A (44.8 L) is the volume of 2 mol at STP; C (67.2 L) is 3 mol; D (90 L) does not equal 2.5 × 22.4 L.`
      }
    },
    {
      id: '4.45', part: 4, number: '4.45', topic: 'Gas laws',
      question: `Product of pressure times volume divided by the amount of gas at a fixed temperature equals a constant value ...`,
      choices: [
        { id: 'A', text: `Boyle's law` },
        { id: 'B', text: `Charl's law` },
        { id: 'C', text: `Ideal gas law` },
        { id: 'D', text: `General law of gases` }
      ],
      correctAnswer: 'C',
      hint: `The expression is PV/n = constant at fixed T. Rearranged, PV = nRT — which law is this?`,
      solution: {
        ask: `Identify the law expressed as PV/n = constant at a fixed temperature.`,
        given: `PV/n = constant when T is fixed.`,
        concept: `Ideal gas law.`,
        rule: `PV = nRT, so PV/n = RT = constant at fixed T.`,
        why: `The ideal gas law relates P, V, n, and T through the gas constant R.`,
        steps: [
          `Divide PV = nRT by n: PV/n = RT.`,
          `At fixed T, RT is constant — this is the <strong>ideal gas law</strong> relationship.`
        ],
        final: `Ideal gas law. <strong>Answer: C</strong>.`,
        others: `Boyle’s and Charles’s laws each involve only two gas variables at fixed conditions; the general gas law PV/T = constant applies to a fixed amount of gas, whereas this statement explicitly divides by the amount n, identifying the ideal gas law.`
      }
    },
    {
      id: '4.46', part: 4, number: '4.46', topic: 'Gas stoichiometry',
      question: `In equation 2C<sub>(s)</sub> + O<sub>2(g)</sub> → 2CO<sub>(g)</sub> find the volume of carbon monoxide produced from the reaction of 2L Oxygen with enough amount of C`,
      choices: [
        { id: 'A', text: `8 L` },
        { id: 'B', text: `6 L` },
        { id: 'C', text: `4 L` },
        { id: 'D', text: `2 L` }
      ],
      correctAnswer: 'C',
      hint: `Use the coefficient ratio O<sub>2</sub> : CO in the balanced equation; at the same T and P, volume ratio equals mole ratio.`,
      solution: {
        ask: `Find the volume of CO produced from 2 L O<sub>2</sub> with excess carbon.`,
        given: `2C(s) + O<sub>2</sub>(g) → 2CO(g); V(O<sub>2</sub>) = 2 L; same conditions.`,
        concept: `Gas stoichiometry / Gay-Lussac’s law of combining volumes.`,
        rule: `Volume ratio of gases = mole ratio from the balanced equation (same T and P).`,
        why: `1 mol O<sub>2</sub> gives 2 mol CO, so 1 volume of O<sub>2</sub> gives 2 volumes of CO.`,
        steps: [
          `Mole ratio CO : O<sub>2</sub> = 2 : 1.`,
          `V(CO) = 2 × V(O<sub>2</sub>) = 2 × 2 L = <strong>4 L</strong>.`
        ],
        final: `4 L of CO is produced. <strong>Answer: C</strong>.`,
        others: `D (2 L) forgets the 2 : 1 ratio. A (8 L) and B (6 L) multiply the volume by more than the equation allows.`
      }
    },
    {
      id: '4.47', part: 4, number: '4.47', topic: 'Gas stoichiometry',
      question: `In equation 2N<sub>2(g)</sub> + O<sub>2(g)</sub> → 2N<sub>2</sub>O<sub>(g)</sub> find the volume of nitrogen needed to react with 5 L of Oxygen to produce N<sub>2</sub>O`,
      choices: [
        { id: 'A', text: `5 L` },
        { id: 'B', text: `10 L` },
        { id: 'C', text: `15 L` },
        { id: 'D', text: `20 L` }
      ],
      correctAnswer: 'B',
      hint: `From the equation, 2 volumes of N<sub>2</sub> react with 1 volume of O<sub>2</sub>.`,
      solution: {
        ask: `Find the volume of N<sub>2</sub> needed to react with 5 L O<sub>2</sub>.`,
        given: `2N<sub>2</sub>(g) + O<sub>2</sub>(g) → 2N<sub>2</sub>O(g); V(O<sub>2</sub>) = 5 L; same T and P.`,
        concept: `Gas stoichiometry.`,
        rule: `Mole ratio N<sub>2</sub> : O<sub>2</sub> = 2 : 1 = volume ratio.`,
        why: `Equal volumes of gases at the same T and P contain equal moles, so coefficients can be read as volume ratios.`,
        steps: [
          `V(N<sub>2</sub>) / V(O<sub>2</sub>) = 2 / 1`,
          `V(N<sub>2</sub>) = 2 × 5 L = <strong>10 L</strong>.`
        ],
        final: `10 L of nitrogen is needed. <strong>Answer: B</strong>.`,
        others: `A (5 L) uses a 1 : 1 ratio. C (15 L) and D (20 L) use a multiplier larger than the equation’s 2 : 1 ratio.`
      }
    },
    {
      id: '4.48', part: 4, number: '4.48', topic: 'Yield & limiting reactants',
      question: `If we get 20g of AgCl with percentage yield of 50% so the theoretical yield equals ...`,
      choices: [
        { id: 'A', text: `20g` },
        { id: 'B', text: `30g` },
        { id: 'C', text: `40g` },
        { id: 'D', text: `50g` }
      ],
      correctAnswer: 'C',
      hint: `Percent yield = (actual yield ÷ theoretical yield) × 100. The 20 g obtained is the actual yield.`,
      solution: {
        ask: `Find the theoretical yield when the actual yield is 20 g and percent yield is 50%.`,
        given: `actual yield = 20 g; percent yield = 50%.`,
        concept: `Theoretical, actual, and percentage yield.`,
        rule: `<strong>% yield = (actual yield ÷ theoretical yield) × 100</strong>`,
        why: `The theoretical yield is the calculated maximum; the actual yield is what was obtained in practice.`,
        steps: [
          `50% = (20 g ÷ theoretical yield) × 100`,
          `0.50 = 20 g ÷ theoretical yield`,
          `theoretical yield = 20 g ÷ 0.50 = <strong>40 g</strong>`
        ],
        final: `The theoretical yield is 40 g. <strong>Answer: C</strong>.`,
        others: `A (20 g) is the actual yield. B (30 g) and D (50 g) do not satisfy 20/40 = 50%. If the theoretical yield were 50 g, the percent yield would be 40%, not 50%.`
      }
    },
    {
      id: '4.49', part: 4, number: '4.49', topic: 'Kinetic molecular theory',
      question: `Kinetic Molecular Theory describes the behavior of matter by ...`,
      choices: [
        { id: 'A', text: `Particle density` },
        { id: 'B', text: `Particle shape` },
        { id: 'C', text: `Particle mass` },
        { id: 'D', text: `Particle movement` }
      ],
      correctAnswer: 'D',
      hint: `The word “kinetic” refers to motion.`,
      solution: {
        ask: `Choose what Kinetic Molecular Theory uses to describe the behaviour of matter.`,
        given: `Four particle properties.`,
        concept: `Kinetic Molecular Theory (KMT).`,
        rule: `KMT describes matter as particles in constant random motion; average kinetic energy is proportional to absolute temperature.`,
        why: `Gas pressure and temperature are explained through the motion and collisions of particles.`,
        steps: [
          `KMT treats gas particles as tiny particles in constant random motion.`,
          `Collisions with container walls explain pressure; kinetic energy depends on mass and velocity.`,
          `Therefore KMT describes behaviour through <strong>particle movement</strong>.`
        ],
        final: `Particle movement. <strong>Answer: D</strong>.`,
        others: `Particle density, shape, and mass are not the central idea of KMT; the theory explains macroscopic behaviour through motion and collisions.`
      }
    },
    {
      id: '4.50', part: 4, number: '4.50', topic: 'Kinetic molecular theory',
      question: `Kinetic energy of a particle depends on ...`,
      choices: [
        { id: 'A', text: `Its mass and volume` },
        { id: 'B', text: `Its mass and velocity` },
        { id: 'C', text: `Its velocity and volume` },
        { id: 'D', text: `Mass, velocity and volume` }
      ],
      correctAnswer: 'B',
      hint: `Recall the kinetic energy expression: KE = ½mv².`,
      solution: {
        ask: `Identify the quantities that determine a particle’s kinetic energy.`,
        given: `Particle mass m and speed/velocity v.`,
        concept: `Kinetic energy.`,
        rule: `KE = ½mv²`,
        why: `Kinetic energy is energy of motion and depends only on mass and velocity (squared).`,
        steps: [
          `In KE = ½mv², the variables are mass m and velocity v.`,
          `Volume does not appear in the expression.`
        ],
        final: `Mass and velocity. <strong>Answer: B</strong>.`,
        others: `A, C, and D include volume, which is not part of the kinetic energy formula. Energy of motion depends on how fast the particle moves and how heavy it is.`
      }
    },
    {
      id: '4.51', part: 4, number: '4.51', topic: 'Yield & limiting reactants',
      question: `substance that is used up completely in a chemical reaction and determine the amount of product is ...`,
      choices: [
        { id: 'A', text: `Excess reactant` },
        { id: 'B', text: `Acidic substance` },
        { id: 'C', text: `Limiting reactant` },
        { id: 'D', text: `Amphoteric substance` }
      ],
      correctAnswer: 'C',
      hint: `The reactant that runs out first limits how much product can form.`,
      solution: {
        ask: `Name the reactant consumed completely that limits product formation.`,
        given: `A chemical reaction with two or more reactants.`,
        concept: `Limiting reactant.`,
        rule: `The limiting reactant is completely used up and determines the theoretical amount of product.`,
        why: `Once the limiting reactant is gone, the reaction stops; any other reactant left over is in excess.`,
        steps: [
          `The limiting reactant is used up completely.`,
          `It controls the maximum amount of product that can form.`
        ],
        final: `Limiting reactant. <strong>Answer: C</strong>.`,
        others: `A (excess reactant) is left over after the reaction stops. B and D are acid–base classifications, not the reactant that limits product yield.`
      }
    },
    {
      id: '4.52', part: 4, number: '4.52', topic: 'Yield & limiting reactants',
      question: `The substance that stays after the reaction stops`,
      choices: [
        { id: 'A', text: `Limiting reactant` },
        { id: 'B', text: `Excess reactant` },
        { id: 'C', text: `Solvent` },
        { id: 'D', text: `Consumed substance` }
      ],
      correctAnswer: 'B',
      hint: `Which reactant is not completely used up?`,
      solution: {
        ask: `Identify the substance remaining after a reaction stops.`,
        given: `A reaction in which one reactant runs out first.`,
        concept: `Excess reactant.`,
        rule: `Excess reactant = reactant not used up completely and left over after the reaction stops.`,
        why: `The limiting reactant is consumed completely; the other reactant remains in excess.`,
        steps: [
          `Limiting reactant → used up completely.`,
          `Excess reactant → remains after the reaction stops.`
        ],
        final: `Excess reactant. <strong>Answer: B</strong>.`,
        others: `A is consumed completely, D is consumed by definition, and C (solvent) is not the unreacted starting material described here.`
      }
    },
    {
      id: '4.53', part: 4, number: '4.53', topic: 'Kinetic molecular theory',
      question: `Food smell in your house is a result of ...`,
      choices: [
        { id: 'A', text: `Diffusion` },
        { id: 'B', text: `Expansion` },
        { id: 'C', text: `Reaction` },
        { id: 'D', text: `Flowing` }
      ],
      correctAnswer: 'A',
      hint: `Smell particles spread from a region of high concentration (the food) to low concentration (the rest of the room).`,
      solution: {
        ask: `Explain why food smell spreads through a house.`,
        given: `Odour molecules move through air from the kitchen to other rooms.`,
        concept: `Diffusion of gases.`,
        rule: `Diffusion is the movement of gas particles from a region of high concentration to a region of low concentration.`,
        why: `Random motion of gas particles carries odour molecules throughout the air.`,
        steps: [
          `Food releases odorant molecules, creating a high concentration near the food.`,
          `Random particle motion spreads them to lower-concentration regions.`,
          `This spreading is <strong>diffusion</strong>.`
        ],
        final: `Diffusion. <strong>Answer: A</strong>.`,
        others: `B (expansion) usually describes volume increase of a gas; D (flowing) describes bulk movement through an opening; C is a chemical change, but smelling food does not require a new substance to be formed.`
      }
    },
    {
      id: '4.54', part: 4, number: '4.54', topic: 'Kinetic molecular theory',
      question: `the rate of diffusion of a gas is inversely proportional to the ...`,
      choices: [
        { id: 'A', text: `Molar mass` },
        { id: 'B', text: `Square of molar mass` },
        { id: 'C', text: `volume` },
        { id: 'D', text: `Square root of its molar mass` }
      ],
      correctAnswer: 'D',
      hint: `Recall Graham’s law: rate <sub>A</sub>/rate <sub>B</sub> = √(M<sub>B</sub>/M<sub>A</sub>). How does rate depend on M?`,
      solution: {
        ask: `State how diffusion rate depends on molar mass according to Graham’s law.`,
        given: `Graham’s law of diffusion.`,
        concept: `Graham’s law.`,
        rule: `Rate ∝ 1/√M`,
        why: `Lighter molecules move faster at the same temperature, so they diffuse faster; the dependence is on the square root of molar mass.`,
        steps: [
          `Rate<sub>A</sub>/Rate<sub>B</sub> = √(M<sub>B</sub>/M<sub>A</sub>).`,
          `So the rate is inversely proportional to the <strong>square root of molar mass</strong>.`
        ],
        final: `Square root of its molar mass. <strong>Answer: D</strong>.`,
        others: `A and B are missing the square root; diffusion rate is not inversely proportional to M or M² directly. C (volume) is not the variable in Graham’s law.`
      }
    },
    {
      id: '4.55', part: 4, number: '4.55', topic: 'Kinetic molecular theory',
      question: `The rate of diffusion of C<sub>2</sub>H<sub>4</sub> equals the rate of diffusion of the gas ... (C=12, N=14, O=16, H=1)`,
      choices: [
        { id: 'A', text: `N<sub>2</sub>` },
        { id: 'B', text: `O<sub>2</sub>` },
        { id: 'C', text: `CO<sub>2</sub>` },
        { id: 'D', text: `H<sub>2</sub>` }
      ],
      correctAnswer: 'A',
      hint: `By Graham’s law, two gases have equal diffusion rates when their molar masses are equal. Calculate M for C<sub>2</sub>H<sub>4</sub> and each option.`,
      solution: {
        ask: `Find the gas that diffuses at the same rate as C<sub>2</sub>H<sub>4</sub>.`,
        given: `C = 12, N = 14, O = 16, H = 1; options N<sub>2</sub>, O<sub>2</sub>, CO<sub>2</sub>, H<sub>2</sub>.`,
        concept: `Graham’s law of diffusion.`,
        rule: `Rate ∝ 1/√M; equal rates mean equal molar masses (at the same T and P).`,
        why: `If M<sub>A</sub> = M<sub>B</sub>, then √(M<sub>B</sub>/M<sub>A</sub>) = 1, so the rates are equal.`,
        steps: [
          `M(C<sub>2</sub>H<sub>4</sub>) = 2(12) + 4(1) = 28 g/mol.`,
          `M(N<sub>2</sub>) = 2(14) = 28 g/mol; M(O<sub>2</sub>) = 32; M(CO<sub>2</sub>) = 44; M(H<sub>2</sub>) = 2.`,
          `Only N<sub>2</sub> has the same molar mass (28 g/mol), so it diffuses at the same rate.`
        ],
        final: `N<sub>2</sub>. <strong>Answer: A</strong>.`,
        others: `O<sub>2</sub> (32 g/mol) diffuses more slowly; CO<sub>2</sub> (44 g/mol) much more slowly; H<sub>2</sub> (2 g/mol) much faster.`
      }
    },
    {
      id: '4.56', part: 4, number: '4.56', topic: 'Pressure & partial pressures',
      question: `The pressure is ... on the area unit`,
      choices: [
        { id: 'A', text: `mass` },
        { id: 'B', text: `Force` },
        { id: 'C', text: `Volume` },
        { id: 'D', text: `Density` }
      ],
      correctAnswer: 'B',
      hint: `Picture pressure as a push spread over a surface. Which quantity is being spread over each unit of area?`,
      solution: {
        ask: `Identify what pressure measures per unit area.`,
        given: `Definition of pressure.`,
        concept: `Pressure.`,
        rule: `Pressure = Force ÷ Area (P = F/A)`,
        why: `Pressure is the force applied perpendicular to a surface per unit area.`,
        steps: [
          `P = F/A, so pressure is <strong>force per unit area</strong>.`
        ],
        final: `Force. <strong>Answer: B</strong>.`,
        others: `Mass, volume, and density are not defined as force per area. Density is mass per volume; volume is space occupied.`
      }
    },
    {
      id: '4.57', part: 4, number: '4.57', topic: 'Pressure & partial pressures',
      question: `Pascal unit equals ...`,
      choices: [
        { id: 'A', text: `N.m` },
        { id: 'B', text: `N/m` },
        { id: 'C', text: `N/m<sup>2</sup>` },
        { id: 'D', text: `N.m<sup>2</sup>` }
      ],
      correctAnswer: 'C',
      hint: `Build the pascal from SI units: how do you combine the unit of force with the unit of area?`,
      solution: {
        ask: `Choose the equivalent unit for one pascal.`,
        given: `Pressure = force / area; force in N, area in m².`,
        concept: `Units of pressure.`,
        rule: `1 Pa = 1 N/m²`,
        why: `Pascal is the SI unit of pressure, defined as one newton per square metre.`,
        steps: [
          `P = F/A → units = N ÷ m² = <strong>N/m²</strong>.`
        ],
        final: `1 Pa = 1 N/m². <strong>Answer: C</strong>.`,
        others: `A (N·m) is a unit of work/energy (joule); B (N/m) is a spring constant or surface tension unit; D (N·m²) does not result from force divided by area.`
      }
    },
    {
      id: '4.58', part: 4, number: '4.58', topic: 'Pressure & partial pressures',
      question: `Barometer is used to measure ...`,
      choices: [
        { id: 'A', text: `Atmospheric pressure` },
        { id: 'B', text: `Fluid pressure` },
        { id: 'C', text: `Density` },
        { id: 'D', text: `Fluid flow` }
      ],
      correctAnswer: 'A',
      hint: `Think of the weather report: which pressure is reported using a barometer?`,
      solution: {
        ask: `State what a barometer measures.`,
        given: `Barometer.`,
        concept: `Measuring pressure.`,
        rule: `A barometer measures atmospheric pressure; a manometer measures the pressure of a trapped gas.`,
        why: `The word barometer is associated with atmospheric pressure measurement.`,
        steps: [
          `Barometer → <strong>atmospheric pressure</strong>.`
        ],
        final: `Atmospheric pressure. <strong>Answer: A</strong>.`,
        others: `B (fluid pressure) and D (fluid flow) relate to flow meters or manometers; C (density) is measured with a hydrometer or from mass and volume, not a barometer.`
      }
    },
    {
      id: '4.59', part: 4, number: '4.59', topic: 'Pressure & partial pressures',
      question: `Manometer is used to measure ...`,
      choices: [
        { id: 'A', text: `Mass` },
        { id: 'B', text: `Pressure of trapped gas` },
        { id: 'C', text: `Density` },
        { id: 'D', text: `Atmospheric pressure` }
      ],
      correctAnswer: 'B',
      hint: `In the source notes, barometer and manometer are paired with different pressure measurements.`,
      solution: {
        ask: `State what a manometer measures.`,
        given: `Manometer.`,
        concept: `Measuring pressure.`,
        rule: `A manometer measures the pressure of a trapped gas (often compared with atmospheric pressure).`,
        why: `The liquid levels in a manometer respond to the pressure of the gas connected to it.`,
        steps: [
          `Manometer → <strong>pressure of a trapped gas</strong>.`
        ],
        final: `Pressure of trapped gas. <strong>Answer: B</strong>.`,
        others: `D (atmospheric pressure) is measured with a barometer. A (mass) and C (density) are not pressure measurements.`
      }
    },
    {
      id: '4.60', part: 4, number: '4.60', topic: 'Pressure & partial pressures',
      question: `The total pressure by a mixture of gases is equal to the sum of the partial pressures of each gas`,
      choices: [
        { id: 'A', text: `Boyle's law` },
        { id: 'B', text: `Charl's law` },
        { id: 'C', text: `Gay Lussac` },
        { id: 'D', text: `Dalton's law` }
      ],
      correctAnswer: 'D',
      hint: `Which law deals specifically with partial pressures in a gas mixture?`,
      solution: {
        ask: `Name the law stating P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + …`,
        given: `Total pressure of a gas mixture equals the sum of partial pressures.`,
        concept: `Dalton’s law of partial pressures.`,
        rule: `P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + P<sub>3</sub> + …`,
        why: `Dalton’s law says each gas in a non-reacting mixture exerts its own partial pressure as if it alone occupied the container.`,
        steps: [
          `The statement is the definition of <strong>Dalton’s law of partial pressures</strong>.`
        ],
        final: `Dalton’s law. <strong>Answer: D</strong>.`,
        others: `Boyle, Charles, and Gay-Lussac laws describe P–V, V–T, and P–T relationships for a gas, not the sum of partial pressures in a mixture.`
      }
    },
    {
      id: '4.61', part: 4, number: '4.61', topic: 'Pressure & partial pressures',
      question: `What is the pressure of oxygen in a mixture of gases where the total pressure 2 atm, and CO<sub>2</sub> 1 atm, N<sub>2</sub> 0.7 atm`,
      choices: [
        { id: 'A', text: `0.01 atm` },
        { id: 'B', text: `0.03 atm` },
        { id: 'C', text: `0.1 atm` },
        { id: 'D', text: `0.3 atm` }
      ],
      correctAnswer: 'D',
      hint: `Use Dalton’s law: P<sub>O<sub>2</sub></sub> = P<sub>total</sub> − P<sub>CO<sub>2</sub></sub> − P<sub>N<sub>2</sub></sub>.`,
      solution: {
        ask: `Find the partial pressure of O<sub>2</sub> in the mixture.`,
        given: `P<sub>total</sub> = 2 atm; P<sub>CO<sub>2</sub></sub> = 1 atm; P<sub>N<sub>2</sub></sub> = 0.7 atm.`,
        concept: `Dalton’s law of partial pressures.`,
        rule: `P<sub>total</sub> = P<sub>O<sub>2</sub></sub> + P<sub>CO<sub>2</sub></sub> + P<sub>N<sub>2</sub></sub>`,
        why: `The sum of all partial pressures equals the total pressure.`,
        steps: [
          `P<sub>O<sub>2</sub></sub> = 2 − (1 + 0.7)`,
          `P<sub>O<sub>2</sub></sub> = 2 − 1.7 = <strong>0.3 atm</strong>.`
        ],
        final: `The partial pressure of oxygen is 0.3 atm. <strong>Answer: D</strong>.`,
        others: `A (0.01) and B (0.03) misplace the decimal. C (0.1) would make the total only 1.8 atm.`
      }
    },
    {
      id: '4.62', part: 4, number: '4.62', topic: 'Pressure & partial pressures',
      question: `Partial pressure is not affected by ...`,
      choices: [
        { id: 'A', text: `Type of gas` },
        { id: 'B', text: `Number of moles` },
        { id: 'C', text: `Volume of container` },
        { id: 'D', text: `Temperature` }
      ],
      correctAnswer: 'A',
      hint: `For an ideal gas, P<sub>partial</sub> = nRT/V. Which quantity in that expression is missing?`,
      solution: {
        ask: `Which factor does not affect a gas’s partial pressure?`,
        given: `Ideal gas behaviour; P<sub>i</sub> = n<sub>i</sub>RT/V.`,
        concept: `Partial pressure and ideal gases.`,
        rule: `P<sub>i</sub> = n<sub>i</sub>RT/V`,
        why: `Partial pressure depends on the amount of gas, volume, and temperature — not on the chemical identity of an ideal gas.`,
        steps: [
          `In P<sub>i</sub> = n<sub>i</sub>RT/V, changing n<sub>i</sub>, V, or T changes P<sub>i</sub>.`,
          `The type (identity) of the gas does not appear in the ideal gas equation.`
        ],
        final: `Type of gas. <strong>Answer: A</strong>.`,
        others: `More moles (B) increase partial pressure; a larger volume (C) decreases it; higher temperature (D) increases it at fixed V and n.`
      }
    },
    {
      id: '4.63', part: 4, number: '4.63', topic: 'Energy & enthalpy',
      question: `Energy stored in matter because of its structure`,
      choices: [
        { id: 'A', text: `Nuclear energy` },
        { id: 'B', text: `Thermal energy` },
        { id: 'C', text: `Kinetic energy` },
        { id: 'D', text: `Chemical potential energy` }
      ],
      correctAnswer: 'D',
      hint: `This energy is associated with the arrangement of atoms and chemical bonds.`,
      solution: {
        ask: `Identify the energy stored in matter because of its structure.`,
        given: `Definition from the source.`,
        concept: `Chemical potential energy.`,
        rule: `Chemical potential energy is the stored energy in matter because of its structure (arrangement of atoms/bonds).`,
        why: `Breaking and forming chemical bonds changes this stored energy.`,
        steps: [
          `Energy related to chemical structure = <strong>chemical potential energy</strong>.`
        ],
        final: `Chemical potential energy. <strong>Answer: D</strong>.`,
        others: `A is energy stored in the nucleus; B is energy due to temperature/random motion; C is energy of motion.`
      }
    },
    {
      id: '4.64', part: 4, number: '4.64', topic: 'Energy & enthalpy',
      question: `Heat transferred from`,
      choices: [
        { id: 'A', text: `Hot to cold object` },
        { id: 'B', text: `Cold to hot object` },
        { id: 'C', text: `Big to small` },
        { id: 'D', text: `Small to big` }
      ],
      correctAnswer: 'A',
      hint: `Heat flows spontaneously down the temperature gradient.`,
      solution: {
        ask: `State the spontaneous direction of heat transfer.`,
        given: `Two objects at different temperatures.`,
        concept: `Heat transfer.`,
        rule: `Heat flows from a hotter object to a colder object until thermal equilibrium.`,
        why: `The second law of thermodynamics requires spontaneous energy transfer from higher to lower temperature.`,
        steps: [
          `Heat moves from the higher-temperature object to the lower-temperature object.`
        ],
        final: `Hot to cold object. <strong>Answer: A</strong>.`,
        others: `B would require an input of work (as in a refrigerator). C and D confuse size with temperature; heat transfer depends on temperature difference, not object size.`
      }
    },
    {
      id: '4.65', part: 4, number: '4.65', topic: 'Energy & enthalpy',
      question: `Which enthalpy represents the reaction in cold compress`,
      choices: [
        { id: 'A', text: `ΔH<sub>rxn</sub> = −600 kJ` },
        { id: 'B', text: `ΔH<sub>rxn</sub> = −65 kJ` },
        { id: 'C', text: `ΔH<sub>rxn</sub> = 0 kJ` },
        { id: 'D', text: `ΔH<sub>rxn</sub> = +65 kJ` }
      ],
      correctAnswer: 'D',
      hint: `A cold compress feels cold because the reaction absorbs heat from its surroundings. What sign does ΔH have for an endothermic process?`,
      solution: {
        ask: `Choose the enthalpy sign for the reaction used in a cold compress.`,
        given: `A cold compress absorbs heat from its surroundings.`,
        concept: `Endothermic reactions and sign of ΔH.`,
        rule: `Endothermic: ΔH > 0 (positive); exothermic: ΔH < 0 (negative).`,
        why: `Absorbing heat from the surroundings makes the pack feel cold, so the reaction is endothermic with positive ΔH.`,
        steps: [
          `Heat is absorbed from the surroundings → endothermic.`,
          `Endothermic reactions have positive ΔH.`,
          `Only option D (+65 kJ) is positive.`
        ],
        final: `ΔH<sub>rxn</sub> = +65 kJ. <strong>Answer: D</strong>.`,
        others: `A (−600 kJ) and B (−65 kJ) are exothermic (would warm the pack). C (0 kJ) means no enthalpy change, which would not produce a cooling effect.`
      }
    },
    {
      id: '4.66', part: 4, number: '4.66', topic: 'Energy & enthalpy',
      question: `Ammonium nitrate is used to make the cold compress because it is`,
      choices: [
        { id: 'A', text: `Heat insulator` },
        { id: 'B', text: `Endothermic` },
        { id: 'C', text: `Exothermic` },
        { id: 'D', text: `Do not react` }
      ],
      correctAnswer: 'B',
      hint: `Dissolving ammonium nitrate in water absorbs heat and lowers the temperature. What is that type of process called?`,
      solution: {
        ask: `Explain why ammonium nitrate is used in cold compresses.`,
        given: `Ammonium nitrate dissolves in water and absorbs heat.`,
        concept: `Endothermic dissolution.`,
        rule: `An endothermic process absorbs heat from its surroundings and lowers their temperature.`,
        why: `When the pack is activated, ammonium nitrate dissolves endothermically, drawing heat from the injured area.`,
        steps: [
          `Dissolving NH<sub>4</sub>NO<sub>3</sub> absorbs heat from the water and surroundings.`,
          `The temperature drops, giving a cooling effect.`,
          `Therefore it is <strong>endothermic</strong>.`
        ],
        final: `Endothermic. <strong>Answer: B</strong>.`,
        others: `C (exothermic) would release heat and make the pack warm. A (heat insulator) describes a material that slows heat flow, not the cooling reaction. D (does not react/dissolve) would produce no temperature change.`
      }
    },
    {
      id: '4.67', part: 4, number: '4.67', topic: 'Energy & enthalpy',
      question: `Amount of heat needed to raise the temperature of 1g of pure water by 1°C`,
      choices: [
        { id: 'A', text: `Calorie` },
        { id: 'B', text: `Joule` },
        { id: 'C', text: `Standard heat` },
        { id: 'D', text: `Heat of formation` }
      ],
      correctAnswer: 'A',
      hint: `Think of the non-SI heat unit defined by warming 1 g of water.`,
      solution: {
        ask: `Name the amount of heat needed to raise 1 g of pure water by 1°C.`,
        given: `1 g pure water; ΔT = 1°C.`,
        concept: `Units of heat.`,
        rule: `1 calorie (cal) is the heat needed to raise 1 g of pure water by 1°C.`,
        why: `This is the historical definition of the calorie; 1 cal ≈ 4.184 J.`,
        steps: [
          `Heat to raise 1 g water by 1°C = <strong>1 calorie</strong>.`
        ],
        final: `Calorie. <strong>Answer: A</strong>.`,
        others: `B (joule) is the SI unit of energy, but 1 J raises 1 g of water by only about 0.239°C. C and D describe enthalpy concepts, not this definition.`
      }
    },
    {
      id: '4.68', part: 4, number: '4.68', topic: 'Energy & enthalpy',
      question: `When the Enthalpy change is -2270 kj, the type of reaction is ...`,
      choices: [
        { id: 'A', text: `Vaporization` },
        { id: 'B', text: `Decomposition` },
        { id: 'C', text: `Combustion` },
        { id: 'D', text: `Fusion` }
      ],
      correctAnswer: 'C',
      hint: `A negative ΔH means heat is released. Which listed process is strongly exothermic?`,
      solution: {
        ask: `Identify the reaction type when ΔH = −2270 kJ.`,
        given: `ΔH is negative (−2270 kJ).`,
        concept: `Exothermic reactions.`,
        rule: `ΔH < 0 means exothermic (heat released).`,
        why: `Among the choices, combustion is an exothermic reaction; vaporization, decomposition (typically), and fusion require/absorb heat.`,
        steps: [
          `ΔH = −2270 kJ is negative → the reaction releases heat.`,
          `Combustion releases a large amount of heat, so it fits.`,
          `Fusion and vaporization are endothermic; decomposition generally needs energy.`
        ],
        final: `Combustion. <strong>Answer: C</strong>.`,
        others: `A (vaporization) and D (fusion) are endothermic (ΔH > 0). B (decomposition) usually absorbs energy; it is not the standard strongly exothermic example here.`
      }
    },
    {
      id: '4.69', part: 4, number: '4.69', topic: 'Energy & enthalpy',
      question: `Molar heat of vaporization is needed to vaporize .... of liquid`,
      choices: [
        { id: 'A', text: `4.3 mol` },
        { id: 'B', text: `3 mol` },
        { id: 'C', text: `2.5 mol` },
        { id: 'D', text: `1 mol` }
      ],
      correctAnswer: 'D',
      hint: `“Molar” means per one mole.`,
      solution: {
        ask: `State the amount of liquid for which molar heat of vaporization is defined.`,
        given: `Definition of molar heat of vaporization.`,
        concept: `Molar enthalpy of vaporization.`,
        rule: `Molar heat of vaporization = heat needed to vaporize 1 mol of a liquid at constant temperature/pressure.`,
        why: `“Molar” quantities are always expressed per mole.`,
        steps: [
          `Molar heat of vaporization is defined for <strong>1 mol</strong> of liquid.`
        ],
        final: `1 mol. <strong>Answer: D</strong>.`,
        others: `A (4.3 mol), B (3 mol), and C (2.5 mol) are extra amounts; for those you would multiply the molar heat by the number of moles.`
      }
    },
    {
      id: '4.70', part: 4, number: '4.70', topic: 'Energy & enthalpy',
      question: `What is the heat released with condensation of 2.3 mol of ammonia. ΔH<sub>cond</sub> = −24kJ`,
      choices: [
        { id: 'A', text: `-102 kJ` },
        { id: 'B', text: `-55.2 kJ` },
        { id: 'C', text: `-43.5 kJ` },
        { id: 'D', text: `-10.12 kJ` }
      ],
      correctAnswer: 'B',
      hint: `Multiply the molar enthalpy by the number of moles: q = n × ΔH.`,
      solution: {
        ask: `Find the enthalpy change for condensation of 2.3 mol NH<sub>3</sub> when ΔH<sub>cond</sub> = −24 kJ/mol.`,
        given: `n = 2.3 mol; ΔH<sub>cond</sub> = −24 kJ per mol.`,
        concept: `Molar enthalpy and thermochemical scaling.`,
        rule: `q = n × ΔH`,
        why: `The given ΔH is per mole; for 2.3 mol, scale by 2.3.`,
        steps: [
          `q = 2.3 mol × (−24 kJ/mol)`,
          `q = <strong>−55.2 kJ</strong> (55.2 kJ released).`
        ],
        final: `−55.2 kJ. <strong>Answer: B</strong>.`,
        others: `A (−102 kJ) does not equal 2.3 × −24. C (−43.5 kJ) and D (−10.12 kJ) do not match the multiplication.`
      }
    },
    {
      id: '4.71', part: 4, number: '4.71', topic: 'Energy & enthalpy',
      question: `If the molar vaporization heat of water is 40.7 kj, so the molar condensation heat is ...`,
      choices: [
        { id: 'A', text: `+20.35 kj` },
        { id: 'B', text: `-20.35 kj` },
        { id: 'C', text: `-40.7 kj` },
        { id: 'D', text: `+40.7 kj` }
      ],
      correctAnswer: 'C',
      hint: `Condensation is the reverse of vaporization, so the sign reverses but the magnitude stays the same.`,
      solution: {
        ask: `Find ΔH<sub>cond</sub> when ΔH<sub>vap</sub> = +40.7 kJ/mol.`,
        given: `ΔH<sub>vap</sub> = +40.7 kJ/mol.`,
        concept: `Enthalpy of phase change.`,
        rule: `ΔH<sub>cond</sub> = −ΔH<sub>vap</sub>`,
        why: `Vaporization absorbs heat (endothermic), while condensation releases the same amount of heat (exothermic).`,
        steps: [
          `ΔH<sub>cond</sub> = −(+40.7 kJ/mol)`,
          `ΔH<sub>cond</sub> = <strong>−40.7 kJ/mol</strong>`
        ],
        final: `−40.7 kJ. <strong>Answer: C</strong>.`,
        others: `D is the vaporization value itself. A and B halve the magnitude incorrectly; the same number of bonds/interactions is involved in the reverse change, so the magnitude is unchanged.`
      }
    },
    {
      id: '4.72', part: 4, number: '4.72', topic: 'Energy & enthalpy',
      question: `Which is an endothermic change`,
      choices: [
        { id: 'A', text: `H<sub>2</sub>O<sub>(l)</sub> → H<sub>2</sub>O<sub>(s)</sub>` },
        { id: 'B', text: `C<sub>10</sub>H<sub>8(s)</sub> → C<sub>10</sub>H<sub>8(l)</sub>` },
        { id: 'C', text: `Br<sub>2(l)</sub> → Br<sub>2(s)</sub>` },
        { id: 'D', text: `NH<sub>3(l)</sub> → NH<sub>3(s)</sub>` }
      ],
      correctAnswer: 'B',
      hint: `Endothermic changes absorb heat. Which option is melting (solid → liquid) rather than freezing?`,
      solution: {
        ask: `Identify the endothermic phase change.`,
        given: `Four phase changes involving water, naphthalene (C<sub>10</sub>H<sub>8</sub>), bromine, and ammonia.`,
        concept: `Endothermic phase changes.`,
        rule: `Melting (fusion), vaporization, and sublimation are endothermic; freezing and condensation are exothermic.`,
        why: `Converting a solid to a liquid requires energy to overcome intermolecular forces.`,
        steps: [
          `A: liquid → solid (freezing) = exothermic.`,
          `B: solid → liquid (melting/fusion) = <strong>endothermic</strong>.`,
          `C: liquid → solid (freezing) = exothermic.`,
          `D: liquid → solid (freezing) = exothermic.`
        ],
        final: `C<sub>10</sub>H<sub>8(s)</sub> → C<sub>10</sub>H<sub>8(l)</sub> is endothermic. <strong>Answer: B</strong>.`,
        others: `A, C, and D are all freezing processes (liquid → solid), which release heat and are exothermic.`
      }
    },
    {
      id: '4.73', part: 4, number: '4.73', topic: 'Energy & enthalpy',
      question: `Which is an exothermic change`,
      choices: [
        { id: 'A', text: `Change of 1g of water to vapor at 100°C` },
        { id: 'B', text: `Change of 1g of water to ice at 0°C` },
        { id: 'C', text: `Change of 1g of water to ice at 20°C` },
        { id: 'D', text: `Melting of ice cream at room temperature` }
      ],
      correctAnswer: 'B',
      hint: `Exothermic changes release heat. Which option describes freezing water at its normal freezing point?`,
      solution: {
        ask: `Choose the exothermic change.`,
        given: `Four everyday changes of state.`,
        concept: `Exothermic phase changes.`,
        rule: `Freezing (liquid → solid) releases heat; vaporization and melting absorb heat.`,
        why: `When water freezes, intermolecular forces form bonds and energy is released to the surroundings.`,
        steps: [
          `A: water → vapor = vaporization (endothermic).`,
          `B: water → ice at 0°C = freezing (exothermic) — <strong>correct</strong>.`,
          `C: water → ice is described at 20°C, which is not the normal freezing condition and does not make it the best exothermic example; freezing water at 0°C is the standard case.`,
          `D: ice cream melting = endothermic.`
        ],
        final: `Change of 1g of water to ice at 0°C. <strong>Answer: B</strong>.`,
        others: `A and D absorb heat (endothermic). C is not a spontaneous change at 20°C; water at 20°C is liquid, not ice.`
      }
    },
    {
      id: '4.74', part: 4, number: '4.74', topic: 'Energy & enthalpy',
      question: `In the equation 2C<sub>(s)</sub> + O<sub>2(g)</sub> → 2CO<sub>(g)</sub> + 52kcal how much heat is released by burning 6g of cabon`,
      choices: [
        { id: 'A', text: `2 kcal` },
        { id: 'B', text: `0.5 kcal` },
        { id: 'C', text: `6 kcal` },
        { id: 'D', text: `13 kcal` }
      ],
      correctAnswer: 'D',
      hint: `Convert 6 g of carbon to moles, then use the thermochemical equation: 2 mol C releases 52 kcal.`,
      solution: {
        ask: `Find the heat released when 6 g of carbon burns to CO.`,
        given: `2C(s) + O<sub>2</sub>(g) → 2CO(g) + 52 kcal; C = 12 g/mol; mass C = 6 g.`,
        concept: `Thermochemical stoichiometry.`,
        rule: `Heat released scales with moles according to the balanced thermochemical equation.`,
        why: `The equation releases 52 kcal per 2 mol C, so heat per mole C is 26 kcal/mol.`,
        steps: [
          `Moles C = 6 g ÷ 12 g/mol = 0.5 mol C.`,
          `From the equation: 2 mol C → 52 kcal, so 1 mol C → 26 kcal.`,
          `Heat = 0.5 mol × 26 kcal/mol = <strong>13 kcal</strong>.`
        ],
        final: `13 kcal is released. <strong>Answer: D</strong>.`,
        others: `B (0.5 kcal) is the number of moles, not the heat. A (2 kcal) and C (6 kcal) do not result from 0.5 × 26. Using 52 kcal for 0.5 mol would wrongly treat 0.5 mol as 2 mol.`
      }
    },
    {
      id: '4.75', part: 4, number: '4.75', topic: 'Energy & enthalpy',
      question: `Heat produced from the combustion of 1 mol of matter completely is ...`,
      choices: [
        { id: 'A', text: `Heat of combustion` },
        { id: 'B', text: `Molar heat of fusion` },
        { id: 'C', text: `Molar heat of vaporization` },
        { id: 'D', text: `Molar heat of condensation` }
      ],
      correctAnswer: 'A',
      hint: `Which term describes the heat released when one mole of a substance burns completely in oxygen?`,
      solution: {
        ask: `Name the heat produced by complete combustion of 1 mol of a substance.`,
        given: `1 mol of matter; complete combustion.`,
        concept: `Molar heat of combustion.`,
        rule: `Molar heat of combustion = enthalpy change when 1 mol of a substance burns completely in oxygen.`,
        why: `By definition, combustion involves reaction with oxygen and release of heat (exothermic).`,
        steps: [
          `Complete burning of 1 mol → <strong>heat of combustion</strong>.`
        ],
        final: `Heat of combustion. <strong>Answer: A</strong>.`,
        others: `Fusion, vaporization, and condensation are phase changes (solid–liquid, liquid–gas, gas–liquid), not combustion.`
      }
    },
    {
      id: '4.76', part: 4, number: '4.76', topic: 'Energy & enthalpy',
      question: `Heat of reaction depends on heat of reactants and products but not the steps of reaction ...`,
      choices: [
        { id: 'A', text: `General law of gases` },
        { id: 'B', text: `Ideal gas law` },
        { id: 'C', text: `Hess's law` },
        { id: 'D', text: `Reaction rate law` }
      ],
      correctAnswer: 'C',
      hint: `Which law says the total enthalpy change is independent of the pathway?`,
      solution: {
        ask: `Name the law stating ΔH depends only on initial and final states, not the path.`,
        given: `Heat of reaction is path-independent.`,
        concept: `Hess’s law.`,
        rule: `Hess’s law: the total enthalpy change of a reaction is the same regardless of the number of steps.`,
        why: `Enthalpy is a state function; its change depends only on reactants and products.`,
        steps: [
          `Path-independent enthalpy change = <strong>Hess’s law</strong>.`
        ],
        final: `Hess’s law. <strong>Answer: C</strong>.`,
        others: `A and B are gas laws; D describes how concentration affects reaction rate, not enthalpy.`
      }
    },
    {
      id: '4.77', part: 4, number: '4.77', topic: 'Energy & enthalpy',
      question: `In very slow reactions we use ... to calculate ΔH`,
      choices: [
        { id: 'A', text: `Hess's law` },
        { id: 'B', text: `Boyl's law` },
        { id: 'C', text: `General law of gases` },
        { id: 'D', text: `Charl's law` }
      ],
      correctAnswer: 'A',
      hint: `When a reaction is too slow to measure directly, you can add enthalpy changes of other reactions that sum to it.`,
      solution: {
        ask: `Which principle lets you find ΔH for a very slow reaction indirectly?`,
        given: `Direct calorimetry is impractical because the reaction is very slow.`,
        concept: `Hess’s law and indirect enthalpy calculation.`,
        rule: `Hess’s law lets you combine known ΔH values of related reactions to obtain the desired ΔH.`,
        why: `Since enthalpy is a state function, an alternate pathway made of faster, measurable reactions gives the same overall ΔH.`,
        steps: [
          `Very slow reactions are hard to measure directly.`,
          `Use known thermochemical equations and Hess’s law to add them to the target reaction.`
        ],
        final: `Hess’s law. <strong>Answer: A</strong>.`,
        others: `B, C, and D are gas laws and do not provide a way to calculate reaction enthalpy indirectly.`
      }
    },
    {
      id: '4.78', part: 4, number: '4.78', topic: 'Energy & enthalpy',
      question: `Change in heat content when 1 mole of compound is formed from its elements at standard conditions is ...`,
      choices: [
        { id: 'A', text: `Heat of combustion` },
        { id: 'B', text: `Hess's law` },
        { id: 'C', text: `Molar fusion heat` },
        { id: 'D', text: `Heat of standard formation` }
      ],
      correctAnswer: 'D',
      hint: `The key words are “1 mole of compound formed from its elements” at standard conditions.`,
      solution: {
        ask: `Name the enthalpy change for forming 1 mol of a compound from its elements in standard states.`,
        given: `1 mol compound; formed from elements; standard conditions.`,
        concept: `Standard enthalpy of formation (ΔH<sub>f</sub>°).`,
        rule: `ΔH<sub>f</sub>° = enthalpy change when 1 mol of compound forms from its elements in their standard states.`,
        why: `This is the definition of standard heat of formation.`,
        steps: [
          `Formation from elements, 1 mol compound, standard conditions → <strong>heat of standard formation</strong>.`
        ],
        final: `Heat of standard formation. <strong>Answer: D</strong>.`,
        others: `A is heat released when 1 mol burns in oxygen, not formation. B is a law for adding enthalpy changes. C is the heat to melt 1 mol of a solid.`
      }
    },
    {
      id: '4.79', part: 4, number: '4.79', topic: 'Energy & enthalpy',
      question: `Heat of formation for an element in standard conditions equals to ...`,
      choices: [
        { id: 'A', text: `0 kj/mol` },
        { id: 'B', text: `1 kj/mol` },
        { id: 'C', text: `2 kj/mol` },
        { id: 'D', text: `3 kj/mol` }
      ],
      correctAnswer: 'A',
      hint: `An element in its standard state is already in its most stable reference form; no formation reaction is needed.`,
      solution: {
        ask: `State the standard enthalpy of formation of an element in its standard state.`,
        given: `Element at standard conditions.`,
        concept: `Standard enthalpy of formation.`,
        rule: `ΔH<sub>f</sub>° of an element in its standard state = 0 kJ/mol (by convention).`,
        why: `The reference state is defined as having zero formation enthalpy; it is the starting point for formation enthalpies of compounds.`,
        steps: [
          `By convention, forming an element in its standard state from itself involves no change.`,
          `ΔH<sub>f</sub>° = <strong>0 kJ/mol</strong>.`
        ],
        final: `0 kJ/mol. <strong>Answer: A</strong>.`,
        others: `B, C, and D are arbitrary non-zero values; they would contradict the definition of the reference state.`
      }
    }
  ]);
})();
