function registerAE2CellHousings(event) {
    let kubejs = event.recipes.kubejs
    let vintageimprovements = event.recipes.vintageimprovements
    let create = event.recipes.create
    let CURVING_HEAD = "createdelight:cell_housing_curving_head"
    let OMNI_STEP_INITIAL = "createdelight:initial_processing_of_omni_cell_housing"

    let housingStages = [
        {
            key: "item",
            output: "ae2:item_cell_housing",
            glassInputs: ["2x ae2:quartz_glass"],
            glassAssemblyItem: "ae2:quartz_glass",
            partsInputs: ["createdelight:quartz_glass_parts"],
            partDeployItem: "createdelight:quartz_glass_parts",
            omniPartsAssemblyStepInitial: null
        },
        {
            key: "fluid",
            output: "ae2:fluid_cell_housing",
            glassInputs: ["2x ae2:quartz_glass"],
            glassAssemblyItem: "ae2:quartz_glass",
            partsInputs: ["createdelight:quartz_glass_parts"],
            partDeployItem: "createdelight:quartz_glass_parts",
            omniPartsAssemblyStepInitial: null
        },
        {
            key: "mega_item",
            output: "megacells:mega_item_cell_housing",
            glassInputs: ["2x ae2:quartz_vibrant_glass"],
            glassAssemblyItem: "ae2:quartz_vibrant_glass",
            partsInputs: ["createdelight:quartz_vibrant_glass_parts"],
            partDeployItem: "createdelight:quartz_vibrant_glass_parts",
            omniPartsAssemblyStepInitial: null
        },
        {
            key: "mega_fluid",
            output: "megacells:mega_fluid_cell_housing",
            glassInputs: ["2x ae2:quartz_vibrant_glass"],
            glassAssemblyItem: "ae2:quartz_vibrant_glass",
            partsInputs: ["createdelight:quartz_vibrant_glass_parts"],
            partDeployItem: "createdelight:quartz_vibrant_glass_parts",
            omniPartsAssemblyStepInitial: null
        },
        {
            key: "omni",
            output: "ae2omnicells:omni_cell_housing",
            glassInputs: ["ae2:quartz_vibrant_glass", "ae2:quartz_glass"],
            glassAssemblyItem: null,
            partsInputs: ["createdelight:quartz_vibrant_glass_parts", "createdelight:quartz_glass_parts"],
            partDeployItem: null,
            omniPartsAssemblyStepInitial: OMNI_STEP_INITIAL
        },
        {
            key: "complex_omni",
            output: "ae2omnicells:complex_omni_cell_housing",
            glassInputs: ["ae2:quartz_vibrant_glass", "ae2:quartz_glass"],
            glassAssemblyItem: null,
            partsInputs: ["createdelight:quartz_vibrant_glass_parts", "createdelight:quartz_glass_parts"],
            partDeployItem: null,
            // 保留原脚本步骤占位物品 ID（omni）以维持调用等价
            omniPartsAssemblyStepInitial: OMNI_STEP_INITIAL
        },
        {
            key: "quantum_omni",
            output: "ae2omnicells:quantum_omni_cell_housing",
            glassInputs: ["ae2:quartz_vibrant_glass", "ae2:quartz_glass"],
            glassAssemblyItem: null,
            partsInputs: ["createdelight:quartz_vibrant_glass_parts", "createdelight:quartz_glass_parts"],
            partDeployItem: null,
            // 保留原脚本步骤占位物品 ID（omni）以维持调用等价
            omniPartsAssemblyStepInitial: OMNI_STEP_INITIAL
        }
    ]

    function initialId(key) {
        return "createdelight:initial_processing_of_" + key + "_cell_housing"
    }

    function unformedId(key) {
        return "createdelight:unformed_" + key + "_cell_housing"
    }

    // 未成型的元件外壳：玻璃无序合成
    housingStages.forEach(entry => {
        kubejs.shapeless(unformedId(entry.key), [initialId(entry.key)].concat(entry.glassInputs))
    })

    // 未成型的元件外壳：玻璃序列组装
    housingStages.forEach(entry => {
        if (entry.glassAssemblyItem == null) return
        let initial = initialId(entry.key)
        let unformed = unformedId(entry.key)
        create
            .sequenced_assembly(unformed, initial, create.deploying(initial, [initial, entry.glassAssemblyItem]))
            .loops(2)
            .transitionalItem(initial)
            .id(unformed + "_sequenced_assembly")
    })

    // 未成型的元件外壳：玻璃部件无序合成
    housingStages.forEach(entry => {
        kubejs.shapeless(unformedId(entry.key), [initialId(entry.key)].concat(entry.partsInputs))
    })

    // 未成型的元件外壳：玻璃部件部署
    housingStages.forEach(entry => {
        if (entry.partDeployItem == null) return
        let initial = initialId(entry.key)
        let unformed = unformedId(entry.key)
        create.deploying(unformed, [initial, entry.partDeployItem]).id(unformed + "_deploying")
    })

    // 未成型的元件外壳：Omni 系列双玻璃部件序列组装
    housingStages.forEach(entry => {
        if (entry.omniPartsAssemblyStepInitial == null) return
        let initial = initialId(entry.key)
        let unformed = unformedId(entry.key)
        let stepItem = entry.omniPartsAssemblyStepInitial
        create
            .sequenced_assembly(unformed, initial, [
                create.deploying(stepItem, [stepItem, "createdelight:quartz_vibrant_glass_parts"]),
                create.deploying(stepItem, [stepItem, "createdelight:quartz_glass_parts"])
            ])
            .loops(1)
            .transitionalItem(initial)
            .id(unformed + "_sequenced_assembly")
    })

    // 元件外壳
    housingStages.forEach(entry => {
        vintageimprovements
            .curving(entry.output, unformedId(entry.key))
            .head(CURVING_HEAD)
            .id(entry.output + "_1")
    })
}
