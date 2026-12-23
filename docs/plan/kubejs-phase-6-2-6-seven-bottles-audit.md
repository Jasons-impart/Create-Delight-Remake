# 6.2.6 七对玻璃瓶逐瓶调查报告

本报告为 [PR #2659 后续计划](kubejs-cdc-refactor-roadmap.md) 第 **6.2.6 逐瓶调查** 的正式交付。本批**只调查和记录**，未修改任何 Java 源码、KubeJS 脚本或数据包 JSON。

## 1. 快照与证据边界

- **代码快照**：整合包分支 `codex/kubejs-layout-phase5` @ `505ba266`；CDC 子模块 `1.20.1` @ `811fbefa`。
- **核查的模组 JAR**：
  - `mods/collectorsreap-1.20.1-1.5.5.jar`
  - `mods/cosmopolitan-1.20.1-1.5.3.jar`
  - `mods/create_central_kitchen-1.20.1-for-create-6.0.8-1.5.0.jar`
  - `mods/quality_food-1.20.1-2.4.3-all.jar`
  - `mods/quality_food_fluids-1.20.1-0.1.6.jar`
- **既有实机快照**：`tmp-opencode/layout2659-533-bottles/capabilities.json`（7 项默认单件 `FLUID_HANDLER_ITEM` 均返回 `false`，`minecraft:water_bucket` 对照为 `true`）与 `bottles-report.md`。

## 2. 七瓶逐项对照表

### 2.1 原生实现、堆叠、返瓶与品质资格

7 项饮品均满足：**最大堆叠 `16`、`craftRemainder = minecraft:glass_bottle`、`finishUsingItem` 返还 `minecraft:glass_bottle`、未覆写 `initCapabilities`（无原生 `IFluidHandlerItem`）、无影响流体的动态 NBT**（Cosmopolitan `ItemMixin` 仅读 `HAS_MILK` 缩放饮用时长）。

| 物品 ID | 原生 Java 类（继承链） | `FoodProperties` | 天然 QF 品质资格 | `material_whitelist` | 对应整合包流体 ID（来源 / 变体） | `QFF quality_fluids` 现状 |
|---|---|---|---|---|---|---|
| `collectorsreap:limeade` | `DrinkableItem` → `ConsumableItem` → `Item` | `alwaysEat`, `3 / 0.2f`, 1 效果 | **是** | 否 | `create_central_kitchen:limeade`（CCK `VirtualFluid` + flowing） | 源流体已在 `kubejs/data/.../quality_fluids.json`，未手列 `flowing_*` |
| `collectorsreap:berry_limeade` | `DrinkableItem` → `ConsumableItem` → `Item` | `alwaysEat`, `5 / 0.2f`, 1 效果 | **是** | 否 | `create_central_kitchen:berry_limeade`（CCK `VirtualFluid` + flowing） | 同上 |
| `collectorsreap:pink_limeade` | `DrinkableItem` → `ConsumableItem` → `Item` | `alwaysEat`, `5 / 1.0f`, 2 效果 | **是** | 否 | `create_central_kitchen:pink_limeade`（CCK `VirtualFluid` + flowing） | 同上 |
| `collectorsreap:mint_limeade` | `CompatDrinkable` → `DrinkableItem` → `ConsumableItem` → `Item` | `alwaysEat`, `6 / 0.35f`, 2 效果 | **是** | 否 | `create_central_kitchen:mint_limeade`（CCK `VirtualFluid` + flowing） | 同上 |
| `cosmopolitan:spring_soda` | `SeasonalDrinkItem` → `DrinkItem` → `EffectItem` → `Item` | `CosmopolitanFoods.DRINK`（`alwaysEat`, `0 / 0.0f`） | **否** | 否 | `createdelight:spring_soda`（KJS `fluids.js:102` + `flowing_spring_soda`） | 同上 |
| `cosmopolitan:summer_cordial` | `SeasonalDrinkItem` → `DrinkItem` → `EffectItem` → `Item` | `CosmopolitanFoods.DRINK`（`alwaysEat`, `0 / 0.0f`） | **否** | 否 | `createdelight:summer_cordial`（KJS `fluids.js:105` + `flowing_summer_cordial`） | 同上 |
| `cosmopolitan:autumn_tea` | `SeasonalDrinkItem` → `DrinkItem` → `EffectItem` → `Item` | `CosmopolitanFoods.DRINK`（`alwaysEat`, `0 / 0.0f`） | **否** | 否 | `createdelight:autumn_tea`（KJS `fluids.js:106` + `flowing_autumn_tea`） | 同上 |

> QF 2.4.3 `Utils.isValidItem(ItemStack, boolean)` 要求食物具备 `nutrition > 0 || saturationModifier > 0.0F` 才天然可带品质，否则回退检查 `#quality_food:material_whitelist`。7 项均不在 `quality_food:blacklist`。

### 2.2 配方顺序、量与下游交互现状

全部 7 对均为 **`250 mB`、`minecraft:glass_bottle`、`fluid_first`**，均**未注册**到 `global.CDFixedFluidContainers`，均**不在** `createdelight:tavern_fermented_drinks` 或森罗酒桶白名单。

| 物品 ID | `glass_bottle_recipes` 注册顺序与 ID | 其他配方（FR / B&C / 厨锅 / 搅拌） | 下游标签与联动 |
|---|---|---|---|
| `collectorsreap:limeade` | 先排后装：`createdelight:emptying/limeade` → `createdelight:filling/limeade`（[recipes.js:178](../../kubejs/server_scripts/mods/collectorsreap/recipes.js#L178)） | `createdelight:mixing/limeade`、`createdelight:brewing/*`、`createdelight:pouring/*`（FR）；**未移除**原生 `collectorsreap:{brewing,pouring}/*`（指向 `collectorsreap:lime_juice`） | 订单 `juice.json`；`lime_popsicle` 用 `create_central_kitchen:limeade` 流体 |
| `collectorsreap:berry_limeade` | 先排后装：`createdelight:emptying/berry_limeade` → `createdelight:filling/berry_limeade` | 同上（原生指向 `collectorsreap:berry_limeade`） | 订单 `juice.json`；`fluid_displays.js` `upstream.collectorsreap` 保护原生流体名 |
| `collectorsreap:pink_limeade` | 先排后装：`createdelight:emptying/pink_limeade` → `createdelight:filling/pink_limeade` | 同上（原生指向 `collectorsreap:pink_limeade`） | 同上 |
| `collectorsreap:mint_limeade` | 先排后装：`createdelight:emptying/mint_limeade` → `createdelight:filling/mint_limeade` | 同上（原生指向 `collectorsreap:mint_limeade`） | 同上 |
| `cosmopolitan:spring_soda` | 先装后排：`createdelight:filling/spring_soda` → `createdelight:emptying/spring_soda`（[recipes.js:314](../../kubejs/server_scripts/mods/cosmopolitan/recipes.js#L314)） | `createdelight:mixing/spring_soda`；原生 `farmersdelight:cooking` 保留；**无** FR/B&C 倾倒 | **在** `createdelight:tavern_shaker_mixers`（间接属 `cocktail_ingredient`）；用于 `ice_cream_float`、`cola`/`tonic_water` 搅拌与 `alcohol_value_data.js`；订单 `drink.json` |
| `cosmopolitan:summer_cordial` | 先装后排：`createdelight:filling/summer_cordial` → `createdelight:emptying/summer_cordial` | `createdelight:mixing/summer_cordial`；原生 `farmersdelight:cooking` 保留；**无** FR/B&C 倾倒 | 订单 `drink.json`（注：原生 JEED `water_breathing.json` 含 `"cosmopolitan::summer_cordial"` 笔误） |
| `cosmopolitan:autumn_tea` | 先装后排：`createdelight:filling/autumn_tea` → `createdelight:emptying/autumn_tea` | `createdelight:mixing/autumn_tea`；原生 `farmersdelight:cooking` 保留（小麦已替换为 `#forge:flour`）；**无** FR/B&C 倾倒 | 订单 `tea.json`；FTB 任务 `Otherworldly_Challenges.snbt:529` 奖励 |

## 3. 适配结论与三项关键风险

### 3.1 适配可行性

7 项均为标准 `250 mB` 满瓶 → 单件 `minecraft:glass_bottle`，且原生无 `IFluidHandlerItem`、无影响流体的动态 NBT，**全部适合按 6.2.7 方案 A 仅启用 `fixedCapability: true`**（保留原 `glass_bottle_recipes` 不增减，不挂空瓶反向 `fill()`，不授酒桶出料资格）。

### 3.2 关键风险与决策输入

1. **风险 1 — Collectors Reap 4 款双套流体遗留**：`collectorsreap` JAR 自身注册了 `collectorsreap:{lime_juice,berry_limeade,pink_limeade,mint_limeade}` 且原模组 `brewing/` 与 `pouring/` 配方未移除；整合包实际流水线使用 `create_central_kitchen:*`。6.2.7 适配时应映射至 **`create_central_kitchen:*`**，不要顺带删除旧配方（双套流体清理需另案评估）。
2. **风险 2 — Cosmopolitan 3 款品质缺口与 `spring_soda` 雪克杯/茶壶联动**：
   - Cosmopolitan 3 款无 QF 品质资格（`0 / 0.0f` 且不在 `material_whitelist`），但其流体已在 `quality_fluids.json`。若 6.2.7 仅开 `fixedCapability: true` 而不动 `material_whitelist`，则保持行为等价（`spring_soda` 会按 6.2.5b 自动获得 CGT 雪克杯 `250 mB` 流体视图）；**是否将其加入 `material_whitelist` 须单独决策**（尤其若 `spring_soda` 入白名单，按 6.2.5b 规则进入雪克杯将要求铁星及以上）。
   - 为 Cosmopolitan 3 款开启 `fixedCapability: true` 后，玩家将可把它们倒入 FR 茶壶；需在 6.2.7 决策时确认是否同步开启 `pouring`（参考 6.2.4 `cola` / `tonic_water` 实机经验，避免只能倒入不能取出）。
3. **风险 3 — JEI 重复排液条目**：按方案 A 保留 `createdelight:emptying/*` 并挂载 `FixedItemFluidHandler` 时，`CreateJEI` 会扫描 `IFluidHandlerItem` 生成等价的 `create:empty_*` 虚拟配方并与真实配方并列。**建议先落地 `6.2.7a`（CDC 客户端 Create JEI 排空/注液等价去重）**，再推进 `6.2.7` 单件试水（推荐以 `collectorsreap:limeade` 为首个试水样本）并按模组分批扩展。
