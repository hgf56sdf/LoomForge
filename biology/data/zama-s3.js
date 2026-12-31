/* Zama — Chapter 3: Protoctista & Fungi. Transcribed from zama SAAT- Biology.pdf (pp. 1–7). */
(function () {
  const q = [
    {
      id: "zama-s3-m01", source: "zama", section: 3, number: "3.1", kind: "main", year: "2024", page: 1,
      question: "_____ is a protist used as an insecticide",
      options: ["Bacteriophage", "Giardia", "Microsporidia", "Plasmodium"], answer: "C",
      explanation: "Microsporidia - They are unique, well-adapted pathogens and important agricultural parasites that infect insects, allowing them to be used as insecticides",
      hint: "Look for the tiny parasitic protists that infect insects and are used as biological insecticides.",
      teaching: "Microsporidia are specialised insect pathogens, so they can be used as insecticides. Bacteriophage is a virus, Giardia is a gut protozoan, and Plasmodium causes malaria."
    },
    {
      id: "zama-s3-m02", source: "zama", section: 3, number: "3.2", kind: "main", year: "2023", page: 1,
      question: "In paramecium, which structure aids in removing excess water from the cell, & osmoregulation",
      options: ["Nematocysts", "Golgi Apparatus", "Contractile Vacuole", "Centrosome"], answer: "C",
      explanation: "In paramecium, contractile vacuoles are responsible for osmoregulation, which control the intracellular water balance by accumulating and expelling excess water out of the cell",
      hint: "Think of the balloon-like organelle that collects and pumps out excess water.",
      teaching: "Contractile vacuoles collect excess water and expel it, keeping the Paramecium from swelling and bursting in freshwater."
    },
    {
      id: "zama-s3-m03", source: "zama", section: 3, number: "3.3", kind: "main", year: "2024", page: 1,
      question: "A student tested a sample of water & found a unicellular organism that exhibited nuclear dimorphism. This organism is most likely",
      options: ["Paramecium", "Plasmodium", "Trypanosoma", "Malaria"], answer: "A",
      explanation: "Paramecium is a ciliate, that exhibits nuclear dimorphism",
      hint: "Nuclear dimorphism means having two kinds of nuclei; identify the ciliate among the choices.",
      teaching: "Paramecium is a ciliate with a large macronucleus and a small micronucleus — the classic example of nuclear dimorphism."
    },
    {
      id: "zama-s3-m04", source: "zama", section: 3, number: "3.4", kind: "main", year: "2024", page: 2,
      question: "Amoeba is a protist similar to",
      options: ["Animals", "Bacteria", "Plants", "Fungi"], answer: "A",
      explanation: "Amoeba belongs to the Ameboid group of animal-like protists",
      hint: "Amoeba is heterotrophic and moves; which kingdom has those animal-like traits?",
      teaching: "Amoeba is an animal-like protist (protozoan) because it is heterotrophic and motile."
    },
    {
      id: "zama-s3-m05", source: "zama", section: 3, number: "3.5", kind: "main", year: "2024", page: 2,
      question: "In the image is an ameboid organism. What is the function of the structure indicated by the arrows",
      options: ["Feeding & Excretion", "Movement & Responds to Light", "Movement & Feeding", "Feeding & Camouflage"], answer: "C",
      explanation: "Pseudopods “False feet” are structures found in ameboid organisms, they are responsible for movement & feeding",
      hint: "The arrows point to pseudopods; recall what these temporary projections do for an amoeba.",
      teaching: "Pseudopods are temporary extensions of the cell. They pull the cell along and also surround food particles to engulf them.",
      image: "assets/images/questions/zama-3-5.png", imageAlt: "Ameba diagram with arrows pointing to a pseudopod."
    },
    {
      id: "zama-s3-m06", source: "zama", section: 3, number: "3.6", kind: "main", year: "2024", page: 2,
      question: "The image below shows a living organism. The organ responsible for its movement is called",
      options: ["Cilia", "Flagellum", "Pseudopods", "Villi"], answer: "C",
      explanation: "The organism in the image is an amoeba, that belongs to the Ameboid group of animal-like protists. The organ responsible for movement in this organism is its pseudopods",
      hint: "Identify the organism in the picture first, then recall how that organism moves.",
      teaching: "The picture shows an Amoeba, which crawls by extending pseudopods. Cilia and flagella are other modes of protist movement.",
      image: "assets/images/questions/zama-3-6.png", imageAlt: "Diagram of an Amoeba showing its irregular body and organelles."
    },
    {
      id: "zama-s3-m07", source: "zama", section: 3, number: "3.7", kind: "main", year: "2024", page: 2,
      question: "Which of the following organisms is best suited to forming fossils",
      options: ["Ciliates", "Flagellates", "Sporozoans", "Ameboid"], answer: "D",
      explanation: "The formation of fossils depends on the presence of a hard capsule, such as that seen in foraminifera",
      hint: "Fossils require hard parts; which group includes shelled foraminiferans?",
      teaching: "Foraminiferans and radiolarians are ameboid protists with hard shells or capsules, so they fossilise well."
    },
    {
      id: "zama-s3-m08", source: "zama", section: 3, number: "3.8", kind: "main", year: "2023", page: 2,
      question: "Which of the following organisms lack the organs responsible for movement, but depend on gliding for movement",
      options: ["Amoeba", "Trypanosoma", "Paramecium", "Plasmodium"], answer: "D",
      explanation: "Plasmodium, a Sporozoan, that lacks organs responsible for movement, & depends on gliding for movement",
      hint: "Which apicomplexan parasite glides rather than swimming with cilia or flagella?",
      teaching: "Sporozoans (Apicomplexa) lack locomotory organelles and glide. Plasmodium, the malaria parasite, is the example in the source."
    },
    {
      id: "zama-s3-m09", source: "zama", section: 3, number: "3.9", kind: "main", year: "2023", page: 2,
      question: "Which of the following diseases is transmitted by the Anopheles mosquito",
      options: ["Typhoid Fever", "Malaria", "Tuberculosis", "Plague"], answer: "B",
      explanation: "Plasmodium Malariae, the causative agent of Malaria is transmitted by the Anopheles mosquito",
      hint: "Link the female Anopheles mosquito with a Plasmodium infection.",
      teaching: "The female Anopheles mosquito transmits Plasmodium, the protozoan that causes malaria."
    },
    {
      id: "zama-s3-m10", source: "zama", section: 3, number: "3.10", kind: "main", year: "2023", page: 2,
      question: "Which of the following methods may be implemented in order to prevent the spread of malaria",
      options: ["Treating drinking water", "Using insecticide in order to kill mosquitoes", "Allowing swamps to dry up", "Getting rid of uncovered food"], answer: "B",
      explanation: "Malaria is a disease transmitted by the anopheles mosquito. So spraying insecticide that kills mosquitos would help prevent the spread of malaria",
      hint: "Malaria is vector-borne; target the mosquito that transmits it.",
      teaching: "Because mosquitoes are the vector, insecticides reduce transmission. Treating drinking water targets water-borne diseases instead."
    },
    {
      id: "zama-s3-m11", source: "zama", section: 3, number: "3.11", kind: "main", year: "2023", page: 2,
      question: "The American Sleeping Sickness is a diseased caused by",
      options: ["Bacteria", "Fungi", "Viruses", "Flagellates"], answer: "D",
      explanation: "Flagellates such as Trypanosoma cause the American Sleeping sickness",
      hint: "Trypanosoma is the pathogen; to which group of protists does it belong?",
      teaching: "Trypanosoma is a flagellate (Zoomastigina). It causes American sleeping sickness (Chagas disease), transmitted by kissing bugs."
    },
    {
      id: "zama-s3-m12", source: "zama", section: 3, number: "3.12", kind: "main", year: "2023", page: 3,
      question: "Which of the following is seen in all algae",
      options: ["Eyespots", "Silica Cell Wall", "Photosynthesis", "Pellicle"], answer: "C",
      explanation: "They are plant-like because they are photoautotrophic",
      hint: "What plant-like process defines algae as photoautotrophic?",
      teaching: "Algae are plant-like protists because they photosynthesise. Eyespots, silica walls and pellicles occur only in some groups."
    },
    {
      id: "zama-s3-m13", source: "zama", section: 3, number: "3.13", kind: "main", year: "2024", page: 3,
      question: "Diatoms can float on water due to which of the following",
      options: ["Presence of a thin cell wall", "Possess cilia, allowing them to swim", "They have a gas bladder", "Store food in the form of oil"], answer: "D",
      explanation: "Store food in the form of oils & not carbohydrates, allowing them to float in water, maximizing the amount of sunlight absorbed for photosynthesis",
      hint: "Think about the density of the storage product diatoms accumulate.",
      teaching: "Diatoms store food as oils, which are less dense than water and help them stay afloat near sunlight."
    },
    {
      id: "zama-s3-m14", source: "zama", section: 3, number: "3.14", kind: "main", year: "2023", page: 3,
      question: "Silica is used in teeth whitening. Which of the following is a source of silica",
      options: ["Diatoms", "Dinoflagellates", "Green Algae", "Euglenoids"], answer: "A",
      explanation: "Diatoms have a cell wall made of cilia that can be used as a source of silica for teeth whitening",
      hint: "Which algal group builds a glassy cell wall from silica?",
      teaching: "Diatom cell walls are made of silica. The source explanation contains the misprint “cilia”; the intended word is silica.",
      flags: ["Source explanation prints “cilia” where “silica” is meant."]
    },
    {
      id: "zama-s3-m15", source: "zama", section: 3, number: "3.15", kind: "main", year: "2023", page: 3,
      question: "In Euglenoids, contractile vacuoles have which of the following functions",
      options: ["Ingestion of food", "Digestion of food", "Osmoregulation", "Motility"], answer: "C",
      explanation: "Euglenoids have contractile vacuoles responsible for osmoregulation (removal of excess water from the cell)",
      hint: "Contractile vacuoles pump water, not food.",
      teaching: "Contractile vacuoles maintain water balance (osmoregulation) by removing excess water from the Euglenoid cell."
    },
    {
      id: "zama-s3-m16", source: "zama", section: 3, number: "3.16", kind: "main", year: "2023", page: 3,
      question: "In Euglena Algae, photosynthesis happens in",
      options: ["Nucleus", "Eye Spot", "Pellicle", "Chloroplast"], answer: "D",
      explanation: "In Euglena Algae, chloroplasts contain the photosynthetic pigments",
      hint: "Which organelle contains photosynthetic pigments?",
      teaching: "Chloroplasts contain chlorophyll and other pigments, so photosynthesis occurs there. The eyespot only detects light."
    },
    {
      id: "zama-s3-m17", source: "zama", section: 3, number: "3.17", kind: "main", year: "2024", page: 3,
      question: "Which of the following protists shares characteristics with both animals & plants",
      options: ["Euglena", "Paramecium", "Amoeba", "Spirogyra"], answer: "A",
      explanation: "Euglenoids have some common characteristics with both animals & plants",
      hint: "It moves and senses light like an animal, yet photosynthesises like a plant.",
      teaching: "Euglena has plant-like chloroplasts and photosynthesis, but also animal-like movement, an eyespot and no cell wall (it has a pellicle)."
    },
    {
      id: "zama-s3-m18", source: "zama", section: 3, number: "3.18", kind: "main", year: "2023", page: 4,
      question: "It is recommended to avoid eating crustaceans that were caught from within the red tide as they may contain toxins. These toxins within the crustaceans originated from it feeding on which of the following",
      options: ["Diatoms", "Dinoflagellates", "Algae", "Fungi"], answer: "B",
      explanation: "When dinoflagellates are consumed by crustaceans, their toxin are transferred to the predators body, making the consumption of crustaceans from the red tide in this case poisonous to humans",
      hint: "Which organisms cause red tide and release neuron-destroying toxins?",
      teaching: "Dinoflagellates cause red tide and produce toxins. Crustaceans eat them and store the toxin, which then poisons humans who eat the crustaceans."
    },
    {
      id: "zama-s3-m19", source: "zama", section: 3, number: "3.19", kind: "main", year: "2024", page: 4,
      question: "Which of the following organisms is autotrophic",
      options: ["Spirogyra", "Amoeba", "Paramecium", "Trypanosoma"], answer: "A",
      explanation: "Spirogyras belong to the plant-like protist group Green Algae. They can photosynthesize, making them autotrophic organisms",
      hint: "Autotrophic means it makes its own food by photosynthesis.",
      teaching: "Spirogyra is a green alga with chloroplasts and a cellulose wall, so it photosynthesises. The other three are heterotrophic protozoans."
    },
    {
      id: "zama-s3-m20", source: "zama", section: 3, number: "3.20", kind: "main", year: "2023", page: 4,
      question: "Which of the following is found in euglenoids",
      options: ["Cell Wall", "Free DNA in cytosol", "Food Vacuole", "Pellicle"], answer: "D",
      explanation: "Euglenoids have a pellicle instead of a cell wall",
      hint: "Think of the flexible protein strips that replace a rigid cell wall.",
      teaching: "Euglenoids are covered by a flexible pellicle rather than a cellulose cell wall."
    },
    {
      id: "zama-s3-m21", source: "zama", section: 3, number: "3.21", kind: "main", year: "2023", page: 4,
      question: "Which of the following organisms is used in making food for humans",
      options: ["Dinoflagellates", "Red Algae", "Diatoms", "Green Algae"], answer: "B",
      explanation: "Red Algae is used in the production of food",
      hint: "Which algal group does the source specifically list as “used in food” and a coral-reef builder?",
      teaching: "Red algae are used as food and help build coral reefs. The other groups have different roles in the source notes."
    },
    {
      id: "zama-s3-m22", source: "zama", section: 3, number: "3.22", kind: "main", year: "2023", page: 4,
      question: "Protists that feed on decomposing organic matter and have a cellulose cell wall are called ______-like protists",
      options: ["Algae", "Fungi", "Plant", "Animal"], answer: "B",
      explanation: "Fungi-like protists have a cellulose cell wall, and also feed on decomposing organic matter",
      hint: "These decomposers resemble fungi; the example is slime mould.",
      teaching: "Fungi-like protists (moulds) absorb nutrients from dead organic matter and have cellulose cell walls. Slime mould is the example."
    },
    {
      id: "zama-s3-m23", source: "zama", section: 3, number: "3.23", kind: "main", year: "2023", page: 4,
      question: "Which of the following Protists is similar to fungi",
      options: ["Spirogyra", "Yeast", "Slime Mould", "Mushrooms"], answer: "C",
      explanation: "Slime Mould is a fungi-like protist. Both yeast and mushrooms are fungi, & Spirogyra belongs to the green algae group of plant-like protists",
      hint: "Find the protist among the choices — yeast and mushrooms are true fungi.",
      teaching: "Slime mould is a fungi-like protist. Yeast and mushrooms are actual fungi, and Spirogyra is a green alga."
    },
    {
      id: "zama-s3-m24", source: "zama", section: 3, number: "3.24", kind: "main", year: "2024", page: 5,
      question: "The fungal cell wall is made up of a polysaccharide called",
      options: ["Cellulose", "Chitin", "Lignin", "Suberin"], answer: "B",
      explanation: "Fungal cells have a cell wall made up of chitin",
      hint: "This same tough polysaccharide is also found in insect exoskeletons.",
      teaching: "Fungal cell walls are made of chitin, a strong and flexible polysaccharide also found in arthropod exoskeletons."
    },
    {
      id: "zama-s3-m25", source: "zama", section: 3, number: "3.25", kind: "main", year: "", page: 5,
      question: "In the table below, which of the following is correct",
      options: ["1", "2", "3", "4"], answer: "B",
      explanation: "Organisms that belong to the bacterial kingdom are prokaryotic, & have a peptidoglycan cell wall",
      hint: "Check each row against three facts: prokaryotic/eukaryotic, and the cell-wall material.",
      teaching: "Row 2 (Bacteria) is correct: bacteria are prokaryotic and have peptidoglycan cell walls. Monera are prokaryotic, protists are eukaryotic, and fungi are eukaryotic.",
      image: "assets/images/questions/zama-3-25.png", imageAlt: "Table with four rows (Monera, Bacteria, Protists, Fungi) and columns for kingdom, cell lineage and cell wall."
    },
    {
      id: "zama-s3-m26", source: "zama", section: 3, number: "3.26", kind: "main", year: "2023", page: 5,
      question: "Which of the following modes of reproduction is seen in yeast",
      options: ["Fragmentation", "Budding", "Regeneration", "Fusion"], answer: "B",
      explanation: "The mode of reproduction seen in yeast is budding",
      hint: "A small daughter cell grows out from the parent cell, like a new bud.",
      teaching: "Yeast reproduces asexually by budding: a new individual grows as an outgrowth of the parent cell."
    },
    {
      id: "zama-s3-m27", source: "zama", section: 3, number: "3.27", kind: "main", year: "2023", page: 5,
      question: "Which of the following is not a mode of asexual reproduction seen in fungi",
      options: ["Budding", "Fragmentation", "Spore Production", "Regeneration"], answer: "D",
      explanation: "Some fungi reproduce asexually by spore production, budding (as seen in yeast), & fragmentation",
      hint: "Recall the three asexual methods listed in the source notes.",
      teaching: "Fungi reproduce asexually by budding, fragmentation and spore production. Regeneration is not listed as a fungal asexual method here."
    },
    {
      id: "zama-s3-m28", source: "zama", section: 3, number: "3.28", kind: "main", year: "", page: 5,
      question: "The structure of a fungus includes all the following except",
      options: ["Hyphae", "Mycelium", "Chloroplast", "Fruiting Body"], answer: "C",
      explanation: "Structure includes hyphae, mycelium, & fruiting bodies, but no chloroplasts",
      hint: "Fungi are heterotrophs; which photosynthetic organelle would they lack?",
      teaching: "A fungus body is made of hyphae, mycelium and fruiting bodies. Fungi lack chloroplasts and cannot photosynthesise."
    },
    {
      id: "zama-s3-m29", source: "zama", section: 3, number: "3.29", kind: "main", year: "", page: 5,
      question: "The reproductive structure seen in mushrooms is called",
      options: ["Hyphae", "Mycelium", "Fruiting Body", "Septum"], answer: "C",
      explanation: "Fruiting bodies are responsible for spore production",
      hint: "It is the visible “mushroom” part that produces spores.",
      teaching: "The fruiting body is the reproductive structure of a fungus and produces spores."
    },
    {
      id: "zama-s3-m30", source: "zama", section: 3, number: "3.30", kind: "main", year: "2023", page: 5,
      question: "Which of the following is not considered a mode of nutrition in fungi",
      options: ["Parasitic", "Photosynthesis", "Mutualistic", "Saprotrophic"], answer: "B",
      explanation: "Fungal nutrition includes the saprotrophic, parasitic & mutualistic methods, but not photosynthesis as they cannot produce their own food (Lack chloroplasts)",
      hint: "Fungi digest food externally; which option requires chlorophyll and sunlight?",
      teaching: "Fungi are heterotrophs — saprotrophic, parasitic or mutualistic. They lack chloroplasts and do not photosynthesise."
    },
    {
      id: "zama-s3-m31", source: "zama", section: 3, number: "3.31", kind: "main", year: "", page: 5,
      question: "Heterotrophic organisms that breakdown their food before absorbing it are called",
      options: ["Plants", "Algae", "Fungi", "Viruses"], answer: "C",
      explanation: "Fungi are heterotrophic organisms that breakdown their food before absorbing it into their cells",
      hint: "Think of external digestion by secreted enzymes.",
      teaching: "Fungi secrete digestive enzymes into their surroundings, break food down outside the body, and then absorb the nutrients."
    },
    {
      id: "zama-s3-m32", source: "zama", section: 3, number: "3.32", kind: "main", year: "2023", page: 6,
      question: "Which of the following is not a characteristic of Chytridiomycota",
      options: ["Aquatic", "Chitin Cell Wall", "Multicellular", "Produce Flagellated Zoospores"], answer: "C",
      explanation: "Chytridiomycota are characterized by being aquatic, unicellular (not multicellular), & produce flagellated zoospores.",
      hint: "Chytrids are the exception among fungi — they are aquatic and what cell organisation?",
      teaching: "Chytridiomycota are aquatic, unicellular fungi with chitin walls and flagellated zoospores. They are not multicellular."
    },
    {
      id: "zama-s3-m33", source: "zama", section: 3, number: "3.33", kind: "main", year: "2024", page: 6,
      question: "Which of the following fungi produce flagellated zoospores",
      options: ["Chytridiomycota", "Ascomycota", "Basidiomycota", "Zygomycota"], answer: "A",
      explanation: "Chytridiomycota produce flagellated zoospores",
      hint: "Which fungal phylum is named for its aquatic, zoospore-producing members?",
      teaching: "Chytridiomycota (chytrids) are the only fungal group in these notes that produces flagellated zoospores."
    },
    {
      id: "zama-s3-m34", source: "zama", section: 3, number: "3.34", kind: "main", year: "2023", page: 6,
      question: "Bread Mold is an example of which of the following",
      options: ["Basidiomycota", "Chytridiomycota", "Ascomycota", "Zygomycota"], answer: "D",
      explanation: "Bread Mold is an example of a Zygomycota",
      hint: "Which common mould reproduces sexually by forming zygospores?",
      teaching: "Bread mould is the textbook example of Zygomycota (common moulds), which form zygospores."
    },
    {
      id: "zama-s3-m35", source: "zama", section: 3, number: "3.35", kind: "main", year: "2024", page: 6,
      question: "Penicillin is extracted from",
      options: ["Fungi", "Bacteria", "Algae", "Plants"], answer: "A",
      explanation: "Penicillin is produced by the fungi penicillium",
      hint: "Penicillium is the mould that produces this antibiotic.",
      teaching: "Penicillin is an antibiotic produced by the fungus Penicillium."
    },
    {
      id: "zama-s3-m36", source: "zama", section: 3, number: "3.36", kind: "main", year: "2024", page: 6,
      question: "All the following are benefits of fungi except",
      options: ["Produce antibiotics", "Source of oxygen", "Used in the production of food", "Making bread"], answer: "B",
      explanation: "Benefits of fungi include production of antibiotics, food.",
      hint: "Which option is a product of photosynthesis, not of fungi?",
      teaching: "Fungi provide antibiotics, food and bread-making (yeast). They do not produce oxygen; oxygen comes from photosynthesis."
    },
    {
      id: "zama-s3-m37", source: "zama", section: 3, number: "3.37", kind: "main", year: "", page: 6,
      question: "Aspergillus is an example of which of the following",
      options: ["Basidiomycota", "Chytridiomycota", "Ascomycota", "Zygomycota"], answer: "C",
      explanation: "Aspergillus is an example of an Ascomycota",
      hint: "This sac fungus also includes yeast and Penicillium.",
      teaching: "Aspergillus is a sac fungus (Ascomycota); its spores are produced in sacs called asci."
    },
    {
      id: "zama-s3-m38", source: "zama", section: 3, number: "3.38", kind: "main", year: "2024", page: 6,
      question: "A scientist conducted a study in order to classify forests into groups based on their level of pollution. Which of the following living organisms was used as an indicator of air pollution",
      options: ["Ferns", "Lichens", "Mosses", "Fungi"], answer: "B",
      explanation: "Lichens are bioindicators of air pollution",
      hint: "Which partnership of fungus and alga is especially sensitive to air pollutants?",
      teaching: "Lichens are very sensitive to air pollutants, so their presence or absence indicates air quality."
    },
    {
      id: "zama-s3-m39", source: "zama", section: 3, number: "3.39", kind: "main", year: "2023", page: 6,
      question: "An organism used as an indicator of the quality of an ecosystem, especially in terms of pollution",
      options: ["Bioindicators", "Sonograph", "pH Indicator", "BMI"], answer: "A",
      explanation: "A bioindicator is an organism used as an indicator of the quality of an ecosystem, especially in terms of pollution",
      hint: "“Bio-” means living; look for the term for a living pollution indicator.",
      teaching: "A bioindicator is a living organism whose condition reveals environmental quality, for example lichens for air pollution."
    },
    {
      id: "zama-s3-m40", source: "zama", section: 3, number: "3.40", kind: "main", year: "2023", page: 7,
      question: "Anas was hiking in a forest and noticed that there were no lichens present, this because of",
      options: ["Increased humidity", "Water pollution", "Increased number of herbivores", "Air pollution"], answer: "D",
      explanation: "Lichens are bioindicators. Due to them being sensitive to environmental pollutants (air pollution), their growth within an air polluted area is going to be readily affected",
      hint: "Lichens absorb nutrients from the air; which kind of pollution directly harms them?",
      teaching: "Lichens are sensitive to air pollutants, so their growth is reduced or absent in air-polluted areas."
    },
    {
      id: "zama-s3-m41", source: "zama", section: 3, number: "3.41", kind: "main", year: "2023", page: 7,
      question: "The benefit of fungi that grows on potato tubers is",
      options: ["Increased absorption of water", "Decrease size of potato tuber", "Improve light absorption", "Protecting the roots"], answer: "A",
      explanation: "Fungi colonize the root system of a host plant, providing increased water and mineral absorption capabilities",
      hint: "Mycorrhizal hyphae extend the root network; what does that help the plant absorb?",
      teaching: "Mycorrhizal fungi spread through the soil and increase the plant's root surface area, improving water and mineral absorption."
    },
    /* ---------- Try It? ---------- */
    {
      id: "zama-s3-t01", source: "zama", section: 3, number: "3.1", kind: "try", year: "", page: 1,
      question: "Microsporidia is used in the production of",
      options: ["Paint", "Petrol", "Detergents", "Insecticides"], answer: "D",
      explanation: "",
      hint: "Remember the agricultural use of Microsporidia given in the notes.",
      teaching: "Microsporidia infect insects and are therefore used as biological insecticides."
    },
    {
      id: "zama-s3-t02", source: "zama", section: 3, number: "3.2", kind: "try", year: "", page: 2,
      question: "The causative agent of Chagas disease is",
      options: ["Bacteriophage", "Plasmodium", "Toxoplasma", "Trypanosoma"], answer: "D",
      explanation: "",
      hint: "Chagas disease is the American sleeping sickness, spread by kissing bugs.",
      teaching: "Trypanosoma causes American sleeping sickness (Chagas disease); the kissing bug is its vector."
    },
    {
      id: "zama-s3-t03", source: "zama", section: 3, number: "3.3", kind: "try", year: "", page: 2,
      question: "The causative agent of the African Sleeping Sickness is",
      options: ["Trypanosoma", "Plasmodium", "Anopheles", "Reduviidae"], answer: "A",
      explanation: "",
      hint: "One option is the protozoan parasite; the others are a different parasite or insect vectors.",
      teaching: "Trypanosoma causes African sleeping sickness, transmitted by the tsetse fly."
    },
    {
      id: "zama-s3-t04", source: "zama", section: 3, number: "3.4", kind: "try", year: "", page: 2,
      question: "The Tsetse fly is responsible for transmission of which of the following",
      options: ["American Sleeping Sickness", "Tuberculosis", "West African Sleeping Sickness", "Maltese Fever"], answer: "C",
      explanation: "",
      hint: "Match the tsetse fly to the African form of sleeping sickness.",
      teaching: "The tsetse fly transmits Trypanosoma, causing West African (African) sleeping sickness."
    },
    {
      id: "zama-s3-t05", source: "zama", section: 3, number: "3.5", kind: "try", year: "", page: 2,
      question: "Which of the following methods may be implemented in order to prevent the spread of African Sleeping Sickness",
      options: ["Elimination of Mosquitoes", "Eradication of White Ants", "Fighting the Tsetse fly", "Washing vegetables thoroughly"], answer: "C",
      explanation: "",
      hint: "Target the vector that transmits the African form of the disease.",
      teaching: "African sleeping sickness is transmitted by the tsetse fly, so controlling the tsetse fly prevents transmission."
    },
    {
      id: "zama-s3-t06", source: "zama", section: 3, number: "3.6", kind: "try", year: "", page: 2,
      question: "The kissing bug is responsible for transmission of which of the following diseases",
      options: ["Chagas Disease", "Tuberculosis", "Toxoplasmosis", "Schistosomiasis"], answer: "A",
      explanation: "",
      hint: "Kissing bugs (Reduviidae) spread the American form of Trypanosoma infection.",
      teaching: "Kissing bugs transmit Trypanosoma cruzi, which causes Chagas disease (American sleeping sickness)."
    },
    {
      id: "zama-s3-t07", source: "zama", section: 3, number: "3.7", kind: "try", year: "", page: 2,
      question: "Contractile vacuoles are responsible for",
      options: ["Release toxins", "Osmoregulation", "Store food", "Store waste products"], answer: "B",
      explanation: "",
      hint: "Think about maintaining water balance inside a freshwater cell.",
      teaching: "Contractile vacuoles collect and expel excess water, so they carry out osmoregulation."
    },
    {
      id: "zama-s3-t08", source: "zama", section: 3, number: "3.8", kind: "try", year: "", page: 4,
      question: "Which of the following is a biflagellate",
      options: ["Dinoflagellate", "Green Algae", "Red Algae", "Diatoms"], answer: "A",
      explanation: "",
      hint: "“Biflagellate” means having two flagella; the name of one group hints at it.",
      teaching: "Dinoflagellates are motile by two flagella oriented perpendicular to each other, so they are biflagellate."
    },
    {
      id: "zama-s3-t09", source: "zama", section: 3, number: "3.9", kind: "try", year: "", page: 4,
      question: "Which of the following is incorrect regarding Green Algae",
      options: ["Have a cellulose cell wall", "Store food as carbohydrates", "Store food as oils", "Volvox is an example of green algae"], answer: "C",
      explanation: "",
      hint: "Which storage compound belongs to diatoms rather than green algae?",
      teaching: "Green algae store food as carbohydrates (starch) and have cellulose walls; storing food as oils is a diatom feature."
    },
    {
      id: "zama-s3-t10", source: "zama", section: 3, number: "3.10", kind: "try", year: "", page: 6,
      question: "Yeast is an example of which of the following",
      options: ["Zygomycota", "Ascomycota", "Chytridiomycota", "Basidiomycota"], answer: "B",
      explanation: "",
      hint: "Yeast is listed with Aspergillus as an example of which fungal phylum?",
      teaching: "Yeast and Aspergillus are Ascomycota (sac fungi)."
    },
    {
      id: "zama-s3-t11", source: "zama", section: 3, number: "3.11", kind: "try", year: "", page: 6,
      question: "Basidiospores are produced by",
      options: ["Basidiomycota", "Ascomycota", "Zygomycota", "Chytridiomycota"], answer: "A",
      explanation: "",
      hint: "Match the spore name to the phylum with the same root word.",
      teaching: "Basidiomycota (club fungi) produce basidiospores during sexual reproduction."
    },
    {
      id: "zama-s3-t12", source: "zama", section: 3, number: "3.12", kind: "try", year: "", page: 6,
      question: "Penicillium is mainly used in the production of",
      options: ["Cotton", "Paper", "Alcoholic Beverages", "Antibiotics"], answer: "D",
      explanation: "",
      hint: "Penicillium is the mould behind the first widely used antibiotic.",
      teaching: "Penicillium produces penicillin, an antibiotic used to treat bacterial infections."
    },
    {
      id: "zama-s3-t13", source: "zama", section: 3, number: "3.13", kind: "try", year: "", page: 7,
      question: "How do plants benefit from their mutualistic relationship with fungi",
      options: ["Decrease root length", "Protect roots from herbivores", "Increase absorption of light", "Increase water absorption"], answer: "D",
      explanation: "",
      hint: "Fungal hyphae increase the root surface area; what does that improve uptake of?",
      teaching: "Mycorrhizae increase the root surface area, so the plant absorbs more water and minerals."
    },
    {
      id: "zama-s3-t14", source: "zama", section: 3, number: "3.14", kind: "try", year: "", page: 7,
      question: "How do fungi benefit from their mutualistic relationship with plants",
      options: ["Increased uptake of carbohydrates by fungi", "Decreased uptake of amino acids by fungi", "Decrease number of fungi on roots", "Increase water absorption"], answer: "A",
      explanation: "",
      hint: "The plant supplies the fungus with products of photosynthesis.",
      teaching: "In mycorrhizae, the fungus receives carbohydrates and amino acids from the plant, while helping the plant absorb water and minerals."
    }
  ];
  window.BIO_QUESTIONS = (window.BIO_QUESTIONS || []).concat(q);
})();
