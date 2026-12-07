// Flashcard decks, the sorting drill, and the topic -> review-source map.

// Where to review this: every topic used in a question bank needs an entry here.
window.REVIEW_SOURCES = {
  // Cellular Respiration Overview
  "Purpose of cellular respiration": "Cellular Respiration notes, and the Cellular Respiration reading.",
  "Equation for aerobic respiration": "Cellular Respiration notes, and the chemical equations at the end of the Cellular Respiration reading.",
  "Mitochondria": "Cellular Respiration notes, the organelle question at the top of page one.",
  "Electron carriers": "Cellular Respiration notes, and question 3 of the Cellular Respiration reading.",
  "ATP structure": "Cellular Respiration notes, the How does ATP work? panel.",
  "ATP and ADP cycle": "Cellular Respiration notes, the ATP diagram you completed.",
  "Heat and endotherms": "Cellular Respiration notes, the box beside the stages of aerobic respiration.",
  "Respiration and photosynthesis": "Cellular Respiration reading, the last question on how the two processes connect.",
  "Exercise and oxygen demand": "The Effects of Exercise lab and the 3.3 slides, plus the lactic acid section of the Cellular Respiration reading.",
  "Aerobic vs anaerobic": "Cellular Respiration reading, and the Venn diagram in your notes.",

  // Glycolysis, Krebs and the ETC
  "Glycolysis": "Cellular Respiration notes, the Glycolysis panel, and the Cellular Respiration reading.",
  "Krebs cycle": "Cellular Respiration notes, the Krebs Cycle panel, and the Cellular Respiration reading.",
  "Electron transport chain": "Cellular Respiration notes, the closer look at the Electron Transport Chain diagram.",
  "Final electron acceptor": "Cellular Respiration notes, the electron transport chain paragraph.",
  "Chemiosmosis": "Cellular Respiration notes, the electron transport chain paragraph and diagram.",
  "Oxidative phosphorylation": "Cellular Respiration notes, the How does ATP work? panel.",
  "Comparing ATP yields": "Cellular Respiration notes, the three stage panels side by side.",

  // Fermentation
  "Fermentation basics": "Cellular Respiration notes, the fermentation line, and the Cellular Respiration reading.",
  "Fermentation location": "Cellular Respiration reading, the question on where fermentation takes place.",
  "Lactic acid fermentation": "Cellular Respiration notes, the lactic acid fermentation panel, and the reading.",
  "Foods from fermentation": "Cellular Respiration reading, the question on foods made with lactic acid.",
  "Alcoholic fermentation": "Cellular Respiration notes, the ethanol fermentation panel, and the reading.",
  "Yeast and bread": "Cellular Respiration reading, the question on yeast and bread dough.",
  "Yeast": "Cellular Respiration reading, the question on what yeast are.",
  "Comparing respiration and fermentation": "The aerobic respiration versus fermentation Venn diagram in your notes.",

  // Photosynthesis and the Chloroplast
  "Photosynthesis equation": "Photosynthesis Stations, Station 1, and your Photosynthesis notes.",
  "Role of sunlight": "Photosynthesis Stations, Station 1.",
  "Chloroplast structure": "Photosynthesis Stations, Station 2, and the Photosynthesis Virtual Lab.",
  "Pigments": "Photosynthesis Stations, Station 3, the pigment table.",
  "Why leaves are green": "Photosynthesis Virtual Lab, Section 3, and Station 3.",
  "Temperature and enzymes": "Photosynthesis Stations, Station 5, and the graph you built there.",
  "Leaf structure": "Photosynthesis Virtual Lab, Section 3, and Station 4.",

  // Light Reactions and the Calvin Cycle
  "Light-dependent reactions": "Photosynthesis notes, the light-dependent reaction page, and Station 7.",
  "Splitting water": "Photosynthesis notes, the panel on replacing lost electrons, and Station 7.",
  "Photosystems": "Photosynthesis Virtual Lab, Section 5, and your Photosynthesis notes.",
  "Proton gradient": "Photosynthesis notes, the hydrogen ions and ATP synthase panel.",
  "Linking the two stages": "Photosynthesis Virtual Lab, Section 4, and Station 8.",
  "Calvin cycle": "Photosynthesis Stations, Station 8, and the Photosynthesis Virtual Lab, Section 6.",
  "Building biomass": "Photosynthesis Virtual Lab, Section 4.",

  // Homeostasis and Feedback
  "Definition of homeostasis": "Homeostasis notes, the definition box, and the Feedback Mechanisms slides.",
  "Parts of a feedback loop": "Homeostasis notes, the vocabulary list down the left side.",
  "Negative feedback": "Homeostasis notes, the negative feedback loop, and the Feedback Mechanisms slides.",
  "Positive feedback": "Homeostasis notes, the childbirth loop, and the Feedback Mechanisms slides.",
  "Homer-ostasis Lab": "The Homer-ostasis Lab directions and your own lab worksheet.",

  // Homeostasis in Plants
  "Stomatal regulation": "How Plants Maintain Homeostasis reading, section 1, and your Model 1.",
  "Osmoregulation and turgor pressure": "How Plants Maintain Homeostasis reading, section 2, and your Model 2.",
  "Transpiration and cooling": "How Plants Maintain Homeostasis reading, section 3, and your Model 3.",
  "Phototropism and auxin": "How Plants Maintain Homeostasis reading, section 4, and your Model 4.",
  "Seasonal adjustments": "How Plants Maintain Homeostasis reading, section 5, and your Model 5."
};

// Vocabulary flashcards, drawn from Unit 3 notes, readings and labs.
window.DECK_VOCAB = [
  ["Cellular respiration", "The set of chemical reactions that convert the chemical energy in nutrients into ATP that cells can use."],
  ["ATP", "Adenosine triphosphate. The energy currency of the cell. Energy is stored in the unstable bond between the second and third phosphate groups."],
  ["ADP", "Adenosine diphosphate. What ATP becomes after the third phosphate group is removed and its energy spent."],
  ["Glycolysis", "The first stage of respiration. Glucose is split in the cytoplasm into 2 pyruvic acid, with a net gain of 2 ATP and 2 NADH. No oxygen required."],
  ["Krebs cycle", "The stage in the mitochondrial matrix where pyruvic acid is broken down, releasing carbon dioxide and loading electron carriers."],
  ["Electron transport chain", "A series of proteins in the inner mitochondrial membrane. Electrons passing along it drive proton pumping and produce the most ATP of any stage."],
  ["Electron carriers", "NADH and FADH2. Coenzymes that accept high energy electrons and deliver them to the electron transport chain."],
  ["Chemiosmosis", "The flow of hydrogen ions back through ATP synthase, down their gradient, which drives the formation of ATP from ADP."],
  ["Oxidative phosphorylation", "Adding a phosphate group to ADP to make ATP during aerobic respiration. Named for the oxygen it requires."],
  ["Aerobic respiration", "Cellular respiration in the presence of oxygen. Produces far more ATP than anaerobic pathways."],
  ["Anaerobic respiration", "Cellular respiration in the absence of oxygen."],
  ["Fermentation", "Anaerobic respiration that follows glycolysis in the cytoplasm when oxygen is unavailable."],
  ["Lactic acid fermentation", "Pyruvic acid is converted to lactic acid and NAD+. Causes the burning in muscles during hard exercise, and makes yogurt, cheese and pickles."],
  ["Alcoholic fermentation", "Pyruvic acid is converted to ethanol, carbon dioxide and 2 ATP. The carbon dioxide is what makes bread rise."],
  ["Photosynthesis", "The process by which organisms transform light energy into chemical energy stored in glucose."],
  ["Chloroplast", "The organelle where photosynthesis happens. Contains pigments that capture light energy."],
  ["Thylakoid", "A membrane sac inside the chloroplast where the light-dependent reactions occur."],
  ["Granum", "A stack of thylakoids inside a chloroplast."],
  ["Stroma", "The fluid surrounding the thylakoids, where the Calvin cycle takes place."],
  ["Chlorophyll", "The main photosynthetic pigment. Absorbs mostly red and blue light and reflects green, which is why leaves look green."],
  ["Carotenoids", "Accessory pigments that absorb light chlorophyll cannot use and protect the plant from excess light and UV damage."],
  ["Light-dependent reaction", "The stage in the thylakoid membranes that uses light to split water, release oxygen, and produce ATP and NADPH."],
  ["Calvin cycle", "The light-independent reaction. Runs in the stroma and uses ATP and NADPH to convert carbon dioxide into glucose."],
  ["Photosystem", "A protein and pigment complex in the thylakoid membrane that absorbs light energy and excites electrons."],
  ["Stomata", "Microscopic pores on a leaf that control gas exchange and water loss."],
  ["Guard cells", "The pair of cells surrounding each stoma. They swell with water to open the pore and lose water to close it."],
  ["Homeostasis", "The process by which a living organism maintains a stable internal environment despite changes in its external environment."],
  ["Stimulus", "A change in the environment that initiates a response."],
  ["Receptor", "Nerve endings that pick up a change in the environment."],
  ["Control center", "An area of the brain that processes the information and decides how to respond."],
  ["Effector", "A muscle or gland that is targeted to initiate a response."],
  ["Response", "The change that occurs to get the organism back to homeostasis."],
  ["Negative feedback", "A change in one direction produces a change in the other. Reverses the stimulus and maintains homeostasis."],
  ["Positive feedback", "A change in one direction is followed by a change in the same direction. Increases the stimulus and does not maintain homeostasis."],
  ["Transpiration", "The movement of water up from the roots and out of the leaf surface, which carries heat away and cools the plant."],
  ["Turgor pressure", "The pressure of water inside a plant cell pushing against the cell wall, which keeps stems upright and leaves firm."],
  ["Auxin", "A plant growth hormone that collects on the shaded side of a stem, lengthening those cells so the plant bends toward light."],
  ["Phototropism", "Growth of a plant toward a light source, driven by the redistribution of auxin."]
];

// Root words. Derived from the Unit 3 terms above, not from a vocabulary sheet.
window.DECK_ROOTS = [
  ["photo-", "light"],
  ["syn-", "together"],
  ["chloro-", "green"],
  ["-plast", "formed body"],
  ["glyco-", "sugar"],
  ["-lysis", "splitting"],
  ["aero-", "air"],
  ["an-", "without"],
  ["homeo-", "same"],
  ["-stasis", "standing still"],
  ["trans-", "across"],
  ["-spiration", "breathing"],
  ["thermo-", "heat"],
  ["hypo-", "under"],
  ["tropo-", "turning"],
  ["auto-", "self"],
  ["hetero-", "other"],
  ["mito-", "thread"]
];

// Sorting drill: which process does the clue belong to?
window.SORT_CHOICES = ["Photosynthesis", "Cellular respiration", "Both"];
window.DECK_SORT = [
  ["Takes place in the chloroplast", "Photosynthesis"],
  ["Takes place in the mitochondrion", "Cellular respiration"],
  ["Produces ATP", "Both"],
  ["Releases oxygen as a byproduct", "Photosynthesis"],
  ["Uses oxygen as the final electron acceptor", "Cellular respiration"],
  ["Uses an electron transport chain", "Both"],
  ["Builds glucose from carbon dioxide", "Photosynthesis"],
  ["Breaks glucose down to release energy", "Cellular respiration"],
  ["Uses ATP synthase and a proton gradient", "Both"],
  ["Happens in the thylakoid membranes", "Photosynthesis"],
  ["Happens in the cytoplasm", "Cellular respiration"],
  ["Releases carbon dioxide", "Cellular respiration"],
  ["Takes in carbon dioxide", "Photosynthesis"],
  ["Happens in plant cells", "Both"],
  ["Requires light energy", "Photosynthesis"],
  ["Involves NADPH", "Photosynthesis"],
  ["Involves NADH and FADH2", "Cellular respiration"],
  ["Splits water", "Photosynthesis"],
  ["Produces water", "Cellular respiration"],
  ["Involves a cycle named after a scientist", "Both"]
];
