# KubeJS 第五阶段 · 5.1 重复代码与配方重构清单

后续进度与分批验收见 [KubeJS 重构与 CDC 公共能力计划](kubejs-cdc-refactor-roadmap.md)。本页保留扫描时的统计与工艺差异，原第六阶段的配方数据化现列为第七阶段。

5.1 于 2026-12-20 扫描 PR #2659 后续整理分支。静态统计取自 `c7c790d9` 的本地工作树，含已有的龙血脚本修改。5.2 的重载对照以切石修复 `bbf55c32` 和同一份龙血修改为基线。下文省略的路径前缀为 `kubejs/server_scripts/`。

**5.2 已完成[配方工具分类](../../kubejs/server_scripts/util/recipes/)。** 原 `util/recipes.js` 的 17 个顶层函数在 142 个文件中有 363 处跨文件调用，均保留原名和调用方式。下一步 [5.3](#53-替换清单) 再处理星图查找、连续按 ID 移除配方和 AE2 与 TACZ 的重复构建函数。

## 扫描范围与读数

| 加载域 | JS 文件 | 物理行 | 词元一致的组 | 参数归一后相似的组 | 有跨文件直调的定义 |
|---|---:|---:|---:|---:|---:|
| 服务端 | 381 | 34,070 | 28 | 52 | 154 |
| 启动端 | 143 | 8,217 | 4 | 2 | 79 |
| 客户端 | 47 | 3,653 | 21 | 22 | 19 |
| 合计 | 571 | 45,940 | 53 | 76 | 252 |

Acorn 8.16.0 解析三个加载域全部 JS，571 份均成功，含 1 份空文件和 7 份仅注释文件。以下三种观察可以命中相同源码，不可相加。

- **重复片段**共 129 组、298 处，涉及 88 个文件。40 组跨文件，其中 10 组词元一致、30 组参数相似。比较完整语句或连续语句，忽略空白和注释。精确匹配至少 32 个词元，相似匹配至少 56 个词元，归一化字符串、数值和模板文本，保留标识符、对象键、静态下标及类型字段。优先保留精确、较长的非重叠片段，过滤只重复同类调用的语句串。短函数和不同变量名的实现另查。
- **配方形态**覆盖 185 个文件的 187 个 `ServerEvents.recipes` 回调及相关函数。共 1,862 个独立构建点，含 1,794 个命名空间根调用和 68 个事件的 `shaped`、`shapeless`、`custom` 调用。按方法、参数形状、自定义类型和链式方法顺序分为 800 种，283 种出现多次，涉及 1,345 处，其中 160 种跨文件。辅助函数调用、查询、移除、替换、627 个内嵌步骤和 5 个列表追加步骤单列。
- **函数引用**按加载域和词法作用域分辨声明、局部函数、对象方法、别名及 `global`。562 个声明或赋值的函数中，472 个为顶层定义。1,314 处跨文件直调指向 252 个定义，补查字符串分派、回调和导出别名后增加 14 个，共 266 个有跨文件使用证据，其中 53 个跨域。动态键、外部模组以及变量后续赋值仍可能漏判。

129 组片段的处理建议分为优先复用 8 组、局部整理 29 组、单独核对 18 组、留待数据化 13 组、保留原位 61 组。一项工艺可覆盖多组片段，也可以只复用已有函数。

以上均按源码位置计数。循环不展开，未调用函数内的构建点也计入，单次辅助调用可能注册多条配方。判断能否共用还要核对实际材料、ID、顺序和副作用。

## 5.2 整理现有工具

5.1 扫描时，三个加载域的 `util/` 共 21 个文件、106 个顶层定义。73 个有跨文件直调，9 个只在本文件直调，24 个未发现直调。5.2 只整理服务端，启动端与客户端各 3 份工具脚本保持原位。

### 服务端配方工具的当前位置

原 `util/recipes.js` 拆成以下五份文件，保留 `priority: 100`、函数签名和可见性。另有 8 份模组配方工具按原文件名迁入同一目录，文件内容不变。战利品、交易、方向、能源、反应堆和季节工具继续放在 `util/` 根目录。

| 当前位置 | 现有函数和状态 | 核对重点 |
|---|---|---|
| [util/recipes/removal.js](../../kubejs/server_scripts/util/recipes/removal.js) | `remove_recipes_id`、`_input`、`_output`、`_type`、`_mod` 五个入口 | ID 入口 121 处调用、117 个文件。保留过滤器、数组语义和原地执行顺序。 |
| [util/recipes/ingredients.js](../../kubejs/server_scripts/util/recipes/ingredients.js) | `FluidIngredients`、`multi_item` | 分别 42、8 处调用。保留流体标签、默认量、NBT 和多个独立原料槽。 |
| [util/recipes/processing.js](../../kubejs/server_scripts/util/recipes/processing.js) | `package_item`、`blast_and_smelting`、`crushing_ore`、`make_growing_cluster` | 保留双向 ID、炉子时间倍率、概率副产物和晶簇过渡物。`crushing_ore` 先标记待核对。 |
| [util/recipes/food.js](../../kubejs/server_scripts/util/recipes/food.js) | `cutting`、`make_cake`、`add_tavern_barrel_batch` | 切割有 98 处调用、29 个文件，另两者分别有 12、6 处。保留原命名空间与容器。 |
| [util/recipes/fermenting.js](../../kubejs/server_scripts/util/recipes/fermenting.js) | `fermenting`、`recipe_id_part`、`fermenting_recipe_id` 与计数表 `fermenting_recipe_ids` | 整体移动。结果同名时按调用次序产生后缀，保持初始化次数与调用顺序。 |

### 区分跨模组工具与单一业务入口

- [centrifugation](../../kubejs/server_scripts/util/recipes/centrifugation.js#L78) 与同文件的 `RecipeUtil` 输入输出转换方法一起迁入配方工具。后续固定 ID 修复将 7 个文件的 9 处调用统一为第二个参数传入原 Vintage ID。该函数创建 Vintage 和大型配方，返回 Vintage 构建器。大型离心机的[专用配方](../../kubejs/server_scripts/machines/mbd2/recipes/centrifugation.js)与[代理事件](../../kubejs/server_scripts/machines/mbd2/recipes/proxy_recipes/centrifugation.js)仍在原处。
- [Tetra 服务端工具](../../kubejs/server_scripts/mods/tetra/effect/util.js)的 `itemHasEffect` 与 `getEffectLevel` 各有 10 个外部调用文件。保留 Tetra 归属，启动端和客户端的同名方法分别核查。三个域的 Java 类入口、`global` 数据和回调不可互换。
- AE2 的 5 个、Bakeries 的 8 个、Create 的 6 个注册函数和启动端物品的 22 个注册函数均由各自唯一入口协调。保留这 41 个分工函数和原顺序。订单提交、结构战利品、卫星导航也按业务模块维护。
- [KubeJS 开发约定](../../kubejs/AGENTS.md#unique-styles)与[技术索引](../dev-knowledge/how-to-index.md)已改用当前的 [cutting](../../kubejs/server_scripts/util/recipes/food.js#L15)，并说明离心配方的注册范围。

## 5.3 替换清单

### 优先做的三项

| 顺序 | 证据 | 最小改动与验收条件 |
|---|---|---|
| 1. 复用现成函数 | [月背扫描](../../kubejs/server_scripts/mods/northstar/lunar_farside.js#L136)与 [findSpaceAtlas](../../kubejs/server_scripts/mods/northstar/satellite/data.js#L99) 查找逻辑一致 | 仅替换背包查找，仍取第一本星图。核对无星图、多本星图时的提示与冷却。 |
| 2. 按 ID 移除 | 业务层 36 处仅按 ID 的直接移除，35 处固定字符串、1 处模板。先从 [AE2 连续 10 处](../../kubejs/server_scripts/mods/ae2/component.js#L299)开始 | 在该回调中就地使用 `remove_recipes_id(event, [...])`。分散在替代配方前后的调用维持原位。[Ratatouille 的模板](../../kubejs/server_scripts/mods/ratatouille/recipes.js#L48)留在循环内，保持先建后删。 |
| 3. AE2 与 TACZ 共用构建器 | [AE2](../../kubejs/server_scripts/mods/ae2/processors_and_cell_housings.js#L12) 与 [TACZ](../../kubejs/server_scripts/mods/tacz/applied_armorer.js#L12) 各有一套 `custom_inscribe`、`transform_explosion`、`transform_fluid`，分别有 6+24、4+1、1+6 处调用 | 共 42 处。显式传入当前事件，保留构建器返回值。AE2 的 6 处压印均传 `inscribe`，TACZ 的 24 处固定 `press`。核对空槽补 air、强弱 NBT、单件转数组、流体标签及显式或自动 ID。 |

### 工艺相同且参数差异明确的候选

| 范围 | 可复用部分 | 必须逐项保留 |
|---|---|---|
| 附魔金食物 | [苹果](../../kubejs/server_scripts/features/food/golden_food.js#L20)、[鸡蛋与胡萝卜](../../kubejs/server_scripts/mods/mynethersdelight/recipes.js#L106)、[Cosmopolitan](../../kubejs/server_scripts/mods/cosmopolitan/recipes.js#L346)、[Collectors Reap](../../kubejs/server_scripts/mods/collectorsreap/recipes.js#L440)、[古迹](../../kubejs/server_scripts/mods/trailandtales_delight/recipes.js#L75) 共 6 处，灌经验、两次放金、充能，循环 4 次 | 4 处用 120 mB、金块和 2,000,000 充能，2 处用 8 mB、金锭和 100,000 充能。苹果有专用过渡物。显式传入原 ID，保留 1 个 `minecraft:enchanted_golden_apple`、4 个 `createdelight:crafting/` 和 1 个 `createdelight:sequenced_assembly/` ID。 |
| AE2 元件 | 扫描时 `seq_1` 和 `seq_2` 分别调用 6、4 次。5.3.3 已在 [component.js](../../kubejs/server_scripts/mods/ae2/component.js#L45) 内合并为 `assemble_cell_component`，复用后段的部署和折弯步骤。 | 双部署和真空处理在前 6 档使用 `_b/_c`，后 4 档使用 `_a/_b`，保留专属前段和折弯头。 |
| 金属加工与矿石 | 5.3.3 已将四处分支的锤打、切割工序提取至 [metal_block_to_plates](../../kubejs/server_scripts/util/recipes/metallurgy.js#L7)，显式传入块和板，每块产出 9 板。 | `_3` 的板在下标 2，其余在 3。`_6` 批量熔炼耗时为 time，浇铸为 3 倍。其他分支有 100 tick 和 2 倍的组合。`_5` 的副产物、离心概率和按已有配方决定是否粉碎或磨粉独立保留。 |
| 玻璃瓶装排液 | 122 处独立灌装、40 处独立排液。同文件比对成品、容器、流体及量，得到 33 对候选，15 对为固定成品、单件表达式、250 mB 玻璃瓶，且 `createdelight:filling/` 与 `createdelight:emptying/` 后的路径一致 | 先取 [Collectors Reap](../../kubejs/server_scripts/mods/collectorsreap/recipes.js#L178) 的 4 对、[Cosmopolitan](../../kubejs/server_scripts/mods/cosmopolitan/recipes.js#L314) 的 3 对。前者先排后装，后者先装后排。保留数组产物顺序，调用者明确指定两向配方。 |
| 冰棍与屠宰 | 5.3.3 已在[冰棍](../../kubejs/server_scripts/features/food/popsicle.js#L75)中复用插棒和冷冻，普通冰棍共用脱模。[屠宰](../../kubejs/server_scripts/mods/butchercraft/recipes.js#L25)中六种动物共用两次屠刀切割和六次研磨。 | 西瓜用 1,000 mB 西瓜汁与 Ratatouille 原脱模配方，其他灌液各用 100 mB。仅大动物处理肋排，鸡、兔生切产物传字符串，其余传数组。 |
| 输入替换 | `replaceInput` 161 处，其中 110 处仅按 ID 过滤。同文件且新旧料均相同的有 13 组、30 处。先看[巧克力](../../kubejs/server_scripts/mods/create_confectionery/recipes.js#L9)和[燕麦](../../kubejs/server_scripts/mods/ratatouille/wheat_oat_and_rice.js#L118) | 只就地整理连续调用，保留有交叠 ID 的替换顺序。14 处空过滤器和 5 处不同的 `replaceOutput` 单独保留。 |

### 控制封装范围

- **序列组装**共 207 处、63 个文件，均有显式 ID。205 处静态步骤按方法和修饰顺序形成 76 种，29 种重复、17 种跨文件。[寿司](../../kubejs/server_scripts/features/food/roll.js#L84)和[家具组合](../../kubejs/server_scripts/util/recipes/refurbished_furniture.js#L33)用动态列表。连续两次部署的 22 处有 1、2、3 轮之分，单灌装的 5 处跨 2、4、8、4096 轮。仅步骤外观相同不足以设置统一默认值。
- **切割**现有 `cutting` 会先按类型和输入移除，再注册刀具标签、`blade_cut` 两条配方。25 处 `farmersdelight.cutting` 中含工具实现 1 处、屠刀 20 处、斧与剪各 1 处、[自有 ID 的刀具](../../kubejs/server_scripts/mods/youkaishomecoming/recipes.js#L503) 2 处。不能一律替换。
- **烘焙**的 [baking](../../kubejs/server_scripts/util/recipes/refurbished_furniture.js#L49) 有 24 处调用，登记家具烤箱和 Ratatouille 两种配方。9 处直接 `ratatouille.baking` 含工具自身 1 处。保留[白茶叶、葡萄干、干海带、干曼德拉草花、枯死的灌木](../../kubejs/server_scripts/mods/youkaishomecoming/recipes.js#L132)这 5 条手写配方及 200 tick 耗时，樱花瓣与肉干各用原流程。禁止遍历晒干架自动生成烤箱配方。
- **发酵**的 [fermenting](../../kubejs/server_scripts/util/recipes/fermenting.js#L45) 有 21 处调用，盆与批量发酵按全时和半时登记。[Bakeries 面团](../../kubejs/server_scripts/mods/bakeries/dough.js#L9)的多次同名结果会影响编号。[两组醋](../../kubejs/server_scripts/mods/youkaishomecoming/recipes.js#L240)有明确 ID。[frementing_3](../../kubejs/server_scripts/util/recipes/brewinandchewin.js#L88) 还会登记 B&C 配方，保留原拼写和三种产出路径。
- **直接移除**的 71 处中，工具层 6 处，业务层 65 处。除前述 36 处仅按 ID 的规则，另有按产物 6、按类型 5、按模组 2 和组合过滤 16 处。组合过滤应保持完整，例如 [Create 石切](../../kubejs/server_scripts/mods/create/materials.js#L48)同时限定类型、输入和产物。
- **容器转换**保留[酒类](../../kubejs/server_scripts/features/alcohol/recipes.js#L11)的条件、两向查重与自定义 ID，[龙血](../../kubejs/server_scripts/mods/iceandfire/dragon_blood.js#L44)的历史 `empting/` 拼写，以及[会额外返还食物的排液](../../kubejs/server_scripts/mods/mynethersdelight/recipes.js#L154)。单向配方不自动补齐反向。

## 其他重复与待核查项

| 建议 | 位置和判断 |
|---|---|
| 保留在各自模块 | [包壳与拆壳](../../kubejs/server_scripts/features/encase.js#L182)先核对 Shift、Alt、轴向、双向停止和 64 格上限。[水果锅](../../kubejs/server_scripts/mods/fruitsdelight/interaction.js#L22)已在 5.3.4 用 `registerFruit` 复用五种回调，保留 `glowberry` 和 `sweetberry` 路径。果锅加果酱和果酱锅用玻璃瓶均不要求加热。 |
| 仅提取纯数据处理 | [机械砂轮](../../kubejs/server_scripts/machines/mbd2/events/mechanic_grinding_wheel.js#L20)与[实体掉落](../../kubejs/server_scripts/mods/quality_food/entity_drop_quality.js#L8)只共用移除品质标签和清理空 NBT 的步骤。模拟插入成功条件和畜体例外仍留在原处。 |
| 暂缓极短函数 | `linear` 在 `machines/mbd2/events/centrifugation.js:20`、`mods/createoreexcavation/ore_digging.js:10`、`mods/tacz/energy_ammo_refill.js:3` 各定义并使用一次。插值表达式等价，限制与单位各异。两个酒类模组的 `color` 只拼标签，保留各自配料与 ID。 |
| 按加载域局部整理 | 启动端[食物返碗](../../kubejs/startup_scripts/registry/items/food.js#L41)已在 5.3.4 局部复用 `returnAfterEating`，调用处指定碗或脏纸。延迟一刻后判断创造模式，非创造模式下入包失败才掉落。[配方字段](../../kubejs/startup_scripts/recipe_schemas/prelude.js#L40)区分 null、undefined 和 alwaysWrite。客户端[提示文本](../../kubejs/client_scripts/util/tooltips.js#L45)保留清空和插入顺序，Ponder 仅考虑完整转场。 |
| 留到第七阶段 | [屠宰机](../../kubejs/server_scripts/machines/mbd2/recipes/butchery.js)的 22 处构建要逐项核对应力、时长、物品和流体数量。[Tetra 宝石](../../kubejs/server_scripts/mods/tetra/recipes.js)的 7 处激光切割后研磨要保留激光参数、概率、空气占位和 ID。再评估是否适合各自的局部数据表。 |

### 不在重构中悄悄修正的差异

1. **同参复核**。5.1 区分自定义配方类型并保留具体参数和非 ID 链后，1,862 处构建点中有 20 组、41 处同参。唯一满足同一作用域、纯字面量且 ID 不同的[两条钢锭切石](../../kubejs/server_scripts/mods/create/recipes.js#L110)已由 `bbf55c32` 单独修复。实机确认钢锭分别产出 6 个普通或锈蚀工业铁块，铁锭的两种切石各产出 2 个。其余 19 组、39 处为同名变量表达式或后续才填充的构建器。
2. **冶金分支**。[调用方](../../kubejs/server_scripts/mods/createdelightcore/recipes.js#L165)传入 `superheated`，[工具内部](../../kubejs/server_scripts/util/recipes/metallurgy.js#L118)比较 `superheat`。保留现有判断，另行核对预期最低热量。最大的精确重复段在第 29–56、77–102 行，后者属于未见直接调用的 `metal_production_line_2`，不应由此推导需要整线封装。
3. **调用证据不足**。51 个顶层定义没有直接调用，排除已确认的间接使用后剩 39 个，其中 24 个在 `util/`。优先核查 `metal_production_line_2`、`_4`、`crushing_ore`、`frementing_2` 和 `brewinandchewin_fermenting`。删除前核对字符串分派、导出对象、回调及外部消费者。例如[受伤事件](../../kubejs/startup_scripts/events/living_hurt.js#L2)通过名字调用 9 个处理器，[订单结算](../../kubejs/server_scripts/features/order/machines/order_deliverer.js#L430)经对象别名导出，纯名称直搜会漏掉。

## 5.2 验收记录

- 在同一开发存档分别重载原版与整理版各两次。启动端加载 143/143，客户端加载 47/47。移除临时脚本后的两次完整重载均加载 385/385 份服务端脚本，无脚本加载错误或警告。
- 三端共 575 份 JS 通过语法校验。按实际加载顺序对照，187 个配方回调的语法树和相对顺序均保留。44 个移动函数可用，4 项参数检查通过。384 项品质测试通过。
- 最终 26,725 个配方 ID 与管理器报告的类型一致。按注册顺序比对，4,358 条新增配方去掉 ID 后的 JSON 逐行相同。22,044 条保留原配方、2,560 个移除 ID 和 17 组发酵计数均一致。最终列表另有 1,634 个 ID 只能比较 ID 和类型。14 条解析失败、100 条回退和 1 条原配方重复警告都来自基线。
- **离心自动编号曾随重载换位。** 5.2 整理时，49 条离心配方共用 `createdelight:kjs/elmz0havrfy39lpkztirwnlib` 前缀。KubeJS 并行分配后缀，同一版重复重载时，整理前有 9 个编号对应的内容变化，整理后有 17 个。独立修复见下节。
- 179 条砂纸抛光和 5 条 200 tick 手写烘焙均在，`createdelight:baking/leather_from_rotten_flesh_drying` 仍不存在。此次只验证配方和脚本，未操作玩家物品或重测龙血采集。

### 5.2 后续修复 · 离心配方固定 ID

- 当前回归核对 36 条大型离心配方，其中 23 条由工具按 Vintage ID 派生，13 条由代理事件生成。各入口保留来源命名空间与完整路径，命名规则见[开发说明](../development.md)。
- 以 `2e9ed721` 的热重载为基线，冷启动和连续两次完整重载均读到相同的 49 个新 ID。逐条比对工艺、原料槽、数量、概率、时长和能耗，内容一致，旧自动 ID 全部消失。两次热重载的其他 26,676 个 ID 均与基线一致。后续回归按新 ID 逐条核对，旧数字后缀不能用作稳定映射。

## 5.3 验收要点

- [ ] 每批替换后按 ID 和注册顺序核对类型、原料与标签、数量与概率、NBT、步骤、过渡物、热量、时长及容器返还。对自动 ID 的变化逐项确认原因，复查发酵编号与跨文件调用。
- [ ] 保留上述抛光与手写烘焙检查。按每批改动实测相关交互，涉及启动端时冷启动。
