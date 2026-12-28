ServerEvents.recipes(e => {
    const { create } = e.recipes
    remove_recipes_id(e, [
        "crabbersdelight:lanternfish_from_barrel",
        "crabbersdelight:lanternfish_barrel",
        "crabbersdelight:cooked_squid_tentacles",
        "crabbersdelight:cooked_squid_tentacles_from_campfire_cooking",
        "crabbersdelight:cooked_squid_tentacles_from_smoking",
        "crabbersdelight:cooked_glow_squid_tentacles_from_campfire_cooking",
        "crabbersdelight:cooked_glow_squid_tentacles",
        "crabbersdelight:cooked_glow_squid_tentacles_from_smoking",
        "crabbersdelight:glow_squid_barrel",
        "crabbersdelight:squid_barrel",
        "crabbersdelight:glow_squid_from_barrel",
        "crabbersdelight:squid_from_barrel"
    ])
    create
        .mixing(Fluid.of("createdelight:coconut_milk", 1000), ["2x crabbersdelight:coconut_halve"])
        .heated()
        .id("createdelight:mixing/coconut_milk")
})
