/* Zama — Chapter 5: Vertebrates. Transcribed from zama SAAT- Biology.pdf (pp. 22–33). */
(function () {
  const q = [
    {
      id: "zama-s5-m01", source: "zama", section: 5, number: "5.1", kind: "main", year: "2023", page: 22,
      question: "Camels & spiny-tailed lizards have which of the following in common",
      options: ["Give birth to their young", "Neural crest present during growth", "Endothermic organisms", "Number of chambers in the heart"], answer: "B",
      explanation: "Both camels & spiny tailed lizards are vertebrates, in which the neural crest is present in both of them as they grow",
      hint: "One is a mammal and the other a reptile; which vertebrate feature do both share during development?",
      teaching: "All vertebrates, including mammals (camels) and reptiles (spiny-tailed lizards), have a neural crest during embryonic development. They differ in thermoregulation and heart chambers."
    },
    {
      id: "zama-s5-m02", source: "zama", section: 5, number: "5.2", kind: "main", year: "2023", page: 23,
      question: "Sardines have what type of scales",
      options: ["Cycloid", "Ctenoid", "Placoid", "Ganoid"], answer: "A",
      explanation: "Sardines have cycloid scales",
      hint: "The notes explicitly name sardines as the example for this scale type.",
      teaching: "Sardines have smooth, rounded cycloid scales. Sharks have placoid, gar have ganoid, and bass have ctenoid scales."
    },
    {
      id: "zama-s5-m03", source: "zama", section: 5, number: "5.3", kind: "main", year: "2023", page: 23,
      question: "Bony fish are different from cartilaginous fish as they have",
      options: ["Gills", "Jaws", "Swim Bladder", "Paired Fins"], answer: "C",
      explanation: "Swim bladders are seen in most bony fish, but not cartilaginous fish",
      hint: "Which gas-filled organ helps a fish control its depth and is absent in sharks and rays?",
      teaching: "Most bony fish have a swim bladder for buoyancy control; cartilaginous fish such as sharks do not. Both groups have gills, jaws and paired fins."
    },
    {
      id: "zama-s5-m04", source: "zama", section: 5, number: "5.4", kind: "main", year: "2023", page: 23,
      question: "The swim bladder's function in fish is",
      options: ["Control the depth at which the fish swims", "Allows the fish to maintain balance", "Locating food", "Excretion"], answer: "A",
      explanation: "The Swim Bladder (Gas Bladder) is an internal gas filled organ, that contributes to the ability of most bony fish to swim at different depths of water",
      hint: "Changing the volume of gas in the bladder changes buoyancy at different depths.",
      teaching: "The swim bladder is a gas-filled organ that adjusts buoyancy, allowing a bony fish to move up or down in the water column."
    },
    {
      id: "zama-s5-m05", source: "zama", section: 5, number: "5.5", kind: "main", year: "2023", page: 23,
      question: "Which of the following fish has a Gas Bladder",
      options: ["Sharks", "Greasy Grouper", "Dolphins", "Dogfish"], answer: "B",
      explanation: "Greasy groupers are bony fish that have a swim bladder",
      hint: "Choose the bony fish — not a shark, dogfish or mammal.",
      teaching: "Greasy grouper is a bony fish, so it has a swim bladder. Sharks and dogfish are cartilaginous, and dolphins are mammals."
    },
    {
      id: "zama-s5-m06", source: "zama", section: 5, number: "5.6", kind: "main", year: "2023", page: 23,
      question: "The arrow in the image is pointing to what organ",
      options: ["Lateral Line Organ", "Liver", "Swim Bladder", "Gills"], answer: "C",
      explanation: "The arrow is pointing to a swim bladder",
      hint: "The arrow points to the dark, elongated internal sac above the gut.",
      teaching: "The arrow points to the swim bladder, the internal gas-filled buoyancy organ of a bony fish.",
      image: "assets/images/questions/zama-5-6.png", imageAlt: "Anatomy of a bony fish with an arrow pointing to the swim bladder."
    },
    {
      id: "zama-s5-m07", source: "zama", section: 5, number: "5.7", kind: "main", year: "2024", page: 23,
      question: "If the Lateral Line System in fish is damaged, the fish will no longer be able to",
      options: ["Feed", "Reproduce", "Grow", "Detect movement"], answer: "D",
      explanation: "The Lateral Line Organ is a sensory organ found in fish, allowing it to detect any changes within the water (such as vibrations, & movement) thus, providing fish with spatial awareness, & the ability to maintain balance",
      hint: "The lateral line detects vibrations and pressure changes in water.",
      teaching: "The lateral line system senses vibrations and water movement, giving the fish spatial awareness and balance. Damage impairs movement detection."
    },
    {
      id: "zama-s5-m08", source: "zama", section: 5, number: "5.8", kind: "main", year: "2022", page: 23,
      question: "The arrow in the image is pointing to what structure",
      options: ["Swim Bladder", "Lateral Line Organ", "Stomach", "Liver"], answer: "B",
      explanation: "The arrow is pointing to the lateral line organ",
      hint: "The arrow points to the dotted sensory line running along the fish's side.",
      teaching: "The arrow points to the lateral line organ, a row of sensory structures along the side of the fish that detects water movement and vibrations.",
      image: "assets/images/questions/zama-5-8.png", imageAlt: "Bony fish with an arrow pointing to the lateral line along its flank."
    },
    {
      id: "zama-s5-m09", source: "zama", section: 5, number: "5.9", kind: "main", year: "2023", page: 23,
      question: "Which of the following fish reproduces via internal fertilization",
      options: ["Shark", "Salmon", "Lamprey", "Sardine"], answer: "A",
      explanation: "Sharks reproduce via internal fertilization",
      hint: "Which fish gives birth to live young after internal fertilization?",
      teaching: "Sharks (cartilaginous fish) reproduce by internal fertilization and many give birth to live young. Most bony fish, like salmon and sardines, spawn externally."
    },
    {
      id: "zama-s5-m10", source: "zama", section: 5, number: "5.10", kind: "main", year: "2023", page: 23,
      question: "Which of the following is a jawless fish",
      options: ["Shark", "Ray", "Lamprey", "Skate"], answer: "C",
      explanation: "Lampreys are jawless fish",
      hint: "Hagfishes and lampreys belong to which fish class?",
      teaching: "Lampreys and hagfishes are jawless fish. Sharks, rays and skates are cartilaginous fish with jaws."
    },
    {
      id: "zama-s5-m11", source: "zama", section: 5, number: "5.11", kind: "main", year: "2023", page: 23,
      question: "Which of the following is a parasitic fish",
      options: ["Shark", "Sardine", "Gar", "Lamprey"], answer: "D",
      explanation: "Lampreys are parasitic fish",
      hint: "Which jawless fish attaches to other fish with its round mouth and feeds on their blood?",
      teaching: "Many lampreys are parasitic: they attach to host fish with a sucker-like mouth and feed on blood and body fluids."
    },
    {
      id: "zama-s5-m12", source: "zama", section: 5, number: "5.12", kind: "main", year: "2023", page: 24,
      question: "Organisms that depend on external sources in order to regulate their body temperature are called",
      options: ["Ectotherms", "Endotherms", "Kleptotherms", "Homeothermic"], answer: "A",
      explanation: "Ectothermic animals regulate their body temperature by the effect of external sources, such as sunlight or a heated rock surface)",
      hint: "“Ecto-” means outside: these animals rely on the environment for body heat.",
      teaching: "Ectotherms obtain body heat from outside sources such as sunlight or warm surfaces; endotherms generate heat internally."
    },
    {
      id: "zama-s5-m13", source: "zama", section: 5, number: "5.13", kind: "main", year: "", page: 24,
      question: "Which of the following organisms has a heart made up of 3 chambers (2 atria, & 1 ventricle)",
      options: ["Frog", "Eagle", "Crocodile", "Bear"], answer: "A",
      explanation: "Frogs are amphibians, that have a 3 chambered heart, made up of 2 atria, & 1 ventricle",
      hint: "Which group has a three-chambered heart: two atria and one ventricle?",
      teaching: "Frogs are amphibians with a three-chambered heart (2 atria + 1 ventricle). Eagles and bears have four-chambered hearts, and crocodiles also have four."
    },
    {
      id: "zama-s5-m14", source: "zama", section: 5, number: "5.14", kind: "main", year: "2023", page: 25,
      question: "The heart in the image belongs to which of the following groups of organisms",
      options: ["Amphibians", "Cartilaginous Fish", "Birds", "Bony Fish"], answer: "A",
      explanation: "The heart shows 3 chambers, 2 atria & 1 ventricle. This heart belongs to amphibians",
      hint: "Count the chambers shown: two atria and one ventricle.",
      teaching: "The diagram shows two atria and a single ventricle — a three-chambered heart, characteristic of amphibians.",
      image: "assets/images/questions/zama-5-14.png", imageAlt: "Diagram of a three-chambered heart labelled right atrium, left atrium and ventricle."
    },
    {
      id: "zama-s5-m15", source: "zama", section: 5, number: "5.15", kind: "main", year: "2023", page: 25,
      question: "The question mark in the Venn diagram represents a common feature between both sharks & tadpoles. That feature is",
      options: ["Lungs", "Paired Fins", "Jaws", "Gills"], answer: "D",
      explanation: "Both tadpoles & sharks breathe using gills",
      hint: "Think of how a tadpole breathes in water and how a shark breathes.",
      teaching: "Tadpoles and sharks both use gills for gas exchange in water. Lungs and paired fins are not shared by both.",
      image: "assets/images/questions/zama-5-15.png", imageAlt: "Venn diagram labelled Tadpole and Shark with a question mark in the overlap."
    },
    {
      id: "zama-s5-m16", source: "zama", section: 5, number: "5.16", kind: "main", year: "2023", page: 25,
      question: "While frogs are hibernating in mud, they breathe via",
      options: ["Lungs", "Skin", "Gills", "Oral Mucosa"], answer: "B",
      explanation: "While frogs are hibernating, they breathe using their soft moist skin",
      hint: "Underwater in mud, frogs cannot use lungs; which moist surface absorbs oxygen?",
      teaching: "Hibernating frogs stay buried in mud and exchange gases through their thin, moist skin."
    },
    {
      id: "zama-s5-m17", source: "zama", section: 5, number: "5.17", kind: "main", year: "2023", page: 25,
      question: "External fertilization is seen in",
      options: ["Eagles", "Penguins", "Turtles", "Frogs"], answer: "D",
      explanation: "The female frog lays her eggs in the water, & the male releases his sperm close to the area where the eggs were laid in order for fertilization to occur",
      hint: "Which animal lays eggs in water and fertilizes them outside the body?",
      teaching: "Frogs reproduce by external fertilization: the female lays eggs in water and the male releases sperm over them."
    },
    {
      id: "zama-s5-m18", source: "zama", section: 5, number: "5.18", kind: "main", year: "2023", page: 25,
      question: "The image shows a group of organisms that were classified into a single group as they shared which of the following characteristics",
      options: ["Present limbs", "3 Chambered heart", "They are herbivores", "Larvae breathe using lungs"], answer: "B",
      explanation: "The image shows 3 amphibians, all of which have a 3 chambered heart",
      hint: "Although caecilians have no limbs, all three animals share which heart feature?",
      teaching: "Frogs, salamanders and caecilians are amphibians, and all have a three-chambered heart. Caecilians lack limbs, so “present limbs” cannot be the shared feature.",
      image: "assets/images/questions/zama-5-18.png", imageAlt: "Images of a frog, salamander and caecilia grouped together."
    },
    {
      id: "zama-s5-m19", source: "zama", section: 5, number: "5.19", kind: "main", year: "2024", page: 25,
      question: "The question mark in the Venn diagram represents a common feature between these organisms. This feature is",
      options: ["Present limbs", "Limbless", "Absent tail", "They have a neck"], answer: "A",
      explanation: "Both frogs & Salamanders have limbs",
      hint: "Compare the adult frog and salamander: which feature do both possess?",
      teaching: "Both frogs and salamanders have four limbs. Caecilians are the limbless amphibians, not these two.",
      image: "assets/images/questions/zama-5-19.png", imageAlt: "Venn diagram of Salamander and Frog with a question mark in the overlap."
    },
    {
      id: "zama-s5-m20", source: "zama", section: 5, number: "5.20", kind: "main", year: "2023", page: 25,
      question: "Which of the following organisms has no limbs, & buries itself in soil",
      options: ["Frog", "Toad", "Caecilia", "Salamander"], answer: "C",
      explanation: "Caecilia are worm-like organisms, that can bury themselves in soil",
      hint: "Which amphibian is worm-like and limbless?",
      teaching: "Caecilians are limbless, worm-like amphibians that burrow in soil. They belong to the order Gymnophiona."
    },
    {
      id: "zama-s5-m21", source: "zama", section: 5, number: "5.21", kind: "main", year: "2024", page: 26,
      question: "Which of the following is an ectotherm",
      options: ["Crocodiles", "Monkeys", "Cows", "Camels"], answer: "A",
      explanation: "Crocodiles are ectotherms as they are classified as reptiles, while the remaining organisms are endotherms",
      hint: "Find the reptile among the mammals.",
      teaching: "Crocodiles are reptiles and therefore ectotherms. Monkeys, cows and camels are mammals (endotherms)."
    },
    {
      id: "zama-s5-m22", source: "zama", section: 5, number: "5.22", kind: "main", year: "2023", page: 26,
      question: "While dissecting a reptile, it was seen to have a 4 chambered heart. This reptile belongs to which of the following groups",
      options: ["Squamata", "Crocodilia", "Testudinata", "Sphenodontia"], answer: "B",
      explanation: "Crocodiles are reptiles that have a 4 chambered heart. They belong to the Crocodilia group of reptiles",
      hint: "Which reptiles are the exception to the three-chambered reptile heart?",
      teaching: "Most reptiles have a three-chambered heart, but crocodiles (order Crocodilia) have a four-chambered heart."
    },
    {
      id: "zama-s5-m23", source: "zama", section: 5, number: "5.23", kind: "main", year: "2023", page: 27,
      question: "The arrow in the image is pointing to",
      options: ["Embryo", "Chorion", "Amnion", "Allantois"], answer: "D",
      explanation: "The arrow is pointing to the allantois",
      hint: "It is the extra-embryonic sac that stores nitrogenous wastes and helps with gas exchange.",
      teaching: "The arrow points to the allantois, the extra-embryonic membrane that stores wastes and participates in gas exchange in the amniotic egg.",
      image: "assets/images/questions/zama-5-23.png", imageAlt: "Amniotic egg diagram with an arrow pointing to the allantois."
    },
    {
      id: "zama-s5-m24", source: "zama", section: 5, number: "5.24", kind: "main", year: "2024", page: 27,
      question: "How do snakes benefit from extending their tongues",
      options: ["Scaring off their prey", "Cleaning their mouths", "Smelling their prey", "Breathing"], answer: "C",
      explanation: "Snakes extend their fork-like tongue in order to sense smell. The small odour particles stick to its tongue & brought back into the mouth, where it is transferred over to Jacobson's Organ",
      hint: "The forked tongue carries airborne molecules to a sensory organ in the roof of the mouth.",
      teaching: "Snakes flick their forked tongue to collect odour molecules and bring them to Jacobson's organ, so they can smell prey and surroundings."
    },
    {
      id: "zama-s5-m25", source: "zama", section: 5, number: "5.25", kind: "main", year: "2023", page: 27,
      question: "Jacobson's Organs are used to sense smell by which of the following organisms",
      options: ["Salamanders", "Crocodiles", "Frogs", "Snakes"], answer: "D",
      explanation: "Snakes possess Jacobson's Organs, allowing them to sense smell",
      hint: "Which reptile flicks a forked tongue to transfer odours to Jacobson's organ?",
      teaching: "Snakes have a well-developed Jacobson's organ (vomeronasal organ) in the roof of the mouth, used to detect odours."
    },
    {
      id: "zama-s5-m26", source: "zama", section: 5, number: "5.26", kind: "main", year: "2023", page: 27,
      question: "Which of the following organisms are paired correctly",
      options: ["Crocodile, Turtle", "Penguin, Bat", "Shark, Whale", "Gazelle, Falcon"], answer: "A",
      explanation: "Crocodiles & Turtles are both reptiles",
      hint: "Find the pair whose two animals belong to the same class.",
      teaching: "Crocodiles and turtles are both reptiles. Penguin (bird)/bat (mammal), shark (fish)/whale (mammal), and gazelle (mammal)/falcon (bird) are mixed pairs."
    },
    {
      id: "zama-s5-m27", source: "zama", section: 5, number: "5.27", kind: "main", year: "2023", page: 27,
      question: "The image shows a snake head. The structure indicated to by the arrow is",
      options: ["Scales", "Fins", "Nose", "Jacobson's Organs"], answer: "D",
      explanation: "The arrow is pointing to Jacobson's Organs",
      hint: "The inset shows the pair of sensory sacs in the roof of the snake's mouth.",
      teaching: "The arrow points to Jacobson's organs, paired chemosensory sacs in the roof of the mouth that detect odours.",
      image: "assets/images/questions/zama-5-27.png", imageAlt: "Snake head with an inset showing Jacobson's organ and the tongue."
    },
    {
      id: "zama-s5-m28", source: "zama", section: 5, number: "5.28", kind: "main", year: "2024", page: 27,
      question: "Snakes can detect sounds using which of the following",
      options: ["Jacobson's Organs", "Tympanic Membrane", "Jawbones", "Tongue"], answer: "C",
      explanation: "Snakes detect vibrations using their jawbones, allowing them to hear",
      hint: "Snakes lack external ears; which bones pick up vibrations from the ground?",
      teaching: "Snakes detect ground-borne vibrations through their jawbones, which transmit the vibrations to the inner ear. Jacobson's organ is for smell."
    },
    {
      id: "zama-s5-m29", source: "zama", section: 5, number: "5.29", kind: "main", year: "2023", page: 28,
      question: "Which of the following shows the lung",
      options: ["A", "B", "C", "D"], answer: "A",
      explanation: "A represents the lung, while B, C, & D represent the anterior & posterior air sacs",
      hint: "Identify the compact gas-exchange organ, not the thin-walled air sacs around it.",
      teaching: "Label A points to the lung. B, C and D indicate air sacs, which keep air flowing through the lung in one direction.",
      image: "assets/images/questions/zama-5-29.png", imageAlt: "Bird respiratory system labelled A, B, C and D."
    },
    {
      id: "zama-s5-m30", source: "zama", section: 5, number: "5.30", kind: "main", year: "2023", page: 28,
      question: "Regarding the characteristics of birds, which of the following is correct",
      options: ["They have air sacs", "They are ectothermic organisms", "Their heart is made up of 3 chambers", "They have a urinary bladder"], answer: "A",
      explanation: "Birds are endothermic organisms, they lack a urinary bladder. Their heart is made up of 4 chambers & not 3. Air sacs are present around the lungs",
      hint: "Which feature belongs to the avian respiratory system?",
      teaching: "Birds have air sacs connected to their lungs, are endothermic, have four-chambered hearts and lack a urinary bladder."
    },
    {
      id: "zama-s5-m31", source: "zama", section: 5, number: "5.31", kind: "main", year: "2023", page: 29,
      question: "Which of the following organisms is an endotherm",
      options: ["Frog", "Snake", "Falcon", "Turtle"], answer: "C",
      explanation: "Birds (example - Falcon) are endotherms. The remaining organisms are reptiles (Ectotherms)",
      hint: "Which animal is a bird, capable of generating its own body heat?",
      teaching: "Falcons are birds, which are endotherms. Frogs, snakes and turtles are ectothermic."
    },
    {
      id: "zama-s5-m32", source: "zama", section: 5, number: "5.32", kind: "main", year: "2023", page: 29,
      question: "Which of the following groups of organisms lack a urinary bladder",
      options: ["Birds", "Reptiles", "Amphibians", "Mammals"], answer: "A",
      explanation: "Birds lack a urinary bladder",
      hint: "Which group has a lightweight body plan with no urinary bladder, an adaptation for flight?",
      teaching: "Birds lack a urinary bladder; uric acid is excreted as a paste with faeces. This reduces body weight for flight."
    },
    {
      id: "zama-s5-m33", source: "zama", section: 5, number: "5.33", kind: "main", year: "2023", page: 29,
      question: "The absence of which of the following is a flight adaptation in birds",
      options: ["Teeth", "Feathers on their legs", "Urinary bladder", "Small intestine"], answer: "C",
      explanation: "The absence of a urinary bladder in birds allows it to be lightweight thus making it one of the adaptations for flight",
      hint: "Which organ would store heavy liquid waste if it were present?",
      teaching: "Birds lack a urinary bladder, which keeps them lightweight. Other flight adaptations include feathers, lightweight bones and air sacs."
    },
    {
      id: "zama-s5-m34", source: "zama", section: 5, number: "5.34", kind: "main", year: "2024", page: 29,
      question: "What type of beak is seen in birds that feed on nectar in flowers",
      options: ["Long & Thin", "Sharp & Curved", "Short & Pointy", "Large & Wide"], answer: "A",
      explanation: "Hummingbirds have a long & thin beak, allowing them to probe deep into flowers in order to feed on nectar",
      hint: "Think of a hummingbird's beak probing deep into a flower tube.",
      teaching: "Nectar-feeding birds such as hummingbirds have long, thin, needle-like beaks that reach deep into flowers."
    },
    {
      id: "zama-s5-m35", source: "zama", section: 5, number: "5.35", kind: "main", year: "2023", page: 29,
      question: "In order for a bird to feed on rabbits & lizards, they need which of the following beaks",
      options: ["Wide & Pointy", "Long & Thin", "Sharp & Curved", "Pouchlike"], answer: "C",
      explanation: "Birds that feed on rabbits & lizards need a sharp & curved beak in order to rip up they prey's flesh",
      hint: "A predatory bird of prey needs a hooked beak for tearing meat.",
      teaching: "Raptors that eat rabbits and lizards have sharp, curved, hooked beaks for tearing flesh. Long thin beaks are for nectar, and pouch-like beaks scoop fish."
    },
    {
      id: "zama-s5-m36", source: "zama", section: 5, number: "5.36", kind: "main", year: "", page: 29,
      question: "Perching & chirping are characteristics of which of the following",
      options: ["Struthioniformes", "Passeriformes", "Sphenisciformes", "Emus"], answer: "B",
      explanation: "Birds that belong to the Passeriformes group both chirp & perch",
      hint: "Which order is often called the “perching birds” and includes crows and quails?",
      teaching: "Passeriformes are perching birds: their toe arrangement grips branches, and they include chirping songbirds such as crows and quails."
    },
    {
      id: "zama-s5-m37", source: "zama", section: 5, number: "5.37", kind: "main", year: "", page: 29,
      question: "Which of the following birds has paddle-shaped wings used for swimming",
      options: ["Penguin", "Duck", "Goose", "Pelican"], answer: "A",
      explanation: "Penguins have wings that are paddle-shaped, that they use for swimming",
      hint: "This flightless bird “flies” underwater with flipper-like wings.",
      teaching: "Penguins (Sphenisciformes) have paddle-shaped wings modified into flippers for swimming."
    },
    {
      id: "zama-s5-m38", source: "zama", section: 5, number: "5.38", kind: "main", year: "2023", page: 29,
      question: "Which of the following is a reason behind the extinction of some species of birds",
      options: ["Increased number of diseases", "Temperature", "Habitat Destruction", "Rainfall"], answer: "C",
      explanation: "Some species of birds are going extinct due to their habitats being destroyed",
      hint: "The notes also mention illegal bird trafficking alongside which threat?",
      teaching: "Habitat destruction (together with illegal trafficking) is a major cause of bird extinction."
    },
    {
      id: "zama-s5-m39", source: "zama", section: 5, number: "5.39", kind: "main", year: "2024", page: 31,
      question: "Organisms that have hair & breastfeed their young are classified as",
      options: ["Birds", "Amphibians", "Reptiles", "Mammals"], answer: "D",
      explanation: "Mammals have both hair & also breastfeed their young",
      hint: "Hair and mammary glands are the two defining features of which class?",
      teaching: "Mammals are the only class with hair and mammary glands that produce milk for their young."
    },
    {
      id: "zama-s5-m40", source: "zama", section: 5, number: "5.40", kind: "main", year: "2023", page: 31,
      question: "Which of the following substances is used in the formation of hair in mammals, & feathers in birds",
      options: ["Keratin", "Creatinine", "Calcitonin", "Thyroxine"], answer: "A",
      explanation: "Keratin is the main constituent of hair in mammals, & feathers in birds",
      hint: "Name the fibrous structural protein of hair, nails, hooves and feathers.",
      teaching: "Keratin is a tough fibrous protein that forms hair, nails, hooves, claws and feathers."
    },
    {
      id: "zama-s5-m41", source: "zama", section: 5, number: "5.41", kind: "main", year: "2023", page: 31,
      question: "The similarity seen between a falcon and a bat it",
      options: ["Reproduce through laying eggs", "Their bodies are covered by feathers", "Breathe using lungs", "They have a diaphragm"], answer: "C",
      explanation: "Bats are mammals, but falcons are birds, the feature they share in common is that they both breathe using lungs",
      hint: "One is a bird and one is a mammal; both are air-breathing vertebrates.",
      teaching: "Both falcons (birds) and bats (mammals) breathe with lungs. Bats have hair and a diaphragm, while falcons have feathers and lay eggs."
    },
    {
      id: "zama-s5-m42", source: "zama", section: 5, number: "5.42", kind: "main", year: "2023", page: 31,
      question: "How does a normal healthy person maintain a constant body temperature, if they are exposed to high heat & humidity",
      options: ["Increases body temperature", "Increased heart rate", "Increased sweating", "Increased release of hormones"], answer: "C",
      explanation: "When the body's temperature increases, the main way in which we maintain a constant temperature is through increasing the production of sweat",
      hint: "Evaporating water carries heat away from the skin; which cooling mechanism uses this?",
      teaching: "Sweat glands secrete sweat onto the skin; as it evaporates it carries heat away, cooling the body."
    },
    {
      id: "zama-s5-m43", source: "zama", section: 5, number: "5.43", kind: "main", year: "2023", page: 31,
      question: "Dogs pant during hot days. This helps them to",
      options: ["Find food", "Produce large amounts of sweat", "Escape dangerous areas", "Maintain a constant body temperature"], answer: "D",
      explanation: "Dogs pant in order to release heat from their bodies, & maintain a constant body temperature",
      hint: "Panting evaporates water from the tongue and airways; what is the purpose?",
      teaching: "Dogs have few sweat glands, so panting evaporates water from the mouth and respiratory tract to remove heat and keep body temperature stable."
    },
    {
      id: "zama-s5-m44", source: "zama", section: 5, number: "5.44", kind: "main", year: "2023", page: 31,
      question: "The structure that separates the thoracic cavity from the abdominal cavity is called",
      options: ["Chest muscles", "Abdominal muscles", "Diaphragm", "Ribs"], answer: "C",
      explanation: "The diaphragm is the muscle that separates the thoracic cavity from the abdominal cavity",
      hint: "This dome-shaped muscle is unique to mammals and drives breathing.",
      teaching: "The diaphragm is a sheet of muscle below the lungs that separates the thoracic cavity from the abdominal cavity and assists breathing."
    },
    {
      id: "zama-s5-m45", source: "zama", section: 5, number: "5.45", kind: "main", year: "2024", page: 31,
      question: "Zakaria was dissecting the remnants of a dead organism he found on an island. He noticed that it had a diaphragm, this organism is most likely a",
      options: ["Fox", "Turtle", "Toad", "Falcon"], answer: "A",
      explanation: "The diaphragm is only found in mammals. Out of the options, the fox is the only mammal",
      hint: "The diaphragm is a diagnostic feature of one vertebrate class; pick that animal.",
      teaching: "Only mammals have a diaphragm. Among the choices, the fox is the mammal; turtle is a reptile, toad an amphibian, falcon a bird."
    },
    {
      id: "zama-s5-m46", source: "zama", section: 5, number: "5.46", kind: "main", year: "2024", page: 31,
      question: "Which of the following animals has a diaphragm",
      options: ["Gazelle", "Crocodile", "Falcon", "Frog"], answer: "A",
      explanation: "The diaphragm is only found in mammals. The gazelle is the only mammal out of the options listed",
      hint: "Find the mammal in the list.",
      teaching: "The diaphragm is found only in mammals. The gazelle is a mammal; crocodile (reptile), falcon (bird) and frog (amphibian) are not."
    },
    {
      id: "zama-s5-m47", source: "zama", section: 5, number: "5.47", kind: "main", year: "2023", page: 31,
      question: "Which of the following shows the digestive tract of a fox",
      options: ["A", "B", "C", "D"], answer: "B",
      explanation: "Foxes are carnivores, so their digestive tract is similar to that shown in B",
      hint: "Foxes are carnivores; look for the relatively short, simple digestive tract without a rumen or large cecum.",
      teaching: "Foxes are carnivores, so they have a short, simple digestive tract. Option B shows the carnivore tract.",
      image: "assets/images/questions/zama-5-47.png", imageAlt: "Four labelled diagrams of mammal digestive tracts, A to D."
    },
    {
      id: "zama-s5-m48", source: "zama", section: 5, number: "5.48", kind: "main", year: "2023", page: 31,
      question: "In ruminant herbivores, cellulose is broken down in which of the following structure",
      options: ["Large intestine", "Mouth", "Small intestine", "Stomach"], answer: "D",
      explanation: "In ruminant herbivores cellulose is broken down by bacteria in the stomach",
      hint: "Ruminants have a multi-chambered stomach (rumen) full of cellulose-digesting microbes.",
      teaching: "In ruminant herbivores such as cows and deer, symbiotic bacteria in the stomach (rumen) break down cellulose."
    },
    {
      id: "zama-s5-m49", source: "zama", section: 5, number: "5.49", kind: "main", year: "2023", page: 31,
      question: "The organism in the picture belongs to which of the following groups",
      options: ["Herbivores", "Insectivores", "Carnivores", "Omnivores"], answer: "A",
      explanation: "This organism is a herbivore, due to the type & distribution of its teeth",
      hint: "Look for flat grinding molars and a gap (diastema) instead of sharp canine teeth.",
      teaching: "The skull has broad grinding molars and a diastema, with no large tearing canines — adaptations of a herbivore.",
      image: "assets/images/questions/zama-5-49.png", imageAlt: "Line drawing of a herbivore skull showing flat grinding teeth."
    },
    {
      id: "zama-s5-m50", source: "zama", section: 5, number: "5.50", kind: "main", year: "2023", page: 31,
      question: "Which of the following organisms is a monotreme",
      options: ["Opossum", "Kangaroo", "Echidnas", "Eared Seal"], answer: "C",
      explanation: "Echidnas are monotremes as they lay eggs",
      hint: "Which option is an egg-laying mammal?",
      teaching: "Echidnas (along with the duck-billed platypus) are monotremes — mammals that lay eggs."
    },
    {
      id: "zama-s5-m51", source: "zama", section: 5, number: "5.51", kind: "main", year: "2023", page: 31,
      question: "A student was looking for a Duck-Billed Platypus in an encyclopedia. Under what section would you expect him to find it",
      options: ["Birds", "Mammals", "Amphibians", "Reptiles"], answer: "B",
      explanation: "The Duck-Billed Platypus is a monotreme (mammal)",
      hint: "Although it lays eggs, it has hair and mammary glands; what class is it?",
      teaching: "The duck-billed platypus is a monotreme, a group of egg-laying mammals, so it belongs under Mammals."
    },
    {
      id: "zama-s5-m52", source: "zama", section: 5, number: "5.52", kind: "main", year: "2023", page: 31,
      question: "Which of the following organisms is a monotreme",
      options: ["Duck-Billed Platypus", "Kangaroo", "Whale", "Monkey"], answer: "A",
      explanation: "The Duck-Billed Platypus belongs to the monotreme group of mammals",
      hint: "Which mammal lays eggs?",
      teaching: "The duck-billed platypus is a monotreme (egg-laying mammal). Kangaroos are marsupials; whales and monkeys are placentals."
    },
    {
      id: "zama-s5-m53", source: "zama", section: 5, number: "5.53", kind: "main", year: "2023", page: 31,
      question: "Which of the following animals does not lay eggs",
      options: ["Duck-Billed Platypus", "Echidnas", "Bats", "Penguins"], answer: "C",
      explanation: "Bats do not lay eggs, but give birth to live young",
      hint: "Monotremes and birds lay eggs; which mammal here gives birth to live young?",
      teaching: "Bats are placental mammals and give birth to live young. Platypuses and echidnas are egg-laying monotremes; penguins are egg-laying birds."
    },
    {
      id: "zama-s5-m54", source: "zama", section: 5, number: "5.54", kind: "main", year: "2023", page: 32,
      question: "The organism in the image belongs to which group of mammals",
      options: ["Monotremes", "Placentals", "Egg Laying", "Marsupials"], answer: "D",
      explanation: "The organism in the image is a Kangaroo, it belongs to the marsupial group of mammals",
      hint: "Identify the pictured animal and recall that it carries its young in a pouch.",
      teaching: "The pictured animal is a kangaroo. Kangaroos are marsupials (pouched mammals) with a short gestation period and young that finish developing in the pouch.",
      image: "assets/images/questions/zama-5-54.png", imageAlt: "Photograph of a kangaroo."
    },
    {
      id: "zama-s5-m55", source: "zama", section: 5, number: "5.55", kind: "main", year: "2024", page: 32,
      question: "Keratin is found in all of the following except",
      options: ["Gazelle Horn", "Sheep Wool", "Mouse Bones", "Vulture Claw"], answer: "C",
      explanation: "Mouse bones are not made up of keratin",
      hint: "Which structure is hardened with calcium phosphate rather than keratin?",
      teaching: "Horns, wool and claws are keratin structures. Bones are made of collagen and mineralised with calcium phosphate, not keratin."
    },
    {
      id: "zama-s5-m56", source: "zama", section: 5, number: "5.56", kind: "main", year: "2024", page: 32,
      question: "Which of the following organisms is a mammal",
      options: ["Shark", "Penguin", "Dolphin", "Octopus"], answer: "C",
      explanation: "Dolphins are mammals",
      hint: "It lives in water but breathes air with lungs and nurses its young with milk.",
      teaching: "Dolphins are marine mammals: they breathe with lungs, are endothermic, have hair in early life and nurse their young. Sharks are fish, penguins birds, octopuses molluscs."
    },
    {
      id: "zama-s5-m57", source: "zama", section: 5, number: "5.57", kind: "main", year: "2023", page: 33,
      question: "Bats are classified as",
      options: ["Birds", "Mammals", "Reptiles", "Rodentia"], answer: "B",
      explanation: "Bats are mammals",
      hint: "They fly, but they have hair and mammary glands and give birth to live young.",
      teaching: "Bats are the only mammals capable of true flight; they have hair, mammary glands and a diaphragm."
    },
    {
      id: "zama-s5-m58", source: "zama", section: 5, number: "5.58", kind: "main", year: "2023", page: 33,
      question: "Eared Seals belong to what group",
      options: ["Proboscidea", "Sirenia", "Primates", "Xenarthra"], answer: "B",
      explanation: "Eared seals belong to the Sirenia group of mammals",
      hint: "The source groups eared seals with dugongs and manatees; which order is that?",
      teaching: "The source notes place eared seals in the order Sirenia, alongside dugongs and manatees."
    },
    {
      id: "zama-s5-m59", source: "zama", section: 5, number: "5.59", kind: "main", year: "2023", page: 33,
      question: "Which of the following organisms have been correctly paired together based on their classification",
      options: ["Lion & Whale", "Shark & Whale", "Bat & Falcon", "Crocodile & Frog"], answer: "A",
      explanation: "Lions & whales are both mammals",
      hint: "Find the pair in which both animals belong to the same class.",
      teaching: "A lion and a whale are both mammals. Shark (fish)/whale (mammal), bat (mammal)/falcon (bird), and crocodile (reptile)/frog (amphibian) are mismatched."
    },
    {
      id: "zama-s5-m60", source: "zama", section: 5, number: "5.60", kind: "main", year: "", page: 33,
      question: "Pikas belong to which of the following groups",
      options: ["Rodentia", "Carnivora", "Lagomorpha", "Artiodactyla"], answer: "C",
      explanation: "Pikas are mountain dwelling rabbits, they belong to the Lagomorpha group",
      hint: "Pikas are small mountain-dwelling relatives of rabbits; which order includes rabbits?",
      teaching: "Pikas are lagomorphs (order Lagomorpha), the group that also includes rabbits. They are not rodents."
    },
    /* ---------- Try It? ---------- */
    {
      id: "zama-s5-t01", source: "zama", section: 5, number: "5.1", kind: "try", year: "", page: 23,
      question: "All of the following are functions of fins except",
      options: ["Propulsion", "Balance", "Feeding", "Movement"], answer: "C",
      explanation: "", hint: "The notes list balance, steering and propulsion; which one is not a fin function?", teaching: "Fins are used for balance, steering, propulsion and movement. Feeding is not a fin function."
    },
    {
      id: "zama-s5-t02", source: "zama", section: 5, number: "5.2", kind: "try", year: "", page: 23,
      question: "Which of the following correctly describes the composition of a fish heart",
      options: ["2 Atria, 1 Ventricle", "2 Atria, 2 Ventricles", "1 Atrium, 1 Ventricle", "1 Atrium, 2 Ventricles"], answer: "C",
      explanation: "", hint: "A fish heart has one atrium and one ventricle, with single circulation.", teaching: "Fish have a two-chambered heart: one atrium receives blood and one ventricle pumps it to the gills."
    },
    {
      id: "zama-s5-t03", source: "zama", section: 5, number: "5.3", kind: "try", year: "", page: 23,
      question: "Sharks have what type of scales",
      options: ["Placoid", "Cycloid", "Ganoid", "Ctenoid"], answer: "A",
      explanation: "", hint: "The notes pair this scale type with sharks.", teaching: "Sharks have placoid scales (tooth-like denticles) covering their skin."
    },
    {
      id: "zama-s5-t04", source: "zama", section: 5, number: "5.4", kind: "try", year: "", page: 23,
      question: "Ganoid scales are seen in which of the following",
      options: ["Stingrays", "Gar", "Bass", "Sharks"], answer: "B",
      explanation: "", hint: "Which primitive bony fish is named as the ganoid-scale example?", teaching: "Gar have ganoid scales, which are hard, diamond-shaped and enamel-covered."
    },
    {
      id: "zama-s5-t05", source: "zama", section: 5, number: "5.5", kind: "try", year: "", page: 23,
      question: "All the following are examples of cartilaginous fish except",
      options: ["Sharks", "Rays", "Skates", "Lamprey"], answer: "D",
      explanation: "", hint: "Which option is a jawless fish without a cartilaginous skeleton like sharks?", teaching: "Sharks, rays and skates are cartilaginous fish. Lampreys are jawless fish."
    },
    {
      id: "zama-s5-t06", source: "zama", section: 5, number: "5.6", kind: "try", year: "", page: 23,
      question: "Greasy groupers belong to which of the following groups of organisms",
      options: ["Bony Fish", "Cartilaginous Fish", "Jawless Fish", "Amphibians"], answer: "A",
      explanation: "", hint: "Greasy grouper is the bony fish used as the swim-bladder example.", teaching: "Greasy groupers are bony fish (class Osteichthyes), with a swim bladder and bony skeleton."
    },
    {
      id: "zama-s5-t07", source: "zama", section: 5, number: "5.7", kind: "try", year: "", page: 25,
      question: "The amphibian heart is made up of how many chambers",
      options: ["1 Atrium, 1 Ventricle", "1 Atrium, 2 Ventricles", "2 Atria, 2 Ventricles", "2 Atria, 1 Ventricle"], answer: "D",
      explanation: "", hint: "Amphibian hearts have two atria and one ventricle.", teaching: "The amphibian heart has three chambers: two atria and one ventricle."
    },
    {
      id: "zama-s5-t08", source: "zama", section: 5, number: "5.8", kind: "try", year: "", page: 25,
      question: "Which of the following belongs to Caudata group",
      options: ["Caecilia", "Toad", "Newt", "Frog"], answer: "C",
      explanation: "", hint: "Caudata includes salamanders and newts — the tailed amphibians.", teaching: "Caudata (tailed amphibians) includes salamanders and newts. Frogs and toads are Anura; caecilians are Gymnophiona."
    },
    {
      id: "zama-s5-t09", source: "zama", section: 5, number: "5.9", kind: "try", year: "", page: 25,
      question: "The Cloaca is responsible for collecting which of the followings substances, before being released from the body",
      options: ["Gametes", "Fecal Matter", "Urine", "All of the above"], answer: "D",
      explanation: "", hint: "The cloaca is a common chamber for digestive, urinary and reproductive products.", teaching: "The cloaca collects faeces, urine and gametes before they leave the body — hence “all of the above”."
    },
    {
      id: "zama-s5-t10", source: "zama", section: 5, number: "5.10", kind: "try", year: "", page: 27,
      question: "Tuataras belong to which of the following groups of reptiles",
      options: ["Testudinata", "Crocodilia", "Squamata", "Sphenodontia"], answer: "D",
      explanation: "", hint: "The notes list tuataras as the example for one reptilian order.", teaching: "Tuataras belong to the order Sphenodontia, a group of lizard-like reptiles."
    },
    {
      id: "zama-s5-t11", source: "zama", section: 5, number: "5.11", kind: "try", year: "", page: 27,
      question: "Which of the following reptiles has a carapace",
      options: ["Crocodiles", "Turtles", "Lizards", "Snakes"], answer: "B",
      explanation: "", hint: "A carapace is the hard upper shell of tortoises and turtles.", teaching: "Turtles and tortoises (Testudinata) have a hard shell called a carapace."
    },
    {
      id: "zama-s5-t12", source: "zama", section: 5, number: "5.12", kind: "try", year: "", page: 29,
      question: "The bird heart is made up of how many chambers",
      options: ["2 Atria, 2 Ventricles", "2 Atria, 1 Ventricle", "1 Atrium, 1 Ventricle", "1 Atrium, 2 Ventricles"], answer: "A",
      explanation: "", hint: "Birds have a four-chambered heart like mammals.", teaching: "The bird heart has four chambers: two atria and two ventricles, keeping oxygenated and deoxygenated blood separate."
    },
    {
      id: "zama-s5-t13", source: "zama", section: 5, number: "5.13", kind: "try", year: "", page: 29,
      question: "Ostriches belong to which of the following groups",
      options: ["Anseriformes", "Strigiformes", "Struthioniformes", "Sphenisciformes"], answer: "C",
      explanation: "", hint: "Which order contains the flightless ratites such as ostriches and emus?", teaching: "Ostriches and emus are flightless birds in the order Struthioniformes."
    },
    {
      id: "zama-s5-t14", source: "zama", section: 5, number: "5.14", kind: "try", year: "", page: 29,
      question: "Which of the following birds belongs to the Anseriformes group",
      options: ["Penguin", "Duck", "Crow", "Owl"], answer: "B",
      explanation: "", hint: "Anseriformes are waterbirds with webbed feet, such as ducks and geese.", teaching: "Ducks and geese are Anseriformes — waterbirds with webbed feet."
    },
    {
      id: "zama-s5-t15", source: "zama", section: 5, number: "5.15", kind: "try", year: "", page: 32,
      question: "The composition of a mammal's heart is",
      options: ["2 Atria, 1 Ventricle", "1 Atrium, 1 Ventricle", "1 Atrium. 2 Ventricles", "2 Atria. 2 Ventricles"], answer: "D",
      explanation: "", hint: "Mammals have a completely separated four-chambered heart.", teaching: "The mammalian heart has four chambers: two atria and two ventricles, supporting double circulation."
    },
    {
      id: "zama-s5-t16", source: "zama", section: 5, number: "5.16", kind: "try", year: "", page: 32,
      question: "Which of the following correctly describes the uterus",
      options: ["Muscular organ that incubates offspring", "Collects faeces, & urine", "Provides offspring with oxygen and nutrients", "Regulates body temperature"], answer: "A",
      explanation: "", hint: "The uterus houses the developing embryo; the placenta is the exchange organ.", teaching: "The uterus is a muscular organ in which the offspring develops. The placenta (not the uterus itself) provides oxygen and nutrients."
    },
    {
      id: "zama-s5-t17", source: "zama", section: 5, number: "5.17", kind: "try", year: "", page: 32,
      question: "Humans are an example of",
      options: ["Placentals", "Monotremes", "Marsupials", "None of the above"], answer: "A",
      explanation: "", hint: "Humans have a long gestation and a placenta, and give birth to well-developed young.", teaching: "Humans are placental mammals: the embryo develops in the uterus nourished via a placenta."
    }
  ];
  window.BIO_QUESTIONS = (window.BIO_QUESTIONS || []).concat(q);
})();
