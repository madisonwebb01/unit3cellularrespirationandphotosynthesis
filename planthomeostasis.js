// Section 7: Homeostasis in Plants
window.BANK_PLANTHOMEOSTASIS = [
  {
    n: 1,
    topic: "Stomatal regulation",
    stem: "Your Model 1 data showed osmotic pressure in the guard cells peaking at 3.14 MPa at 11 am and falling to 1.32 MPa at midnight.<br><b>What happens to the stomata when that osmotic pressure drops?</b>",
    opts: [
      ["They open wider, to let more carbon dioxide in", 0, "Opening requires the guard cells to take up water and swell, which happens when osmotic pressure is high."],
      ["They close, which reduces water lost through transpiration", 1, "Correct. Falling osmotic pressure means the guard cells lose water, so the stomata close and the plant conserves water."],
      ["They stay the same, because pressure does not affect them", 0, "Guard cell pressure is the mechanism that opens and closes the pore. It is the whole control system."],
      ["They release chlorophyll into the leaf surface", 0, "Chlorophyll breakdown is part of leaf shedding in the autumn, not part of daily stomatal control."]
    ]
  },
  {
    n: 2,
    topic: "Osmoregulation and turgor pressure",
    stem: "Water moves into a plant cell by osmosis and the cell becomes firm.<br><b>What role does the cell wall play?</b>",
    opts: [
      ["It pulls water into the cell to keep it firm", 0, "This is the most common error on this model. The wall does not pull anything in. Osmosis moves the water."],
      ["It pushes back against the pressure of the water already inside", 1, "Correct. The rigid wall resists the pressure from the water that osmosis brought in, and that resistance is turgor pressure, keeping stems upright and leaves firm."],
      ["It blocks water from entering the cell at all", 0, "The cell wall is permeable to water. It is the membrane that controls what crosses."],
      ["It stores the solutes that control osmosis", 0, "The central vacuole stores solutes. The wall provides structure."]
    ]
  },
  {
    n: 3,
    topic: "Transpiration and cooling",
    stem: "Two identical plants sit in the same warm room. One is in still air and one has a fan blowing across it.<br><b>Which plant cools faster, and why?</b>",
    opts: [
      ["The plant in still air, because its stomata stay open longer", 0, "Still air lets humid air sit against the leaf, which slows evaporation and slows cooling."],
      ["The plant in the wind, because wind strips the humid air off the leaf surface", 1, "Correct. Removing the humid layer speeds up evaporation, and evaporation is what carries heat away from the leaf."],
      ["Both cool at the same rate, because the room temperature is the same", 0, "Air movement changes the rate of evaporation, so the cooling rates differ even at the same temperature."],
      ["The plant in the wind, because wind is colder than still air", 0, "The air is the same temperature in both cases. The difference comes from evaporation, not from the air being cooler."]
    ]
  },
  {
    n: 4,
    topic: "Phototropism and auxin",
    stem: "A seedling on a windowsill bends toward the light.<br><b>Where does auxin collect, and what does it do there?</b>",
    opts: [
      ["On the lighted side, where it makes those cells grow longer", 0, "Auxin moves away from light. If the lit side grew longer the stem would bend away from the window."],
      ["On the shaded side, where it makes those cells grow longer", 1, "Correct. Auxin builds up on the shaded side, those cells elongate, and the longer side pushes the stem over toward the light."],
      ["On the shaded side, where it stops the cells from growing", 0, "Auxin promotes elongation. Stopping growth on the shaded side would bend the stem the wrong way."],
      ["Evenly through the stem, so the plant grows straight up", 0, "Even distribution is what happens in uniform light. One sided light causes the redistribution that produces bending."]
    ]
  },
  {
    n: 5,
    topic: "Seasonal adjustments",
    stem: "Before a deciduous tree drops its leaves in autumn, chlorophyll is broken down and nutrients are pulled back into the stems and roots.<br><b>What does shedding the leaves accomplish for the plant?</b>",
    opts: [
      ["It increases photosynthesis through the winter months", 0, "Losing leaves reduces photosynthesis. The tree trades food production for survival until spring."],
      ["It reduces water loss and lowers the plant's energy needs for winter", 1, "Correct. With soil water frozen and unavailable, shedding leaves cuts transpiration and reduces how much energy the plant needs to get through winter."],
      ["It allows the roots to absorb more frozen water", 0, "Frozen water cannot be absorbed at all, which is part of why shedding is necessary."],
      ["It triggers the stomata to open permanently", 0, "Shedding removes the leaves that hold the stomata. Nothing is left open."]
    ]
  }
];
