// Section 2: Glycolysis, Krebs and the Electron Transport Chain
window.BANK_STAGES = [
  {
    n: 1,
    topic: "Glycolysis",
    stem: "A muscle cell has plenty of oxygen available and begins breaking down a glucose molecule.<br><b>Where does glycolysis take place in this cell?</b>",
    opts: [
      ["Cytoplasm", 1, "Correct. Glycolysis runs in the cytoplasm, which is part of why it can happen whether or not oxygen is around."],
      ["Mitochondrial matrix", 0, "The matrix hosts the Krebs cycle. Glucose has already been split before anything enters the mitochondrion."],
      ["Inner mitochondrial membrane", 0, "That membrane holds the electron transport chain, the last stage rather than the first."],
      ["Intermembrane space", 0, "This is the space protons get pumped into. No stage of respiration is carried out there."]
    ]
  },
  {
    n: 2,
    topic: "Glycolysis",
    stem: "Glycolysis uses 2 ATP to get started and produces 4 ATP by the end.<br><b>What is the net ATP gain from glycolysis?</b>",
    opts: [
      ["4 ATP", 0, "That is the gross amount produced. The 2 ATP invested at the start have to be subtracted."],
      ["2 ATP", 1, "Correct. Four produced minus two invested leaves a net gain of two ATP."],
      ["6 ATP", 0, "Nothing in glycolysis yields six. Adding the invested and produced amounts together instead of subtracting gives this number."],
      ["0 ATP", 0, "Glycolysis does come out ahead. If it broke even the cell would get nothing from it and fermentation could not sustain a cell at all."]
    ]
  },
  {
    n: 3,
    topic: "Glycolysis",
    stem: "<b>Besides ATP, what two products does glycolysis hand off from one glucose molecule?</b>",
    opts: [
      ["2 pyruvic acid and 2 NADH", 1, "Correct. The pyruvic acid moves on to the Krebs cycle when oxygen is present, and the NADH carries electrons to the electron transport chain."],
      ["2 lactic acid and 2 NAD+", 0, "Lactic acid only appears if the cell goes on to ferment. It is not a product of glycolysis itself."],
      ["6 carbon dioxide and 2 ATP", 0, "Carbon dioxide is released during the Krebs cycle, not during glycolysis."],
      ["2 ethanol and 2 carbon dioxide", 0, "These are alcoholic fermentation products, which come after glycolysis and only without oxygen."]
    ]
  },
  {
    n: 4,
    topic: "Glycolysis",
    stem: "<b>What are two advantages of glycolysis?</b>",
    opts: [
      ["It produces the most ATP and it recycles carbon dioxide", 0, "The electron transport chain produces the most ATP by a wide margin, and glycolysis does not release carbon dioxide."],
      ["It is very fast and it does not need oxygen", 1, "Correct. Speed plus independence from oxygen is why glycolysis can supply energy the moment a cell's demand spikes."],
      ["It happens in the mitochondria and produces water", 0, "Glycolysis happens in the cytoplasm, and water is a product of the electron transport chain."],
      ["It requires no enzymes and uses no ATP", 0, "Glycolysis is enzyme driven and spends two ATP getting started."]
    ]
  },
  {
    n: 5,
    topic: "Krebs cycle",
    stem: "<b>Where does the Krebs cycle occur, and what waste gas does it release?</b>",
    opts: [
      ["Cytoplasm, releasing oxygen", 0, "The cytoplasm is where glycolysis runs, and no stage of respiration releases oxygen."],
      ["Mitochondrial matrix, releasing carbon dioxide", 1, "Correct. Pyruvic acid is broken down in the matrix, and the carbon dioxide produced is the gas you exhale."],
      ["Inner mitochondrial membrane, releasing water", 0, "Water forms at the end of the electron transport chain in that membrane, not during the Krebs cycle."],
      ["Thylakoid membrane, releasing carbon dioxide", 0, "Thylakoids are inside chloroplasts and belong to photosynthesis."]
    ]
  },
  {
    n: 6,
    topic: "Electron transport chain",
    stem: "<b>Where is the electron transport chain located in a eukaryotic cell, and where is it in a prokaryote?</b>",
    opts: [
      ["Inner mitochondrial membrane in eukaryotes, plasma membrane in prokaryotes", 1, "Correct. Prokaryotes have no mitochondria, so they run the chain in the cell membrane instead."],
      ["Mitochondrial matrix in eukaryotes, cytoplasm in prokaryotes", 0, "The matrix hosts the Krebs cycle. The chain is a series of proteins embedded in a membrane."],
      ["Cytoplasm in both", 0, "Glycolysis is the cytoplasm stage. The chain needs a membrane in order to build a proton gradient across it."],
      ["Outer mitochondrial membrane in eukaryotes, nucleus in prokaryotes", 0, "The chain sits in the inner membrane, and prokaryotes have no nucleus at all."]
    ]
  },
  {
    n: 7,
    topic: "Final electron acceptor",
    stem: "Electrons reach the end of the electron transport chain and have to be passed to something.<br><b>What is the final electron acceptor in aerobic respiration, and what forms?</b>",
    opts: [
      ["Carbon dioxide, forming glucose", 0, "Carbon dioxide accepts electrons in the Calvin cycle of photosynthesis. In respiration it is a waste product leaving the cell."],
      ["Pyruvate, forming lactic acid", 0, "That is what happens in fermentation, when no oxygen is available to take the electrons."],
      ["Oxygen, forming water", 1, "Correct. Oxygen combines with the electrons and hydrogen ions to form water, which is why you need to keep breathing."],
      ["NAD+, forming NADH", 0, "NAD+ picks up electrons earlier in the process and then delivers them to the chain. It is a carrier, not the end of the line."]
    ]
  },
  {
    n: 8,
    topic: "Chemiosmosis",
    stem: "As electrons move along the electron transport chain, hydrogen ions are pumped into the intermembrane space.<br><b>How does the cell use that buildup?</b>",
    opts: [
      ["The ions flow back through ATP synthase, which drives ATP formation", 1, "Correct. The gradient stores potential energy, and letting the ions flow back through ATP synthase converts it into ATP."],
      ["The ions combine with carbon dioxide to form glucose", 0, "Building glucose from carbon dioxide is photosynthesis. Respiration is taking glucose apart."],
      ["The ions are exhaled as a waste product", 0, "Carbon dioxide is the gas that leaves. Hydrogen ions stay inside the cell and get reused."],
      ["The ions denature the enzymes to slow the reaction down", 0, "The gradient powers ATP production rather than shutting anything down."]
    ]
  },
  {
    n: 9,
    topic: "Oxidative phosphorylation",
    stem: "Fill in the blank:<br>Adding a phosphate group to ADP to generate ATP is called phosphorylation. When this happens at the end of the electron transport chain, as hydrogen ions flow back through ATP synthase, it is specifically called _______ phosphorylation.<br><b>Which word belongs in the blank?</b>",
    opts: [
      ["Substrate", 0, "Substrate level phosphorylation is ATP built directly in a single enzyme reaction, which is how glycolysis and the Krebs cycle make theirs. It is not ATP made from the proton gradient."],
      ["Oxidative", 1, "Correct. It is called oxidative phosphorylation because oxygen is required for it to happen."],
      ["Anaerobic", 0, "Anaerobic means without oxygen, which is the opposite of the condition described."],
      ["Photo", 0, "Photophosphorylation is the light driven version that happens in photosynthesis."]
    ]
  },
  {
    n: 10,
    topic: "Comparing ATP yields",
    stem: "<b>Which stage of aerobic cellular respiration produces the most ATP?</b>",
    opts: [
      ["Glycolysis", 0, "Glycolysis nets only two ATP. It is fast rather than productive."],
      ["The Krebs cycle", 0, "The Krebs cycle produces two ATP directly. Its real contribution is loading up the electron carriers."],
      ["The electron transport chain", 1, "Correct. Your notes mark the electron transport chain as the stage producing the most ATP, because all the carriers from the earlier stages unload there."],
      ["Fermentation", 0, "Fermentation is not a stage of aerobic respiration, and it produces the least ATP of any pathway in this unit."]
    ]
  }
];
