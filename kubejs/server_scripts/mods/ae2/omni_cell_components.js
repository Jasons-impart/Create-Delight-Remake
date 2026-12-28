function registerAE2OmniCellComponents(event) {
    const { create } = event.recipes
    /**
     *
     * @param {OutputItem_} result
     * @param {InputItem_} A
     * @param {InputItem_} B
     * @param {InputItem_} C
     * @param {InputItem_} D
     */
    function make_omnicell_component(result, A, B, C, D) {
        create
            .mechanical_crafting(
                Item.of(result, 18),
                [
                    "AAAAAAAAA",
                    "AAAAAAAAA",
                    "BBBBBBBBB",
                    "CCCCCCCCC",
                    "DDDDDDDDD",
                    "CCCCCCCCC",
                    "BBBBBBBBB",
                    "AAAAAAAAA",
                    "AAAAAAAAA"
                ],
                {
                    A: A,
                    B: B,
                    C: C,
                    D: D
                }
            )
            .id(`createdelight:mechanical_crafting/${result.split(":")[1]}`)
    }
    const OMNI_CELL_TIERS = ["1k", "4k", "16k", "64k", "256k", "1m", "4m", "16m", "64m", "256m"]
    function make_omni_cell_component_chain(cfg) {
        for (let i = 0; i < OMNI_CELL_TIERS.length; i++) {
            make_omnicell_component(
                `${cfg.prefix}${OMNI_CELL_TIERS[i]}`,
                i === 0 ? cfg.first_dust : "minecraft:redstone",
                cfg.processor,
                i === 0 ? cfg.first_input : `${cfg.prefix}${OMNI_CELL_TIERS[i - 1]}`,
                i === 0 ? "ae2:cell_component_1k" : "#createdelight:quartz_glass"
            )
        }
    }

    make_omni_cell_component_chain({
        prefix: "ae2omnicells:omni_cell_component_",
        processor: "ae2omnicells:omni_link_processor",
        first_dust: "minecraft:redstone",
        first_input: "createutilities:void_steel_ingot"
    })

    make_omni_cell_component_chain({
        prefix: "ae2omnicells:complex_omni_cell_component_",
        processor: "ae2omnicells:complex_link_processor",
        first_dust: "minecraft:glowstone_dust",
        first_input: "ae2omnicells:charged_ender_ingot"
    })

    make_omni_cell_component_chain({
        prefix: "ae2omnicells:quantum_omni_cell_component_",
        processor: "ae2omnicells:multidimensional_expansion_processor",
        first_dust: "ae2:ender_dust",
        first_input: "ae2omnicells:charged_ender_ingot"
    })
}
