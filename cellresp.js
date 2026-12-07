// Section 1: Cellular Respiration Overview
window.BANK_CELLRESP = [
  {
    n: 1,
    topic: "Purpose of cellular respiration",
    stem: "A cell is actively transporting materials across its membrane, copying DNA, and building new proteins.<br><b>What does cellular respiration provide that makes all of this possible?</b>",
    opts: [
      ["Oxygen for the cell to store", 0, "Oxygen is a reactant in aerobic respiration, not something the process hands back to the cell. It gets used up."],
      ["ATP the cell can spend on its work", 1, "Correct. Cellular respiration converts the chemical energy in nutrients into ATP, which is the form of energy cells can actually use to power their processes."],
      ["Glucose the cell can break down later", 0, "Glucose is the fuel going in, not the product. Respiration takes glucose apart rather than building it."],
      ["Carbon dioxide the cell needs for growth", 0, "Carbon dioxide is a waste product that gets exhaled. Plants use it for photosynthesis, but a respiring cell is getting rid of it."]
    ]
  },
  {
    n: 2,
    topic: "Equation for aerobic respiration",
    stem: "<b>Which equation represents aerobic cellular respiration?</b>",
    opts: [
      ["6CO<sub>2</sub> + 6H<sub>2</sub>O &rarr; C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub>", 0, "That is photosynthesis running the other direction, building glucose instead of breaking it down."],
      ["C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> &rarr; 6CO<sub>2</sub> + 6H<sub>2</sub>O", 1, "Correct. Glucose and oxygen go in, carbon dioxide and water come out, and the energy released along the way is captured as ATP."],
      ["C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> &rarr; 2C<sub>3</sub>H<sub>6</sub>O<sub>3</sub> + 2 ATP", 0, "This is lactic acid fermentation. There is no oxygen in it, and the product is lactic acid rather than carbon dioxide and water."],
      ["C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> &rarr; 2C<sub>2</sub>H<sub>5</sub>OH + 2CO<sub>2</sub> + 2 ATP", 0, "This is alcoholic fermentation. Ethanol appears as a product, which never happens in aerobic respiration."]
    ]
  },
  {
    n: 3,
    topic: "Mitochondria",
    stem: "<b>Name the eukaryotic organelle required for aerobic respiration.</b>",
    opts: [
      ["Chloroplast", 0, "The chloroplast runs photosynthesis. Animal cells respire aerobically and have no chloroplasts at all."],
      ["Nucleus", 0, "The nucleus stores genetic information. No stage of respiration happens inside it."],
      ["Mitochondrion", 1, "Correct. The Krebs cycle runs in the mitochondrial matrix and the electron transport chain sits in the inner mitochondrial membrane."],
      ["Ribosome", 0, "Ribosomes build proteins. They consume ATP rather than producing it."]
    ]
  },
  {
    n: 4,
    topic: "Electron carriers",
    stem: "NADH and FADH<sub>2</sub> are described in your notes as coenzymes that accept electrons.<br><b>What is their job in cellular respiration?</b>",
    opts: [
      ["They break glucose apart into pyruvate", 0, "Splitting glucose is the work of glycolysis and its enzymes. The carriers only pick up the electrons that come loose during that process."],
      ["They carry high energy electrons to the electron transport chain", 1, "Correct. Your notes call them energy taxis: they collect electrons at one stage and deliver them to the electron transport chain."],
      ["They act as the final electron acceptor", 0, "In aerobic respiration oxygen is the final acceptor. The carriers hand electrons off rather than keeping them."],
      ["They pump protons across the inner membrane themselves", 0, "The proteins embedded in the inner membrane do the pumping. The carriers deliver the electrons that power it."]
    ]
  },
  {
    n: 5,
    topic: "ATP structure",
    stem: "Your notes compare ATP to a full battery.<br><b>Where is the energy actually stored in an ATP molecule?</b>",
    opts: [
      ["In the bond between the second and third phosphate groups", 1, "Correct. That bond is unstable, and breaking it releases the energy along with the third phosphate group."],
      ["In the adenine base", 0, "Adenine is part of the molecule's structure but it is not where the usable energy sits."],
      ["In the ribose sugar ring", 0, "The sugar holds the molecule together. The energy comes from the phosphate bond, not the ring."],
      ["In the bond between the first and second phosphate groups", 0, "The bond that gets broken for cell work is the outermost one, between the second and third phosphates."]
    ]
  },
  {
    n: 6,
    topic: "ATP and ADP cycle",
    stem: "A muscle cell breaks the outer phosphate bond of an ATP molecule to power a contraction.<br><b>What is the molecule called now?</b>",
    opts: [
      ["AMP, because it has one phosphate group", 0, "Only one phosphate was removed, so two remain. AMP would require losing two."],
      ["ADP, because it has two phosphate groups", 1, "Correct. Losing the third phosphate leaves two, and the molecule becomes ADP until respiration adds a phosphate back."],
      ["NADH, because it is now carrying energy", 0, "NADH is a different molecule entirely, an electron carrier rather than a spent ATP."],
      ["It is still ATP, just with less energy", 0, "The name follows the number of phosphates. Three is ATP, two is ADP."]
    ]
  },
  {
    n: 7,
    topic: "Heat and endotherms",
    stem: "Not all the energy released during respiration ends up in ATP. Some is lost as heat.<br><b>Why is this useful for an endotherm?</b>",
    opts: [
      ["It lets the cell make ATP without oxygen", 0, "Making ATP without oxygen is fermentation, which has nothing to do with the heat released during aerobic respiration."],
      ["It helps the organism regulate its body temperature", 1, "Correct. Your notes point out that endotherms use the heat released by respiration to keep their body temperature steady."],
      ["It increases the amount of glucose stored in the liver", 0, "Heat is energy leaving the system. It cannot be turned back into stored glucose."],
      ["It prevents the mitochondria from denaturing", 0, "Heat is what denatures proteins. Extra heat would be a threat to enzymes, not a protection."]
    ]
  },
  {
    n: 8,
    topic: "Respiration and photosynthesis",
    stem: "<b>Which statement best describes how cellular respiration and photosynthesis are connected?</b>",
    opts: [
      ["They are the same reaction happening at different speeds", 0, "They are opposite reactions. One builds glucose and releases oxygen, the other breaks glucose down and consumes oxygen."],
      ["The products of one are the reactants of the other", 1, "Correct. Photosynthesis produces the glucose and oxygen respiration uses, and respiration produces the carbon dioxide and water photosynthesis uses."],
      ["Only plants carry out photosynthesis, so only animals respire", 0, "Plants do both. They photosynthesize to make glucose and then respire to release the energy from it."],
      ["Photosynthesis happens in the day and respiration happens at night", 0, "Respiration runs around the clock in plant and animal cells alike. It never pauses for darkness."]
    ]
  },
  {
    n: 9,
    topic: "Exercise and oxygen demand",
    stem: "During hard exercise your breathing rate increases.<br><b>What does that accomplish for your working muscle cells?</b>",
    opts: [
      ["It delivers more oxygen so the cells can keep respiring aerobically", 1, "Correct. Aerobic respiration needs a steady oxygen supply, so breathing faster keeps the oxygen coming while demand is high."],
      ["It removes the lactic acid directly from the muscle tissue", 0, "Breathing clears carbon dioxide. Lactic acid builds up in the muscle cells themselves and is not a gas you can exhale."],
      ["It lowers the cells' demand for ATP", 0, "Exercise raises ATP demand. Breathing harder is the body's response to that demand, not a way to reduce it."],
      ["It raises the amount of glucose in the bloodstream", 0, "Glucose comes from food and stored glycogen. Moving air in and out of the lungs does not add glucose."]
    ]
  },
  {
    n: 10,
    topic: "Aerobic vs anaerobic",
    stem: "<b>What is the difference between aerobic and anaerobic respiration?</b>",
    opts: [
      ["Aerobic respiration happens in plants and anaerobic happens in animals", 0, "Both kinds happen in both. A sprinting human switches to anaerobic pathways in the same muscle cells that were respiring aerobically a minute earlier."],
      ["Aerobic respiration takes place in the presence of oxygen and anaerobic takes place without it", 1, "Correct. Oxygen availability is the whole distinction, and aerobic respiration produces far more ATP as a result."],
      ["Aerobic respiration uses glucose and anaerobic uses protein", 0, "Both start by breaking down glucose through glycolysis. The fuel is the same."],
      ["Aerobic respiration releases carbon dioxide and anaerobic releases none", 0, "Alcoholic fermentation releases carbon dioxide, which is exactly why bread dough rises."]
    ]
  }
];
