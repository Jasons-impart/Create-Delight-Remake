// SAR 三明治酱料属性（颜色/容器/显示名）→ JsonIO 生成 datapack JSON，本表为唯一数据源。
// 生成物 kubejs/data/.../ingredients/ 已 gitignore，勿手改。
// 必须在 startup：datapack 加载前落盘，首次进档才生效；改表后需重启。
// KubeJS 类过滤禁止 java.nio.file.* / java.io.File；Path.resolve 须用 ['resolve(java.lang.String)']；
// 顶层勿用名 Platform（会覆盖全局 Platform.isLoaded）。
let SarPlatform = Java.loadClass("dev.architectury.platform.Platform")
let SarJavaString = Java.loadClass("java.lang.String")
let SOUND_MOIST = "some_assembly_required:block.sandwich.add_item.moist"

/** 相对游戏根目录拼 Path；rel 用 "/" 分段，避免系统分隔符差异 */
function sarGameFile(rel) {
    let p = SarPlatform.getGameFolder()
    let segs = String(rel).split("/")
    for (let i = 0; i < segs.length; i++) {
        let seg = segs[i]
        if (seg.length > 0 && seg !== ".") p = p["resolve(java.lang.String)"](new SarJavaString(seg))
    }
    return p
}

/**
 * @param {string} item 物品 ID
 * @param {number} color 涂抹色 RGB（写入 spread 的 NBT Color）
 * @param {object} [opts]
 * @param {string|null} [opts.container=minecraft:glass_bottle] 食用后退回的容器；null=无
 * @param {string} [opts.fullName] 显示名 translate key；省略则用物品原名
 * @param {string} [opts.path] JSON 路径（相对 ingredients/）；默认取 item 的 ns/path。仅历史路径与 item 不一致时需要，如 cheese → ad_astra/cheese
 */
function spread(item, color, opts) {
    opts = opts || {}
    let path = opts.path || item.replace(":", "/")
    let container = opts.container === undefined ? "minecraft:glass_bottle" : opts.container

    let json = {}
    if (container) json.container = { item: container }
    json.displayItem = {
        item: "some_assembly_required:spread",
        nbt: { Color: color }
    }
    if (opts.fullName) json.fullName = { translate: opts.fullName }
    json.item = item
    json.soundEvent = SOUND_MOIST

    let file = sarGameFile(`kubejs/data/some_assembly_required/some_assembly_required/ingredients/${path}.json`)
    try {
        file.toFile().getParentFile().mkdirs()
    } catch (err) {
        console.error(`[sar-spread] mkdirs failed ${item}: ${err}`)
    }
    try {
        JsonIO.write(file, JsonIO.of(json).getAsJsonObject())
    } catch (err) {
        console.error(`[sar-spread] write failed ${item}: ${err}`)
    }
}

spread("trailandtales_delight:cheese_slice", 0xedae25, { container: null, path: "ad_astra/cheese" })
spread("trailandtales_delight:cherry_cheese_slice", 0xe878a8, { container: null })
spread("brewinandchewin:scarlet_cheese_wedge", 0xc82838, { container: null })
spread("create_bic_bit:ketchup_bottle", 0xda4930, { fullName: "some_assembly_required.ingredient.ketchup" })
spread("create_bic_bit:mayonnaise_bottle", 0xe1e7a8, { fullName: "some_assembly_required.ingredient.mayonnaise" })
spread("createdelightcore:lush_confiture_jelly_bottle", 0xf0612e)
spread("dungeonsdelight:wardenzola_crumbles", 0x0e7a68, { container: null })
spread("ends_delight:chorus_sauce", 0x883787, { container: "minecraft:bowl" })
spread("fruitsdelight:apple_jelly", 0xa34c13)
spread("fruitsdelight:bayberry_jelly", 0x35020d)
spread("fruitsdelight:blueberry_jelly", 0x0b0240)
spread("fruitsdelight:chorus_jelly", 0xc59ecb)
spread("fruitsdelight:cranberry_jelly", 0xbf1213)
spread("fruitsdelight:durian_jelly", 0xdab61c)
spread("fruitsdelight:fig_jelly", 0xc24502)
spread("fruitsdelight:glowberry_jelly", 0xec9409)
spread("fruitsdelight:hamimelon_jelly", 0xec9409)
spread("fruitsdelight:hawberry_jelly", 0x5c0201)
spread("fruitsdelight:kiwi_jelly", 0x5fca02)
spread("fruitsdelight:lemon_jelly", 0xfce037)
spread("fruitsdelight:lychee_jelly", 0xf4c3e4)
spread("fruitsdelight:mango_jelly", 0xfcb019)
spread("fruitsdelight:mangosteen_jelly", 0xeecba4)
spread("fruitsdelight:melon_jelly", 0x920a05)
spread("fruitsdelight:orange_jelly", 0xeb7707)
spread("fruitsdelight:peach_jelly", 0xe2694a)
spread("fruitsdelight:pear_jelly", 0xb8c126)
spread("fruitsdelight:persimmon_jelly", 0xde4a14)
spread("fruitsdelight:pineapple_jelly", 0xfacc1c)
spread("fruitsdelight:sweetberry_jelly", 0xa90727)
spread("the_bumblezone:royal_jelly_bottle", 0xae32db)
spread("vintagedelight:honey_mason_jar", 0xfc8f16, {
    container: "vintagedelight:mason_jar",
    fullName: "some_assembly_required.ingredient.honey_bottle"
})
spread("vintagedelight:nut_mash_bottle", 0x96754e, { fullName: "some_assembly_required.ingredient.nut_mash" })
spread("vintagedelight:nut_mash_mason_jar", 0x96754e, {
    container: "vintagedelight:mason_jar",
    fullName: "some_assembly_required.ingredient.nut_mash"
})
spread("vintagedelight:nut_milk_bottle", 0xedd8c6, { fullName: "some_assembly_required.ingredient.nut_milk" })
spread("vintagedelight:pepper_jam_bottle", 0x9e250d, { fullName: "some_assembly_required.ingredient.pepper_jam" })
spread("vintagedelight:pepper_jam_mason_jar", 0x9e250d, {
    container: "vintagedelight:mason_jar",
    fullName: "some_assembly_required.ingredient.pepper_jam"
})
spread("vintagedelight:relish_bottle", 0x6d8d0d, { fullName: "some_assembly_required.ingredient.relish" })
spread("vintagedelight:relish_mason_jar", 0x6d8d0d, {
    container: "vintagedelight:mason_jar",
    fullName: "some_assembly_required.ingredient.relish"
})
spread("vintagedelight:vinegar_bottle", 0xb99a7b, { fullName: "some_assembly_required.ingredient.vinegar" })
spread("vintagedelight:vinegar_mason_jar", 0xb99a7b, {
    container: "vintagedelight:mason_jar",
    fullName: "some_assembly_required.ingredient.vinegar"
})
