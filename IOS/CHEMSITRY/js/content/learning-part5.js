/* Part 5 — Reaction Rate and Chemical Equilibrium: 10 concept-learning blocks. */
(function () {
  'use strict';

  window.CS.DATA.setLearning(5, [
    {
      id: 'b5-1', part: 5, number: 1, title: 'Reaction Rate: Average Change per Unit Time', subtitle: 'How fast reactants become products', minutes: 8,
      explanation: [
        `<strong>Reaction rate</strong> measures how quickly reactants are consumed or products are formed. The average rate is the change in concentration divided by the time interval.`,
        `For a reactant, concentration decreases, so the rate expression uses a negative sign: rate = −Δ[reactant]/Δt. For a product, concentration increases, so rate = +Δ[product]/Δt. The rate is reported as a positive value and commonly has units mol/(L·s).`,
        `In the reaction H₂(g) + Cl₂(g) → 2HCl(g), if [H₂] falls from 0.9 mol/L to 0.1 mol/L in 4 s, the rate is −(0.1 − 0.9)/4 = 0.2 mol/L·s.`
      ],
      definitions: [
        { term: 'Reaction rate', meaning: 'Change in concentration of a reactant or product per unit time.' },
        { term: 'Average rate', meaning: 'Concentration change over a finite time interval: Δ[ ]/Δt.' },
        { term: 'Molar concentration [X]', meaning: 'Moles of X per litre of mixture, usually mol/L (M).' }
      ],
      formulas: [
        { expr: 'Average rate = −Δ[reactant] / Δt', meaning: 'Rate from disappearance of a reactant.', symbols: 'Δ[reactant] = final − initial concentration (negative); Δt = time interval; minus sign makes rate positive.' },
        { expr: 'Average rate = +Δ[product] / Δt', meaning: 'Rate from appearance of a product.', symbols: 'Δ[product] = final − initial concentration (positive).' }
      ],
      examples: [
        {
          problem: 'H₂(g) + Cl₂(g) → 2HCl(g). [H₂] changes from 0.9 mol/L to 0.1 mol/L in 4 s. Find the average rate.',
          steps: [
            'Δ[H₂] = 0.1 − 0.9 = −0.8 mol/L.',
            'Rate = −Δ[H₂]/Δt = −(−0.8) ÷ 4 = 0.2 mol/L·s.'
          ],
          answer: '0.2 mol/L·s.'
        },
        {
          problem: '[H₂] changes from 0.9 mol/L to 0.3 mol/L in 3 s. Find the rate.',
          steps: [
            'Δ[H₂] = 0.3 − 0.9 = −0.6 mol/L.',
            'Rate = 0.6 ÷ 3 = 0.2 mol/L·s.'
          ],
          answer: '0.2 mol/L·s.'
        }
      ],
      notes: [
        'Keep the sign convention clear: reactants have negative Δ, so a minus sign gives a positive rate.',
        'Check time units and concentration units carefully.',
        'Reaction rate generally changes as the reaction proceeds (usually slows as reactants are used up), so “average rate” refers to a chosen interval.'
      ],
      mistakes: [
        'Dividing by the wrong time interval or forgetting to subtract initial from final concentration.',
        'Reporting a negative rate as the final answer when the question expects a positive rate.',
        'Confusing rate (change per time) with equilibrium (a state where two rates are equal).'
      ],
      memorize: [
        'Rate = change in concentration ÷ time.',
        'Reactant: use a minus sign. Product: use a plus sign.',
        'Common unit: mol/L·s.'
      ],
      summary: 'Average reaction rate is the change in concentration per unit time. For reactants, take the negative of Δ[reactant]/Δt to report a positive rate.'
    },
    {
      id: 'b5-2', part: 5, number: 2, title: 'Collision Theory & Activation Energy', subtitle: 'Why only some collisions cause reaction', minutes: 9,
      explanation: [
        `<strong>Collision theory</strong> says reactant particles (atoms, ions, or molecules) must collide for a reaction to occur — but not every collision works.`,
        `An <strong>effective collision</strong> must meet three conditions: (1) particles must collide, (2) they must collide in the correct orientation, and (3) they must have enough energy to form the <strong>activated complex</strong>.`,
        `The <strong>activated complex</strong> (transition state) is the short-lived, unstable, high-energy arrangement at the top of the energy barrier. <strong>Activation energy (E<sub>a</sub>)</strong> is the minimum energy required to form it from the reactants.`
      ],
      definitions: [
        { term: 'Collision theory', meaning: 'Model stating that reactions occur through effective collisions of reactant particles.' },
        { term: 'Effective collision', meaning: 'A collision with correct orientation and enough energy to form the activated complex and start the reaction.' },
        { term: 'Activation energy (E<sub>a</sub>)', meaning: 'Minimum energy needed for reactants to form the activated complex.' },
        { term: 'Activated complex', meaning: 'Unstable, short-lived, high-energy arrangement at the peak of the energy profile; not a catalyst or a final product.' }
      ],
      formulas: [
        { expr: 'E<sub>a</sub> = E<sub>activated complex</sub> − E<sub>reactants</sub>', meaning: 'Activation energy is the height from the reactant level to the peak.', symbols: 'E = energy; measured along the vertical axis of an energy profile.' }
      ],
      examples: [
        {
          problem: 'In an energy diagram, the reactant plateau is at 40 kJ and the peak is at 100 kJ. Find E<sub>a</sub>.',
          steps: [
            'E<sub>a</sub> = peak energy − reactant energy.',
            'E<sub>a</sub> = 100 − 40 = 60 kJ.'
          ],
          answer: 'E<sub>a</sub> = 60 kJ.'
        },
        {
          problem: 'Which collision is effective: (i) slow, wrong orientation; (ii) fast, correct orientation, energy above E<sub>a</sub>?',
          steps: [
            'Collision (i) lacks sufficient energy and/or correct orientation → ineffective.',
            'Collision (ii) satisfies all conditions → effective.'
          ],
          answer: 'Collision (ii) is effective.'
        }
      ],
      notes: [
        'Constant temperature is NOT a requirement of collision theory; reactions can happen while temperature changes.',
        'Activation energy is an energy difference, not the peak itself; the peak is the activated complex.',
        'A catalyst or enzyme lowers E<sub>a</sub>, providing an easier pathway; it is not consumed in the overall reaction.'
      ],
      mistakes: [
        'Saying every collision produces a reaction — orientation and energy also matter.',
        'Calling the activated complex a catalyst or a stable product.',
        'Confusing the activation-energy arrow with the reactant or product plateau on a diagram.',
        'Thinking an enzyme is “used up” like a reactant.'
      ],
      memorize: [
        'Effective collision = collide + correct direction + enough energy.',
        'Activated complex = unstable peak; activation energy = energy to reach the peak from reactants.',
        'Catalysts/enzymes lower activation energy.'
      ],
      summary: 'Collision theory explains reaction rates through effective collisions. Reactants must collide with the right orientation and enough energy to reach the activated complex; that minimum energy is E<sub>a</sub>.'
    },
    {
      id: 'b5-3', part: 5, number: 3, title: 'Energy Profiles: Exothermic vs Endothermic Reactions', subtitle: 'Reading energy diagrams', minutes: 8,
      explanation: [
        `An <strong>energy profile</strong> plots energy (vertical axis) against reaction progress (horizontal axis). It shows the reactant level, the peak (activated complex), and the product level.`,
        `In an <strong>exothermic</strong> reaction, products are lower in energy than reactants; the difference is released as heat. In an <strong>endothermic</strong> reaction, products are higher in energy; the difference is absorbed as heat.`,
        `The forward activation energy is measured from reactants to the peak. The reverse activation energy is measured from products to the peak.`
      ],
      definitions: [
        { term: 'Exothermic reaction', meaning: 'Reaction that releases heat; product energy is lower than reactant energy; ΔH < 0.' },
        { term: 'Endothermic reaction', meaning: 'Reaction that absorbs heat; product energy is higher than reactant energy; ΔH > 0.' },
        { term: 'Enthalpy change (ΔH)', meaning: 'Energy difference between products and reactants: ΔH = H<sub>products</sub> − H<sub>reactants</sub>.' }
      ],
      formulas: [
        { expr: 'ΔH = E<sub>products</sub> − E<sub>reactants</sub>', meaning: 'Sign tells whether the reaction releases (negative) or absorbs (positive) energy.', symbols: 'E = energy/enthalpy on the vertical axis.' },
        { expr: 'Exothermic: E<sub>products</sub> < E<sub>reactants</sub>', meaning: 'Products sit lower on the profile.', symbols: 'Energy released = E<sub>reactants</sub> − E<sub>products</sub>.' },
        { expr: 'Endothermic: E<sub>products</sub> > E<sub>reactants</sub>', meaning: 'Products sit higher on the profile.', symbols: 'Energy absorbed = E<sub>products</sub> − E<sub>reactants</sub>.' }
      ],
      examples: [
        {
          problem: 'A profile starts at 120 kJ, peaks at 180 kJ, and ends at 70 kJ. Classify the reaction and find ΔH.',
          steps: [
            'Products (70 kJ) are lower than reactants (120 kJ) → exothermic.',
            'ΔH = 70 − 120 = −50 kJ.',
            'Forward E<sub>a</sub> = 180 − 120 = 60 kJ.'
          ],
          answer: 'Exothermic; ΔH = −50 kJ; E<sub>a</sub> = 60 kJ.'
        },
        {
          problem: 'A profile starts at 30 kJ, peaks at 90 kJ, and ends at 60 kJ. Classify and find ΔH.',
          steps: [
            'Products (60 kJ) are higher than reactants (30 kJ) → endothermic.',
            'ΔH = 60 − 30 = +30 kJ.'
          ],
          answer: 'Endothermic; ΔH = +30 kJ.'
        }
      ],
      notes: [
        'In an exothermic reaction, the products are more stable (lower energy) than the reactants.',
        'In an endothermic reaction, the products store more energy; energy must be supplied.',
        'The peak is always higher than both reactants and products for a one-step profile.'
      ],
      mistakes: [
        'Classifying by peak height instead of comparing product and reactant levels.',
        'Reporting ΔH as positive for exothermic reactions.',
        'Measuring activation energy from the product level for the forward reaction.'
      ],
      memorize: [
        'Exothermic: products lower than reactants, ΔH negative.',
        'Endothermic: products higher than reactants, ΔH positive.',
        'E<sub>a</sub> (forward) = peak − reactants.'
      ],
      summary: 'Energy profiles show whether products are lower (exothermic) or higher (endothermic) than reactants; activation energy is the climb from reactants to the peak.'
    },
    {
      id: 'b5-4', part: 5, number: 4, title: 'Factors Affecting Reaction Rate', subtitle: 'Concentration, temperature, surface area, catalysts, and inhibitors', minutes: 9,
      explanation: [
        `Anything that increases the number of effective collisions per second increases the reaction rate.`,
        `<strong>Nature of reactants:</strong> more reactive substances react faster. <strong>Concentration:</strong> higher concentration means more particles per volume, more collisions, faster rate. <strong>Surface area:</strong> smaller pieces expose more surface, so more collisions (iron filings rust faster than a bar). <strong>Temperature:</strong> higher T gives particles more kinetic energy, more collisions, and a larger fraction with energy above E<sub>a</sub>.`,
        `<strong>Catalysts</strong> speed up a reaction by lowering the activation energy; they are not consumed. <strong>Inhibitors</strong> slow reactions (food preservatives are inhibitors of spoilage). The nature of the products does not determine the rate.`
      ],
      definitions: [
        { term: 'Catalyst', meaning: 'Substance that increases reaction rate by lowering activation energy without being consumed overall.' },
        { term: 'Inhibitor', meaning: 'Substance that slows a reaction (e.g., preservatives in food).' },
        { term: 'Surface area', meaning: 'Exposed area of a solid reactant; smaller particles give more surface area.' }
      ],
      formulas: [
        { expr: 'Higher concentration / surface area / temperature → more effective collisions per second → higher rate', meaning: 'Qualitative rate-factor summary (collision theory).', symbols: 'No single numerical formula; compare how each factor changes collision frequency or energy.' }
      ],
      examples: [
        {
          problem: 'Why does iron filling rust faster than a solid iron bar under the same conditions?',
          steps: [
            'Small pieces have much greater exposed surface area than a bar.',
            'More iron atoms contact oxygen and water per second.',
            'More effective collisions → faster rusting.'
          ],
          answer: 'Surface area is larger.'
        },
        {
          problem: 'A reaction is heated. Use collision theory to explain the increase in rate.',
          steps: [
            'Higher temperature increases the particles’ average kinetic energy.',
            'Particles collide more frequently and more collisions have energy ≥ E<sub>a</sub>.',
            'Rate increases.'
          ],
          answer: 'More effective collisions per second.'
        }
      ],
      notes: [
        'A catalyst lowers E<sub>a</sub> for both forward and reverse reactions; an enzyme is a biological catalyst.',
        'On a potential-energy diagram, the catalyzed pathway has a lower peak than the uncatalyzed pathway; the most effective catalyst has the lowest E<sub>a</sub>.',
        'Stirring increases dissolving rate but does not change equilibrium solubility.',
        'Nature of products is not a rate factor.'
      ],
      mistakes: [
        'Thinking a catalyst gets used up in the reaction.',
        'Saying higher temperature only increases collision frequency but ignoring the energy/effective-collision effect.',
        'Confusing an inhibitor (slows rate) with a catalyst (speeds rate).',
        'Choosing “nature of products” or “pressure” as a factor when comparing iron filling vs bar, where only surface area differs.'
      ],
      memorize: [
        'Rate factors: reactant nature, concentration, surface area, temperature, catalysts (pressure for gases).',
        'Catalyst → lowers E<sub>a</sub>; inhibitor → slows rate.',
        'Higher T → more collisions AND more energetic collisions.'
      ],
      summary: 'Reaction rate rises with more effective collisions: increase concentration, surface area, or temperature, or add a catalyst that lowers E<sub>a</sub>. Inhibitors slow reactions; product identity does not control the rate.'
    },
    {
      id: 'b5-5', part: 5, number: 5, title: 'Rate Laws & Reaction Order', subtitle: 'Connecting concentration to rate', minutes: 9,
      explanation: [
        `A <strong>rate law</strong> shows how reaction rate depends on reactant concentrations: R = k[A]<sup>m</sup>[B]<sup>n</sup>. The exponents m and n are the orders with respect to A and B; the overall order is m + n.`,
        `The <strong>rate constant k</strong> is a fixed value for a given reaction at a given temperature. Its units depend on the overall order. In this textbook treatment, k is affected by temperature, not by reactant or product concentrations.`,
        `For an overall reaction, rate-law exponents cannot simply be copied from the balanced equation — they must be determined experimentally. That is why “no single rate law can be written from coefficients alone” is often the correct answer for a reaction like 2NO + O₂ → 2NO₂.`
      ],
      definitions: [
        { term: 'Rate law', meaning: 'Equation relating reaction rate to reactant concentrations: R = k[A]^m[B]^n.' },
        { term: 'Rate constant (k)', meaning: 'Proportionality constant in the rate law; temperature-dependent.' },
        { term: 'Order with respect to A', meaning: 'The exponent m of [A] in the rate law.' },
        { term: 'Overall reaction order', meaning: 'Sum of all exponents in the rate law: m + n + …' }
      ],
      formulas: [
        { expr: 'R = k[A]<sup>m</sup>[B]<sup>n</sup>', meaning: 'General rate law for two reactants.', symbols: 'R = rate; k = rate constant; m, n = reaction orders; [A], [B] = molar concentrations.' },
        { expr: 'Overall order = m + n + …', meaning: 'Add all exponents.', symbols: 'If [A] has no written exponent, it is 1.' },
        { expr: 'Units of k for first order: s<sup>−1</sup>; second order: L/(mol·s); third order: L²/(mol²·s)', meaning: 'Units depend on overall order (source examples).', symbols: 'L/mol alone has no time unit and is not a unit of k.' }
      ],
      examples: [
        {
          problem: 'The rate law is R = k[A][B]². Find the overall order.',
          steps: [
            'Exponent of [A] = 1.',
            'Exponent of [B] = 2.',
            'Overall order = 1 + 2 = 3.'
          ],
          answer: 'Third order.'
        },
        {
          problem: 'R = k[A]<sup>m</sup>[B]² is third order overall. Find m.',
          steps: [
            'm + 2 = 3 → m = 1.'
          ],
          answer: 'm = 1.'
        },
        {
          problem: 'What is the rate law for 2NO(g) + O₂(g) → 2NO₂(g)?',
          steps: [
            'The equation is an overall reaction, not a proven single step.',
            'Rate-law exponents must be measured experimentally.',
            'None of the coefficient-based guesses is justified.'
          ],
          answer: 'None — the rate law must be determined experimentally.'
        }
      ],
      notes: [
        'The exponent of a reactant in the rate law represents the reaction order with respect to that reactant, not its concentration or atomic number.',
        'For R = k[A][B]², the reaction is first order in A, second order in B, and third order overall.',
        'Catalysts provide an alternative pathway; the source treats k as temperature-dependent only for exam purposes.',
        'In rate units, time must appear — L/mol alone is not a valid rate-constant unit.'
      ],
      mistakes: [
        'Reading exponents directly from the balanced equation coefficients for an overall reaction.',
        'Forgetting an unwritten exponent of 1 on [A].',
        'Mixing up order with concentration value.',
        'Accepting L/mol as a rate-constant unit even though it lacks time.'
      ],
      memorize: [
        'R = k[A]^m[B]^n.',
        'Overall order = sum of exponents.',
        'Exponents are experimental for overall reactions; exponents = coefficients only for a proven single-step elementary reaction.'
      ],
      summary: 'Rate laws relate rate to concentrations through a rate constant and reactant orders. Exponents add to give overall order, and rate laws for overall reactions must come from experiment.'
    },
    {
      id: 'b5-6', part: 5, number: 6, title: 'Reversible Reactions & Dynamic Equilibrium', subtitle: 'When forward and reverse rates become equal', minutes: 8,
      explanation: [
        `Many reactions are <strong>reversible</strong>: products can react to re-form reactants. We show this with a double arrow ⇌.`,
        `Initially, the forward reaction is fast and the reverse rate is zero. As products build up, the reverse rate increases while the forward rate slows. Eventually the two rates become equal — this is <strong>chemical equilibrium</strong>.`,
        `Equilibrium is <strong>dynamic</strong>, not static: both reactions continue, but concentrations of reactants and products stay constant. A closed system at constant temperature is typically required for a true equilibrium.`
      ],
      definitions: [
        { term: 'Reversible reaction', meaning: 'Reaction that can proceed in both forward and reverse directions.' },
        { term: 'Chemical equilibrium', meaning: 'State in which forward and reverse reaction rates are equal and concentrations remain constant.' },
        { term: 'Dynamic equilibrium', meaning: 'Equilibrium in which both opposing reactions continue at equal rates.' },
        { term: 'Closed system', meaning: 'System that exchanges energy but not matter with its surroundings.' }
      ],
      formulas: [
        { expr: 'At equilibrium: rate<sub>forward</sub> = rate<sub>reverse</sub>', meaning: 'Defining rate condition of equilibrium.', symbols: 'Neither rate is zero; they are equal.' },
        { expr: 'A ⇌ B', meaning: 'Reversible reaction notation.', symbols: '⇌ shows both forward and reverse reactions occur.' }
      ],
      examples: [
        {
          problem: 'At equilibrium, are reactant and product concentrations equal?',
          steps: [
            'No. Equal concentrations are not required.',
            'The requirement is equal forward and reverse rates; concentrations are constant but may be very different.'
          ],
          answer: 'No — concentrations are constant, not necessarily equal.'
        },
        {
          problem: 'Why is equilibrium called dynamic?',
          steps: [
            'Reactant particles still form products at the same rate that product particles re-form reactants.',
            'Microscopic changes continue; macroscopic concentrations stay fixed.'
          ],
          answer: 'Both reactions continue at equal rates.'
        }
      ],
      notes: [
        'Equilibrium can be reached only in a closed system; if a product escapes, the system may never reach equilibrium.',
        'A reaction volume that keeps increasing is not a characteristic of equilibrium; equilibrium properties remain constant.',
        'K<sub>eq</sub> is a ratio, not a statement that concentrations are equal.'
      ],
      mistakes: [
        'Saying the reaction stops at equilibrium (it does not — rates are equal, not zero).',
        'Assuming reactant and product concentrations must be equal at equilibrium.',
        'Calling equilibrium a static state.',
        'Saying forward and reverse rates are different at equilibrium.'
      ],
      memorize: [
        'Equilibrium: forward rate = reverse rate; concentrations constant.',
        'Dynamic, not static; closed system.',
        '⇌ = reversible reaction.'
      ],
      summary: 'Reversible reactions can reach dynamic equilibrium, where the forward and reverse rates are equal and reactant/product concentrations remain constant.'
    },
    {
      id: 'b5-7', part: 5, number: 7, title: 'The Equilibrium Constant K<sub>eq</sub>', subtitle: 'Writing and interpreting equilibrium expressions', minutes: 10,
      explanation: [
        `For a general reversible reaction at equilibrium, the <strong>equilibrium constant K<sub>eq</sub></strong> is the ratio of product concentrations to reactant concentrations, each raised to its coefficient in the balanced equation.`,
        `Only species whose concentrations can vary are included: gases (g) and aqueous ions (aq). Pure solids (s) and pure liquids (l) are omitted because their effective concentrations are constant.`,
        `A large K<sub>eq</sub> means products are favored at equilibrium; a small K<sub>eq</sub> means reactants are favored. If reactants are in more than one phase vs products, the equilibrium is <strong>heterogeneous</strong>; if all species are in the same phase, it is <strong>homogeneous</strong>.`
      ],
      definitions: [
        { term: 'Equilibrium constant (K<sub>eq</sub>)', meaning: 'Ratio of product concentrations to reactant concentrations at equilibrium, with stoichiometric coefficients as powers.' },
        { term: 'Homogeneous equilibrium', meaning: 'Equilibrium in which all species are in the same phase.' },
        { term: 'Heterogeneous equilibrium', meaning: 'Equilibrium in which species are in more than one phase.' }
      ],
      formulas: [
        { expr: 'aA + bB ⇌ cC + dD: K<sub>eq</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)', meaning: 'General equilibrium expression (omit pure solids and liquids).', symbols: 'lowercase letters = coefficients; brackets = molar concentration at equilibrium.' }
      ],
      examples: [
        {
          problem: 'Write K<sub>eq</sub> for 2H₂O₂(g) ⇌ 2H₂O(g) + O₂(g).',
          steps: [
            'All species are gases → include all.',
            'Products: [H₂O]²[O₂].',
            'Reactant: [H₂O₂]².',
            'K<sub>eq</sub> = [H₂O]²[O₂] ÷ [H₂O₂]².'
          ],
          answer: 'K<sub>eq</sub> = [H₂O]²[O₂] / [H₂O₂]².'
        },
        {
          problem: 'Write K<sub>eq</sub> for Zn(s) + 2Ag⁺(aq) ⇌ Zn²⁺(aq) + 2Ag(s).',
          steps: [
            'Omit solids Zn and Ag.',
            'Products: [Zn²⁺]. Reactants: [Ag⁺]².',
            'K<sub>eq</sub> = [Zn²⁺] / [Ag⁺]².'
          ],
          answer: 'K<sub>eq</sub> = [Zn²⁺] / [Ag⁺]².'
        },
        {
          problem: 'Calculate K<sub>eq</sub> for H₂ + I₂ ⇌ 2HI when [HI] = 10 M, [H₂] = 5 M, [I₂] = 4 M.',
          steps: [
            'K<sub>eq</sub> = [HI]² / ([H₂][I₂]).',
            'K<sub>eq</sub> = 100 / (5 × 4) = 100/20 = 5.'
          ],
          answer: 'K<sub>eq</sub> = 5.'
        }
      ],
      notes: [
        'Pure liquids such as H₂O₂(l) and pure solids such as CaCO₃(s), Zn(s), and Ag(s) are left out of the expression.',
        'Coefficients become exponents; [HI] with coefficient 2 becomes [HI]².',
        'Large K<sub>eq</sub> → products favored; small K<sub>eq</sub> → reactants favored.',
        'K<sub>eq</sub> depends on temperature; it does not change with concentration, pressure, or catalyst.'
      ],
      mistakes: [
        'Including pure solids or pure liquids in K<sub>eq</sub>.',
        'Forgetting to square concentrations whose coefficient is 2.',
        'Putting reactants over products (the reciprocal).',
        'Using equilibrium concentrations in the wrong order or mixing up K<sub>eq</sub> size with reaction rate.'
      ],
      memorize: [
        'K<sub>eq</sub> = products over reactants, coefficients as powers.',
        'Omit (s) and (l); keep (g) and (aq).',
        'K<sub>eq</sub> large → products favored; small → reactants favored.'
      ],
      summary: 'K<sub>eq</sub> is calculated from equilibrium concentrations with products in the numerator and reactants in the denominator; pure solids and liquids are excluded. Its size indicates which side is favored.'
    },
    {
      id: 'b5-8', part: 5, number: 8, title: 'Le Chatelier’s Principle: Concentration & Pressure', subtitle: 'Predicting how equilibrium shifts', minutes: 9,
      explanation: [
        `<strong>Le Chatelier’s principle:</strong> when a system at equilibrium is disturbed, it shifts in the direction that reduces the disturbance.`,
        `<strong>Concentration:</strong> adding a reactant shifts equilibrium toward products; removing a reactant shifts it toward reactants. Adding a product shifts it toward reactants; removing a product shifts it toward products.`,
        `<strong>Pressure/volume:</strong> increasing pressure (decreasing volume) shifts equilibrium toward the side with <em>fewer</em> moles of gas. Decreasing pressure shifts it toward the side with <em>more</em> moles of gas. If both sides have the same number of gas moles, pressure/volume has no effect.`
      ],
      definitions: [
        { term: 'Le Chatelier’s principle', meaning: 'An equilibrium under stress shifts to counteract that stress.' },
        { term: 'Stress', meaning: 'A change in concentration, pressure/volume, or temperature imposed on an equilibrium system.' }
      ],
      formulas: [
        { expr: 'Increase pressure → shift toward fewer moles of gas', meaning: 'Pressure/volume rule for gaseous equilibria.', symbols: 'Count gas moles from coefficients; ignore solids and liquids.' },
        { expr: 'Decrease pressure → shift toward more moles of gas', meaning: 'Opposite pressure change.', symbols: 'If gas moles are equal on both sides, no shift.' }
      ],
      examples: [
        {
          problem: 'For CO(g) + 3H₂(g) ⇌ CH₄(g) + H₂O(g), what happens when pressure increases?',
          steps: [
            'Reactant gas moles = 1 + 3 = 4.',
            'Product gas moles = 1 + 1 = 2.',
            'Increasing pressure favors fewer gas moles → shifts right (products).'
          ],
          answer: 'Shifts to products.'
        },
        {
          problem: 'For H₂(g) + Cl₂(g) ⇌ 2HCl(g), what happens when pressure increases?',
          steps: [
            'Left gas moles = 2; right gas moles = 2.',
            'Equal gas moles → no shift.'
          ],
          answer: 'Not affected.'
        },
        {
          problem: 'For N₂ + 3H₂ ⇌ 2NH₃, what happens when [H₂] increases?',
          steps: [
            'Adding a reactant is a stress on the left.',
            'Equilibrium shifts right, making more NH₃.'
          ],
          answer: 'NH₃ increases.'
        }
      ],
      notes: [
        'Count gas moles only for pressure effects; solids and pure liquids do not contribute.',
        'Adding an inert gas at constant volume does not change partial pressures of reacting gases (not needed for the source questions).',
        'Adding a reactant does not necessarily change K<sub>eq</sub>; it shifts the equilibrium position.'
      ],
      mistakes: [
        'Shifting toward more gas moles when pressure increases (should be fewer).',
        'Forgetting to count all gas moles on each side (e.g., 1 + 3 = 4 on the left).',
        'Applying a pressure shift when both sides have equal gas moles.',
        'Shifting toward reactants after adding a reactant.'
      ],
      memorize: [
        'Add reactant → shift away from it; remove product → shift toward it.',
        'Increase P → fewer gas moles; decrease P → more gas moles.',
        'Equal gas moles → pressure has no effect.'
      ],
      summary: 'Le Chatelier’s principle predicts equilibrium shifts: add reactants or remove products to move right; pressure increases favor the side with fewer gas moles.'
    },
    {
      id: 'b5-9', part: 5, number: 9, title: 'Le Chatelier’s Principle: Temperature, K<sub>eq</sub> & Catalysts', subtitle: 'Heat, equilibrium constants, and catalysts', minutes: 9,
      explanation: [
        `Temperature changes both the equilibrium position and the value of K<sub>eq</sub>; it is the only factor in this unit that changes K<sub>eq</sub>.`,
        `For an <strong>exothermic</strong> reaction (heat on the product side): increasing T shifts equilibrium left and decreases K<sub>eq</sub>; removing heat shifts it right. For an <strong>endothermic</strong> reaction (heat on the reactant side): increasing T shifts it right and increases K<sub>eq</sub>; cooling shifts it left and decreases K<sub>eq</sub>.`,
        `A <strong>catalyst</strong> lowers activation energy for both forward and reverse reactions equally, so equilibrium is reached faster but the position and K<sub>eq</sub> are unchanged. Practice tip: rewrite “+ heat” on the appropriate side, then treat heat like a product (exothermic) or reactant (endothermic).`
      ],
      definitions: [
        { term: 'Exothermic equilibrium', meaning: 'Forward reaction releases heat; heat can be written as a product.' },
        { term: 'Endothermic equilibrium', meaning: 'Forward reaction absorbs heat; heat can be written as a reactant.' },
        { term: 'Catalyst effect on equilibrium', meaning: 'Speeds both directions equally; no shift in equilibrium position and no change in K<sub>eq</sub>.' }
      ],
      formulas: [
        { expr: 'Exothermic + heat on right: increase T → shift left, K<sub>eq</sub> decreases', meaning: 'Temperature rule for exothermic reactions.', symbols: 'Adding heat favors the endothermic reverse direction.' },
        { expr: 'Endothermic + heat on left: increase T → shift right, K<sub>eq</sub> increases', meaning: 'Temperature rule for endothermic reactions.', symbols: 'Adding heat favors the forward direction.' },
        { expr: 'K<sub>eq</sub> changes with temperature only (among P, V, concentration, catalyst)', meaning: 'Equilibrium constant dependence.', symbols: 'Catalyst does not change K<sub>eq</sub>.' }
      ],
      examples: [
        {
          problem: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) + heat. What happens when temperature increases?',
          steps: [
            'Heat is a product → forward reaction is exothermic.',
            'Adding heat shifts equilibrium left.',
            'PCl₅ increases; PCl₃ and Cl₂ decrease; K<sub>eq</sub> decreases.'
          ],
          answer: '[PCl₅] increases.'
        },
        {
          problem: 'N₂O₄(g) + 55.3 kJ ⇌ 2NO₂(g). What happens when heat is added?',
          steps: [
            'Heat is on the reactant side → forward reaction is endothermic.',
            'Adding heat shifts equilibrium right.',
            'NO₂ increases.'
          ],
          answer: 'Increase of NO₂.'
        },
        {
          problem: 'For an endothermic equilibrium, what happens when temperature is decreased?',
          steps: [
            'Removing heat shifts the reaction in the heat-producing (reverse) direction.',
            'Shift left; reactant concentration increases; K<sub>eq</sub> decreases.'
          ],
          answer: 'Shifts left; reactants increase.'
        }
      ],
      notes: [
        'Write “+ heat” on the product side for exothermic and on the reactant side for endothermic to avoid sign mistakes.',
        'When temperature changes, K<sub>eq</sub> changes; when concentration or pressure changes, K<sub>eq</sub> stays constant (at fixed T).',
        'Adding heat to an exothermic system shifts left; removing heat shifts right.'
      ],
      mistakes: [
        'Thinking heating always shifts right (it depends on whether the reaction is endo- or exothermic).',
        'Saying a catalyst shifts equilibrium or changes K<sub>eq</sub>.',
        'Changing K<sub>eq</sub> for a concentration or pressure disturbance.',
        'Mixing up the sign of ΔH with the direction of the temperature shift.'
      ],
      memorize: [
        'Exothermic: heat is a product; ↑T → left, K<sub>eq</sub>↓.',
        'Endothermic: heat is a reactant; ↑T → right, K<sub>eq</sub>↑.',
        'Catalyst: faster equilibrium, no shift, no change in K<sub>eq</sub>.'
      ],
      summary: 'Heating favors the endothermic direction and changes K<sub>eq</sub>; cooling favors the exothermic direction. Catalysts speed both directions equally and do not shift equilibrium.'
    },
    {
      id: 'b5-10', part: 5, number: 10, title: 'Solubility Product, K<sub>sp</sub> & Q<sub>sp</sub>', subtitle: 'Predicting precipitation and reviewing Part 5', minutes: 9,
      explanation: [
        `For a sparingly soluble salt, the equilibrium between solid and dissolved ions is described by the <strong>solubility product constant, K<sub>sp</sub></strong>.`,
        `The <strong>ion product, Q<sub>sp</sub></strong>, has the same form as K<sub>sp</sub> but uses the actual ion concentrations at a given moment. Comparing Q<sub>sp</sub> with K<sub>sp</sub> predicts whether a precipitate forms:`,
        `<strong>Q<sub>sp</sub> < K<sub>sp</sub></strong> (K<sub>sp</sub> > Q<sub>sp</sub>): unsaturated, no precipitate. <strong>Q<sub>sp</sub> = K<sub>sp</sub></strong>: saturated, no net precipitate. <strong>Q<sub>sp</sub> > K<sub>sp</sub></strong> (K<sub>sp</sub> < Q<sub>sp</sub>): precipitate forms until Q<sub>sp</sub> drops to K<sub>sp</sub>.`
      ],
      definitions: [
        { term: 'Solubility product constant (K<sub>sp</sub>)', meaning: 'Equilibrium constant for the dissolution of a sparingly soluble ionic solid; product of ion concentrations with coefficients as powers.' },
        { term: 'Ion product (Q<sub>sp</sub>)', meaning: 'Same expression as K<sub>sp</sub> but using current (not necessarily equilibrium) ion concentrations.' },
        { term: 'Precipitate', meaning: 'Insoluble solid that separates from solution when Q<sub>sp</sub> exceeds K<sub>sp</sub>.' }
      ],
      formulas: [
        { expr: 'Q<sub>sp</sub> < K<sub>sp</sub> → unsaturated, no precipitate', meaning: 'Ion product below saturation.', symbols: 'Equivalent to K<sub>sp</sub> > Q<sub>sp</sub>.' },
        { expr: 'Q<sub>sp</sub> = K<sub>sp</sub> → saturated, no net precipitate', meaning: 'Solution is at equilibrium with solid.', symbols: 'At the solubility limit.' },
        { expr: 'Q<sub>sp</sub> > K<sub>sp</sub> → precipitate forms', meaning: 'Supersaturated solution; solid precipitates until Q<sub>sp</sub> = K<sub>sp</sub>.', symbols: 'Equivalent to K<sub>sp</sub> < Q<sub>sp</sub>.' }
      ],
      examples: [
        {
          problem: 'A solution has K<sub>sp</sub> = 1.8 × 10⁻¹⁰ and Q<sub>sp</sub> = 2.0 × 10⁻¹². Will a precipitate form?',
          steps: [
            'Compare Q<sub>sp</sub> with K<sub>sp</sub>: 2.0 × 10⁻¹² < 1.8 × 10⁻¹⁰.',
            'Q<sub>sp</sub> < K<sub>sp</sub> → unsaturated.',
            'No precipitate forms.'
          ],
          answer: 'No precipitate; unsaturated solution.'
        },
        {
          problem: 'For AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), write Q<sub>sp</sub>. If [Ag⁺] = 2 × 10⁻⁵ M and [Cl⁻] = 2 × 10⁻⁵ M, Q<sub>sp</sub> = ?',
          steps: [
            'Q<sub>sp</sub> = [Ag⁺][Cl⁻].',
            'Q<sub>sp</sub> = (2 × 10⁻⁵)(2 × 10⁻⁵) = 4 × 10⁻¹⁰.'
          ],
          answer: 'Q<sub>sp</sub> = 4 × 10⁻¹⁰.'
        }
      ],
      notes: [
        'Precipitation occurs when Q<sub>sp</sub> exceeds K<sub>sp</sub>, which is written as K<sub>sp</sub> < Q<sub>sp</sub> in the source options.',
        'K<sub>sp</sub> > Q<sub>sp</sub> means the same as Q<sub>sp</sub> < K<sub>sp</sub>: unsaturated, no precipitate.',
        'Solids are omitted from K<sub>sp</sub>/Q<sub>sp</sub> expressions because their concentration is constant.'
      ],
      mistakes: [
        'Reversing the inequality: a precipitate forms when the ion product is too HIGH, not too low.',
        'Calling K<sub>sp</sub> = Q<sub>sp</sub> a precipitation condition — at equality the solution is saturated with no net precipitation.',
        'Including the solid in the K<sub>sp</sub> expression.'
      ],
      memorize: [
        'Q < K: unsaturated, no precipitate.',
        'Q = K: saturated, no net precipitate.',
        'Q > K (K < Q): precipitate forms.',
        'Part 5 review: rate factors, collision theory, rate laws, equilibrium, K<sub>eq</sub>, Le Chatelier, K<sub>sp</sub>/Q<sub>sp</sub>.'
      ],
      summary: 'Comparing the ion product Q<sub>sp</sub> with K<sub>sp</sub> predicts precipitation: Q<sub>sp</sub> > K<sub>sp</sub> gives a precipitate, Q<sub>sp</sub> = K<sub>sp</sub> is saturated, and Q<sub>sp</sub> < K<sub>sp</sub> is unsaturated.'
    }
  ]);
})();
