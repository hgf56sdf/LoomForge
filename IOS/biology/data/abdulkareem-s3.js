/* Abdulkareem — Section 3 question bank (pp. 1–4; answer key p. 5). Transcribed verbatim. */
(function () {
  const q = [
    {
      id: "abd-s3-q01", source: "abdulkareem", section: 3, number: "1", printedLabel: "1/3", page: 1,
      question: "Type of Microorganisms that are used as pesticides:",
      options: ["Microsporidia", "Amoeba", "Paramecium", "Euglena"], answer: "A",
      explanation: "", hint: "Which choice is a specialised insect pathogen used as a biological insecticide?", teaching: "Microsporidia are insect-infecting protists and are used as biological pesticides."
    },
    {
      id: "abd-s3-q02", source: "abdulkareem", section: 3, number: "2", printedLabel: "2/3", page: 1, flags: ["The printed label on the page reads 00/0; it is the second question of the bank."],
      question: "A student examined a sample of swamp water and found a single-celled creature with two nuclei. What is this creature?",
      options: ["Amoeba", "Trypanosome", "Plasmodium", "Paramecium"], answer: "D",
      explanation: "", hint: "Two nuclei — a macronucleus and micronucleus — identify which ciliate?", teaching: "Paramecium is a ciliate and shows nuclear dimorphism, having two different nuclei: a macronucleus and a micronucleus."
    },
    {
      id: "abd-s3-q03", source: "abdulkareem", section: 3, number: "3", printedLabel: "3/3", page: 1,
      question: "Which of these protozoans moves with a pseudopod?",
      options: ["Plasmodium", "Trypanosome", "Paramecium", "Amoeba"], answer: "D",
      explanation: "", hint: "Pseudopods (“false feet”) are the hallmark of amoeboid protozoans.", teaching: "Amoeba moves and feeds using pseudopodia, temporary extensions of cytoplasm."
    },
    {
      id: "abd-s3-q04", source: "abdulkareem", section: 3, number: "4", printedLabel: "4/3", page: 1,
      question: "Which of these creatures does not have a way of movement, and moves by sliding?",
      options: ["Amoeba", "Paramecium", "Plasmodium", "Trypanosome"], answer: "C",
      explanation: "", hint: "Which malaria parasite belongs to the Apicomplexa and glides instead of swimming?", teaching: "Plasmodium (Apicomplexa) lacks cilia, flagella or pseudopods and moves by a gliding mechanism."
    },
    {
      id: "abd-s3-q05", source: "abdulkareem", section: 3, number: "5", printedLabel: "5/3", page: 1,
      question: "One of the diseases that mosquitos transmit?",
      options: ["Typhoid", "The plague", "Malaria", "Tuberculosis"], answer: "C",
      explanation: "", hint: "The female Anopheles mosquito transmits Plasmodium.", teaching: "Malaria is transmitted by the bite of an infected female Anopheles mosquito."
    },
    {
      id: "abd-s3-q06", source: "abdulkareem", section: 3, number: "6", printedLabel: "6/3", page: 1,
      question: "The parasite that causes African sleeping sickness?",
      options: ["Trypanosome", "Plasmodium", "Anopheles", "Tsetse fly"], answer: "A",
      explanation: "", hint: "The vector is the tsetse fly; the parasite itself is a flagellate.", teaching: "Trypanosoma causes African sleeping sickness; the tsetse fly transmits it."
    },
    {
      id: "abd-s3-q07", source: "abdulkareem", section: 3, number: "7", printedLabel: "7/3", page: 1,
      question: "The Tsetse fly causes what disease?",
      options: ["American sleeping sickness", "African sleeping sickeness", "tuberculosis", "Fever"], answer: "B",
      explanation: "", hint: "The tsetse fly is the vector of the African form of sleeping sickness.", teaching: "The tsetse fly transmits Trypanosoma, which causes African sleeping sickness."
    },
    {
      id: "abd-s3-q08", source: "abdulkareem", section: 3, number: "8", printedLabel: "8/3", page: 1,
      question: "American sleeping sickness is caused by…?",
      options: ["Viruses", "Fungi", "Protists", "Bacteria"], answer: "C",
      explanation: "", hint: "Trypanosoma is a eukaryotic, single-celled organism — what kind of microbe is it?", teaching: "Trypanosoma is a flagellate protist, so American sleeping sickness (Chagas disease) is caused by a protist."
    },
    {
      id: "abd-s3-q09", source: "abdulkareem", section: 3, number: "9", printedLabel: "09/3", page: 2,
      question: "Foraminiferans and Radiolarians belong to which of the following protozoans?",
      options: ["Ciliophora", "Sarcodina", "Apicomplexa", "Zoomastigina"], answer: "B",
      explanation: "", hint: "These are shelled amoeboid protozoans that extend pseudopods.", teaching: "Foraminiferans and radiolarians are sarcodines (amoeboid protozoans) with hard shells or capsules."
    },
    {
      id: "abd-s3-q10", source: "abdulkareem", section: 3, number: "10", printedLabel: "10/3", page: 2,
      question: "Which of the following creatures are best to form fossils?",
      options: ["Apicomplexa", "Zoomastigina", "Formaminiferans", "Ciliophora"], answer: "C",
      explanation: "", hint: "Which group has hard calcium-carbonate shells that fossilise readily?", teaching: "Foraminiferans have hard shells, so their remains fossilise well and are used to date rocks."
    },
    {
      id: "abd-s3-q11", source: "abdulkareem", section: 3, number: "11", printedLabel: "11/3", page: 2,
      question: "Which of the following is found in all Algae?",
      options: ["Eyespot", "Silica", "Colonies", "Photosynthesis"], answer: "D",
      explanation: "", hint: "Algae are autotrophs; what process do they all carry out?", teaching: "All algae are photoautotrophs and carry out photosynthesis. Eyespots, silica walls and colonial organisation are not universal."
    },
    {
      id: "abd-s3-q12", source: "abdulkareem", section: 3, number: "12", printedLabel: "12/3", page: 2,
      question: "Silica is used in teeth whitening, from where can we get it?",
      options: ["Dinoflagellates", "Brown Algae", "Euglenoids", "Diatoms"], answer: "D",
      explanation: "", hint: "Which algal group has a glass-like cell wall made of silica?", teaching: "Diatoms build cell walls of silica, which is used in products such as toothpaste and metal polish."
    },
    {
      id: "abd-s3-q13", source: "abdulkareem", section: 3, number: "13", printedLabel: "13/3", page: 2,
      question: "Which of the following species undergo the process of photosynthesis?",
      options: ["Amoeba", "paramecium", "Euglenoid", "Plasmodium"], answer: "C",
      explanation: "", hint: "Which option has chloroplasts and is classified as a plant-like protist?", teaching: "Euglenoids contain chloroplasts and photosynthesise. Amoeba, Paramecium and Plasmodium are heterotrophs."
    },
    {
      id: "abd-s3-q14", source: "abdulkareem", section: 3, number: "14", printedLabel: "14/3", page: 2,
      question: "What is the use of the contractile vacuole found in Euglenoid?",
      options: ["Digest food", "Photosynthesis", "homeostasis", "movement"], answer: "C",
      explanation: "", hint: "The vacuole collects and expels excess water, keeping the cell's internal environment stable.", teaching: "The contractile vacuole maintains water balance (homeostasis) by removing excess water from the Euglenoid cell."
    },
    {
      id: "abd-s3-q15", source: "abdulkareem", section: 3, number: "15", printedLabel: "15/3", page: 2,
      question: "Which of the following makes its own food?",
      options: ["Plasmodium", "Amoeba", "Spirogyra", "Trypanosoma"], answer: "C",
      explanation: "", hint: "Which choice is a photosynthetic green alga?", teaching: "Spirogyra is a green alga; it photosynthesises and makes its own food. The other three are heterotrophic protozoans."
    },
    {
      id: "abd-s3-q16", source: "abdulkareem", section: 3, number: "16", printedLabel: "16/3", page: 2,
      question: "Volvox belong to ..... Algae.",
      options: ["Red", "Brown", "Green", "Golden-brown"], answer: "C",
      explanation: "", hint: "Volvox is a colonial green alga alongside Spirogyra.", teaching: "Volvox and Spirogyra are examples of green algae."
    },
    {
      id: "abd-s3-q17", source: "abdulkareem", section: 3, number: "17", printedLabel: "17/3", page: 2,
      question: "Protists that feed on decaying organic matter, and have a cell wall composed of cellulose are called .....like protists",
      options: ["Algae", "Fungus", "Plant", "Animal"], answer: "B",
      explanation: "", hint: "They absorb nutrients from dead material; slime moulds are the example.", teaching: "Fungus-like protists absorb nutrients from decaying organic matter and have cellulose cell walls; slime moulds are the example."
    },
    {
      id: "abd-s3-q18", source: "abdulkareem", section: 3, number: "18", printedLabel: "18/3", page: 3,
      question: "Living organisms that are heterotrophs that digest food before ingesting it.....",
      options: ["Plants", "Algae", "Fungi", "Viruses"], answer: "C",
      explanation: "", hint: "These organisms secrete digestive enzymes into their surroundings before absorbing nutrients.", teaching: "Fungi digest food externally with enzymes and then absorb the broken-down nutrients."
    },
    {
      id: "abd-s3-q19", source: "abdulkareem", section: 3, number: "19", printedLabel: "19/3", page: 3,
      question: "A polysaccharide found in the cell wall of fungi",
      options: ["Cellulose", "Chitin", "Lignin", "Suberin"], answer: "B",
      explanation: "", hint: "The same tough polysaccharide is found in insect exoskeletons.", teaching: "Fungal cell walls are made of chitin, a strong polysaccharide also found in arthropod exoskeletons."
    },
    {
      id: "abd-s3-q20", source: "abdulkareem", section: 3, number: "20", printedLabel: "20/3", page: 3,
      question: "Abdulaziz found a fungi. While diagnosing it, he found out that it is composed of one cell. Which kind of fungi is present?",
      options: ["Mushroom", "Common Mold", "Dessert truffles", "Yeast"], answer: "D",
      explanation: "", hint: "Which fungus is unicellular rather than multicellular?", teaching: "Yeast is a unicellular fungus. Mushrooms, common moulds and truffles are multicellular."
    },
    {
      id: "abd-s3-q21", source: "abdulkareem", section: 3, number: "21", printedLabel: "21/3", page: 3,
      question: "A reproductive structure found in Fungi...",
      options: ["Hyphae", "Mycelium", "Sporangium", "Septa"], answer: "C",
      explanation: "", hint: "Which structure encloses and produces spores?", teaching: "A sporangium is a spore-producing reproductive structure. Hyphae and mycelium are feeding/bodily filaments and septa are cross-walls."
    },
    {
      id: "abd-s3-q22", source: "abdulkareem", section: 3, number: "22", printedLabel: "22/3", page: 3,
      question: "Which of the following is not considered a fungi's way for obtaining food?",
      options: ["Parasitism", "Photosynthesis", "Decomposing", "Mutualism"], answer: "B",
      explanation: "", hint: "Fungi lack chloroplasts; which mode of nutrition requires them?", teaching: "Fungi obtain food by parasitism, decomposition (saprotrophy) or mutualism. They lack chloroplasts and cannot photosynthesise."
    },
    {
      id: "abd-s3-q23", source: "abdulkareem", section: 3, number: "23", printedLabel: "23/3", page: 3,
      question: "One of the following characteristics is not considered a property for a Chytrid?",
      options: ["Lives in water", "multicellular", "Produces flagellated spores", "Its cell wall is composed of Chitins"], answer: "B",
      explanation: "", hint: "Chytrids are the aquatic, flagellated-spore fungi; are they unicellular or multicellular?", teaching: "Chytrids are aquatic, unicellular fungi with chitin walls and flagellated spores. “Multicellular” is not a chytrid property."
    },
    {
      id: "abd-s3-q24", source: "abdulkareem", section: 3, number: "24", printedLabel: "24/3", page: 3,
      question: "Which of the following fungi produces flagellated spores?",
      options: ["Common Mold", "Sac Fungi", "Club Fungi", "Chytrids"], answer: "D",
      explanation: "", hint: "Which group of aquatic fungi produces flagellated zoospores?", teaching: "Chytrids (Chytridiomycota) are aquatic fungi that produce flagellated spores; other fungal groups do not."
    },
    {
      id: "abd-s3-q25", source: "abdulkareem", section: 3, number: "25", printedLabel: "25/3", page: 3,
      question: "Bread Mold belongs to which phylum?",
      options: ["Chytridiomycota", "Ascomycota", "Zygomycota", "Basidomycota"], answer: "C",
      explanation: "", hint: "Bread mould reproduces sexually via zygospores.", teaching: "Bread mould is a member of Zygomycota (common moulds), which form zygospores."
    },
    {
      id: "abd-s3-q26", source: "abdulkareem", section: 3, number: "26", printedLabel: "26/3", page: 3,
      question: "Which of the following belong to the Phylum Basidomycota?",
      options: ["Bread mold", "Water Mold", "Mushroom", "Yeast"], answer: "C",
      explanation: "", hint: "Which choice is the classic club fungus that produces basidiospores?", teaching: "Mushrooms are club fungi (Basidiomycota). Bread mould is Zygomycota; yeast is Ascomycota."
    },
    {
      id: "abd-s3-q27", source: "abdulkareem", section: 3, number: "27", printedLabel: "27/3", page: 4,
      question: "Penicillin antibiotic is extracted from..",
      options: ["Fungi", "Bacteria", "Protists", "Plants"], answer: "A",
      explanation: "", hint: "Penicillium is a mould — to which kingdom does it belong?", teaching: "Penicillin is produced by the fungus Penicillium, so the antibiotic is extracted from fungi."
    },
    {
      id: "abd-s3-q28", source: "abdulkareem", section: 3, number: "28", printedLabel: "28/3", page: 4,
      flags: ["Option (a) is blank in the original PDF; the source answer key gives D."],
      question: "Which of the following is used in making bread?",
      options: ["[blank in source]", "Bacillus", "Staphylococcus", "Yeast"], answer: "D",
      explanation: "", hint: "Which single-celled fungus ferments sugars and makes bread dough rise?", teaching: "Yeast is used in bread-making: it ferments sugars and releases carbon dioxide, which makes dough rise."
    },
    {
      id: "abd-s3-q29", source: "abdulkareem", section: 3, number: "29", printedLabel: "29/3", page: 4,
      question: "Which of the following is not a use of fungi",
      options: ["Oxygen source", "Human food", "Bread making", "Antibiotic production"], answer: "A",
      explanation: "", hint: "Which product comes from photosynthesis rather than fungi?", teaching: "Fungi are used as food, in bread-making and for antibiotics, but they do not produce oxygen; oxygen is released by photosynthesis."
    },
    {
      id: "abd-s3-q30", source: "abdulkareem", section: 3, number: "30", printedLabel: "30/3", page: 4,
      question: "Lichens are important bio indicators for being...",
      options: ["Drought resistant", "Unicellular", "Symbiotic", "Sensitive to pollution"], answer: "D",
      explanation: "", hint: "Why do lichens disappear from polluted areas?", teaching: "Lichens are sensitive to pollution, particularly air pollution, so they are used as bioindicators."
    },
    {
      id: "abd-s3-q31", source: "abdulkareem", section: 3, number: "31", printedLabel: "31/3", page: 4,
      question: "Which of the following is an indicator of pollution?",
      options: ["Lichens", "Grass", "Number of animals", "Number of insects"], answer: "A",
      explanation: "", hint: "Which organism is a partnership between a fungus and an alga and is sensitive to air quality?", teaching: "Lichens are bioindicators of air pollution."
    },
    {
      id: "abd-s3-q32", source: "abdulkareem", section: 3, number: "32", printedLabel: "32/3", page: 4,
      question: "You noticed the disappearance of lichens in a forest, that indicates...",
      options: ["High humidity", "Water pollution", "High numbers of herbivores", "Air pollution"], answer: "D",
      explanation: "", hint: "Lichens absorb moisture and gases from the air; what kind of pollution affects them most?", teaching: "Lichens are sensitive to air pollutants. Their disappearance from a forest indicates air pollution."
    },
    {
      id: "abd-s3-q33", source: "abdulkareem", section: 3, number: "33", printedLabel: "33/3", page: 4,
      question: "A living organism that is sensitive to changes in environmental conditions:",
      options: ["Physical indicator", "Bioindicator", "Chemical indicator", "Natural indicator"], answer: "B",
      explanation: "", hint: "“Bio-” means life; the term describes a living indicator of environmental conditions.", teaching: "A bioindicator is a living organism whose presence, condition or absence reveals environmental changes such as pollution."
    },
    {
      id: "abd-s3-q34", source: "abdulkareem", section: 3, number: "34", printedLabel: "34/3", page: 4,
      question: "The beneficial effect of fungi growing on potato tubers...",
      options: ["Water absorption", "Decrease tuber's size", "Light absorption", "Roots protection"], answer: "A",
      explanation: "", hint: "Mycorrhizal hyphae increase the root surface area for uptake of which resource?", teaching: "Mycorrhizal fungi on roots improve water and mineral absorption, benefiting the plant."
    },
    {
      id: "abd-s3-q35", source: "abdulkareem", section: 3, number: "35", printedLabel: "35/3", page: 4,
      question: "How does root fungi benefit plants?",
      options: ["Light absorption", "Reducing water consumption", "Increasing the root surface area", "Lowering temperatures"], answer: "C",
      explanation: "", hint: "Fungal hyphae extend far into soil beyond the plant's own roots; what does that add?", teaching: "Fungal hyphae increase the effective root surface area, helping the plant absorb more water and minerals."
    }
  ];
  window.BIO_QUESTIONS = (window.BIO_QUESTIONS || []).concat(q);
})();
