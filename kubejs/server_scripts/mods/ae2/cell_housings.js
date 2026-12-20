function registerAE2CellHousings(event) {
  const { kubejs, vintageimprovements, create } = event.recipes
  // 未成型的元件外壳
  kubejs.shapeless("createdelight:unformed_item_cell_housing", [
    "createdelight:initial_processing_of_item_cell_housing",
    "2x ae2:quartz_glass",
  ]);
  kubejs.shapeless("createdelight:unformed_fluid_cell_housing", [
    "createdelight:initial_processing_of_fluid_cell_housing",
    "2x ae2:quartz_glass",
  ]);
  kubejs.shapeless("createdelight:unformed_mega_item_cell_housing", [
    "createdelight:initial_processing_of_mega_item_cell_housing",
    "2x ae2:quartz_vibrant_glass",
  ]);
  kubejs.shapeless("createdelight:unformed_mega_fluid_cell_housing", [
    "createdelight:initial_processing_of_mega_fluid_cell_housing",
    "2x ae2:quartz_vibrant_glass",
  ]);
  kubejs.shapeless("createdelight:unformed_omni_cell_housing", [
    "createdelight:initial_processing_of_omni_cell_housing",
    "ae2:quartz_vibrant_glass",
    "ae2:quartz_glass",
  ]);
  kubejs.shapeless("createdelight:unformed_complex_omni_cell_housing", [
    "createdelight:initial_processing_of_complex_omni_cell_housing",
    "ae2:quartz_vibrant_glass",
    "ae2:quartz_glass",
  ]);
  kubejs.shapeless("createdelight:unformed_quantum_omni_cell_housing", [
    "createdelight:initial_processing_of_quantum_omni_cell_housing",
    "ae2:quartz_vibrant_glass",
    "ae2:quartz_glass",
  ]);

  create
    .sequenced_assembly(
      "createdelight:unformed_item_cell_housing",
      "createdelight:initial_processing_of_item_cell_housing",
      create.deploying("createdelight:initial_processing_of_item_cell_housing", [
        "createdelight:initial_processing_of_item_cell_housing",
        "ae2:quartz_glass",
      ])
    )
    .loops(2)
    .transitionalItem("createdelight:initial_processing_of_item_cell_housing")
    .id("createdelight:unformed_item_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:unformed_fluid_cell_housing",
      "createdelight:initial_processing_of_fluid_cell_housing",
      create.deploying("createdelight:initial_processing_of_fluid_cell_housing", [
        "createdelight:initial_processing_of_fluid_cell_housing",
        "ae2:quartz_glass",
      ])
    )
    .loops(2)
    .transitionalItem("createdelight:initial_processing_of_fluid_cell_housing")
    .id("createdelight:unformed_fluid_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:unformed_mega_item_cell_housing",
      "createdelight:initial_processing_of_mega_item_cell_housing",
      create.deploying("createdelight:initial_processing_of_mega_item_cell_housing", [
        "createdelight:initial_processing_of_mega_item_cell_housing",
        "ae2:quartz_vibrant_glass",
      ])
    )
    .loops(2)
    .transitionalItem("createdelight:initial_processing_of_mega_item_cell_housing")
    .id("createdelight:unformed_mega_item_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:unformed_mega_fluid_cell_housing",
      "createdelight:initial_processing_of_mega_fluid_cell_housing",
      create.deploying("createdelight:initial_processing_of_mega_fluid_cell_housing", [
        "createdelight:initial_processing_of_mega_fluid_cell_housing",
        "ae2:quartz_vibrant_glass",
      ])
    )
    .loops(2)
    .transitionalItem("createdelight:initial_processing_of_mega_fluid_cell_housing")
    .id("createdelight:unformed_mega_fluid_cell_housing_sequenced_assembly");

  kubejs.shapeless("createdelight:unformed_item_cell_housing", [
    "createdelight:initial_processing_of_item_cell_housing",
    "createdelight:quartz_glass_parts",
  ]);
  kubejs.shapeless("createdelight:unformed_fluid_cell_housing", [
    "createdelight:initial_processing_of_fluid_cell_housing",
    "createdelight:quartz_glass_parts",
  ]);
  kubejs.shapeless("createdelight:unformed_mega_item_cell_housing", [
    "createdelight:initial_processing_of_mega_item_cell_housing",
    "createdelight:quartz_vibrant_glass_parts",
  ]);
  kubejs.shapeless("createdelight:unformed_mega_fluid_cell_housing", [
    "createdelight:initial_processing_of_mega_fluid_cell_housing",
    "createdelight:quartz_vibrant_glass_parts",
  ]);
  kubejs.shapeless("createdelight:unformed_omni_cell_housing", [
    "createdelight:initial_processing_of_omni_cell_housing",
    "createdelight:quartz_vibrant_glass_parts",
    "createdelight:quartz_glass_parts",
  ]);
  kubejs.shapeless("createdelight:unformed_complex_omni_cell_housing", [
    "createdelight:initial_processing_of_complex_omni_cell_housing",
    "createdelight:quartz_vibrant_glass_parts",
    "createdelight:quartz_glass_parts",
  ]);
  kubejs.shapeless("createdelight:unformed_quantum_omni_cell_housing", [
    "createdelight:initial_processing_of_quantum_omni_cell_housing",
    "createdelight:quartz_vibrant_glass_parts",
    "createdelight:quartz_glass_parts",
  ]);


  create
    .deploying("createdelight:unformed_item_cell_housing", [
      "createdelight:initial_processing_of_item_cell_housing",
      "createdelight:quartz_glass_parts",
    ])
    .id("createdelight:unformed_item_cell_housing_deploying");
  create
    .deploying("createdelight:unformed_fluid_cell_housing", [
      "createdelight:initial_processing_of_fluid_cell_housing",
      "createdelight:quartz_glass_parts",
    ])
    .id("createdelight:unformed_fluid_cell_housing_deploying");
  create
    .deploying("createdelight:unformed_mega_item_cell_housing", [
      "createdelight:initial_processing_of_mega_item_cell_housing",
      "createdelight:quartz_vibrant_glass_parts",
    ])
    .id("createdelight:unformed_mega_item_cell_housing_deploying");
  create
    .deploying("createdelight:unformed_mega_fluid_cell_housing", [
      "createdelight:initial_processing_of_mega_fluid_cell_housing",
      "createdelight:quartz_vibrant_glass_parts",
    ])
    .id("createdelight:unformed_mega_fluid_cell_housing_deploying");



  create
    .sequenced_assembly(
      "createdelight:unformed_omni_cell_housing",
      "createdelight:initial_processing_of_omni_cell_housing",
      [
        create.deploying("createdelight:initial_processing_of_omni_cell_housing", [
          "createdelight:initial_processing_of_omni_cell_housing",
          "createdelight:quartz_vibrant_glass_parts",
        ]),

        create.deploying("createdelight:initial_processing_of_omni_cell_housing", [
          "createdelight:initial_processing_of_omni_cell_housing",
          "createdelight:quartz_glass_parts",
        ])
      ]
    )
    .loops(1)
    .transitionalItem("createdelight:initial_processing_of_omni_cell_housing")
    .id("createdelight:unformed_omni_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:unformed_complex_omni_cell_housing",
      "createdelight:initial_processing_of_complex_omni_cell_housing",
      [
        create.deploying("createdelight:initial_processing_of_omni_cell_housing", [
          "createdelight:initial_processing_of_omni_cell_housing",
          "createdelight:quartz_vibrant_glass_parts",
        ]),

        create.deploying("createdelight:initial_processing_of_omni_cell_housing", [
          "createdelight:initial_processing_of_omni_cell_housing",
          "createdelight:quartz_glass_parts",
        ])
      ]
    )
    .loops(1)
    .transitionalItem("createdelight:initial_processing_of_complex_omni_cell_housing")
    .id("createdelight:unformed_complex_omni_cell_housing_sequenced_assembly");
  create
    .sequenced_assembly(
      "createdelight:unformed_quantum_omni_cell_housing",
      "createdelight:initial_processing_of_quantum_omni_cell_housing",
      [
        create.deploying("createdelight:initial_processing_of_omni_cell_housing", [
          "createdelight:initial_processing_of_omni_cell_housing",
          "createdelight:quartz_vibrant_glass_parts",
        ]),

        create.deploying("createdelight:initial_processing_of_omni_cell_housing", [
          "createdelight:initial_processing_of_omni_cell_housing",
          "createdelight:quartz_glass_parts",
        ])
      ]
    )
    .loops(1)
    .transitionalItem("createdelight:initial_processing_of_quantum_omni_cell_housing")
    .id("createdelight:unformed_quantum_omni_cell_housing_sequenced_assembly");

  // 元件外壳
  vintageimprovements
    .curving("ae2:item_cell_housing", "createdelight:unformed_item_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("ae2:item_cell_housing_1");
  vintageimprovements
    .curving("ae2:fluid_cell_housing", "createdelight:unformed_fluid_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("ae2:fluid_cell_housing_1");
  vintageimprovements
    .curving("megacells:mega_item_cell_housing", "createdelight:unformed_mega_item_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("megacells:mega_item_cell_housing_1");
  vintageimprovements
    .curving("megacells:mega_fluid_cell_housing", "createdelight:unformed_mega_fluid_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("megacells:mega_fluid_cell_housing_1");
  vintageimprovements
    .curving("ae2omnicells:omni_cell_housing", "createdelight:unformed_omni_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("ae2omnicells:omni_cell_housing_1");
  vintageimprovements
    .curving("ae2omnicells:complex_omni_cell_housing", "createdelight:unformed_complex_omni_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("ae2omnicells:complex_omni_cell_housing_1");
  vintageimprovements
    .curving("ae2omnicells:quantum_omni_cell_housing", "createdelight:unformed_quantum_omni_cell_housing")
    .head("createdelight:cell_housing_curving_head")
    .id("ae2omnicells:quantum_omni_cell_housing_1");
}
