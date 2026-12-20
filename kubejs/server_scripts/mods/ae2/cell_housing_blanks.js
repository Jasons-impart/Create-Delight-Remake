function registerAE2CellHousingBlanks(event) {
  const { kubejs, vintageimprovements, create } = event.recipes
  // ME元件外壳坯件
  vintageimprovements
    .curving("4x createdelight:item_cell_housing_blank", "#forge:ingots/iron")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:item_cell_housing_blank_curving");
  vintageimprovements
    .curving("4x createdelight:fluid_cell_housing_blank", "#forge:ingots/copper")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:fluid_cell_housing_blank_curving");
  vintageimprovements
    .curving("4x createdelight:mega_item_cell_housing_blank", "#forge:ingots/sky_steel")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:mega_item_cell_housing_blank_curving");
  vintageimprovements
    .curving("4x createdelight:mega_fluid_cell_housing_blank", "createdelight:sky_copper_ingot")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:mega_fluid_cell_housing_blank_curving");
  vintageimprovements
    .curving("4x createdelight:omni_cell_housing_blank", "createutilities:void_steel_ingot")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:omni_cell_housing_blank_curving");
  vintageimprovements
    .curving("4x createdelight:complex_omni_cell_housing_blank", "createdelight:forged_steel_ingot")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:complex_omni_cell_housing_blank_curving");
  vintageimprovements
    .curving("4x createdelight:quantum_omni_cell_housing_blank", "ae2omnicells:charged_ender_ingot")
    .head("createdelight:cell_housing_curving_head")
    .id("createdelight:quantum_omni_cell_housing_blank_curving");

  // 未加工的元件外壳
  kubejs.shapeless("createdelight:initial_processing_of_item_cell_housing", [
    "createdelight:item_cell_housing_blank",
    "3x #forge:dusts/redstone",
  ]);
  kubejs.shapeless("createdelight:initial_processing_of_fluid_cell_housing", [
    "createdelight:fluid_cell_housing_blank",
    "3x #forge:dusts/redstone",
  ]);
  kubejs.shapeless("createdelight:initial_processing_of_mega_item_cell_housing", [
    "createdelight:mega_item_cell_housing_blank",
    "3x #forge:dusts/redstone",
    "3x ae2:sky_dust",
  ]);
  kubejs.shapeless("createdelight:initial_processing_of_mega_fluid_cell_housing", [
    "createdelight:mega_fluid_cell_housing_blank",
    "3x #forge:dusts/redstone",
    "3x ae2:sky_dust",
  ]);

  kubejs.shapeless("createdelight:initial_processing_of_omni_cell_housing", [
    "createdelight:omni_cell_housing_blank",
    "3x #forge:dusts/ender_pearl"
  ]);
  kubejs.shapeless("createdelight:initial_processing_of_complex_omni_cell_housing", [
    "createdelight:complex_omni_cell_housing_blank",
    "3x #forge:dusts/ender_pearl",
    "ae2omnicells:complex_link_processor",
  ]);
  kubejs.shapeless("createdelight:initial_processing_of_quantum_omni_cell_housing", [
    "createdelight:quantum_omni_cell_housing_blank",
    "3x #forge:dusts/ender_pearl",
    "ae2omnicells:multidimensional_expansion_processor",
  ]);

  kubejs
    .shapeless("createdelight:initial_processing_of_item_cell_housing", [
      "createdelight:item_cell_housing_blank",
      "createdelight:redstone_paste",
    ])
    .damageIngredient("createdelight:redstone_paste");
  kubejs
    .shapeless("createdelight:initial_processing_of_fluid_cell_housing", [
      "createdelight:fluid_cell_housing_blank",
      "createdelight:redstone_paste",
    ])
    .damageIngredient("createdelight:redstone_paste");
  kubejs
    .shapeless("createdelight:initial_processing_of_mega_item_cell_housing", [
      "createdelight:mega_item_cell_housing_blank",
      "createdelight:redstone_paste",
      "createdelight:sky_stone_paste",
    ])
    .damageIngredient("createdelight:redstone_paste")
    .damageIngredient("createdelight:sky_stone_paste");

  kubejs
    .shapeless("createdelight:initial_processing_of_mega_fluid_cell_housing", [
      "createdelight:mega_fluid_cell_housing_blank",
      "createdelight:redstone_paste",
      "createdelight:sky_stone_paste",
    ])
    .damageIngredient("createdelight:redstone_paste")
    .damageIngredient("createdelight:sky_stone_paste");

  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_item_cell_housing",
      "createdelight:item_cell_housing_blank",
      create.deploying("createdelight:item_cell_housing_blank", [
        "createdelight:item_cell_housing_blank",
        "#forge:dusts/redstone",
      ])
    )
    .loops(2)
    .transitionalItem("createdelight:item_cell_housing_blank")
    .id("createdelight:initial_processing_of_item_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_fluid_cell_housing",
      "createdelight:fluid_cell_housing_blank",
      create.deploying("createdelight:fluid_cell_housing_blank", [
        "createdelight:fluid_cell_housing_blank",
        "#forge:dusts/redstone",
      ])
    )
    .loops(2)
    .transitionalItem("createdelight:fluid_cell_housing_blank")
    .id("createdelight:initial_processing_of_fluid_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_mega_item_cell_housing",
      "createdelight:mega_item_cell_housing_blank",
      [
        create.deploying("createdelight:mega_item_cell_housing_blank", [
          "createdelight:mega_item_cell_housing_blank",
          "#forge:dusts/redstone",
        ]),
        create.deploying("createdelight:mega_item_cell_housing_blank", [
          "createdelight:mega_item_cell_housing_blank",
          "ae2:sky_dust",
        ]),
      ]
    )
    .loops(2)
    .transitionalItem("createdelight:mega_item_cell_housing_blank")
    .id("createdelight:initial_processing_of_mega_item_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_mega_fluid_cell_housing",
      "createdelight:mega_fluid_cell_housing_blank",
      [
        create.deploying("createdelight:mega_item_cell_housing_blank", [
          "createdelight:mega_item_cell_housing_blank",
          "#forge:dusts/redstone",
        ]),
        create.deploying("createdelight:mega_item_cell_housing_blank", [
          "createdelight:mega_item_cell_housing_blank",
          "ae2:sky_dust",
        ]),
      ]
    )
    .loops(2)
    .transitionalItem("createdelight:mega_fluid_cell_housing_blank")
    .id("createdelight:initial_processing_of_mega_fluid_cell_housing_sequenced_assembly");

  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_omni_cell_housing",
      "createdelight:omni_cell_housing_blank",
      [
        create.deploying("createdelight:omni_cell_housing_blank", [
          "createdelight:omni_cell_housing_blank",
          "#forge:dusts/ender_pearl",
        ])
      ]
    )
    .loops(2)
    .transitionalItem("createdelight:omni_cell_housing_blank")
    .id("createdelight:initial_processing_of_omni_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_complex_omni_cell_housing",
      "createdelight:complex_omni_cell_housing_blank",
      [
        create.deploying("createdelight:omni_cell_housing_blank", [
          "createdelight:omni_cell_housing_blank",
          "#forge:dusts/ender_pearl",
        ]),
        create.deploying("createdelight:omni_cell_housing_blank", [
          "createdelight:omni_cell_housing_blank",
          "#forge:dusts/ender_pearl",
        ]),
        create.deploying("createdelight:complex_omni_cell_housing_blank", [
          "createdelight:complex_omni_cell_housing_blank",
          "ae2omnicells:complex_link_processor",
        ]),
      ]
    )
    .loops(1)
    .transitionalItem("createdelight:complex_omni_cell_housing_blank")
    .id("createdelight:initial_processing_of_complex_omni_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:initial_processing_of_quantum_omni_cell_housing",
      "createdelight:quantum_omni_cell_housing_blank",
      [
        create.deploying("createdelight:omni_cell_housing_blank", [
          "createdelight:omni_cell_housing_blank",
          "#forge:dusts/ender_pearl",
        ]),
        create.deploying("createdelight:omni_cell_housing_blank", [
          "createdelight:omni_cell_housing_blank",
          "#forge:dusts/ender_pearl",
        ]),
        create.deploying("createdelight:complex_omni_cell_housing_blank", [
          "createdelight:complex_omni_cell_housing_blank",
          "ae2omnicells:multidimensional_expansion_processor",
        ]),
      ]
    )
    .loops(1)
    .transitionalItem("createdelight:quantum_omni_cell_housing_blank")
    .id("createdelight:initial_processing_of_quantum_omni_cell_housing_sequenced_assembly");

  vintageimprovements.vacuumizing("createdelight:initial_processing_of_item_cell_housing", [
    "createdelight:item_cell_housing_blank",
    "#forge:dusts/redstone",
  ]);
  vintageimprovements.vacuumizing("createdelight:initial_processing_of_fluid_cell_housing", [
    "createdelight:fluid_cell_housing_blank",
    "#forge:dusts/redstone",
  ]);
  vintageimprovements.vacuumizing("createdelight:initial_processing_of_mega_item_cell_housing", [
    "createdelight:mega_item_cell_housing_blank",
    "#forge:dusts/redstone",
    "ae2:sky_dust",
  ]);
  vintageimprovements.vacuumizing("createdelight:initial_processing_of_mega_fluid_cell_housing", [
    "createdelight:mega_fluid_cell_housing_blank",
    "#forge:dusts/redstone",
    "ae2:sky_dust",
  ]);

  vintageimprovements.vacuumizing("createdelight:initial_processing_of_omni_cell_housing", [
    "createdelight:omni_cell_housing_blank",
    "#forge:dusts/ender_pearl"
  ]);
  vintageimprovements.vacuumizing("createdelight:initial_processing_of_complex_omni_cell_housing", [
    "createdelight:complex_omni_cell_housing_blank",
    "#forge:dusts/ender_pearl",
    "ae2omnicells:complex_link_processor",
  ]);
  vintageimprovements.vacuumizing("createdelight:initial_processing_of_quantum_omni_cell_housing", [
    "createdelight:quantum_omni_cell_housing_blank",
    "#forge:dusts/ender_pearl",
    "ae2omnicells:multidimensional_expansion_processor",
  ]);
}
