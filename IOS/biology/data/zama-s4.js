/* Zama — Chapter 4: Invertebrates. Transcribed from zama SAAT- Biology.pdf (pp. 8–21). */
(function () {
  const q = [
    {
      id: "zama-s4-m01", source: "zama", section: 4, number: "4.1", kind: "main", year: "2023", page: 8,
      question: "The product first seen after fertilization in both animals & plants is",
      options: ["Ovum", "Gastrula", "Embryo", "Zygote"], answer: "D",
      explanation: "The zygote is formed immediately after fertilization",
      hint: "What single cell is formed at the moment the sperm and egg fuse?",
      teaching: "Fertilization is the fusion of sperm and ovum; the immediate product is the diploid zygote, which later divides into an embryo."
    },
    {
      id: "zama-s4-m02", source: "zama", section: 4, number: "4.2", kind: "main", year: "", page: 8,
      question: "A sac that is made up of a bilayer of cells with an opening at one pole is called",
      options: ["Blastula", "Gastrula", "Zygote", "Ovum"], answer: "B",
      explanation: "The gastrula, is a sac made up of a bilayer of cells with an opening at one pole",
      hint: "It follows the hollow ball stage (blastula) and has an opening at one end.",
      teaching: "The gastrula forms when cells move inward from the blastula, creating a two-layered sac with an opening (blastopore)."
    },
    {
      id: "zama-s4-m03", source: "zama", section: 4, number: "4.3", kind: "main", year: "2023", page: 8,
      question: "The image below shows the early stages of development of an animal embryo. Which of the following stages represents the gastrula",
      options: ["A", "B", "C", "D"], answer: "D",
      explanation: "Image D represents the gastrula, as it shows a bilayer of cells, & an opening at one pole",
      hint: "Look for the hollow ball that has folded inward to form two layers and an opening.",
      teaching: "D shows a cup-shaped, two-layered embryo with an opening at one pole — the defining structure of a gastrula.",
      image: "assets/images/questions/zama-4-3.png", imageAlt: "Early embryo stages labelled A, B, C and D; D is a two-layered gastrula."
    },
    {
      id: "zama-s4-m04", source: "zama", section: 4, number: "4.4", kind: "main", year: "2023", page: 8,
      question: "The image below shows the gastrula. Which of the following represents the structure marked by the arrow",
      options: ["Ectoderm", "Mesoderm", "Endoderm", "Blastopore"], answer: "C",
      explanation: "The arrow is pointing to the inner layer of cells, called the endoderm",
      hint: "Distinguish the outer cell layer from the inner layer the pointer touches.",
      teaching: "The gastrula has an outer ectoderm and an inner endoderm. The arrow points to the inner layer, the endoderm.",
      image: "assets/images/questions/zama-4-4.png", imageAlt: "Gastrula cross-section with an arrow pointing to the inner cell layer."
    },
    {
      id: "zama-s4-m05", source: "zama", section: 4, number: "4.5", kind: "main", year: "", page: 8,
      question: "A type of asexual reproduction, where the offspring develops as an outgrowth of the parent",
      options: ["Parthenogenesis", "Fragmentation", "Zygote", "Budding"], answer: "D",
      explanation: "Budding - Development of a new organism as a result of an outgrowth from the parent organism",
      hint: "A new individual grows as a small “bump” on the parent's body.",
      teaching: "Budding is asexual reproduction by an outgrowth of the parent, as seen in yeast and Hydra."
    },
    {
      id: "zama-s4-m06", source: "zama", section: 4, number: "4.6", kind: "main", year: "2024", page: 8,
      question: "A form a reproduction where the female produces an egg, that later develops into an embryo & grows in the absence of fertilization is",
      options: ["Parthenogenesis", "Budding", "Regeneration", "Fragmentation"], answer: "A",
      explanation: "Parthenogenesis is where an egg develops into an embryo in the absence of fertilization",
      hint: "Focus on the words “egg develops without fertilization”.",
      teaching: "Parthenogenesis is development of an unfertilized egg into an embryo, for example in whiptail lizards."
    },
    {
      id: "zama-s4-m07", source: "zama", section: 4, number: "4.7", kind: "main", year: "2023", page: 8,
      question: "All of the following are forms of asexual reproduction except",
      options: ["Budding", "Regeneration", "Conjugation", "Binary Fission"], answer: "C",
      explanation: "Conjugation is a form of sexual reproduction, where one bacterium transfers genetic material to another bacterium through direct contact",
      hint: "Which process involves two bacteria exchanging genetic material?",
      teaching: "Conjugation exchanges DNA between two bacteria, so it is a sexual process. Budding, regeneration and binary fission are asexual."
    },
    {
      id: "zama-s4-m08", source: "zama", section: 4, number: "4.8", kind: "main", year: "2023", page: 9,
      question: "Which of the following organisms is asymmetrical",
      options: ["1", "2", "3", "4"], answer: "A",
      explanation: "The organism in image 1 is a sponge. Sponges are asymmetrical in nature",
      hint: "Look for the organism with no plane of symmetry — the sponge.",
      teaching: "Sponges (image 1) have no symmetry. Jellyfish are radial, while the starfish (adult echinoderm) and pigeon are also radially or bilaterally organised.",
      image: "assets/images/questions/zama-4-8.png", imageAlt: "Four numbered organisms: 1 sponge, 2 jellyfish, 3 pigeon, 4 starfish."
    },
    {
      id: "zama-s4-m09", source: "zama", section: 4, number: "4.9", kind: "main", year: "2023", page: 9,
      question: "The organism in the image expresses which of the following",
      options: ["Asymmetry", "Radial Symmetry", "Bilateral Symmetry", "Cephalization"], answer: "A",
      explanation: "The organism in the image is a sponge, that is asymmetrical in nature",
      hint: "Identify the pictured animal as a sponge, then recall its symmetry.",
      teaching: "The image shows a sponge. Sponges lack any plane of symmetry, so they are asymmetrical.",
      image: "assets/images/questions/zama-4-9.png", imageAlt: "A yellow tube sponge."
    },
    {
      id: "zama-s4-m10", source: "zama", section: 4, number: "4.10", kind: "main", year: "2023", page: 9,
      question: "Which of the following organisms is asymmetrical",
      options: ["Ducks", "Jellyfish", "Earth Worms", "Sponges"], answer: "D",
      explanation: "Sponges are asymmetrical",
      hint: "Which group has no tissues, no organs and no symmetry at all?",
      teaching: "Sponges are asymmetrical. Ducks and earthworms are bilaterally symmetrical, and jellyfish are radially symmetrical."
    },
    {
      id: "zama-s4-m11", source: "zama", section: 4, number: "4.11", kind: "main", year: "2023", page: 9,
      question: "A form of symmetry where identical parts are arranged in a circular fashion around a central axis",
      options: ["Radial", "Asymmetry", "Bilateral", "Cephalization"], answer: "A",
      explanation: "Radial symmetry form of symmetry where identical parts are arranged in a circular fashion around a central axis",
      hint: "Picture body parts radiating from the centre like spokes of a wheel.",
      teaching: "Radial symmetry arranges identical body parts around a central axis, allowing an animal to detect and respond to stimuli from all directions."
    },
    {
      id: "zama-s4-m12", source: "zama", section: 4, number: "4.12", kind: "main", year: "2023", page: 9,
      question: "The advantage seen in organisms that express radial symmetry is an increase in",
      options: ["Movement", "Feeding", "Breathing", "Reproduction"], answer: "A",
      explanation: "The presence of radial symmetry gives living organisms the ability to move in any direction",
      hint: "Organisms with radial symmetry can sense and respond to their surroundings from every side; what body function does that improve?",
      teaching: "Radial symmetry lets an animal move, detect food or danger in any direction around its central axis."
    },
    {
      id: "zama-s4-m13", source: "zama", section: 4, number: "4.13", kind: "main", year: "", page: 10,
      question: "Roundworms possess which of the following characteristics",
      options: ["Acoelomates", "Radial Symmetry", "Coelomate", "Pseudocoelomates"], answer: "D",
      explanation: "Pseudocoelomates have a fluid-filled body cavity separating the gut of the organism from the body wall, but it is not lined by mesoderm, unlike true coelomates",
      hint: "Their body cavity is only partially lined by mesoderm.",
      teaching: "Roundworms (nematodes) are pseudocoelomates: they have a fluid-filled cavity between the gut and body wall that is not fully lined by mesoderm."
    },
    {
      id: "zama-s4-m14", source: "zama", section: 4, number: "4.14", kind: "main", year: "2023", page: 10,
      question: "What characteristic is clearly visible in this crss-section of a roundworm",
      options: ["Coelomate", "Pseudocoelomate", "Acoelomate", "Protostomes"], answer: "B",
      explanation: "Roundworms are pseudocoelomates",
      hint: "The cross-section shows a body cavity that is not completely lined by mesoderm.",
      teaching: "The roundworm cross-section shows a pseudocoelom — a fluid-filled cavity between the gut and the body wall that is not lined by mesoderm on both sides.",
      image: "assets/images/questions/zama-4-14.png", imageAlt: "Cross-section of a roundworm showing concentric body layers around a pseudocoelom."
    },
    {
      id: "zama-s4-m15", source: "zama", section: 4, number: "4.15", kind: "main", year: "2023", page: 10,
      question: "Protostomes differ from deuterostomes that the first opening in the gastrula develops into",
      options: ["Body cavity", "Anus", "Mouth", "Neural Crest"], answer: "C",
      explanation: "In protostomes, the first opening in the gastrula forms the mouth",
      hint: "The name “protostome” means “first mouth”.",
      teaching: "In protostomes the blastopore becomes the mouth; in deuterostomes it becomes the anus."
    },
    {
      id: "zama-s4-m16", source: "zama", section: 4, number: "4.16", kind: "main", year: "2023", page: 10,
      question: "Which of the following organisms lacks a nervous system",
      options: ["Gazelle", "Falcon", "Fish", "Sponge"], answer: "D",
      explanation: "Sponges lack a nervous system",
      hint: "Which animal has no true tissues or organs?",
      teaching: "Sponges have no true tissues, so they lack a nervous system and respond slowly to their environment."
    },
    {
      id: "zama-s4-m17", source: "zama", section: 4, number: "4.17", kind: "main", year: "2023", page: 10,
      question: "Sponges reproduce through all the following methods except",
      options: ["Fragmentation", "Budding", "Gemmulation", "Conjugation"], answer: "D",
      explanation: "Sponges can reproduce both sexually and asexually. Sexually due to most of them being hermaphrodites, & asexually via fragmentation, budding, & gemmulation",
      hint: "Which option is the bacterial method of genetic exchange?",
      teaching: "Sponges reproduce asexually by fragmentation, budding and gemmule formation, and sexually as hermaphrodites. Conjugation is not a sponge method."
    },
    {
      id: "zama-s4-m18", source: "zama", section: 4, number: "4.18", kind: "main", year: "2024", page: 10,
      question: "Sponges are ______ Feeders",
      options: ["Autotrophic", "Parasitic", "Saprotrophic", "Filter"], answer: "D",
      explanation: "Sponges are filter feeders",
      hint: "Water flows through the sponge's pores and food particles are trapped inside.",
      teaching: "Sponges are filter feeders: choanocytes trap food particles from water passing through the body."
    },
    {
      id: "zama-s4-m19", source: "zama", section: 4, number: "4.19", kind: "main", year: "", page: 10,
      question: "Which of the following is not a characteristic of sponges",
      options: ["Filter Feeders", "Asymmetrical", "Lack nervous system", "Express intercellular digestion"], answer: "D",
      explanation: "Sponges express intracellular digestion and not intercellular digestion",
      hint: "Sponges digest food inside individual cells, not in a gut cavity.",
      teaching: "Sponges carry out intracellular digestion within choanocytes and amoebocytes; they do not digest food intercellularly in a body cavity."
    },
    {
      id: "zama-s4-m20", source: "zama", section: 4, number: "4.20", kind: "main", year: "", page: 10,
      question: "Spicules are formed from all of the following except",
      options: ["Silica", "Calcium Carbonate", "Spongin", "Keratin"], answer: "D",
      explanation: "Spicules are formed from silica, spongin, or calcium carbonate. They are not made up of keratin",
      hint: "Which material is a protein found in hair, nails and feathers rather than sponge spicules?",
      teaching: "Sponge spicules are made of silica, spongin (collagen-like protein) or calcium carbonate — not keratin."
    },
    {
      id: "zama-s4-m21", source: "zama", section: 4, number: "4.21", kind: "main", year: "2023", page: 11,
      question: "Which of the following is a shared feature between Hydra & Sponges",
      options: ["Present tissues", "Absent tissues", "Radial Symmetry", "One bodily opening"], answer: "D",
      explanation: "Both sponges & hydra have only one bodily opening",
      hint: "Food enters and wastes leave through the same opening in both animals.",
      teaching: "Both sponges and Hydra have a single body opening that serves for both intake and release; neither has a complete digestive tract."
    },
    {
      id: "zama-s4-m22", source: "zama", section: 4, number: "4.22", kind: "main", year: "2023", page: 11,
      question: "In the image, the arrow is pointing to",
      options: ["Mouth", "Anus", "Mouth & Anus", "Eye"], answer: "C",
      explanation: "As cnidarias have only one bodily opening, this opening acts as both a mouth & anus",
      hint: "Cnidarians have a blind-ended gastrovascular cavity with a single opening.",
      teaching: "The arrow points to the single opening of the Hydra. Food enters and waste leaves through this same opening, so it acts as both mouth and anus.",
      image: "assets/images/questions/zama-4-22.png", imageAlt: "Hydra diagram with an arrow pointing to its single body opening."
    },
    {
      id: "zama-s4-m23", source: "zama", section: 4, number: "4.23", kind: "main", year: "2023", page: 11,
      question: "Which of the following structures is unrelated to cnidarias",
      options: ["Cnidocytes", "Gastrovascular Cavity", "Nematocytes", "Spicules"], answer: "D",
      explanation: "Spicules are needle like structures found in sponges & not cnidarias",
      hint: "Which option is a skeletal element of sponges, not a stinging-cell structure?",
      teaching: "Cnidarians have cnidocytes containing nematocysts and a gastrovascular cavity. Spicules are sponge skeletal structures."
    },
    {
      id: "zama-s4-m24", source: "zama", section: 4, number: "4.24", kind: "main", year: "2023", page: 11,
      question: "Sea anemones are",
      options: ["Sponges", "Echinoderm", "Protists", "Anthozoa"], answer: "D",
      explanation: "Sea anemones belong to the anthozoa group of cnidaria",
      hint: "Recall the class of cnidarians that includes sea anemones and true corals.",
      teaching: "Sea anemones are cnidarians in the class Anthozoa, the group that also includes true corals."
    },
    {
      id: "zama-s4-m25", source: "zama", section: 4, number: "4.25", kind: "main", year: "2023", page: 11,
      question: "In order to help make the bones of the face stronger & better defined, a certain compound is used. This compound is extracted from which of the following",
      options: ["Hydra", "Coral", "Sponges", "Jellyfish"], answer: "B",
      explanation: "Hydroxyapatite is a compound extracted from coral, that is used in strengthening & regeneration of bones in the face, hands, & jaw",
      hint: "Which cnidarian builds hard calcium-carbonate skeletons used in bone grafts?",
      teaching: "Hydroxyapatite is extracted from coral and used to strengthen and regenerate facial, hand and jaw bones."
    },
    {
      id: "zama-s4-m26", source: "zama", section: 4, number: "4.26", kind: "main", year: "2023", page: 12,
      question: "Which of the following is a free-living worm",
      options: ["Cestodes", "Trematodes", "Turbellarians", "None of the above"], answer: "C",
      explanation: "Turbellarians are free-living freshwater flatworms",
      hint: "Which flatworm group includes the free-living Planaria?",
      teaching: "Turbellarians are free-living flatworms (e.g., Planaria). Cestodes and trematodes are parasitic."
    },
    {
      id: "zama-s4-m27", source: "zama", section: 4, number: "4.27", kind: "main", year: "2023", page: 12,
      question: "Which of the following is an example of a flatworm",
      options: ["Ascaris", "Planaria", "Pinworm", "Filarial worm"], answer: "B",
      explanation: "Turbellarians are free-living freshwater flatworms, that include Planaria",
      hint: "Which name belongs to a free-living flatworm rather than a roundworm?",
      teaching: "Planaria is a free-living flatworm (a turbellarian). Ascaris, pinworms and filarial worms are nematodes."
    },
    {
      id: "zama-s4-m28", source: "zama", section: 4, number: "4.28", kind: "main", year: "2023", page: 12,
      question: "Which of the following organisms needs 2 hosts to complete its life cycle",
      options: ["Pinworm", "Schistosoma", "Planaria", "Leaches"], answer: "B",
      explanation: "Schistosoma (Bilharzia) rely on the presence of both human & snail hosts in order to complete their life cycle",
      hint: "Which parasite needs a snail as an intermediate host and a human as its final host?",
      teaching: "Schistosoma (blood fluke) requires both a human and a snail host to complete its life cycle."
    },
    {
      id: "zama-s4-m29", source: "zama", section: 4, number: "4.29", kind: "main", year: "2023", page: 12,
      question: "Some countries are trying to overcome the presence of snails in water in order to prevent the spread of",
      options: ["Elephantiasis", "Sleeping sickness", "Malaria", "Bilharzia"], answer: "D",
      explanation: "Snails can act as hosts for Schistosoma (blood-flukes). So, removing snails means that there would be no host in the water for the blood flukes to use, thus limiting the spread of the Bilharzia",
      hint: "Link the snail host to the blood fluke disease also called schistosomiasis.",
      teaching: "Schistosoma larvae develop in snails before infecting humans. Removing snails breaks the life cycle and limits bilharzia (schistosomiasis)."
    },
    {
      id: "zama-s4-m30", source: "zama", section: 4, number: "4.30", kind: "main", year: "", page: 12,
      question: "Humans develop Schistosomiasis due to",
      options: ["Swimming in contaminated water", "Breathing polluted air", "Consuming contaminated food", "Consuming undercooked food"], answer: "A",
      explanation: "Schistosomiasis infects humans, upon use of water contaminated by larva, such as sewage water / swimming",
      hint: "The infective larvae leave the snail and penetrate human skin in water.",
      teaching: "Schistosoma cercariae released from snails penetrate human skin during contact with contaminated water, so swimming is the route of infection."
    },
    {
      id: "zama-s4-m31", source: "zama", section: 4, number: "4.31", kind: "main", year: "2023", page: 13,
      question: "Fida ate an undercooked piece of beef steak at a restaurant, what worm would you expect her to get infected with",
      options: ["Tapeworms", "Ascaris", "Hookworm", "Schistosoma"], answer: "A",
      explanation: "Tapeworms infect humans upon consumption of raw or undercooked beef",
      hint: "Which parasitic flatworm is transmitted by eating undercooked beef?",
      teaching: "Beef tapeworms (cestodes) are acquired by eating raw or undercooked beef containing their larvae."
    },
    {
      id: "zama-s4-m32", source: "zama", section: 4, number: "4.32", kind: "main", year: "2024", page: 13,
      question: "This image shows a certain worm's larvae that lives in water, & causes",
      options: ["Malaria", "Bilharzia", "Trichinosis", "Trichinella"], answer: "B",
      explanation: "The image shows a blood fluke larva (cercaria), that causes bilharzia",
      hint: "A free-swimming larva released from a snail causes which water-borne disease?",
      teaching: "The image is a cercaria, the swimming larva of a blood fluke (Schistosoma); it causes bilharzia (schistosomiasis).",
      image: "assets/images/questions/zama-4-32.png", imageAlt: "Micrograph of a blood fluke cercaria larva."
    },
    {
      id: "zama-s4-m33", source: "zama", section: 4, number: "4.33", kind: "main", year: "2024", page: 14,
      question: "The characteristic that differentiates roundworms from flatworms is",
      options: ["Lacks a circulatory system", "They are pseudocoelomates", "Can live freely or parasitically", "Reproduces sexually"], answer: "B",
      explanation: "Roundworms are pseudocoelomates, while flatworms are acoelomates",
      hint: "Compare the body cavity: flatworms have none; roundworms have a partially lined one.",
      teaching: "Roundworms have a pseudocoelom while flatworms are acoelomates (no body cavity). That is the key body-plan difference."
    },
    {
      id: "zama-s4-m34", source: "zama", section: 4, number: "4.34", kind: "main", year: "2023", page: 14,
      question: "Waking barefoot on soil in hot areas result in contracting which of the following",
      options: ["Trichinella", "Pinworms", "Filarial Worm", "Hookworms"], answer: "D",
      explanation: "Hookworms cause infection in humans as a result of walking barefoot on contaminated soil",
      hint: "Which worm's larvae penetrate the skin of bare feet from contaminated soil?",
      teaching: "Hookworm larvae in warm, contaminated soil penetrate bare skin, so walking barefoot is the route of infection."
    },
    {
      id: "zama-s4-m35", source: "zama", section: 4, number: "4.35", kind: "main", year: "2023", page: 14,
      question: "A child was running around bare foot on worm infested soil. He later developed an infection. What type of worm would have most likely caused this infection",
      options: ["Ascaris", "Hookworms", "Trichinella", "Pinworms"], answer: "B",
      explanation: "Hookworms causes infection in humans as a result of walking barefoot on contaminated soil",
      hint: "The clue is “bare foot on worm-infested soil”.",
      teaching: "Hookworms infect humans when their larvae penetrate bare skin from contaminated soil."
    },
    {
      id: "zama-s4-m36", source: "zama", section: 4, number: "4.36", kind: "main", year: "2023", page: 14,
      question: "How are humans infected with Ascaris",
      options: ["Waking barefoot on worm infested soil", "Swimming in contaminated water", "Drinking contaminated water", "Consuming unwashed vegetables"], answer: "D",
      explanation: "Ascarides gain access to the human body via ingestion of vegetables that have not been carefully washed",
      hint: "Ascaris eggs are swallowed; which route involves food grown in contaminated soil?",
      teaching: "Ascaris eggs enter the mouth through unwashed vegetables grown in contaminated soil or handled with contaminated hands."
    },
    {
      id: "zama-s4-m37", source: "zama", section: 4, number: "4.37", kind: "main", year: "2023", page: 14,
      question: "Which of the following organisms has a mosquito host",
      options: ["Filarial Worms", "Trichinella", "Pinworms", "Ascaris"], answer: "A",
      explanation: "Filarial Worms reside within mosquitoes (host)",
      hint: "Which worm lives in the mosquito and is transmitted by its bite?",
      teaching: "Filarial worms use mosquitoes as a host/vector; their larvae enter humans during a mosquito bite and block lymphatic vessels."
    },
    {
      id: "zama-s4-m38", source: "zama", section: 4, number: "4.38", kind: "main", year: "2023", page: 14,
      question: "The image below represents which of the following",
      options: ["Rotifers", "Roundworms", "Flatworms", "Tapeworms"], answer: "A",
      explanation: "This image shows a Rotifer",
      hint: "Identify the microscopic animal with a ciliated wheel-like crown.",
      teaching: "The pictured organism is a rotifer (wheel animal), characterised by a ciliated crown used for feeding and locomotion.",
      image: "assets/images/questions/zama-4-38.png", imageAlt: "Micrograph of a rotifer."
    },
    {
      id: "zama-s4-m39", source: "zama", section: 4, number: "4.39", kind: "main", year: "", page: 14,
      question: "Elephantiasis is caused by which of the following",
      options: ["Ascaris", "Trichinella", "Filarial Worms", "Pinworms"], answer: "C",
      explanation: "Filarial Worms cause Elephantiasis",
      hint: "Which worm blocks the lymphatic system and causes massive swelling?",
      teaching: "Adult filarial worms live in the lymphatic system, causing elephantiasis."
    },
    {
      id: "zama-s4-m40", source: "zama", section: 4, number: "4.40", kind: "main", year: "", page: 15,
      question: "Which of the following is an organism that has a radula, membrane covering its internal organs, & a muscular foot",
      options: ["Crab", "Snail", "Sponge", "Earthworm"], answer: "B",
      explanation: "Snails are molluscs, that possess both a radula and a mantle which is a membrane that covers the organism's internal organs",
      hint: "Radula, mantle and muscular foot are the three hallmarks of which phylum?",
      teaching: "Molluscs such as snails have a muscular foot, a mantle covering the internal organs, and a radula for feeding."
    },
    {
      id: "zama-s4-m41", source: "zama", section: 4, number: "4.41", kind: "main", year: "2023", page: 15,
      question: "The mantle plays which of the following roles with regards to bivalves",
      options: ["Shell formation", "Transporting nutrients", "Waste Removal", "Movement"], answer: "A",
      explanation: "The mantle secretes calcium carbonate, that is responsible for the production of the shell",
      hint: "The mantle secretes calcium carbonate; what hard structure does that build?",
      teaching: "The mantle's outer layer secretes calcium carbonate, forming the bivalve's shell."
    },
    {
      id: "zama-s4-m42", source: "zama", section: 4, number: "4.42", kind: "main", year: "2023", page: 15,
      question: "In squids, water is expelled from the cavity via a tube-like structure called the",
      options: ["Siphon", "Gizzard", "Crop", "Clitellum"], answer: "A",
      explanation: "In squids, water is taken into the mantle cavity (double layered structure), & when the mantle contracts, it forces water through a tube-like structure called the siphon (jet propulsion)",
      hint: "Jet propulsion in a squid works by forcing water out through which funnel-like tube?",
      teaching: "A squid fills its mantle cavity with water and contracts the mantle to shoot water out through the siphon, producing jet propulsion."
    },
    {
      id: "zama-s4-m43", source: "zama", section: 4, number: "4.43", kind: "main", year: "2023", page: 15,
      question: "The number of oysters is decreasing due to which of the following",
      options: ["Not enough food for survival", "Decreased reproduction rate", "Water pollution", "They are eaten by starfish"], answer: "D",
      explanation: "The number of oysters is decreasing due to them being eaten by starfish",
      hint: "Remember the predator-prey note: sea stars feed on oysters.",
      teaching: "Sea stars (starfish) prey on oysters, reducing oyster numbers."
    },
    {
      id: "zama-s4-m44", source: "zama", section: 4, number: "4.44", kind: "main", year: "", page: 15,
      question: "Which of the following molluscs belongs to the bivalve class",
      options: ["Oyster", "Octopus", "Squid", "Snail"], answer: "A",
      explanation: "Oysters & Mussels belong to the bivalve group of molluscs",
      hint: "Bivalves have two shells that can open and close.",
      teaching: "Oysters and mussels are bivalves — molluscs with two hinged shell valves."
    },
    {
      id: "zama-s4-m45", source: "zama", section: 4, number: "4.45", kind: "main", year: "2023", page: 15,
      question: "What happens when the population of oysters in the ocean decreases",
      options: ["Accumulation of toxic substances in fish", "Ocean water becomes clear", "Increase in CO2 concentration in ocean water", "Rapid growth & reproduction of algae"], answer: "D",
      explanation: "Oysters are responsible for preventing the growth of algae throughout the ocean. If the population of oysters were to decrease, this means that the population of algae is going to start reproducing & growing, thus increasing in number",
      hint: "Oysters filter algae from the water; what happens to algae if the oysters disappear?",
      teaching: "Oysters help control algae by filter-feeding on them. Fewer oysters allow algae populations to grow rapidly."
    },
    {
      id: "zama-s4-m46", source: "zama", section: 4, number: "4.46", kind: "main", year: "2023", page: 16,
      question: "The worm that converts organic debris in the ocean to carbon dioxide (CO2) belongs to which of the following groups",
      options: ["Roundworm", "Plankton", "Polychaeta", "Flatworms"], answer: "C",
      explanation: "Polychaeta aid the process of converting organic debris in the ocean into carbon dioxide, which is then utilized by plankton (marine plant) for photosynthesis",
      hint: "Which marine segmented worm group recycles organic debris on the ocean floor?",
      teaching: "Polychaetes (bristle worms) break down organic debris in the ocean and release CO2, which plankton use for photosynthesis."
    },
    {
      id: "zama-s4-m47", source: "zama", section: 4, number: "4.47", kind: "main", year: "2023", page: 16,
      question: "Which of the following worms is found in fresh water, & used in improve blood flow in patients after surgery",
      options: ["Hirudinea", "Oligochaeta", "flatworms", "Polychaeta"], answer: "A",
      explanation: "Hirudinea (Leeches) are found in freshwater, and also used to improve blood flow in patients after surgery",
      hint: "These freshwater annelids attach to skin and were once used in medicine.",
      teaching: "Hirudinea includes leeches, which live in freshwater and are used medically to restore blood flow after some surgeries."
    },
    {
      id: "zama-s4-m48", source: "zama", section: 4, number: "4.48", kind: "main", year: "", page: 16,
      question: "Which of the following is considered a segmented worm",
      options: ["Planaria", "Ascaris", "Flatworms", "Bristle Worm"], answer: "D",
      explanation: "Bristle worms belong to the polychaeta group of segmented worms",
      hint: "Which option belongs to annelids, the segmented worms?",
      teaching: "Bristle worms are polychaete annelids. Planaria is a flatworm and Ascaris is a roundworm."
    },
    {
      id: "zama-s4-m49", source: "zama", section: 4, number: "4.49", kind: "main", year: "", page: 16,
      question: "Earthworms belong to which of the following groups of segmented worms",
      options: ["Polychaeta", "Oligochaeta", "Myriapods", "Hirudinea"], answer: "B",
      explanation: "Oligochaeta are annelids, that include earthworms",
      hint: "Which annelid group is mainly terrestrial and has relatively few bristles?",
      teaching: "Earthworms are oligochaetes (class Oligochaeta), terrestrial annelids that aerate soil."
    },
    {
      id: "zama-s4-m50", source: "zama", section: 4, number: "4.50", kind: "main", year: "", page: 16,
      question: "While dissecting an organism, it was seen to have a segmented body, a crop, a gizzard, & a clitellum. This organism is most likely a/an",
      options: ["Annelid", "Ringworm", "Flatworm", "Mollusc"], answer: "A",
      explanation: "Annelids are organisms that have a segmented body, a crop, a gizzard, a clitellum, & seta",
      hint: "Crop, gizzard and clitellum are earthworm structures; what phylum is that?",
      teaching: "A segmented body with a crop, gizzard and clitellum identifies an annelid (segmented worm)."
    },
    {
      id: "zama-s4-m51", source: "zama", section: 4, number: "4.51", kind: "main", year: "2023", page: 18,
      question: "Which of the following is a shared feature between arthropods & annelids",
      options: ["Gills", "Trachea Tubes", "Segmented body", "Malpighian Tubules"], answer: "C",
      explanation: "Both arthropods & annelids have segmented bodies",
      hint: "Think of the body plan both earthworms and insects have.",
      teaching: "Both annelids and arthropods have segmented bodies. Gills, tracheae and Malpighian tubules are not shared by both groups."
    },
    {
      id: "zama-s4-m52", source: "zama", section: 4, number: "4.52", kind: "main", year: "2023", page: 18,
      question: "A student found a living organism in a park. Upon inspection, the organism had a pair of antennae. Which group does this organism belong to",
      options: ["Echinoderms", "Molluscs", "Annelids", "Arthropods"], answer: "D",
      explanation: "Arthropods have many appendages growing from their bodies, such as the antennae, legs, & wings",
      hint: "Antennae are jointed appendages; which phylum is named for its jointed appendages?",
      teaching: "Antennae are paired, jointed appendages characteristic of arthropods (insects, crustaceans and myriapods)."
    },
    {
      id: "zama-s4-m53", source: "zama", section: 4, number: "4.53", kind: "main", year: "2023", page: 18,
      question: "In scorpions, molting helps with",
      options: ["Supports the body", "Minimize water loss", "Protect internal organs", "Growth"], answer: "D",
      explanation: "Molting is the shedding of the hard exoskeleton, providing space for the organism to grow larger",
      hint: "Why must an arthropod shed its hard exoskeleton periodically?",
      teaching: "The exoskeleton cannot stretch, so arthropods molt (shed it) to grow larger before the new exoskeleton hardens."
    },
    {
      id: "zama-s4-m54", source: "zama", section: 4, number: "4.54", kind: "main", year: "2023", page: 18,
      question: "When examining the respiratory organs of beetles under a stereo microscope, we expect to see",
      options: ["Gills", "Book Lungs", "Trachea Tubes", "Malpighian Tubes"], answer: "C",
      explanation: "The respiratory organ in beetles is a trachea tube",
      hint: "Beetles are insects; which air-tube system delivers oxygen directly to insect tissues?",
      teaching: "Insects such as beetles breathe through a network of tracheal tubes. Gills are for crustaceans, book lungs for spiders, and Malpighian tubules are excretory."
    },
    {
      id: "zama-s4-m55", source: "zama", section: 4, number: "4.55", kind: "main", year: "2023", page: 18,
      question: "Ahmad was dissecting a spider. Within this spider, respiratory organs were found. The respiratory organs are most likely going to be",
      options: ["Gills", "Book Lung", "Lungs", "Trachea Tubes"], answer: "B",
      explanation: "Spiders have book lungs, that are made up of a series of thin plates that are highly vascular and are arranged in relation to each other like the pages of a book",
      hint: "The name of this organ comes from its stacked, page-like plates.",
      teaching: "Spiders breathe with book lungs — stacked, blood-filled plates that look like the pages of a book."
    },
    {
      id: "zama-s4-m56", source: "zama", section: 4, number: "4.56", kind: "main", year: "2023", page: 18,
      question: "This image shows a bee. The excretory organs in bees are",
      options: ["Nephridium", "Nephron", "Malpighian Tubules", "Flame Cells"], answer: "C",
      explanation: "Bees are arthropods, malpighian tubules are their excretory organs",
      hint: "Which excretory tubules are characteristic of insects and other arthropods?",
      teaching: "Bees are insects, and insects excrete nitrogenous wastes and regulate ions using Malpighian tubules.",
      image: "assets/images/questions/zama-4-56.png", imageAlt: "Photograph of a bee."
    },
    {
      id: "zama-s4-m57", source: "zama", section: 4, number: "4.57", kind: "main", year: "2023", page: 18,
      question: "What is the main osmoregulatory & excretory organ found in arthropods",
      options: ["Nephridium", "Malpighian tubules", "Nephrons", "Flame Cells"], answer: "B",
      explanation: "Malpighian tubules, are the main osmoregulatory and excretory organs in arthropods",
      hint: "Same organ as in the previous bee question — the tubules that empty into the gut.",
      teaching: "Malpighian tubules are the main excretory and osmoregulatory organs of most arthropods, emptying wastes into the digestive tract."
    },
    {
      id: "zama-s4-m58", source: "zama", section: 4, number: "4.58", kind: "main", year: "2023", page: 19,
      question: "Shrimps breathe through",
      options: ["Gills", "Trachea Tubes", "Book Lungs", "Skin"], answer: "A",
      explanation: "Shrimps are aquatic arthropods & belong to the crustacean group",
      hint: "Shrimps are aquatic crustaceans; which respiratory organ works in water?",
      teaching: "Shrimps are crustaceans and breathe with gills, unlike insects (tracheae) and spiders (book lungs)."
    },
    {
      id: "zama-s4-m59", source: "zama", section: 4, number: "4.59", kind: "main", year: "2023", page: 19,
      question: "The organism in the image belongs to which of the following groups",
      options: ["Crustaceans", "Insects", "Arachnids", "Myriapods"], answer: "A",
      explanation: "This is an image of a shrimp, that belongs to the crustacean group of arthropods",
      hint: "Identify the pictured animal as a shrimp and recall its arthropod subgroup.",
      teaching: "The picture shows a shrimp, an aquatic arthropod with two pairs of antennae and gills — a crustacean.",
      image: "assets/images/questions/zama-4-59.png", imageAlt: "Line drawing of a shrimp."
    },
    {
      id: "zama-s4-m60", source: "zama", section: 4, number: "4.60", kind: "main", year: "2023", page: 19,
      question: "Which of the following does not have a pair of antennae",
      options: ["Spider", "Astacoidea", "Cockroach", "Crab"], answer: "A",
      explanation: "Spiders do not have antennae, they have 4 pairs of legs, & a pair of mouthparts",
      hint: "Which arthropod group is defined partly by having no antennae?",
      teaching: "Arachnids such as spiders lack antennae. Crustaceans (Astacoidea, crab) have two pairs, and insects (cockroach) have one pair."
    },
    {
      id: "zama-s4-m61", source: "zama", section: 4, number: "4.61", kind: "main", year: "", page: 19,
      question: "What is the function of Spinnerets in spiders",
      options: ["Removing waste products", "Protection", "Production of Silk", "Part of their circulatory system"], answer: "C",
      explanation: "Spiders have a Spinneret, which produces silk from a liquid protein, that is secreted from the specialized glands",
      hint: "What do spiders use to build webs and egg sacs?",
      teaching: "Spinnerets are abdominal appendages that extrude silk, a liquid protein that hardens into fibres."
    },
    {
      id: "zama-s4-m62", source: "zama", section: 4, number: "4.62", kind: "main", year: "", page: 19,
      question: "Which of the following is not a characteristic of insects",
      options: ["Compound Eyes", "Spinnerets", "Antennae", "Wings"], answer: "B",
      explanation: "Spinnerets are found in spiders and not insects",
      hint: "Which structure belongs to spiders and makes silk?",
      teaching: "Spinnerets are spider structures for silk production. Insects may have compound eyes, antennae and wings, but not spinnerets."
    },
    {
      id: "zama-s4-m63", source: "zama", section: 4, number: "4.63", kind: "main", year: "2023", page: 19,
      question: "Which of the following organisms is scientifically classified as an insect",
      options: ["1", "2", "3", "4"], answer: "C",
      explanation: "Organism number 3 is a beetle, which is classified as an insect",
      hint: "Insects have three body regions, six legs and antennae; find the beetle in the figure.",
      teaching: "Organism 3 is a beetle. It has the insect body plan (head, thorax, abdomen; three pairs of legs; antennae).",
      image: "assets/images/questions/zama-4-63.png", imageAlt: "Four arthropods numbered 1 to 4; number 3 is a beetle."
    },
    {
      id: "zama-s4-m64", source: "zama", section: 4, number: "4.64", kind: "main", year: "2023", page: 19,
      question: "Mosquitoes belong to which of the following groups of organisms",
      options: ["Crustaceans", "Arachnids", "Insects", "Molluscs"], answer: "C",
      explanation: "Mosquitoes are classified as insects",
      hint: "Mosquitoes have three body sections, six legs and piercing-sucking mouthparts.",
      teaching: "Mosquitoes are insects (class Insecta), with three body sections, three pairs of legs and piercing-sucking mouthparts."
    },
    {
      id: "zama-s4-m65", source: "zama", section: 4, number: "4.65", kind: "main", year: "", page: 19,
      question: "All of the following organisms are classified as insects, except",
      options: ["Scorpion", "Bees", "Beetles", "Locust"], answer: "A",
      explanation: "Scorpions are arachnids & not insects",
      hint: "Which choice has eight legs and no antennae?",
      teaching: "Scorpions are arachnids (eight legs, no antennae), whereas bees, beetles and locusts are insects."
    },
    {
      id: "zama-s4-m66", source: "zama", section: 4, number: "4.66", kind: "main", year: "2023", page: 19,
      question: "The image represents a mouth part of an insect, its function is to",
      options: ["Sucking up fluids", "Cutting & Tearing", "Penetration & sucking", "None of the above"], answer: "A",
      explanation: "This image represents a siphoning mouthpart, that sucks up fluids",
      hint: "The tube is coiled like a straw; which feeding method matches?",
      teaching: "This is a siphoning mouthpart, like a butterfly's proboscis: it uncoils to suck up nectar and other fluids.",
      image: "assets/images/questions/zama-4-66.png", imageAlt: "Insect head with a long coiled siphoning mouthpart."
    },
    {
      id: "zama-s4-m67", source: "zama", section: 4, number: "4.67", kind: "main", year: "2023", page: 19,
      question: "The image represents a mouth part of an insect, its function is to",
      options: ["Sucking up fluids", "Cutting & Tearing", "Penetration & sucking", "Licks sources of food"], answer: "D",
      explanation: "This image represents a sponging mouthpart, that licks its sources of food",
      hint: "The mouthpart ends in a soft, sponge-like pad, like that of a house fly.",
      teaching: "This is a sponging (labellum) mouthpart, used by flies to lap up liquid food.",
      image: "assets/images/questions/zama-4-67.png", imageAlt: "Insect head with a sponging mouthpart."
    },
    {
      id: "zama-s4-m68", source: "zama", section: 4, number: "4.68", kind: "main", year: "2023", page: 19,
      question: "In insects, which of the following stages of metamorphosis is inside a cocoon & does not need food",
      options: ["Egg", "Larva", "Pupa", "Nymph"], answer: "C",
      explanation: "In complete metamorphosis, the pupa is the stage where the insect is found inside a cocoon & is inactive (does not feed)",
      hint: "Which complete-metamorphosis stage is a non-feeding resting stage inside a cocoon?",
      teaching: "The pupa is the resting, non-feeding stage of complete metamorphosis during which the larva is remodelled into an adult."
    },
    {
      id: "zama-s4-m69", source: "zama", section: 4, number: "4.69", kind: "main", year: "", page: 20,
      question: "Echinoderms are exclusively ______ animals",
      options: ["Land", "Marine", "Air", "Mud"], answer: "B",
      explanation: "Echinoderms are exclusively marine animals",
      hint: "Where do sea stars, sea urchins and sea cucumbers all live?",
      teaching: "All echinoderms are marine — they live only in salt-water seas and oceans."
    },
    {
      id: "zama-s4-m70", source: "zama", section: 4, number: "4.70", kind: "main", year: "", page: 20,
      question: "Echinoderms live in",
      options: ["Ponds", "Lakes", "Seas", "Rivers"], answer: "C",
      explanation: "Echinoderms are exclusively marine animals that live in the sea",
      hint: "Same fact as above: they are exclusively marine.",
      teaching: "Echinoderms are found only in seas (marine environments), not in freshwater ponds, lakes or rivers."
    },
    {
      id: "zama-s4-m71", source: "zama", section: 4, number: "4.71", kind: "main", year: "", page: 20,
      question: "Studies have proved that the first evidence of life was seen in seas based on",
      options: ["Hookworm Fossils", "Insect Fossils", "Myriapod Fossils", "Echinoderm Fossils"], answer: "D",
      explanation: "Studies proved the first evidence of life was found within the sea as seen with regards to echinoderm fossils",
      hint: "Which exclusively marine group does the source cite for early fossil evidence?",
      teaching: "The source states that early evidence of life in the seas is seen in echinoderm fossils."
    },
    {
      id: "zama-s4-m72", source: "zama", section: 4, number: "4.72", kind: "main", year: "2023", page: 20,
      question: "A group of students were asked to collect samples of echinoderms. Which of the following areas are they going to obtain their samples from",
      options: ["Ponds", "Rivers", "Seas", "Lakes"], answer: "C",
      explanation: "Echinoderms are found in the sea",
      hint: "Where would you collect sea stars and sea urchins?",
      teaching: "Echinoderms are marine, so samples must be collected from seas."
    },
    {
      id: "zama-s4-m73", source: "zama", section: 4, number: "4.73", kind: "main", year: "2024", page: 20,
      question: "When you cut up a sea star into fragments, it",
      options: ["Dies", "Dries up", "Decomposes", "Regenerates"], answer: "D",
      explanation: "Sea Stars will regenerate when cut",
      hint: "Sea stars can regrow lost arms or even a whole body from a fragment.",
      teaching: "Sea stars reproduce asexually by regeneration: a cut fragment containing enough central disc tissue can regrow into a complete animal."
    },
    {
      id: "zama-s4-m74", source: "zama", section: 4, number: "4.74", kind: "main", year: "2024", page: 20,
      question: "Which of the following helps protect echinoderms",
      options: ["Madreporite", "Water Vascular System", "Pedicellariae", "Endoskeleton"], answer: "D",
      explanation: "The endoskeleton is made up of interlocking calcium carbonate plates and spines (mostly for support, and protection)",
      hint: "Which structure is made of calcium-carbonate plates and spines for support and defence?",
      teaching: "The echinoderm endoskeleton consists of interlocking calcium-carbonate plates and spines that support and protect the body."
    },
    {
      id: "zama-s4-m75", source: "zama", section: 4, number: "4.75", kind: "main", year: "", page: 21,
      question: "After dissecting an organism, Saad found a respiratory organ that looked like a tree. What is this organism",
      options: ["Sea Urchin", "Sea Cucumber", "Sea Star", "Sponge"], answer: "B",
      explanation: "Out of these organisms a respiratory tree is seen in sea cucumbers",
      hint: "Which echinoderm uses branched respiratory trees for gas exchange?",
      teaching: "Sea cucumbers (Holothuroidea) have branched respiratory trees opening into the cloaca, used for gas exchange."
    },
    {
      id: "zama-s4-m76", source: "zama", section: 4, number: "4.76", kind: "main", year: "2024", page: 21,
      question: "Which of the following possesses Aristotle's Lantern",
      options: ["Sea Urchins", "Sea Cucumber", "Sea Star", "Sponge"], answer: "A",
      explanation: "Sea Urchins possess Aristotle's Lantern",
      hint: "Which echinoderm has a five-toothed chewing apparatus on its underside?",
      teaching: "Sea urchins have Aristotle's lantern, a complex five-part chewing apparatus around the mouth."
    },
    {
      id: "zama-s4-m77", source: "zama", section: 4, number: "4.77", kind: "main", year: "2023", page: 21,
      question: "The population of Kelp is decreasing as a result of",
      options: ["Crabs & Shellfish", "Increase in otter population & a decrease in that of sea urchins", "Fish & Snakes", "Increase in sea urchin population & a decrease in that of otters"], answer: "D",
      explanation: "Sea Urchins feed on Kelp, & Otter's feed on Sea Urchins. So the population of kelp is going to decrease as the population of sea urchins increases",
      hint: "Follow the food chain: kelp → sea urchin → otter. Which combination removes predation on urchins?",
      teaching: "Sea urchins eat kelp and otters eat sea urchins. More urchins and fewer otters means heavy grazing and kelp decline."
    },
    /* ---------- Try It? ---------- */
    {
      id: "zama-s4-t01", source: "zama", section: 4, number: "4.1", kind: "try", year: "", page: 8,
      question: "Whiptail lizards produce eggs that can develop and grow in the absence of fertilization, this feature is called",
      options: ["Fragmentation", "Parthenogenesis", "Regeneration", "Budding"], answer: "B",
      explanation: "", hint: "Development of an unfertilized egg is parthenogenesis.", teaching: "Parthenogenesis is reproduction in which an egg develops without being fertilized."
    },
    {
      id: "zama-s4-t02", source: "zama", section: 4, number: "4.2", kind: "try", year: "", page: 8,
      question: "What is the product of fusion of the male & female gametes",
      options: ["Ovum", "Gastrula", "Zygote", "Blastula"], answer: "C",
      explanation: "", hint: "Sperm + egg fuse to form the first cell of the new individual.", teaching: "Fusion of sperm and ovum produces a zygote."
    },
    {
      id: "zama-s4-t03", source: "zama", section: 4, number: "4.3", kind: "try", year: "", page: 8,
      question: "A spherical layer of cells, surrounding a fluid filled cavity is called",
      options: ["Gastrula", "Zygote", "Sperm", "Blastula"], answer: "D",
      explanation: "", hint: "It is the hollow ball stage that precedes the gastrula.", teaching: "The blastula is a hollow ball of cells surrounding a fluid-filled cavity."
    },
    {
      id: "zama-s4-t04", source: "zama", section: 4, number: "4.4", kind: "try", year: "", page: 10,
      question: "Which of the following is an example of an acoelomate",
      options: ["Flatworms", "Molluscs", "Rotifers", "Roundworms"], answer: "A",
      explanation: "", hint: "Acoelomate means “no body cavity”.", teaching: "Flatworms are acoelomates: the space between the body wall and gut is filled with tissue, with no fluid-filled coelom."
    },
    {
      id: "zama-s4-t05", source: "zama", section: 4, number: "4.5", kind: "try", year: "", page: 10,
      question: "Which of the following organisms expresses bilateral symmetry",
      options: ["Sponges", "Starfish", "Hummingbirds", "Jellyfish"], answer: "C",
      explanation: "", hint: "Which animal has a head and tail end and can be split into mirror halves along one plane?", teaching: "Hummingbirds are bilaterally symmetrical. Sponges are asymmetrical; adult starfish and jellyfish have radial symmetry."
    },
    {
      id: "zama-s4-t06", source: "zama", section: 4, number: "4.6", kind: "try", year: "", page: 11,
      question: "All the following are true regarding sponges except",
      options: ["Absent tissues & organs", "Most sponges are hermaphrodites", "All sponges reproduce asexually", "Spicules provide structural support"], answer: "C",
      explanation: "", hint: "Sponges can also reproduce sexually, so which absolute statement is false?", teaching: "Sponges reproduce both sexually and asexually, so “all sponges reproduce asexually” is false."
    },
    {
      id: "zama-s4-t07", source: "zama", section: 4, number: "4.7", kind: "try", year: "", page: 11,
      question: "Which of the following cells produce spicules",
      options: ["Sclerocytes", "Lymphocytes", "Enterocytes", "Phagocytes"], answer: "A",
      explanation: "", hint: "The name of the cell comes from “sclera”, meaning hard.", teaching: "Sclerocytes are the sponge cells that secrete spicules."
    },
    {
      id: "zama-s4-t08", source: "zama", section: 4, number: "4.8", kind: "try", year: "", page: 11,
      question: "What type of symmetry is seen in cnidarians",
      options: ["Asymmetry", "Radial Symmetry", "Bilateral Symmetry", "None of the above"], answer: "B",
      explanation: "", hint: "Hydra and jellyfish can be divided into similar halves along many planes through a central axis.", teaching: "Cnidarians have radial symmetry, with body parts arranged around a central axis."
    },
    {
      id: "zama-s4-t09", source: "zama", section: 4, number: "4.9", kind: "try", year: "", page: 13,
      question: "Flatworms have what type of body cavity",
      options: ["Coelomate", "Acoelomate", "Pseudocoelomate", "None of the above"], answer: "B",
      explanation: "", hint: "Flatworms have no fluid-filled body cavity.", teaching: "Flatworms are acoelomates; they have no coelom, and their organs are embedded in solid tissue."
    },
    {
      id: "zama-s4-t10", source: "zama", section: 4, number: "4.10", kind: "try", year: "", page: 13,
      question: "Flatworms express which of the following",
      options: ["Asymmetry", "Radial Symmetry", "Bilateral Symmetry", "None of the above"], answer: "C",
      explanation: "", hint: "Flatworms have distinct head and tail ends and a left and right side.", teaching: "Flatworms have bilateral symmetry, with matching left and right sides and cephalisation."
    },
    {
      id: "zama-s4-t11", source: "zama", section: 4, number: "4.11", kind: "try", year: "", page: 14,
      question: "Where do Filarial Worms reside in humans",
      options: ["Gastrointestinal Tract", "Lymphatic System", "Nervous System", "Muscular System"], answer: "B",
      explanation: "", hint: "Their blockage causes elephantiasis, so which system do they live in?", teaching: "Adult filarial worms live in the human lymphatic system and block lymph flow, causing elephantiasis."
    },
    {
      id: "zama-s4-t12", source: "zama", section: 4, number: "4.12", kind: "try", year: "", page: 15,
      question: "All the following are characteristics of molluscs except",
      options: ["Mantle", "Radula", "Pseudocoelomate", "Muscular Foot"], answer: "C",
      explanation: "", hint: "Molluscs have a true coelom, not a pseudocoelom.", teaching: "Molluscs have a mantle, radula and muscular foot, and they are coelomates rather than pseudocoelomates."
    },
    {
      id: "zama-s4-t13", source: "zama", section: 4, number: "4.13", kind: "try", year: "", page: 15,
      question: "The most intelligent invertebrate is",
      options: ["Mussels", "Oyster", "Snail", "Octopus"], answer: "D",
      explanation: "", hint: "Which cephalopod is famous for problem-solving and learning?", teaching: "The octopus, a cephalopod mollusc, is widely regarded as the most intelligent invertebrate."
    },
    {
      id: "zama-s4-t14", source: "zama", section: 4, number: "4.14", kind: "try", year: "", page: 15,
      question: "In molluscs, which of the following is responsible for rasping food",
      options: ["Mantle", "Radula", "Siphon", "Muscular Foot"], answer: "B",
      explanation: "", hint: "It is the tongue-like, toothed feeding organ of molluscs.", teaching: "The radula is a rasping, tongue-like organ with teeth used to scrape or cut food."
    },
    {
      id: "zama-s4-t15", source: "zama", section: 4, number: "4.15", kind: "try", year: "", page: 16,
      question: "Leeches belong to which of the following groups of annelids",
      options: ["Oligochaeta", "Polychaeta", "Hirudinea", "None of the above"], answer: "C",
      explanation: "", hint: "Which annelid class includes leeches and has suckers?", teaching: "Leeches belong to Hirudinea, the annelid class with suckers and no bristles."
    },
    {
      id: "zama-s4-t16", source: "zama", section: 4, number: "4.16", kind: "try", year: "", page: 19,
      question: "Which of the following resembles incomplete metamorphosis",
      options: ["Nymph → Adult → Egg", "Egg → Nymph → Adult", "Adult → Nymph → Egg", "Egg → Adult → Nymph"], answer: "B",
      explanation: "", hint: "Incomplete metamorphosis has three stages: egg, nymph, adult.", teaching: "Incomplete metamorphosis proceeds egg → nymph → adult, without a pupal stage."
    },
    {
      id: "zama-s4-t17", source: "zama", section: 4, number: "4.17", kind: "try", year: "", page: 19,
      question: "Which of the following organisms has a chewing mouth part",
      options: ["Moth", "House Fly", "Butterfly", "Locust"], answer: "D",
      explanation: "", hint: "Moths and butterflies siphon; flies sponge. Which insect has strong mandibles for chewing plants?", teaching: "Locusts have chewing (mandibulate) mouthparts. Moths and butterflies siphon, and house flies sponge."
    },
    {
      id: "zama-s4-t18", source: "zama", section: 4, number: "4.18", kind: "try", year: "", page: 19,
      question: "How many pairs of appendages are seen in arachnids",
      options: ["2", "4", "6", "8"], answer: "C",
      explanation: "", hint: "Count chelicerae, pedipalps and four pairs of walking legs.", teaching: "Arachnids have six pairs of appendages: one pair of chelicerae, one pair of pedipalps, and four pairs of walking legs."
    },
    {
      id: "zama-s4-t19", source: "zama", section: 4, number: "4.19", kind: "try", year: "", page: 21,
      question: "The endoskeleton in echinoderms is made up of",
      options: ["Calcium Chloride", "Calcium Sulfate", "Calcium Bromate", "Calcium Carbonate"], answer: "D",
      explanation: "", hint: "The same mineral that makes up coral skeletons and limestone.", teaching: "Echinoderm endoskeletons are built from calcium carbonate plates, often bearing spines."
    }
  ];
  window.BIO_QUESTIONS = (window.BIO_QUESTIONS || []).concat(q);
})();
