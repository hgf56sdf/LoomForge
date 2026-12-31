/* Abdulkareem — Section 4 question bank (pp. 6–11; answer key p. 12). Transcribed verbatim. */
(function () {
  const q = [
    {
      id: "abd-s4-q01", source: "abdulkareem", section: 4, number: "1", printedLabel: "01/4", page: 6,
      question: "First stage after fertilization in plants and animals is",
      options: ["Egg", "Yolk sac", "Embryo", "Zygote"], answer: "D",
      explanation: "", hint: "What single cell is formed immediately when sperm and egg fuse?", teaching: "Fertilization produces a zygote, the first diploid cell of the new organism; it then divides to form an embryo."
    },
    {
      id: "abd-s4-q02", source: "abdulkareem", section: 4, number: "2", printedLabel: "02/0", page: 6, flags: ["The printed label on the page reads 02/0; it is the second question of the bank."],
      question: "A development stage with two cell layer sac with an opening at one end is",
      options: ["Blastula", "Gastrula", "Zygote", "oocyte"], answer: "B",
      explanation: "", hint: "This stage follows the hollow blastula and has an opening called the blastopore.", teaching: "The gastrula is a two-layered sac (ectoderm and endoderm) with an opening at one end, formed by inward movement of cells from the blastula."
    },
    {
      id: "abd-s4-q03", source: "abdulkareem", section: 4, number: "3", printedLabel: "03/4", page: 6,
      question: "Asexual reproduction where an offspring develops as a growth on the body of the parent is...",
      options: ["Budding", "parthenogenesis", "Regeneration", "Fragmentation"], answer: "A",
      explanation: "", hint: "A new individual grows out from the parent's body, like a small bud.", teaching: "Budding is asexual reproduction in which an offspring develops as an outgrowth of the parent, as in Hydra and yeast."
    },
    {
      id: "abd-s4-q04", source: "abdulkareem", section: 4, number: "4", printedLabel: "04/4", page: 6,
      question: "A female produces eggs that develop without being fertilized is...",
      options: ["Budding", "parthenogenesis", "Regeneration", "Fragmentation"], answer: "B",
      explanation: "", hint: "Development of an unfertilized egg is called parthenogenesis.", teaching: "Parthenogenesis is reproduction in which a female's egg develops into an embryo without fertilization."
    },
    {
      id: "abd-s4-q05", source: "abdulkareem", section: 4, number: "5", printedLabel: "05/4", page: 6,
      question: "What kind of symmetry that can be divided along any plane, through a central axis, into roughly equal halves?",
      options: ["Radial symmetry", "Bilateral symmetry", "Vertical symmetry", "Asymmetry"], answer: "A",
      explanation: "", hint: "Imagine cutting a jellyfish like a cake through its centre in many planes.", teaching: "Radial symmetry means any plane through the central axis divides the body into roughly equal halves, as in jellyfish."
    },
    {
      id: "abd-s4-q06", source: "abdulkareem", section: 4, number: "6", printedLabel: "06/4", page: 6,
      question: "How can a sponge get its food?",
      options: ["Filtration", "Autotroph", "Saprobes", "Parasitic"], answer: "A",
      explanation: "", hint: "Water carrying food particles is pulled through the sponge's pores.", teaching: "Sponges are filter feeders: choanocytes trap tiny food particles from water flowing through the body."
    },
    {
      id: "abd-s4-q07", source: "abdulkareem", section: 4, number: "7", printedLabel: "07/4", page: 6,
      question: "Where does digestion occur in sponges?",
      options: ["Digestive tract", "Gastrovascular cavity", "Stomach", "Inside each cell"], answer: "D",
      explanation: "", hint: "Sponges have no gut; where do choanocytes and amoebocytes digest food?", teaching: "Sponges lack a digestive tract; digestion is intracellular, taking place inside individual cells such as choanocytes and amoebocytes."
    },
    {
      id: "abd-s4-q08", source: "abdulkareem", section: 4, number: "8", printedLabel: "08/4", page: 6,
      question: "Which of the following ways is not considered a way sponges reproduce?",
      options: ["Fragmentation", "Budding", "gemmules", "conjugation"], answer: "D",
      explanation: "", hint: "Conjugation is a bacterial method of genetic exchange, not a sponge reproductive method.", teaching: "Sponges reproduce asexually by fragmentation, budding or gemmules, and sexually as hermaphrodites. Conjugation is not used by sponges."
    },
    {
      id: "abd-s4-q09", source: "abdulkareem", section: 4, number: "9", printedLabel: "09/4", page: 6,
      question: "You found an organism that has nematocysts, the organism is...",
      options: ["Cnidarians", "Sponges", "Mollusks", "Echinoderms"], answer: "A",
      explanation: "", hint: "Nematocysts are stinging capsules inside cnidocytes.", teaching: "Nematocysts are stinging organelles found in cnidocytes, the characteristic cells of cnidarians such as jellyfish and Hydra."
    },
    {
      id: "abd-s4-q10", source: "abdulkareem", section: 4, number: "10", printedLabel: "10/4", page: 7,
      question: "Which of the following is not a part of cnidarians body?",
      options: ["Cnidocytes", "Nematocyst", "Spicules", "Gastrovascular cavity"], answer: "C",
      explanation: "", hint: "Spicules are skeletal needles of sponges, not cnidarians.", teaching: "Cnidarians have cnidocytes with nematocysts and a gastrovascular cavity. Spicules are sponge skeletal elements and are not part of the cnidarian body."
    },
    {
      id: "abd-s4-q11", source: "abdulkareem", section: 4, number: "11", printedLabel: "11/4", page: 7,
      question: "Sea anemone is...",
      options: ["Echinoderms", "Sponges", "Protists", "Cnidarians"], answer: "D",
      explanation: "", hint: "Sea anemones have tentacles with stinging cnidocytes.", teaching: "Sea anemones are cnidarians, specifically in the class Anthozoa."
    },
    {
      id: "abd-s4-q12", source: "abdulkareem", section: 4, number: "12", printedLabel: "12/4", page: 7,
      question: "What type of body cavity does a flat worms have?",
      options: ["Coelomate", "pseudocoelomate", "acoelomates", "medium coelomate"], answer: "C",
      explanation: "", hint: "Flatworms have no body cavity at all between the gut and body wall.", teaching: "Flatworms are acoelomates: they lack a coelom, so the space between the gut and body wall is filled with solid tissue."
    },
    {
      id: "abd-s4-q13", source: "abdulkareem", section: 4, number: "13", printedLabel: "13/4", page: 7,
      question: "Which of the following organism its digestive system contains flame cells?",
      options: ["Octopus", "leeches", "earth worm", "tape worm"], answer: "D",
      explanation: "", hint: "Flame cells belong to the flatworm excretory system; which option is a flatworm?", teaching: "Flame cells are the excretory cells of flatworms. The tape worm is a flatworm (cestode), so the answer key selects it. (They are part of the excretory system rather than the digestive system.)"
    },
    {
      id: "abd-s4-q14", source: "abdulkareem", section: 4, number: "14", printedLabel: "14/4", page: 7,
      question: "Which of the following is an example of flat worms?",
      options: ["Ascaris", "pin worms", "filarial worms", "planarian"], answer: "D",
      explanation: "", hint: "Planarians are free-living flatworms; the others are roundworms.", teaching: "Planarian is a free-living flatworm (turbellarian). Ascaris, pinworms and filarial worms are nematodes."
    },
    {
      id: "abd-s4-q15", source: "abdulkareem", section: 4, number: "15", printedLabel: "15/4", page: 7,
      question: "Which of the following is a free living worm?",
      options: ["Turbellarian", "Tape worm", "Trematode", "None of the following"], answer: "A",
      explanation: "", hint: "Turbellarians include Planaria and are free-living; tapeworms and flukes are parasitic.", teaching: "Turbellarians are free-living flatworms. Tapeworms (cestodes) and trematodes (flukes) are parasitic."
    },
    {
      id: "abd-s4-q16", source: "abdulkareem", section: 4, number: "16", printedLabel: "16/4", page: 7,
      question: "How can you get bilharzias?",
      options: ["Breathing contaminated air", "Eat contaminated food", "Contaminated injections", "Swim in contaminated water"], answer: "D",
      explanation: "", hint: "Schistosoma larvae leave snails and penetrate skin during contact with contaminated water.", teaching: "Bilharzia (schistosomiasis) is acquired when Schistosoma larvae in contaminated water penetrate the skin while swimming or wading."
    },
    {
      id: "abd-s4-q17", source: "abdulkareem", section: 4, number: "17", printedLabel: "17/4", page: 7,
      question: "A student ate an undercooked beef what type of worms could he get infected with?",
      options: ["Tape worms", "Ascarsis worms", "Balharsia worms", "Hook worms"], answer: "A",
      explanation: "", hint: "Which flatworm is transmitted by eating undercooked beef?", teaching: "Tapeworms (beef tapeworm) infect humans who eat raw or undercooked beef containing larval cysts."
    },
    {
      id: "abd-s4-q18", source: "abdulkareem", section: 4, number: "18", printedLabel: "18/4", page: 8,
      question: "Nematodes and Flatworms are similar by...",
      options: ["THEY HAVE BILATERAL SYMMETRY", "THEY ARE ACOELEMATE", "THEY HAVE RADIAL SYMMETRY", "THEY HAVE PSUEDOCOELEMS"], answer: "A",
      explanation: "", hint: "Both groups have left-right mirror-image sides and a head/tail axis.", teaching: "Both nematodes and flatworms are bilaterally symmetrical. Flatworms are acoelomates, while nematodes are pseudocoelomates, so only symmetry is shared."
    },
    {
      id: "abd-s4-q19", source: "abdulkareem", section: 4, number: "19", printedLabel: "19/4", page: 8, disputed: true,
      flags: ["Source answer key gives B, but roundworms are pseudocoelomates, not coelomates. The keyed option is scientifically inaccurate; flagged for review."],
      question: "What characteristic does Nematoda(Round worms) that distinguishes it from Flatworms",
      options: ["they don't have a circulatory system", "They are COELEMATES", "Free living or Parasitic", "They reproduce"], answer: "B",
      explanation: "", hint: "Recall the body cavity type of roundworms compared with flatworms.", teaching: "The source answer key selects B. However, roundworms are pseudocoelomates, not true coelomates; flatworms are acoelomates. Because the keyed statement is biologically inaccurate, this item is flagged and excluded from scored practice/exam sets."
    },
    {
      id: "abd-s4-q20", source: "abdulkareem", section: 4, number: "20", printedLabel: "20/4", page: 8,
      question: "Which of the following worms affect human when walking barefoot?",
      options: ["Flatworms", "Nematods", "Tapeworms", "Hookworms"], answer: "D",
      explanation: "", hint: "Which worm's larvae penetrate the skin of bare feet from contaminated soil?", teaching: "Hookworm larvae in contaminated soil penetrate bare skin, so walking barefoot leads to infection."
    },
    {
      id: "abd-s4-q21", source: "abdulkareem", section: 4, number: "21", printedLabel: "21/4", page: 8,
      question: "How do ascarid worms infect humans?",
      options: ["Eating contaminated vegetables", "Drinking contaminated water", "Swimming in contaminated water", "Walking barefoot on dirt"], answer: "A",
      explanation: "", hint: "Ascaris eggs are swallowed; which route involves food from contaminated soil?", teaching: "Ascaris eggs enter the mouth when people eat vegetables grown in contaminated soil or not properly washed."
    },
    {
      id: "abd-s4-q22", source: "abdulkareem", section: 4, number: "22", printedLabel: "22/4", page: 8,
      question: "Fahad dissected an animal and found that its internal organs are covered with a membrane and it has a muscular foot and radula which of the following creatures did Fahad find?",
      options: ["Crab", "Snail", "Sponge", "Earth worm"], answer: "B",
      explanation: "", hint: "Mantle, muscular foot and radula are the diagnostic features of which phylum?",
      teaching: "A snail is a mollusc with a mantle covering its internal organs, a muscular foot for crawling and a radula for feeding."
    },
    {
      id: "abd-s4-q23", source: "abdulkareem", section: 4, number: "23", printedLabel: "23/4", page: 8,
      question: "The mantle in bivalves is used in ....",
      options: ["Formation of the shell", "Transport food", "Excretion of waste", "Movement"], answer: "A",
      explanation: "", hint: "The mantle's outer layer secretes calcium carbonate; what does that form?", teaching: "The mantle secretes calcium carbonate, which forms and grows the shell of bivalves."
    },
    {
      id: "abd-s4-q24", source: "abdulkareem", section: 4, number: "24", printedLabel: "24/4", page: 8,
      flags: ["Options (b), (c) and (d) read “add text” in the original PDF; the keyed answer (a) is unaffected."],
      question: "In squids water enters the mantle cavity and then is expelled through the...",
      options: ["Siphon", "add text", "add text", "add text"], answer: "A",
      explanation: "", hint: "Squids use jet propulsion; the water exits through a funnel-like tube called the...", teaching: "Water enters the mantle cavity of a squid and is forcefully expelled through the siphon (funnel), propelling the animal by jet propulsion."
    },
    {
      id: "abd-s4-q25", source: "abdulkareem", section: 4, number: "25", printedLabel: "25/4", page: 8,
      question: "Which of the following mollusks is a bivalve?",
      options: ["Oyster", "Octopus", "Squid", "Snail"], answer: "A",
      explanation: "", hint: "Bivalves have two hinged shells; which animal is a filter-feeding bivalve?", teaching: "Oysters are bivalves (two shells). Octopuses and squids are cephalopods, and snails are gastropods."
    },
    {
      id: "abd-s4-q26", source: "abdulkareem", section: 4, number: "26", printedLabel: "26/4", page: 8,
      question: "Why are oyster numbers decreasing...",
      options: ["Lack of food", "Reduction in reproduction rate", "Water pollution", "Sea stars feed on them"], answer: "D",
      explanation: "", hint: "Sea stars prey on oysters, as the source note highlights.", teaching: "Sea stars feed on oysters, reducing their numbers. The notes also mention that oysters help control algae."
    },
    {
      id: "abd-s4-q27", source: "abdulkareem", section: 4, number: "27", printedLabel: "27/4", page: 9,
      flags: ["The source prints “digestive syste” (the end of “system” is clipped at the page edge); otherwise transcribed as printed."],
      question: "a student dissected a worm. He found that its digestive syste has a gizzard and a crop, what worm is it?",
      options: ["Flatworm", "roundworm", "ascarid worms", "segmented worms"], answer: "D",
      explanation: "", hint: "A crop and gizzard are parts of the earthworm's digestive tract.", teaching: "A crop and gizzard are characteristic of segmented worms (annelids), such as earthworms."
    },
    {
      id: "abd-s4-q28", source: "abdulkareem", section: 4, number: "28", printedLabel: "28/4", page: 9,
      question: "worms that work on converting the organic debris in oceans to carbon dioxide",
      options: ["round worms", "leeches", "polychaeta", "flatworm"], answer: "C",
      explanation: "", hint: "Which marine segmented worms recycle organic debris on the ocean floor?", teaching: "Polychaetes (bristle worms) convert organic debris in oceans into carbon dioxide."
    },
    {
      id: "abd-s4-q29", source: "abdulkareem", section: 4, number: "29", printedLabel: "29/4", page: 9,
      question: "which of the following worms is considered a segmented worm...",
      options: ["ascarid worms", "leeches", "planaria", "fluke"], answer: "B",
      explanation: "", hint: "Leeches belong to Hirudinea, a class of annelids.", teaching: "Leeches are annelids (segmented worms). Ascarids are roundworms, and planaria and flukes are flatworms."
    },
    {
      id: "abd-s4-q30", source: "abdulkareem", section: 4, number: "30", printedLabel: "30/4", page: 9,
      question: "Arthopods and segmented worms share a feature",
      options: ["gills", "trachea tube", "segmented bodies", "Malpighian tubules"], answer: "C",
      explanation: "", hint: "Both insects and earthworms have bodies built from repeated sections.", teaching: "Arthropods and annelids both have segmented bodies. Gills, tracheae and Malpighian tubules are not shared by both groups."
    },
    {
      id: "abd-s4-q31", source: "abdulkareem", section: 4, number: "31", printedLabel: "31/4", page: 9,
      question: "The process of shedding the exoskeleton",
      options: ["metamorphosis", "regeneration", "fragmentation", "molting"], answer: "D",
      explanation: "", hint: "The technical word for shedding an exoskeleton is in the notes.", teaching: "Molting (ecdysis) is the shedding of the old exoskeleton so the arthropod can grow."
    },
    {
      id: "abd-s4-q32", source: "abdulkareem", section: 4, number: "32", printedLabel: "32/4", page: 9,
      question: "In most arthropods, cellular wastes are removed from the blood through...",
      options: ["diffusion", "Flame cells", "nephridia", "Malpighian tubules"], answer: "D",
      explanation: "", hint: "Which excretory tubules are characteristic of insects and most arthropods?", teaching: "Malpighian tubules remove nitrogenous wastes from the blood/hemolymph and empty them into the gut in most arthropods."
    },
    {
      id: "abd-s4-q33", source: "abdulkareem", section: 4, number: "33", printedLabel: "33/4", page: 9,
      question: "A student was visiting a park. He found a living organism that has antennae, the organism belongs to...",
      options: ["polychaeta", "rotifers", "segmented worms", "arthropods"], answer: "D",
      explanation: "", hint: "Paired antennae are jointed appendages; which phylum is defined by jointed appendages?", teaching: "Antennae are jointed appendages characteristic of arthropods."
    },
    {
      id: "abd-s4-q34", source: "abdulkareem", section: 4, number: "34", printedLabel: "34/4", page: 9,
      question: "If you dissected a spider and found a respiratory structure, the structure is..",
      options: ["Gills", "Air sacs", "book lung", "tracheal tube"], answer: "C",
      explanation: "", hint: "Spiders breathe using stacked, page-like plates.", teaching: "Spiders have book lungs: stacked, blood-filled plates for gas exchange. Gills belong to crustaceans, and tracheal tubes are the main insect respiratory system."
    },
    {
      id: "abd-s4-q35", source: "abdulkareem", section: 4, number: "35", printedLabel: "35/4", page: 10,
      question: "Crustacean has ............ pairs of legs.",
      options: ["three", "four", "five", "six"], answer: "C",
      explanation: "", hint: "Count chelipeds plus four pairs of walking legs.", teaching: "Crustaceans have five pairs of legs: one pair of chelipeds and four pairs of walking legs."
    },
    {
      id: "abd-s4-q36", source: "abdulkareem", section: 4, number: "36", printedLabel: "36/4", page: 10,
      question: "Crustaceans uses ....... for reproduction and during swimming",
      options: ["antennae", "legs", "chelipeds", "swimmerets"], answer: "D",
      explanation: "", hint: "Which abdominal appendages of a crayfish are used for swimming and carrying eggs?", teaching: "Swimmerets are abdominal appendages used by crustaceans for swimming and for reproduction (carrying eggs/young)."
    },
    {
      id: "abd-s4-q37", source: "abdulkareem", section: 4, number: "37", printedLabel: "37/4", page: 10,
      question: "An example of spiders",
      options: ["ticks", "butterflies", "crabs", "flies"], answer: "A",
      explanation: "", hint: "Spiders and their relatives include eight-legged arachnids; which option is an arachnid?", teaching: "Ticks are arachnids, relatives of spiders. Butterflies and flies are insects, and crabs are crustaceans."
    },
    {
      id: "abd-s4-q38", source: "abdulkareem", section: 4, number: "38", printedLabel: "38/4", page: 10,
      question: "which of the following animals has no antennae",
      options: ["spiders", "crustaceans", "insects", "crabs"], answer: "A",
      explanation: "", hint: "Arachnids such as spiders lack antennae.", teaching: "Spiders (arachnids) have no antennae. Crustaceans have two pairs, and insects have one pair."
    },
    {
      id: "abd-s4-q39", source: "abdulkareem", section: 4, number: "39", printedLabel: "39/4", page: 10,
      question: "What is the function of spinnerets in spiders?",
      options: ["protection", "excretion of wastes", "rotation", "Produce silk"], answer: "D",
      explanation: "", hint: "Spiders use them to spin webs and egg sacs.", teaching: "Spinnerets are abdominal appendages that extrude silk, used for webs, egg sacs and safety lines."
    },
    {
      id: "abd-s4-q40", source: "abdulkareem", section: 4, number: "40", printedLabel: "40/4", page: 10,
      question: "Mohammed found an arthropod that has a body consist of a head, thorax, and abdomen.",
      options: ["spider", "butterfly", "scorpion", "crabs"], answer: "B",
      explanation: "", hint: "Three body sections (head, thorax, abdomen) identify insects; which choice is an insect?", teaching: "Insects have three body regions — head, thorax and abdomen. A butterfly is an insect, whereas spiders and scorpions have two body regions and crabs have a cephalothorax and abdomen."
    },
    {
      id: "abd-s4-q41", source: "abdulkareem", section: 4, number: "41", printedLabel: "41/4", page: 10,
      question: "Not a characteristic of insects ...",
      options: ["Compound eye", "spinnerets", "antennae", "pair of wings"], answer: "B",
      explanation: "", hint: "Which structure produces silk and belongs to spiders?", teaching: "Spinnerets are spider structures for silk production, not insect characteristics. Insects have compound eyes, antennae and (usually) wings."
    },
    {
      id: "abd-s4-q42", source: "abdulkareem", section: 4, number: "42", printedLabel: "42/4", page: 10,
      question: "Mosquitoes has which mouthpart ?",
      options: ["sponging", "siphoning", "piercing/sucking", "chewing"], answer: "C",
      explanation: "", hint: "Female mosquitoes pierce skin with a needle-like proboscis to suck blood.", teaching: "Mosquitoes have piercing-sucking mouthparts: a thin needle-like tube penetrates skin to take up fluids."
    },
    {
      id: "abd-s4-q43", source: "abdulkareem", section: 4, number: "43", printedLabel: "43/4", page: 10,
      question: "Growth Changes in the shape and composition of a living organism...",
      options: ["gradation", "metamorphosis", "morphology", "evolution"], answer: "B",
      explanation: "", hint: "The notes define this term as major changes from a larval form to an adult form.", teaching: "Metamorphosis is a series of major developmental changes in body form from larva to adult, as in insects and amphibians."
    },
    {
      id: "abd-s4-q44", source: "abdulkareem", section: 4, number: "44", printedLabel: "44/4", page: 11,
      question: "Add Aquatic animals that has endoskeleton with spines and gastrovascular system",
      options: ["Sponges", "Cnidarians", "Echinoderms", "Mollusks"], answer: "C",
      explanation: "", hint: "Which exclusively marine group has a spiny endoskeleton, tube feet and radial adults?", teaching: "Echinoderms are marine animals with an endoskeleton of calcium-carbonate plates and spines, a water-vascular/gastrovascular system and tube feet."
    },
    {
      id: "abd-s4-q45", source: "abdulkareem", section: 4, number: "45", printedLabel: "45/4", page: 11,
      question: "A Structure that helps in protecting Echinoderms",
      options: ["Refinery", "Gastrovascular system", "Collecting feet", "Endoskeleton"], answer: "D",
      explanation: "", hint: "The spiny calcium-carbonate plates form which protective framework?", teaching: "The endoskeleton of interlocking calcium-carbonate plates and spines supports and protects echinoderms."
    },
    {
      id: "abd-s4-q46", source: "abdulkareem", section: 4, number: "46", printedLabel: "46/4", page: 11, disputed: true,
      flags: ["Source answer key gives C, but option (c) reads “add text”. The scientifically expected functions are movement, feeding and breathing (not listed intact); flagged for review."],
      question: "What are the 3 uses of tubular feet:",
      options: ["reproduction , feeding ,breathing", "A feeding, breathing , neurological regulation", "add text", "add text"], answer: "C",
      explanation: "", hint: "Tube feet in echinoderms are used for locomotion, feeding and gas exchange.", teaching: "The source answer key marks C, but option C is the placeholder “add text”. The notes state that tube feet are used for movement/locomotion, feeding and respiration. Because the keyed option is missing/placeholder, this item is flagged and excluded from scored practice/exam sets."
    },
    {
      id: "abd-s4-q47", source: "abdulkareem", section: 4, number: "47", printedLabel: "47/4", page: 11,
      question: "While dissecting an animal, a respiratory organ in the form of respiratory trees was found, what is this animal?",
      options: ["Sea Stars", "Sea Cucumber", "Sand Dollars", "Sea Urchins"], answer: "B",
      explanation: "", hint: "Which echinoderm breathes through branched trees opening into its cloaca?", teaching: "Sea cucumbers (Holothuroidea) have branched respiratory trees for gas exchange."
    },
    {
      id: "abd-s4-q48", source: "abdulkareem", section: 4, number: "48", printedLabel: "48/4", page: 11,
      question: "When cutting sea stars into pieces it...",
      options: ["Dies", "Dehydrates", "Decomposes", "Regenerates"], answer: "D",
      explanation: "", hint: "Sea stars can regrow lost body parts.", teaching: "Sea stars regenerate: a piece with part of the central disc can regrow into a complete animal."
    },
    {
      id: "abd-s4-q49", source: "abdulkareem", section: 4, number: "49", printedLabel: "49/4", page: 11,
      question: "Which of the following contain a chewing apparatus?",
      options: ["Sea Urchins", "Sea Cucumber", "Sea Star", "Sponges"], answer: "A",
      explanation: "", hint: "Which echinoderm has Aristotle's lantern around its mouth?", teaching: "Sea urchins have a five-toothed chewing apparatus called Aristotle's lantern."
    },
    {
      id: "abd-s4-q50", source: "abdulkareem", section: 4, number: "50", printedLabel: "50/4", page: 11,
      question: "Which of the following animals belong to the class Holothuroidea..",
      options: ["Sea Stars", "Sea Urchins", "Sand Dollars", "Sea Cucumbers"], answer: "D",
      explanation: "", hint: "Holothuroidea is the class of sea cucumbers.", teaching: "Class Holothuroidea contains the sea cucumbers, soft-bodied echinoderms with respiratory trees."
    },
    {
      id: "abd-s4-q51", source: "abdulkareem", section: 4, number: "51", printedLabel: "51/4", page: 11,
      question: "Invertebrates chordates have a post-anal tail that is used in..",
      options: ["Nutrition", "Reproduction", "Movement", "Breathing"], answer: "C",
      explanation: "", hint: "A tail extends behind the anus and contains muscle for propulsion.", teaching: "The post-anal tail of chordates is a muscular extension used for movement (e.g., swimming in tunicates and lancelets)."
    },
    {
      id: "abd-s4-q52", source: "abdulkareem", section: 4, number: "52", printedLabel: "52/4", page: 11,
      question: "Which of the following belong to Cephalochordate",
      options: ["Amphioxus", "Tunicates", "Sea Stars", "Sponges"], answer: "A",
      explanation: "", hint: "Which chordate is a small, fish-like lancelet that keeps its notochord throughout life?", teaching: "Amphioxus (a lancelet) is the example of a cephalochordate. Tunicates are urochordates."
    }
  ];
  window.BIO_QUESTIONS = (window.BIO_QUESTIONS || []).concat(q);
})();
