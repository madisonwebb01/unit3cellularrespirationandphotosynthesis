// Section 3: Fermentation
window.BANK_FERMENTATION = [
  {
    n: 1,
    topic: "Fermentation basics",
    stem: "<b>Fermentation is best described as:</b>",
    opts: [
      ["aerobic respiration that happens very quickly", 0, "Aerobic means oxygen is present. Fermentation is defined by the absence of oxygen."],
      ["anaerobic respiration that takes place without oxygen", 1, "Correct. Your notes define fermentation as anaerobic, meaning it runs in the absence of oxygen."],
      ["the first stage of aerobic respiration", 0, "Glycolysis is the first stage. Fermentation is what follows glycolysis only when oxygen is missing."],
      ["a process that only bacteria can carry out", 0, "Your own muscle cells ferment during hard exercise, and yeast are fungi rather than bacteria."]
    ]
  },
  {
    n: 2,
    topic: "Fermentation location",
    stem: "<b>Where in the cell does fermentation take place?</b>",
    opts: [
      ["Mitochondrial matrix", 0, "The matrix is for the Krebs cycle, which requires oxygen to keep running."],
      ["Cytoplasm", 1, "Correct. Fermentation follows straight on from glycolysis, and both happen in the cytoplasm."],
      ["Inner mitochondrial membrane", 0, "That membrane holds the electron transport chain, which needs oxygen as the final acceptor."],
      ["Nucleus", 0, "The nucleus stores DNA and has no role in breaking down glucose."]
    ]
  },
  {
    n: 3,
    topic: "Lactic acid fermentation",
    stem: "You sprint until your muscles burn and your breathing cannot keep up with oxygen demand.<br><b>What happens to the pyruvic acid your cells produced during glycolysis?</b>",
    opts: [
      ["It enters the Krebs cycle anyway", 0, "The Krebs cycle cannot run without oxygen, so the pyruvic acid has to go somewhere else."],
      ["It is converted to lactic acid and NAD+", 1, "Correct. Lactic acid fermentation converts the pyruvic acid into lactic acid, and regenerating NAD+ is what lets glycolysis keep going."],
      ["It is converted to ethanol and carbon dioxide", 0, "That is alcoholic fermentation, which happens in yeast rather than in human muscle."],
      ["It is exhaled as carbon dioxide", 0, "Pyruvic acid is a three carbon molecule in the cytoplasm, not a gas that can leave through the lungs."]
    ]
  },
  {
    n: 4,
    topic: "Lactic acid fermentation",
    stem: "<b>What causes the sore burning sensation in your muscles during strenuous exercise?</b>",
    opts: [
      ["Carbon dioxide gas collecting in the muscle tissue", 0, "Lactic acid fermentation produces no carbon dioxide. Only the alcoholic pathway does."],
      ["Lactic acid building up in the muscle cells", 1, "Correct. Lactic acid is the byproduct of fermentation, and the buildup is what you feel as burning."],
      ["Ethanol accumulating in the bloodstream", 0, "Human cells cannot produce ethanol. That pathway belongs to yeast and some bacteria."],
      ["Oxygen collecting faster than the cells can use it", 0, "The burning happens because oxygen is short, not because there is too much."]
    ]
  },
  {
    n: 5,
    topic: "Foods from fermentation",
    stem: "<b>Which group of foods is made using lactic acid produced by prokaryotic bacteria?</b>",
    opts: [
      ["Bread, beer, and wine", 0, "These come from alcoholic fermentation carried out by yeast, which are fungi rather than bacteria."],
      ["Yogurt, cheese, and pickles", 1, "Correct. Your reading lists yogurt, cheeses, buttermilk, sour cream, and pickles as lactic acid products."],
      ["Fruit juice and honey", 0, "Neither is a fermented product. Both are collected rather than produced by microbes."],
      ["Rice and pasta", 0, "These are starches that get cooked, with no fermentation step involved."]
    ]
  },
  {
    n: 6,
    topic: "Alcoholic fermentation",
    stem: "<b>What are the products of alcoholic fermentation?</b>",
    opts: [
      ["Lactic acid and NAD+", 0, "These come from the lactic acid pathway, which is the alternative branch after glycolysis."],
      ["Ethanol, carbon dioxide, and 2 ATP", 1, "Correct. The pyruvic acid from glycolysis is converted into ethanol alcohol and carbon dioxide, with a yield of two ATP."],
      ["Water and carbon dioxide", 0, "These are the products of aerobic respiration, which requires oxygen."],
      ["Glucose and oxygen", 0, "These are photosynthesis products. Fermentation consumes glucose rather than making it."]
    ]
  },
  {
    n: 7,
    topic: "Yeast and bread",
    stem: "Bread dough rises and the baked loaf is full of small air spaces.<br><b>What produced those spaces?</b>",
    opts: [
      ["Bubbles of carbon dioxide released by yeast during fermentation", 1, "Correct. Yeast ferment in the dough and release carbon dioxide gas, and the bubbles become the air spaces in the slice."],
      ["Bubbles of oxygen released by yeast during respiration", 0, "No form of respiration releases oxygen. That only happens in photosynthesis."],
      ["Steam from the water in the dough escaping during baking", 0, "The dough rises before it goes in the oven, so the gas has to come from the yeast."],
      ["Ethanol evaporating out of the dough", 0, "Ethanol does bake off, but the bubbles are formed by the gas the yeast release."]
    ]
  },
  {
    n: 8,
    topic: "Yeast",
    stem: "<b>What kind of organism is yeast?</b>",
    opts: [
      ["A type of bacteria", 0, "This is a common mix up. Yeast are eukaryotes with a nucleus, while bacteria are prokaryotes."],
      ["A unicellular fungus", 1, "Correct. Your reading identifies yeast as unicellular fungi, which is why their fermentation differs from the bacterial kind."],
      ["A single celled plant", 0, "Yeast have no chloroplasts and cannot photosynthesize, so they are not plants."],
      ["A type of virus", 0, "Viruses are not cells and carry out no metabolism of their own."]
    ]
  },
  {
    n: 9,
    topic: "Comparing respiration and fermentation",
    stem: "<b>Which statement is true of BOTH aerobic respiration and fermentation?</b>",
    opts: [
      ["Both require oxygen", 0, "Only aerobic respiration requires oxygen. Fermentation is the pathway cells use precisely when oxygen runs short."],
      ["Both begin with glycolysis and produce ATP", 1, "Correct. Your Venn diagram places breaking down glucose, starting with glycolysis, and producing ATP in the shared middle section."],
      ["Both produce water and carbon dioxide", 0, "Water and carbon dioxide are aerobic products. Lactic acid fermentation produces neither."],
      ["Both use oxygen as the final electron acceptor", 0, "In fermentation pyruvate or a derivative of it accepts the electrons instead."]
    ]
  },
  {
    n: 10,
    topic: "Comparing ATP yields",
    stem: "A yeast cell is moved from a sealed container with no oxygen into open air.<br><b>What happens to the amount of ATP it can produce from each glucose molecule?</b>",
    opts: [
      ["It stays the same, because glycolysis runs either way", 0, "Glycolysis does run either way, but with oxygen the cell can also run the Krebs cycle and the electron transport chain on top of it."],
      ["It increases a great deal, because aerobic respiration produces far more ATP", 1, "Correct. Aerobic respiration produces much more ATP per glucose than fermentation does, so access to oxygen is a large gain."],
      ["It decreases, because oxygen interferes with glycolysis", 0, "Oxygen does not block glycolysis. It opens up the two additional stages that follow."],
      ["It drops to zero, because yeast can only ferment", 0, "Yeast respire aerobically whenever oxygen is available and only ferment when it is not."]
    ]
  }
];
