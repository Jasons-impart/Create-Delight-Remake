StartupEvents.modifyCreativeTab("northeast_china_delight:ingredients", e => {
    e.remove([
        "northeast_china_delight:sea_water_bucket",
        "northeast_china_delight:kvass"
    ])
})

StartupEvents.modifyCreativeTab("northeast_china_delight:dishes", e => {
    e.remove("northeast_china_delight:kvass")
})
