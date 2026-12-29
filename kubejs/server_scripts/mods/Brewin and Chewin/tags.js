ServerEvents.tags("minecraft:block", e => {
    e.add("brewinandchewin:freeze_sources", [
        'ratatouille:frozen_block',
        'createdelightcore:snowman_cooler',
        "#forge:ice_cream_block"
    ])
})

ServerEvents.tags("item", e => {
    e.add("create:upright_on_belt", ["brewinandchewin:tankard"])
})
