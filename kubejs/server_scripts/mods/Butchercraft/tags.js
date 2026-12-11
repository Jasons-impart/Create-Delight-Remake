ServerEvents.tags("item", e => {
    e.add("butchercraft:carcass", [
        "#butchercraft:big_carcass",
        "#butchercraft:small_carcass",
        "butchercraft:cow_head_item",
        "butchercraft:sheep_head_item",
        "butchercraft:pig_head_item",
        "butchercraft:chicken_head_item",
        "butchercraft:goat_head_item",
        "butchercraft:rabbit_salt_head_item",
        "butchercraft:rabbit_splotched_head_item",
        "butchercraft:rabbit_white_head_item",
        "butchercraft:rabbit_black_head_item",
        "butchercraft:rabbit_brown_head_item",
        "butchercraft:rabbit_gold_head_item"
    ])
    e.add("butchercraft:rabbit_carcass/carcass", [
        "butchercraft:black_rabbit_carcass",
        "butchercraft:brown_rabbit_carcass",
        "butchercraft:white_rabbit_carcass",
        "butchercraft:splotched_rabbit_carcass",
        "butchercraft:gold_rabbit_carcass",
        "butchercraft:salt_rabbit_carcass"
    ])
    e.add("butchercraft:big_carcass", [
        "butchercraft:cow_carcass",
        "butchercraft:sheep_carcass",
        "butchercraft:pig_carcass",
        "butchercraft:goat_carcass"
    ])
    e.add("butchercraft:small_carcass", ["butchercraft:chicken_carcass", "#butchercraft:rabbit_carcass/carcass"])
})
