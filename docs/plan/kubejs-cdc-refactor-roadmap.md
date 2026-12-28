# PR #2659 后续计划 · KubeJS 重构与 CDC 公共能力

**路线图 1–8 阶段已全部收官**（2026-12-28 完成 8.2 全量格式化后的冷启动、连续两次 `/reload` 与客户端重载全量实机回归，可进入 PR #2659 同步与审查；文末「单独核查的差异 → 冶金」留作独立评估项）。

## 进度与编号

2026-12-21 核对本地分支 `codex/kubejs-layout-phase5`，起点为 `440fb79f`。本页跟踪后续执行进度，具体重复位置、工艺差异和历史读数见 [5.1 重构清单](kubejs-phase-5-1-audit.md)。已完成阶段沿用既有验收记录。未勾选项尚待执行或评估，代码入口只代表静态线索。

| 阶段 | 进度 | 交付内容 |
|---|---|---|
| 1–4 | 已完成 | 目录迁移、命名统一、同类功能归并、大脚本拆分 |
| 5.1 | 已完成 | 三端重复实现、配方和调用关系清单 |
| 5.2 | 已完成 | 服务端配方工具分类 `2e9ed721`，另以 `440fb79f` 固定 49 条离心配方 ID |
| 5.3 | 已完成 | 5.3.1 至 5.3.4 已全部完成并汇总，跨模块品质 NBT 与流体标签需求移交 5.4 |
| 5.4 | 已完成 | 已以 `35486237` + CDC `dc492c6e` 为快照交付 [5.4 公共能力与依赖清单](kubejs-phase-5-4-capabilities-audit.md) |
| 6.1 | 已完成 | 6.1.1 生命周期调查（`a5728fef`）、6.1.2 `DatapackJsonValidation` 迁移（Core #213 @ `8876a400`）及后续优化（Core #214 @ `0c837f9c` / `2f5b4ae4`）均已同步 |
| 6.2 | 已完成 | 6.2.1–6.2.7（含 6.2.5b 与 6.2.7a）均已完成并实机验收 |
| 6.3 | 已完成 | 6.3.1 现状对照（`4e597932`）与 6.3.2 CDC 安全转移原语（Core #224 @ `94a58214` / `f23cf10e`）+ 机械砂轮（`47fce900`）与订单提交口（`c0d333de`）迁移均已完成并实机验收 |
| 6.4 | 已完成 | 6.4.1（Core #226 @ `2bb3c08f` / `e32812b8` / `6420cad1`）与 6.4.2 价值核算实机复核均已完成并验收 |
| 6.5 | 已完成 | 6.5.1 `AlcoholDrinks` 核查与 6.5.2 `fire_ale`/`cola`/无 JEED 专服与实机 Tooltip/JEI 对照均已验收 |
| 6.6 | 已完成 | 6.6.1（`28da6888`）与 6.6.2 机器资源管理核查均已完成并收官（维持各机器原位、不抽取跨机器框架） |
| 7 | 已完成 | 7.1 屠宰机（`a5ac0d92` + `#2708` `67910876`）、7.2 Tetra 宝石（`b1fdf99e`）与 7.3 AE2 元件（`b58c9834`）及外壳（`492cb1e9`）均已完成离线等价校验与实机配方探针验收 |
| 8 | 已完成 | 8.1 清理（`0ed922cb`）、8.2 全量格式化（`5e5cdc09`–`2e3e9500`）、8.3 自动检查（`ec02014e`）与 8.4 文档和冷启动/连续重载全量回归均已验收 |

**分工原则**

简单配方构建和局部工序留在 KubeJS。多个玩法需要相同运行机制时，优先复用 Forge、QF、QFF 和 CDC 已有接口，再考虑由 CDC 提供稳定接口、KubeJS 声明内容。仅在需要机器或物品通过 Forge 互操作时引入 Capability。醉酒、订单市场和反应堆公式等规则留在对应玩法。

## 5.3 替换重复的 KubeJS 实现

依赖 5.2 的工具和固定 ID 基线。前三项优先工作及具体源码见[原清单](kubejs-phase-5-1-audit.md#优先做的三项)。本阶段不新增物品能力，发现行为差异另列修复。

### 5.3.1 复用现有工具

- [x] [月背扫描](../../kubejs/server_scripts/mods/northstar/lunar_farside.js#L136) 已复用 [findSpaceAtlas](../../kubejs/server_scripts/mods/northstar/satellite/data.js#L99)。2026-12-21 与 `440fb79f` 离线对照及游戏内 KubeJS 检查各通过 11 个场景。无星图时只提示，多本时仅更新第一本，首次和再次扫描冷却分别为 200 和 40 tick。
  - 游戏内使用独立星图物品和真实 NBT，模拟玩家、调度和服务器命令，未在存档中实际建站。26,725 个配方 ID 与修复后热重载基线一致，清除临时脚本后服务端加载 385/385。详见本地报告 `tmp-opencode/layout2659-531/atlas-report.md`。
- [x] [AE2 移除试点](../../kubejs/server_scripts/mods/ae2/component.js#L299) 已在原位使用 `remove_recipes_id`。2026-12-21 离线核对 361 次方法调用，10 个 ID 及移除顺序不变。旧测试的 501 条记录含 140 次序列化操作，已在 5.3.3 复核。实机对照 2,560 个移除 ID、4,358 条新增配方及注册顺序、26,725 个最终 ID 和对应类型均一致。
  - 其中 1,634 个最终 ID 仅对照 ID 和类型。管理器枚举顺序有变化，已另按 KubeJS 注册记录核对相邻配方。详见本地报告 `tmp-opencode/layout2659-531-ae2/ae2-report.md`。
- [x] **其余 26 处纯 ID 移除**已在 8 个文件中改用 `remove_recipes_id`。2026-12-21 复扫 385 份服务端脚本，业务层纯 ID 直接移除已归零。离线核对烤串的 4 种模组组合及 Ratatouille 循环内 5 次先建后删，复合过滤器保持原样。
  - 实机对照 2,560 个移除 ID、4,358 条新增配方的内容和注册顺序、26,725 个最终 ID 和类型均一致。肉粽仍按原 ID 重建。1,634 个最终 ID 仅核对 ID 和类型。详见本地报告 `tmp-opencode/layout2659-531-removals/removals-report.md`。
- [x] **输入替换**已于 2026-12-21 复核 13 组共 30 处。9 个文件中连续的 23 处合并为 10 次 `replaceInput`，使用独立的精确 ID 过滤器数组。AE2 机器、玉米和香肠的另外 3 组共 7 处穿插其他操作，均保留原位。
  - 实机核对 20 条目标配方的 23 项原料，两种燕麦棒和烤玉米片的双重替换均生效。26,725 个最终 ID 和类型、4,358 条新增配方的内容与注册顺序均一致。详见本地报告 `tmp-opencode/layout2659-531-inputs/inputs-report.md`。

### 5.3.2 AE2 与 TACZ 共用构建函数

- [x] **共用压印函数**已于 2026-12-21 提取至 [ae2.js](../../kubejs/server_scripts/util/recipes/ae2.js)。AE2 的 6 处调用显式指定 `inscribe`，TACZ 的 24 处沿用默认 `press` 并链式指定 ID。两端均传入当前事件，空槽仍补 air。
  - 实机对照 15 条自动 ID 和 24 条显式 ID 的压印配方，内容和注册顺序一致，含 16 个空底槽、16 个强 NBT 和 10 个弱 NBT 原料槽。26,725 个最终 ID 和类型一致。清理探针后服务端加载 386/386，未实测机器加工。详见本地报告 `tmp-opencode/layout2659-532-inscriber/inscriber-report.md`。
- [x] **爆炸和流体转化**已于 2026-12-21 迁移至 [ae2.js](../../kubejs/server_scripts/util/recipes/ae2.js)。5 处爆炸、7 处流体调用均传入当前事件，已移除两端共 4 个局部定义。手写的熔岩转化配方保持原样。
  - 含压印共 42 处调用，实机核对 51 条配方的内容、注册顺序与 ID（18 个自动、33 个显式），全部一致。保留水和废液标签、龙钢任选槽、4 个独立弱 NBT 槽。单件输入在游戏内用模拟事件验证，未实际触发转化。清理探针后加载 386/386。详见本地报告 `tmp-opencode/layout2659-532-transform/transform-report.md`。

### 5.3.3 同类加工工艺

依照[工艺差异清单](kubejs-phase-5-1-audit.md#工艺相同且参数差异明确的候选)逐项选择，参数和例外必须能从调用处看清。

- [x] **附魔金食物**已于 2026-12-21 在 5 个文件中原位复用 [enchanted_golden_food](../../kubejs/server_scripts/util/recipes/food.js#L93)。6 条配方保留两套消耗、苹果专属过渡物和原 ID，离线对照 48 次构建操作及两轮实机对照均通过。
  - 首轮另有 7 条 Tetra 配方的零数量空气占位物 NBT 波动。复测时原脚本和新脚本的 4,358 条新增配方内容与注册顺序完全一致。两轮 26,725 个最终 ID 和类型均一致，未实际运行装配线。详见本地报告 `tmp-opencode/layout2659-533-golden-food/golden-food-report.md`。
- [x] **AE2 存储元件**已于 2026-12-21 在 [component.js](../../kubejs/server_scripts/mods/ae2/component.js#L45) 内复用后段的三次部署和折弯。1k 至 1m 保留膏料、双部署、真空三种前段，4m 起仅保留双部署和真空，沿用各自的 ID 后缀。
  - 离线核对 361 次方法调用、140 个步骤引用。实机核对 10 档共 26 条序列配方、4,358 条新增配方的内容及注册顺序均一致。清理后服务端加载 386/386，未实际运行装配线。详见本地报告 `tmp-opencode/layout2659-533-ae2-component/component-report.md`。
- [x] **金属制板**已于 2026-12-21 在四处分支复用 [metal_block_to_plates](../../kubejs/server_scripts/util/recipes/metallurgy.js#L7)。`_3` 传入 `metal[2]`，其余传入 `metal[3]`。熔炼、浇铸和矿物处理保留原位。
  - 离线核对 18 组参数，含未见直接调用的 `_2` 模拟样例。实机核对 5 条制板配方所在的 46 条冶金配方和 `_5` 的 91 条矿物配方，内容及注册顺序一致。未实际运行机器。详见本地报告 `tmp-opencode/layout2659-533-metallurgy/metallurgy-report.md`。
- [x] **玻璃瓶装排液**于 2026-12-21 先核对 6.2 的 7 对，再将 10 个文件中的 15 对迁至 [glass_bottle_recipes](../../kubejs/server_scripts/util/recipes/processing.js#L88)。每个方向显式调用，保留注册顺序、终结龙血两向相反的数组次序及坚果奶的兼容路径。
  - 验收前已独立提交 `7f5bbc06`。与删除前同种加载方式比较，冷启动和热重载均仅减少预期的 29 个 ID，剩余 26,696 个。旧存档会提示已删除方块和物品的缺失映射。大型离心机的注册和 36 条固定 ID 配方均保留。
  - 在同一次启动内对照装排液改动，30 条目标配方及全部 4,329 条新增配方的内容、ID 和注册顺序一致。未实测机器装排液。全部双向 ID 及跨重启差异见本地报告 `tmp-opencode/layout2659-533-bottles/bottles-report.md`。
- [x] **冰棍和动物屠宰**于 2026-12-21 在各自配方回调内复用工序。[冰棍](../../kubejs/server_scripts/features/food/popsicle.js#L75)保留 9 种灌液、2 种放入物品和单独使用原模具与原脱模配方的西瓜。[动物屠宰](../../kubejs/server_scripts/mods/butchercraft/recipes.js#L15)保留大动物肋排、专用屠刀与生切产物的参数形式。
  - 首轮实机对照发现 18 条熟肉研磨误产生肉，改用生、熟两次独立调用后复验通过。59 条冰棍、64 条屠宰及原西瓜脱模配方均与改前一致。全部 4,329 条新增配方内容和注册顺序、26,696 个最终 ID 和类型不变。品质回归 384 组通过，未实际操作机器或在存档中手动脱模。详见本地报告 `tmp-opencode/layout2659-533-popsicle-butcher/report.md`。

### 5.3.4 局部整理

- [x] 分模块评估水果锅、食物返碗、提示文本等[局部候选](kubejs-phase-5-1-audit.md#其他重复与待核查项)。逐项记录提取或保留的理由，实测所涉交互、返还和显示顺序。
  - [x] [水果锅](../../kubejs/server_scripts/mods/fruitsdelight/interaction.js#L22)于 2026-12-21 完成。两组水果只有命名差异，在文件内共用五种回调、热源判断和挥手发包逻辑。单列两种原版浆果的路径，保留柠檬片回调及 111 个回调的注册顺序。
    - 离线核对 166,464 个场景及客户端音效参数。游戏内用真实物品、热源标签与方块状态值模拟 20,808 个场景，两版触发的 688 次挥手和发包均一致。用户另确认水果锅游戏内手测整体通过，未逐项列明结果。详见本地报告 `tmp-opencode/layout2659-534-fruit-pot/report.md`。
  - [x] [食物返碗](../../kubejs/startup_scripts/registry/items/food.js#L41)于 2026-12-21 完成。三处回调仅返还物不同，在食物注册函数内共用 `returnAfterEating`。九转大肠和清水白菜返碗，纸包炸恶魂意面返脏纸。延迟一刻再判断创造模式，创造模式不返还，其他模式背包放不下时掉落。
    - 冷启动核对 121 次注册操作和 48 个模拟返还场景，实物属性及 6 条相关配方不变。跨重启另有 28 条草药饼干配方顺序和 7 条 Tetra 空气占位物 NBT 变化。详见本地报告 `tmp-opencode/layout2659-534-food-bowl/report.md`。
    - 用户确认游戏内手测全部通过。正常进食九转大肠和清水白菜各返还 1 个碗，纸包炸恶魂意面返还 1 张脏纸。满背包时，从成组的九转大肠或纸包炸恶魂意面中吃掉一份，返还物会掉落，腾出空间后可拾取。清水白菜不可堆叠，吃完会腾出原槽位。创造模式下三种食物均无额外返还物。
  - [x] [提示文本](../../kubejs/client_scripts/util/tooltips.js#L1)于 2026-12-21 完成。五处按键提示共用 `registerModifierTooltip`，保留原 6 个函数签名、`Text.translate` 与 `Text.translatable` 差异及 `clearAddShiftCtrlTooltip` 先插 `ctrl` 再插 `shift`（Shift 块始终在前）的顺序。
    - 离线 `vm` 对照通过：18 组注册顺序、200 个按键矩阵场景、7 个 `addAir` 回归、`items.js` 全部 74 条注册 × 4 种按键状态共 296 次回放均与 `HEAD` 一致，`node --check` 与 `git diff --check` 通过。详见本地报告 `tmp-opencode/layout2659-534-tooltips/report.md`（另附记 `items.js` 既有重复条目、`shift_capacitor` 缺失键与 `sell_bin` 保留原因）。
    - 用户确认在游戏内执行 `/kubejs reload client_scripts` 后，`dreadsteel:kit_default`、`ratatouille:frozen_block`、`createdelight:order_deliverer_item` 与 `brewinandchewin:keg` 四项代表物品的清空、插入与四种按键组合显示顺序全部通过。
  - **其余局部候选（保留原位）**：
    - 包壳/拆壳（[encase.js](../../kubejs/server_scripts/features/encase.js)）：传送带（32 格、`setCasingType`）与传动杆（64 格、Shift/物品/方块校验与 `/setblock`）耦合度低，两段拆壳仅局部同构，保留原位。
    - 配方 Schema 字段（[prelude.js](../../kubejs/startup_scripts/recipe_schemas/prelude.js)）：`ComplexKey.prototype.build` 与 `Schema.prototype.register` 仅 6 行同构且绑定启动期解析，保留原位。
    - 极短函数：`linear` 三处各用一次且单位与钳位各异，两处酒类 `color` 仅单行拼标签，保留原位。
    - Ponder 工具（[ponder.js](../../kubejs/client_scripts/util/ponder.js)）：15 个方法中仅 `modifyMeatHook` 与 `modifyButcherBlock` 同构，保留原位。
- [x] 将砂轮与掉落物的品质 NBT、流体标签等跨模块需求交给 5.4 核查，避免在 JS 和 CDC 重复建设。汇总已替换、保留及暂缓项。
  - **移交 5.4**：跨模块品质 NBT 清理（[mechanic_grinding_wheel.js](../../kubejs/server_scripts/machines/mbd2/events/mechanic_grinding_wheel.js)、[entity_drop_quality.js](../../kubejs/server_scripts/mods/quality_food/entity_drop_quality.js) 含屠宰胴体例外，以及核查发现的 [absorber.js](../../kubejs/server_scripts/mods/quality_food/absorber.js#L10) 均直接操作 `$QualityUtils.QUALITY_TAG` 与空 NBT 清理）与流体标签/容器能力，统一在 5.4 评估是否复用 CDC。
  - **5.3 汇总**：已替换 14 项（5.3.1 4 项、5.3.2 2 项、5.3.3 5 项、5.3.4 水果锅/食物返碗/提示文本 3 项）；局部保留 4 类（`encase.js`、`prelude.js`、`linear`/`color`、`ponder.js`）；暂缓/后移至 5.4（品质 NBT 清理、流体标签与容器）、第 7 阶段（屠宰机/Tetra 宝石等数据化）与第 8 阶段（无调用证据函数、`items.js` 重复条目与缺失翻译键等）。

## 5.4 公共能力与依赖调查

以 5.3 完成后的整合包和 CDC 对应提交为快照。先交付调查清单，后决定第六阶段哪些项目值得实施。

- [x] 扫描 CDC Java 与启动端、服务端、客户端脚本。列出重复实现、第三方 API 和 NBT 直接访问、现有工具、调用者、别名、回调与跨端依赖。
- [x] 沿调用路径记录数据来源、状态所有者、读写副作用、初始化顺序、重载和同步边界。区分源码推断、测试覆盖和实机结果。
- [x] 在 `docs/plan/` 留存清单，每行包含「能力｜定义与消费者｜端与时序｜已有接口｜复用、抽取、留原模块或暂缓｜依赖与风险｜优先级｜验证和回退办法」。列出扫描范围与遗漏，给 6.1–6.6 各选首个可独立验证的用例或说明暂缓原因。
  - 已于 2026-12-21 基于 `35486237` + CDC `dc492c6e` 交付 [5.4 公共能力与依赖清单](kubejs-phase-5-4-capabilities-audit.md)（含 8 列迁移决策总表、生命周期/同步边界表、6.1–6.6 首个验证用例、新发现 4 项跨端风险与 CDC 已有能力索引）。

## 6 按功能复用或提取 CDC 公共能力

2026-12-22 确定先做 6.1，再做 6.2。沿用 [5.4 调查](kubejs-phase-5-4-capabilities-audit.md) 的 P0 评级，先厘清固定容器的启动登记与燃料数据重载有何区别，避免重载时重复登记。6.3–6.6 按编号逐项评估，各自可独立验收。每项先验证旧功能等价，再另开批次扩展适用范围。

### 6.1 数据登记、校验与重载

#### 6.1.1 生命周期与现有实现调查

- [x] **交付生命周期对照表和首个用例的改前基线**。以 [5.4 清单](kubejs-phase-5-4-capabilities-audit.md)第 3 节为起点，在 `docs/plan/kubejs-phase-6-1-data-lifecycle.md` 记录整合包与 CDC 提交、源码入口、验证方式和未确认项。本批只调查，不改 Java、脚本或数据。
  - 已于 2026-12-22 基于 `3d3b477d` + CDC `dc492c6e` 交付 [6.1.1 生命周期对照与基线报告](kubejs-phase-6-1-data-lifecycle.md)及本地证据 `tmp-opencode/layout2659-611-lifecycle/`。
  - 验证结果：`GameTestServer` 隔离回归 **106/106** 通过（含 `SnowmanCoolerGameTests` 8/8）；离线字节码探针完成数据包原文、兼容字段优先级、边界值、非法异常及 `ResourceLocation.compareTo`（先 `path` 后 `namespace`）排序矩阵；Node `vm` 核对 `04_alcohol_fluid_containers.js` 登记数（CGT 加载 55 / 未加载 44，勘误 5.4 中 75 项估算）与 `data.js` 本地兜底（`customerGroupPrefixes` 实为 4 项）；实机 `logs/latest.log` 核对冷启动与连续 3 次 `/reload`（配置模块稳定 5 定义 / 26 模式，单条隔离 `glass_fluid_pipe`）。
  - 剩余风险与待验项：`SnowmanCoolerFuelManager.<clinit>` 经 `CreateDelightCore.id` 与 `ItemTags.create` 绑定注册表静态初始化，6.1.2 公共校验应保持纯 Gson + `ResourceLocation` 无静态耦合；动态改燃料 JSON 的连续两次 `/reload` 与独立专服 JEI 联机同步留待 6.1.2 实测对照。

从[重载监听与数据同步事件](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/eventhandlers/ForgeEventsHandler.java)追到实际读写点。每行写清数据来源与键、谁能修改、何时生效、重复或非法条目如何处理、旧数据何时失效、客户端读取哪些字段及其副作用。

| 对照对象 | 需要查明的问题 |
|---|---|
| [订单数据](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/order/data/OrderDataManager.java) → [桥接](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/order/data/OrderDataKubeBridge.java) → [脚本缓存](../../kubejs/startup_scripts/features/order/data.js) | 构建失败时旧数据和版本是否保持一致？脚本何时按版本刷新，客户端何时使用本地数据？ |
| [雪人冷却器燃料](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/cooler/SnowmanCoolerFuelManager.java) → [同步包](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/network/SyncFuelMapsPacket.java) → 方块实体与 JEI | 区分物品标签与流体表。追踪登录、全服重载、退出及重连时服务端取值、客户端缓存替换和 JEI 刷新。 |
| [配置模块](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/configuration/ConfigurationModuleManager.java) | 分别查定义和模式两个监听器的键、覆盖与排序规则。确认刷新玩家背包时写入哪些 NBT，何时广播菜单变动。 |
| [固定容器登记](../../kubejs/startup_scripts/features/alcohol/04_alcohol_fluid_containers.js) → [冻结与原生能力探测](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/alcohol/ItemFluidContainers.java) | 作为启动期对照，核对两端登记、冻结、探测的顺序，以及连续重载是否重复执行。逐瓶配方留给 6.2.1。 |

**验收**。从下表保存改前输入、实际输出和日志，区分源码推断、自动化结果和实机观察。报告需列出可复用的校验步骤、必须留在各模块的处理策略，以及供 6.2 引用的启动时序。无法复现的场景标为待验。

#### 6.1.2 公共校验与雪人冷却器燃料验证

- [x] **只迁移一个入口并验证等价**。以 `SnowmanCoolerFuelManager` 为首个用例，复用已确认重复的 ID 解析、字段校验或重复键检测。覆盖顺序、错误处理和发布时机由各模块决定。保留原查询入口与同步协议，只有实际消费者需要时才增加版本、快照或同步字段。
  - **2026-12-22 验收并同步**：CDC PR [Create-Delight-Core #213](https://github.com/Jasons-impart/Create-Delight-Core/pull/213) 已 squash 合并至 `1.20.1` @ `8876a400`（源码与已验证的 `d3f4f1e` 零差异）；父仓已同批同步 `CDC-mod-src` gitlink、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（SHA-256 `20677c5d...`）与 `mods/create-delight-core.pw.toml`。
  - 验证结果：`.\gradlew.bat check --no-daemon`（含新增 `datapackJsonValidationTest` 6 组与 `verifyMixinRefmap`）、6.1.1 离线探针逐字段比对（**0 差异**）、`GameTestServer` **109/109**（含新增 3 个燃料重载/冲突/同步包往返用例）及单机实机 MCP 5 轮 `/reload` 矩阵改前改后对照（**0 差异**，含 `r0`–`r3` 双端快照、`WARN`/`ERROR` 精确日志、`fixedContainers` 不变及 `r4_clean` `386/386` 零错误）均已通过。详见 [6.1 报告第 6 节](kubejs-phase-6-1-data-lifecycle.md#6-612-改后对照自动化结果与待验清单)与本地 `tmp-opencode/layout2659-612-cooler-fuel/report.md`。
  - 剩余风险与待验边界：独立专用服务器 + 远程客户端联机（登录、在线 `/reload`、退出、重连及 JEI 实时展示）尚未实测。
  - 后续轻量优化（2026-12-22）：Core PR [Create-Delight-Core #214](https://github.com/Jasons-impart/Create-Delight-Core/pull/214)（`0c837f9c`，父仓 `2f5b4ae4`）补齐 `SyncFuelMapsPacket` 未知/`EMPTY` 流体过滤、`fuels` `volatile`、`CDJEI.onFuelCacheUpdated` 去重及标签迁至 `CDTags.AllItemTags`（解除静态初始化耦合）；`check` 与 `GameTestServer` **110/110** 通过。

先复用 [SnowmanCoolerGameTests](../../CDC-mod-src/src/test/java/io/github/jasonsimpart/createdelightcore/content/cooler/SnowmanCoolerGameTests.java) 的解析和消耗用例。以下预期来自源码，6.1.1 记录实测基线，6.1.2 在同一环境复跑并逐项比较。

| 场景 | 样本与验收要点 |
|---|---|
| 合法输入及兼容字段 | 对照 [cryo_fuel](../../kubejs/data/createdelight/snowman_cooler_fuel/cryo_fuel.json) 和 [powder_snow](../../kubejs/data/createdelight/snowman_cooler_fuel/powder_snow.json) 的流体 ID、燃时、冻结和每刻消耗。覆盖旧字段 `superHeat`、显式 `freezing` 优先及可选字段缺省。 |
| 冲突与非法输入 | 两个不同资源 ID 指向同一流体，按资源键排序后最后一条合法定义生效。混入未知流体、缺 `fluid`、燃时为 0、消耗为 0 或 1001 的条目，核对跳过范围、日志级别及资源 ID。 |
| 连续两次 `/reload` | 第一次改值并删除一条，第二次恢复。每轮只在构建完成后发布当轮合法集合，检查无旧键残留、无中间状态，固定容器不重复登记。区分单条跳过与整轮失败，分别记录旧表是否保留。 |
| 专服与客户端 | 冷启动、登录、在线重载、退出、重连。核对服务端实际消耗、客户端燃料缓存和 JEI 展示，删除的条目不再显示，重连后无重复条目。 |

**验收与回退**。在同一报告附上前后对照、日志和实机结果。若有差异，先恢复燃料旧入口并重跑对应样本。改变重复键策略、修复 `CreateDelight.goodsMap` 残留等另批处理。两项均验收后，将页首下一步更新为 6.2.1。

### 6.2 P0 固定流体容器、品质、返容器和显示

6.1.2 验收后，从 6.2.1 开始。用 5.4 的消费者清单和 6.1.1 确认的冻结时序核对现状。沿用[酒桶对外出料设计](kaleidoscope-tavern-external-fluid-output-plan.md)中的业务限制。

- [x] **6.2.1 记录现状**。从[启动登记](../../kubejs/startup_scripts/features/alcohol/04_alcohol_fluid_containers.js)、[alcohol_bottling](../../kubejs/server_scripts/features/alcohol/recipes.js#L11) 和 [pouring](../../kubejs/server_scripts/util/recipes/respite.js#L33) 追踪物品、流体、量、空容器、配方 ID 与使用者。可乐、汤力水和醋已有登记，用作对照。逐项区分登记、原生能力和实际配方。
  - 已于 2026-12-22 基于 `f4c81975` + CDC `8876a400` 交付 [6.2.1 固定流体容器现状报告](kubejs-phase-6-2-fluid-containers-audit.md)及本地交叉台账 `tmp-opencode/layout2659-621-containers/inventory.json`（已复核对齐至最新 `2f5b4ae4` + CDC `0c837f9c`，Core #214 仅影响冷却器，不影响本报告结论）。
  - 核对结果：55 项固定登记（全部 `250 mB`，含 12 项原生 + 43 项预期固定；醋无 `create:emptying`，软饮无倾倒/酒桶）、46 项 CGT 跳过登记（0/0 Create 配方、46/46 倾倒）、77 个酒桶产物（CGT 优先 60 + 固定登记 17［全 `16x` 且 `carrier` 100% 匹配］）、2 处有效 `pouring` 调用与 15 对 `glass_bottle_recipes`（含 6.2.6 的 7 对）。
  - 待补测边界：除妖归 11 款、醋瓶与 6.2.6 的 7 对外，其余 43 项已登记物品在游戏内是否全由 `FixedItemFluidHandler` 承接，尚未逐件执行实机 `getCapability` 探测，留待 6.2.2/6.2.3 核对。
- [x] **6.2.2 隔离出料资格**。[TavernBarrelFluidOutput.select](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/kaleidoscopetavern/TavernBarrelFluidOutput.java) 先检查 CGT，再查容器表并校验容器和容量。先记录原有可出料组合，独立控制酒桶资格。用符合与不符合条件的成品验证，普通饮品登记不能意外改变酒桶出料或触发醉酒。
  - **2026-12-22 验收并同步**：Core PR [Create-Delight-Core #215](https://github.com/Jasons-impart/Create-Delight-Core/pull/215) 已 squash 合并至 `1.20.1` @ `ec011cf2`（与已验证的 `fc94a76` 零差异）；父仓已同批同步（`340dcfd8`，含 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`［51,548,771 bytes，SHA-256 `086315cc...`］、`mods/create-delight-core.pw.toml`、本地 `mods/` JAR 及 3 个带存在性守卫的 KubeJS 启动脚本）。改动新增独立 `allowFixedOutput`/`allowFixedOutputIfPresent`、`onLoadComplete` 冻结与 `isFixedOutputAllowed` 校验（保留 CGT 原生优先路径）；KubeJS 按启动优先级 `1200 → 1075 → 1000` 在 `00_java_classes.js`、`vinegar.js`、`02_alcohol_production.js` 显式授权。
  - 验证结果：CDC `check --offline`（含 `datapackJsonValidationTest` 7 组与 `verifyMixinRefmap`）、`GameTestServer` **111/111**（新增 `fixedContainerRegistrationAloneDoesNotEnableBarrelOutputOrDrunk`）及 `verify-622.cjs`（常规 55 固定 / **17** 授权精确对齐 6.2.1，排除 38 项含 `cola`/`tonic_water`；仅无 CGT 时 75 固定 / **37** 授权）均已通过；实机冷启动日志核对 `ItemFluidContainers` 与 `TavernBarrelFluidOutput` 正常加载、三端 `143/143`、`47/47`、`386/386` 零报错零警告；用户实机手测确认通过（固定登记酒桶流体出料、CGT 原生酒桶出料、`cola`/`tonic_water` 分液池排液与无醉酒对照正常）。详见本地 `tmp-opencode/layout2659-622-barrel-eligibility/report.md`。
  - 剩余核对边界：6.2.1 遗留的 43 项已登记物品未逐件执行运行时 `getCapability` 脚本探测，留待 6.2.3 核对。
- [x] **6.2.3 等价迁移**。核对 CDC 的 [ItemFluidContainers](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/fluid/ItemFluidContainers.java)、[FixedItemFluidHandler](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/fluid/FixedItemFluidHandler.java) 和 [ItemStackFixedFluidMixin](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/ItemStackFixedFluidMixin.java)，将固定容器机制与酒类业务分开。先迁移原登记，保持 `FMLLoadCompleteEvent` 的 `enqueueWork` 中先冻结规则、再探测原生能力的顺序，保留 CGT、醋瓶等原生能力、特殊变体和旧物品读取。固定容器只整份排液，不增加部分抽取或反向灌装。
  - **2026-12-22 验收并同步**：Core PR [Create-Delight-Core #216](https://github.com/Jasons-impart/Create-Delight-Core/pull/216) 已 squash 合并至 `1.20.1` @ `954492df`（与已验证的 `ef72224` 零差异）；父仓已同批同步（`29687c5b`，含 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`［51,549,742 bytes，SHA-256 `3f3e16d3...`］、`mods/create-delight-core.pw.toml`、本地 `mods/` JAR 及 3 个 KubeJS 启动脚本：`00_java_classes.js`、`features/fluid_containers.js`、`features/alcohol/04_alcohol_fluid_containers.js`）。
  - 验证结果：CDC `check --offline`（1m 14s，含 `verifyMixinRefmap`）、`GameTestServer` **112/112**（1m 47s，含 `legacyCompatFacadeSharesCanonicalFixedFluidContainerRegistry`）与 KubeJS `verify-623.cjs`（常规 3 + 52 = **55** 项四元组与 6.2.1 完全相等、白名单精确 **17** 项；仅无 CGT 时 3 + 72 = **75** 项）均已通过；实机冷启动 `logs/latest.log` 核对 `00_java_classes.js#49` 成功加载 `content.fluid.ItemFluidContainers`、三端 `144/144`、`47/47`、`386/386` 零报错零警告；用户实机手测确认全部通过。详见本地 `tmp-opencode/layout2659-623-fixed-containers/report.md`。
  - 保留边界：`compat.alcohol.ItemFluidContainers` 暂保留为 `@Deprecated(forRemoval = false)` 委托门面，待后续统一清理。
- [x] **6.2.4 分别启用功能**。按物品明确选择固定能力、Create 灌装和排液各方向、FR 与 B&C 倾倒、QFF、客户端显示。复用同一份基础映射，按注册对象解析源流体及流动变体，核对标签和显示。单向、额外返物、动态 NBT 等特例保留在原模块。
  - **2026-12-23 验收并完成**：相关提交为 `ee06ee78`（按物品分别启用功能重构，引入 `global.CDFixedFluidContainers.define(...)`、服务端统一执行器及客户端 B&C 显示复用）、`40b758ad` / `45903caf`（消除 Rhino 闭包函数嵌套块 `const` 声明导致的 `SETCONST` 报错）及 `7fa14c4e`（为 `kaleidoscope_world_liquor:{cola,tonic_water}` 启用 FR 茶壶/B&C 发酵桶倾倒及 B&C 图标显示）。
  - 验证结果：`node --check` 全部通过，`verify-624.cjs` 通过（55 项固定容器四元组、17 项酒桶白名单、Create 装/排液 54/54、FR/B&C 倾倒 100/100、QFF 流体族 216 ID、B&C 客户端显示 78 项、Rhino 嵌套块 `const` 静态扫描通过）。2026-12-23 用户冷启动实机手测确认通过：三端 KubeJS 脚本零报错加载；`cola` / `tonic_water` 在茶壶（FR）与发酵桶（B&C）的倒入/倾倒及 B&C 图标显示正常，且未进入森罗酒桶白名单或触发醉酒；常规酒类与醋的装排液、倾倒、QFF 流体标签和客户端显示无回退。详见本地 `tmp-opencode/layout2659-624-feature-flags/report.md`。
- [x] **6.2.5 品质与返还**。参照 [CDC 品质兼容说明](../../CDC-mod-src/docs/dev-knowledge/quality-food.md#L115)，复用 QF/QFF 和现有 CDC 工具。固定 Handler 直接读物品品质并写流体，避免经 `applyEmptyingQuality` 再次查询自身。核对四档品质、无关 NBT、单件与堆叠、模拟无副作用、量不足、整份执行、重复抽取和只返一次空容器。另查同样读取映射的 `ShakerQualityMixin` 和 `SeasoningBottleFluidMixin`，验证雪克杯返容器与醋瓶部分排液、补液。
  - **2026-12-23 验收并完成**：Core PR [Create-Delight-Core #217](https://github.com/Jasons-impart/Create-Delight-Core/pull/217) 已 squash 合并至 `1.20.1` @ `3712c4be`（与已验证的 `8a51cf8` 零差异）；父仓已在 `fea08efb` 同批同步 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（51,550,026 bytes，SHA-256 `c192b7ab...`）、`mods/create-delight-core.pw.toml` 与本地 `mods/` JAR。改动包括 `FixedItemFluidHandler` 改用 `copyItemQualityToFluid` 与 `isFluidEqual` / `null` 防御、`ShakerQualityMixin` 补跳过 `PotionItem` 防双返、`SeasoningBottleFluidMixin` 统一 `.isSame(rule.fluid())`、补齐堆叠拒绝与 `expected.getTag()` 校验及空瓶补液清旧标签。
  - 验证结果：`.\gradlew.bat check --offline --no-daemon`（1m 7s，含 `verifyMixinRefmap`）与 `.\gradlew.bat runGameTestServer --no-daemon --offline -I src/test/humidity-regression.gradle`（2m 10s，**115/115**，含新增 3 组固定容器/雪克杯/醋瓶测试）全部通过。2026-12-23 用户冷启动实机手测确认全部通过（含固定流体容器四档品质/排液/单次返空瓶、东北乐事醋瓶部分排液/补液/排空与品质继承等）。详见本地 `tmp-opencode/layout2659-625-quality-and-return/report.md`。
- [x] **6.2.5b 雪克杯品质统一、流体桥接与奶瓶替换**。所有进入雪克杯的可带品质物品（含原 `tavern_shaker_mixers` 中的可乐、汤力水、奶瓶、水果等）统一要求铁品质及以上并共同参与品质结算（无品质物品与原版药水放行且不拉低品质）；通过 `CgtShakerConversionsMixin` + `TavernShakerFluids` 统一 CGT 流体视图与 250 mB 液体灌排（含森罗原生酒按 QF 铁品质门控）；将雪克杯辅料与配方中的 `minecraft:milk_bucket` 替换为 `farmersdelight:milk_bottle` 并启用固定流体容器能力。
  - **2026-12-23 验收并完成**：Core PR [Create-Delight-Core #218](https://github.com/Jasons-impart/Create-Delight-Core/pull/218) 已 squash 合并至 `1.20.1` @ `cfd1ffa6`（与 `143902a` 零差异）；随后依实机反馈追加 Core PR [Create-Delight-Core #219](https://github.com/Jasons-impart/Create-Delight-Core/pull/219) @ `494ecb84`（特调鸡尾酒继承外部酒类效果与标准醉酒，与 `6cf8b34` 零差异）、Core PR [Create-Delight-Core #220](https://github.com/Jasons-impart/Create-Delight-Core/pull/220) @ `811fbefa`（修复外部 `FoodProperties` 双重 QF 品质缩放，与 `afbbf11` 零差异）、父仓 `913bd243`（恢复可乐/汤力水原生棕色/白色颜色基酒标签并移出 `tavern_shaker_mixers`）及父仓 `45bd548f`（雪克杯调酒原料 `minecraft:ice` → `youkaishomecoming:ice_cube`）。父仓已在 `9714dfe4` 同步 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（51,557,202 bytes，SHA-256 `89967dad...`）、`mods/create-delight-core.pw.toml` 与本地 `mods/` JAR；此前已在 `37807e56` 完成父仓 KubeJS 奶瓶替换与固定容器定义。
  - 验证结果：PR #218 `check` + `GameTestServer` **117/117**（`tmp-opencode/layout2659-625b-shaker-unification/report.md`）；PR #219/#220 `check --offline --no-daemon`（含 `verifyMixinRefmap`）与 `runGameTestServer --no-daemon --offline -I src/test/humidity-regression.gradle`（PR #220 `2m 1s`，**118/118**，`tmp-opencode/layout2659-625c-cocktail-effects/report.md`）全部通过。2026-12-23 用户冷启动实机手测确认全部通过（含雪克杯流体桥接、可带品质原料铁星门控与统一结算、奶瓶与冰块替换、`cola`/`tonic_water` 颜色基酒及特调鸡尾酒外部酒效单次缩放与标准醉酒）。另记怪物掉落物品质兼容规划至 [#2702](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2702)。
- [x] **6.2.6 逐瓶调查**。5.3.3 实机确认以下 7 对均为 250 mB 玻璃瓶配方，ID 为 `createdelight:filling/<物品路径>` 和 `createdelight:emptying/<物品路径>`。默认单件的 `FLUID_HANDLER_ITEM` 查询均为空，水桶对照为真。后续复核原生实现、品质变体、可抽取量、返瓶和是否需要适配。
  - [x] [Collectors Reap](../../kubejs/server_scripts/mods/collectorsreap/recipes.js#L178) 的 `limeade`、`berry_limeade`、`pink_limeade`、`mint_limeade`，核对先排后装。
  - [x] [Cosmopolitan](../../kubejs/server_scripts/mods/cosmopolitan/recipes.js#L314) 的 `spring_soda`、`summer_cordial`、`autumn_tea`，核对先装后排。
  - **2026-12-23 完成调查**：基于 `505ba266` + CDC `811fbefa` 交付 [6.2.6 七对玻璃瓶逐瓶调查报告](kubejs-phase-6-2-6-seven-bottles-audit.md)。7 项均无原生 `IFluidHandlerItem`、最大堆叠 `16`、`craftRemainder` 与 `finishUsingItem` 均返 `minecraft:glass_bottle`、无影响流体的动态 NBT，全部适合按 **6.2.7 方案 A** 仅启用 `fixedCapability: true`（映射至整合包使用的 `create_central_kitchen:*` / `createdelight:*` 流体）。
  - 留待 6.2.7a / 6.2.7 处理的 3 项边界：① CR 4 款存在未移除的原生 `collectorsreap:{brewing,pouring}/*` 双套流体遗留（不顺带删旧配方）；② Cosmopolitan 3 款无天然 QF 品质资格（`0 / 0.0f` 且不在 `material_whitelist`），且仅 `spring_soda` 位于 `tavern_shaker_mixers`（开 `fixedCapability` 后需确认是否同步补 `pouring` 及是否加入 `material_whitelist`）；③ 避免 `CreateJEI` 重复展示 `create:empty_*` 虚拟配方，建议先完成 **6.2.7a** 再以 `collectorsreap:limeade` 单件试水。
- [x] **6.2.7 独立扩展**。只给确认缺失且适用的物品补能力，先试一件，验证后按模组分批。核对原配方不增减、原生能力未被覆盖、无意外倾倒或酒桶出料。禁止扫描配方后自动登记全部容器或补齐反向配方。
  - **已定策略（2026-12-22 方案 A）**：仅给满瓶补只排不注的 `FixedItemFluidHandler`（经 `global.CDFixedFluidContainers.define(...)` 设 `fixedCapability: true`，已有配方时 `filling`/`emptying` 保持 `false` 或 `missingOnly: true`），**不删除原模组 `create:filling`/`create:emptying` 配方**（保证 OEV 服务端 `RecipeManager` 链路完整），**不给空玻璃瓶/空碗/空杯挂反向 `fill()`**（规避 Create 6.0.8 `SpoutCategory.consumeRecipes` 1000 mB 硬编码 Bug 及跨模组 `FluidUtil` 外溢）；按白名单逐模组扩展（实盘 `after.json` 全包精确 1:1 双向容器共 278 项，单向 196 项，动态 NBT 特例为 `cosmopolitan:berry_syrup_bottle`）。
  - **2026-12-23 验收并完成**：
    - 提交链路：`1c136feb`（精准扩展 9 款高价值瓶装容器［不进入酒桶出料白名单、不触发醉酒，保留既有 Create 装排液配方］：Collectors Reap 4 款 `limeade`、Cosmopolitan 3 款季节饮品、`ends_delight:dragon_breath_soda`、`crabbersdelight:coconut_milk`；并于 `fluids.js` 新建无桶无方块 `createdelight:coconut_milk` 流体及补齐 `zh_cn.json`）、`c426d033`（将标准接入流程沉淀至 [固定流体容器接入标准流程](../dev-knowledge/fixed-fluid-container/README.md)）、`9912d37e`（修复 `fluid_containers.js` 裸数组触发 ASI 的启动报错）、`e2753b70`（补齐 `2× crabbersdelight:coconut_halve` 加热搅拌 → `1000 mB` 椰奶配方与 `#forge:milk` 流体标签；移除 8 条旧 CR `brewing`/`pouring` 配方并给 4 款 `collectorsreap:*limeade` 开启 `pouring: { kettle: false, keg: true, missingOnly: true }` + `clientDisplay: true`）、`794c8f95`（补删 3 条 CR 重复倾倒与 8 条妖归双流体碰撞排液配方，补齐 94 种食物/饮品流体族 `quality_food_fluids:quality_fluids` 标签）。
    - 实机与日志验收：2026-12-23 冷启动实机手测确认全部通过（椰奶搅拌与 `#forge:milk`、星级青柠汁进空茶壶保星与进空发酵桶正常、水果茶/建筑师之茶/妖归茶抽测保星且无双流体冲突）；核对 `logs/kubejs/{startup,client,server}.log` 三端分别加载 `144/144`、`47/47`、`386/386` 零错误零警告，游戏内实测窗口零报错。
    - 留存追踪：QFF `0.1.6` 上游 4 条字节码缺陷（异星混倒吞物、茶壶输出槽降星、`strict: true` 阻塞带星物品、空发酵桶 `IFluidHandlerItem` 分支 `isFluidEqual` 未剥离品质）已登记至 [#2703](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2703)。
  - [x] **6.2.7a CDC 客户端 Create JEI 排空/注液等价去重（方案 A 配套）**。`CreateJEI` 会将 `ItemDrainCategory.consumeRecipes` 扫 `IFluidHandlerItem` 生成的 `create:empty_*` 虚拟配方与数据包 `create:emptying` 直接并列且不去重（另全包既有 25 组重复 `emptying` / 61 组重复 `filling`）。后续在 CDC 客户端 JEI 插件（如 `CDJEI.onRuntimeAvailable`，参考 `CGTJeiPlugin` 的 `hideRecipes`）按 `(输入物品+NBT, 输出流体+NBT, 流体量, 输出物品+NBT, 概率)` 签名去重：优先保留真实数据包配方、隐藏等价虚拟条目，同时保留无数据包配方的特殊容器（如醋瓶）的虚拟条目。
    - **2026-12-23 验收并完成**：Core PR [Create-Delight-Core #221](https://github.com/Jasons-impart/Create-Delight-Core/pull/221) 已 squash 合并至 `1.20.1` @ `26702523`（与 `4423067` 零差异）；父仓已在 `52b9be56` 同批同步 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（51,569,603 bytes，SHA-256 `6f5247c5...`）、`mods/create-delight-core.pw.toml` 与本地 `mods/` JAR。新增 `CreateFluidJeiDeduplicator` 并在 `CDJEI.onRuntimeAvailable` 隐藏与真实数据包配方签名完全覆盖的 `create:empty_*_of_*` / `create:fill_*_with_*` 虚拟条目（跳过 `create:potions`）；CDC `check --offline --no-daemon`（1m 26s，含 `createFluidJeiDeduplicatorTest` 4 组与 `verifyMixinRefmap`）通过。实机 `logs/latest.log` 确认 `Sending Runtime: createdelightcore:jei_plugin took 35.27 milliseconds`，隐藏 `67` 条等价虚拟排液 + `2` 条等价虚拟注液（移除 8 条妖归双流体冲突排液配方前为 `75` / `2`），保留醋瓶等无数据包配方虚拟条目。详见本地 `tmp-opencode/layout2659-627a-jei-dedup/report.md`。

### 6.3 P1 物品储存与安全转移

- [x] 对照[订单提交口](../../kubejs/server_scripts/features/order/machines/submission/storage.js)、机械砂轮和 MBD2 的查询、快照、插入与抽取。用真实过滤器、槽位上限、物品 NBT 和方向复核模拟结果。
  - **2026-12-23 完成调查**：基于 `29b58882` + CDC `26702523` 交付 [6.3 物品储存与安全转移现状对照报告](kubejs-phase-6-3-item-storage-audit.md)。核实 4 项核心发现：① CDC `ItemStackTransferMixin.copy()`（L43）对非 `distinctItems` 的匿名子类 `ItemStackTransfer` 仍会跳过 `copiedLimits` 导致丢 `slotLimit`（全包实测 `greenhouse_builder.sm :: item_slot` 为 `slotLimit = 1, isDistinct = 0`）；② `mechanic_grinding_wheel.js`（L15-26）存在品质 NBT 模拟与执行错配（卡死/吞物）且原地改写实时引用、忽略返回值；③ `submission/storage.js`（L118-162）快照手建丢 `filter`/`slotLimit`，且 `packages.js:94` 与 `process.js:42-45, 174-177` 忽略抽出/插入返回值；④ 另登记 `life_matter_extractor.js`、`mechanical_craft_encoder.js`、`greenhouse_builder.js`、`mortar.js`/`assembly_line.js`/`reactor_controller.js`/`sell_bin.js` 的具体缺口，选定 6.3.2 按“CDC 最小原语 → 6.3.2a `mechanic_grinding_wheel.js` → 6.3.2b `submission/{storage,packages,process}.js`”推进。
- [x] 先迁移一个调用者，按实际返回量结算。测试空仓、满仓、部分接收、模拟后库存变化及执行中断，核对来源、目标和剩余物品总量守恒，无丢失或复制。
  - **2026-12-24 验收并完成**：
    - **CDC 同步**：Core PR [Create-Delight-Core #224](https://github.com/Jasons-impart/Create-Delight-Core/pull/224) 已 squash 合并至 `1.20.1` @ `94a58214`（与 `5b5d983` 零差异），父仓已在 `f23cf10e` 同批同步 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（51,573,819 bytes，SHA-256 `4eeb2d1d...`）、`mods/create-delight-core.pw.toml` 与本地 `mods/` JAR（`scripts/check-cdc-submodule.sh` 通过）。Core `check`（1m 20s）与 `runGameTestServer`（**122/122**，含新增 4 组非独占自定义上限快照、空/满/部分接收、去星 NBT 模拟一致与执行中容量突降余量退回/掉落用例）全部通过。
    - **6.3.2a 机械砂轮（`47fce900`）**：`00_java_classes.js` 补 `$QualityFoodUtil`，`mechanic_grinding_wheel.js` 迁至 `CDItemTransfer.moveSlot(..., stripQualityCopy, true)` 与 `dropRemainder`；Node `vm` 冒烟与 2026-12-24 实机验证全部通过（`logs/kubejs/server.log` `386/386` 零报错）。
    - **6.3.2b 订单提交口（`c0d333de`）**：`submission/{storage,packages,process}.js` 迁至 `CDItemTransfer.{snapshot,canInsertAll,insertAll,dropRemainder}`、按实际返回量结算缓冲与订单并修复 `process.js:36` 误传包装对象缺陷；Node `vm` 6 组回归与 2026-12-24 `/reload` 实机验收（无效订单退还与满返还槽防吞物、包裹缓冲摄入与无订单退还守恒、正常订单提交发奖，`logs/kubejs/server.log` `386/386`、`0.199 s` 零错误零警告）全部通过。
    - **留存边界**：6.3.1 报告登记的其余 MBD2 脚本（`life_matter_extractor.js`、`mechanical_craft_encoder.js`、`greenhouse_builder.js`、`mortar.js`/`assembly_line.js`/`reactor_controller.js`/`sell_bin.js`）按独立批次排期，不混入本项。详见本地 `tmp-opencode/layout2659-632-safe-item-transfer/report.md`。

### 6.4 P1 货币支付与物品、流体价值

- [x] 对照 [JS MoneyUtil](../../kubejs/startup_scripts/util/money.js) 与 [CDC MoneyUtil](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/util/MoneyUtil.java)，先完成下方扣款语义核查，再决定复用入口。分别验证余额不足、足额、部分失败与退款，核对账前账后余额，避免重复退款。
  - **2026-12-25 验收并完成**：
    - **CDC 同步**：Core PR [Create-Delight-Core #226](https://github.com/Jasons-impart/Create-Delight-Core/pull/226) 已合并至 `1.20.1` @ `2bb3c08f`（与已验证的 `e006890` 零差异），父仓已在 `e32812b8` 同批同步 `CDC-mod-src`、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（51,574,134 bytes，SHA-256 `9a029141...`）与 `mods/create-delight-core.pw.toml`（`scripts/check-cdc-submodule.sh` 通过）。改动新增 `IMoneyHandler` 核心原语（`canAfford`/`extractMoney`/`insertMoney`）与 `baseCoinNumberToCoinValue(long)`，固化 `null`/`empty`/`free` 边界、模拟前置校验与部分失败自动回滚一次（防丢钱、防重复退款），并统一 `OrderBoardState.java` 与 `TeleportHandler.java` 两处直接扣款入口；因 `humidity-regression.gradle` 排除 `lightmans-currency-472521`，新增独立 `JavaExec` 单测任务 `moneyUtilTest` 挂载至 `check`。
    - **KubeJS 迁移（`6420cad1`）**：`00_java_classes.js` 暴露 `global.CDLightmansCurrencyApi.CDMoneyUtil`，`money.js` 的 `coinValueFromBase`/`insertPlayerMoney`/`playerCanAfford`/`extractPlayerMoney` 优先委托至 `CDMoneyUtil`，回退分支同步修复 `containsValue` 语义反转 Bug 并对齐模拟+回滚语义。
    - **验证结果**：Core `check`（含 `moneyUtilTest` 5 组与 `Verified Mixin refmap`）、`runGameTestServer -I src/test/humidity-regression.gradle`（首轮 `121/122`、`beheadingusesbosstagandmaximumhealth` 偶发波动，复核 `All 122 required tests passed :)`）、`node --check`、`verify-641.cjs`（委派与回退 12 组场景）全部通过。2026-12-25 实机 MCP 验收（`齿轮盛宴开发环境`）：冷启动加载 `MoneyUtil` 零报错；JS 桥接与玩家下界合金钱包（`1.1`–`1.10`）、订单板重随（`2.1`–`2.2`）、物资委托凭证不足/余额不足/提交/宽限期全额退款（`3.1`–`3.4`）、传送石扣款与取消（`4.1`–`4.2`）、出货箱估价发钱（`5.1`–`5.2`）共 21 项业务断言全部 PASS；真实 LC 容器句柄（`1.11`–`1.14`）验证溢出走 `overflow` 回调且实存 `10 -> 4 -> 10` 精确守恒；清理临时探针 `tmp_probe_641.js` 后 `/reload` 零错误。
    - **留存说明**：无钱包时 LC `CoinPlayerMoneyHandler.insertMoney` 会把硬币直接作为实物放进玩家背包（未吞钱），`getStoredMoney()` 仅读钱包/银行余额。详见本地 `tmp-opencode/layout2659-641-money-util/report.md`。
- [x] 从[酒类价值数据](../../kubejs/startup_scripts/features/alcohol/alcohol_value_data.js) 复核原料估价、流体单位换算、品质倍率及取整。对照相同物品与流体样本，成本登记不授予出货资格，出货价、订单奖励和商店价格分别核验。平衡调整单独审查。
  - **2026-12-25 验收并完成**：维持「留原模块、不迁 CDC Java、不调整平衡数值」。
  - **验证结果**：实机 MCP 只读探针 `tmp_probe_642.js`（清理后 `/reload` 零错误）核实：① `EXTRA_INGREDIENT_VALUES` 成本隔离生效（非食物 `iron_ingot` / `echo_shard` / `arcane_essence` / `wither_rose` 均 `inDict=false`、`accept=false`）；② 6 种 `JUICE_BUCKETS` 均 `inAlc=false`（自带 `#quality_food:material_whitelist` 标签而非成本回写授资格）；③ 14 种代表样本中 13 种四档品质价格严格匹配酒类 `[1,2,4,8]` / 普通 `[1,4,6,20]`，`kwas_chlebowy` 已移出 `AlcoholItemIdSet`；④ 出货价（`calculateFoodValue`）、订单奖励（`rewards.js` 仅读档位/客户/条目权重/品质/饱和度）与商店静态价（村民脚本与 `PersistentTraders.json`）三者零耦合。
  - **留存观察（供后续独立平衡审查，本次不改数值）**：① 未入 OEV 表的食物（如 `minecraft:apple`，`oev=-1`）在 `money.js` 回退营养值公式时读取了已被 Quality Food 放大的 `FoodProperties`，随后又乘 `[1,4,6,20]` 形成双重品质倍率放大（实机 `[1.67, 12.5, 30.0, 145.83]`）；② `removed_drinks.js` 商店静态价与高星出货价存在倒挂（`kwas_chlebowy` 商店 `80` vs 出货 `17/68/102/340`、`apple_cider` 商店 `20` vs 出货 `15/30/60/120`）。详见本地 `tmp-opencode/layout2659-642-value-audit/report.md`。

### 6.5 P1 消耗品效果与展示

- [x] 核对 `AlcoholDrinks` 的效果来源、品质倍率及施加时机。将原生已施加、仅展示与额外施加分开，醉酒、陈酿和雪克杯留专用适配。
  - **2026-12-25 验收并完成**：维持「复用现有 CDC 机制、不做冗余再抽取」，无 Java/KubeJS 代码改动。
  - **核查结论**：① **原生已施加**（普通饮品如 `cola` 走原生 `FoodProperties`；外部酒类在 `alcohol_effects.js` 仅剥离醉酒类与可选 `nausea`；`fire_ale` 由 `FireAleEffectMixin` 屏蔽原生 `BiConsumer`）；② **仅展示**（`nativeTooltips` 仅进 `tooltipEffects` 与 JEED，当前包配置 `0` 条，`tooltipEffectSources()` 全部 `3` 条均来自 `fire_ale` 非 `FIXED` `qualityBonuses`）；③ **额外施加**（`drunkDose` 按 `NONE→3/IRON→2/GOLD→1/DIAMOND→0` 固定 600t，伴随增益支持 `FIXED`/`QUALITY`/`DURATION_ONLY`）；④ **施加时机与双端/JEED**（`AlcoholConsumptionMixin` 仅服务端于原生消耗与返容器后调用 `consume`；`AlcoholTooltips` 仅 `Dist.CLIENT`；服务端 JEED 入口均有 `!Platform.isLoaded("jeed")` 保护，`AlcoholJeedClientRecipes` 于客户端按同 ID 本地补齐）；⑤ 醉酒/陈酿/泼溅/雪克杯保留在 `compat/kaleidoscopetavern/`。详见本地 `tmp-opencode/layout2659-651-alcohol-effects/report.md`。
- [x] 以一种现有饮品为样本，逐档对照实际效果、等级、时长、Tooltip 和 [JEED 来源](../../kubejs/server_scripts/util/recipes/jeed.js)，覆盖无 JEED 的专服环境。再以普通饮品作对照，检查无重复施加或额外醉酒。
  - **2026-12-25 验收并完成**：维持「复用现有 CDC 机制、零业务代码改动」。
  - **验证结果**：① CDC `AlcoholGameTests.fireAleQualityMatchesConsumptionAndSources`（无 JEED 的 Forge `GameTestServer`，`122/122` 通过，见 6.4.1 收官基线 `2bb3c08f`）验证 `irons_spellbooks:fire_ale` 四档品质消耗、屏蔽原生 `nausea`、返 `tankard`、`tooltipEffects` 一致及 `tooltipEffectSources()`；② `tmp-opencode/layout2659-652-consumable-audit/verify-652.cjs`（4 组 PASS）核实 `cola` 隔离、无 JEED 专服零报错跳过及有 JEED 时 4 个配方 ID 与 `AlcoholJeedClientRecipes.java` 严格一致；③ 2026-12-25 实机 MCP 探针 `tmp_probe_652.js`（生存模式 **10/10 PASS**，清理探针后 `/reload` 零错误）验证 `fire_ale` 四档（`drunk` 600t `amp 3/2/1/0`、`fire_resistance`/`magma_walking` 900/1350/1350/2700t `amp 0`、`haste` 900/1350/1350/2700t `amp 0/0/1/2`、无反胃、返 `tankard`）、`cola` 仅获得 `caffeinated`/`sober`/`refreshing`（600t, 0）且无额外醉酒、运行中 `RecipeManager` 4 个 `createdelight:jeed/alcohol/*` 均存在；用户另确认 Tooltip 与 JEI/JEED 来源页核对全部通过。详见本地 `tmp-opencode/layout2659-652-consumable-audit/report.md`。

### 6.6 P2 装备效果查询与机器资源管理

- [x] **6.6.1 三端 Tetra 装备效果安全查询**。
  - **2026-12-28 验收并收官**：启动端 `startup_scripts/util/tetra.js` 和客户端 `client_scripts/util/tetra.js` 修复 `getEffectFromKey(key)` 误引 `effect` 的参数错误，并在 `getItem` / `getItemEffects` / `itemHasEffect` / `getEffectEfficiency` / `getEffectLevel` 补齐 `null`、空物品及非 Tetra 物品安全默认值（服务端 `server_scripts/mods/tetra/effect/util.js` 保持原样）。
  - **验证结果**：`node --check` 两端、`tmp-opencode/layout2659-661-tetra/verify.cjs`（Node `vm` 回放覆盖空/非 Tetra/未知键/有效装备）与 `git diff --check` 全部通过；2026-12-26 20:12–22:26 实机日志（晚于文件修改时间 `09:30:20`）核对冷启动与客户端重载：`startup.log` `144/144`（含 `item_capabilities.js`、`util/tetra.js`）、`server.log` `386/386`、`client.log`（含冷启动及 9 次重载，最晚 `22:17:40`）`47/47` 均 `0 errors and 0 warnings`，`logs/latest.log` 无相关报错/异常。详见本地报告 `tmp-opencode/layout2659-661-tetra/report.md`。
  - **验证边界**：客户端 `util/tetra.js` 当前 0 活跃调用，启动端唯一活跃调用为 `startup_scripts/events/item_capabilities.js:3`；本次未单独进存档手测带 `createdelight:charge` 效果的 Tetra 物品能量条交互。
- [x] **6.6.2 机器资源管理（MBD2、装配线与反应堆）**。
  - **2026-12-28 核查并收官**：维持「暂缓跨机器抽取、零业务代码改动」。逐一盘点 `kubejs/server_scripts/machines/mbd2/events/` 全部 14 个事件脚本及 `util/reactor.js`、`util/energy.js`：核反应堆与控制器（热量/冷却/损坏度/倍率公式、空配方恢复与红石信号）、装配线（按朝向排序后的固定索引严格校验）、契约执行器（四向烈焰人燃烧室）、大型离心机（转速线性缩放）、水电站（扇叶启停）、研钵（`progress--` 与手动右键推进）、机械砂轮（已迁至 `CDItemTransfer`）、生命质萃取仓、机械合成编码器、温室建造机、出货箱、合金电炉与屠宰室的资源模型、扣除方式与暂停/恢复机制高度异构，无安全同构的共享步骤值得抽取；`util/reactor.js` 保留原位专用公式。
  - **归口边界（本次不混改）**：`util/energy.js`（`getEnergyStuffFromPlayerInventory`）全仓 0 调用，移交 **8.1** 清理；`hydropower_station.js:24` `i <= fan_count` 越界与 `reactor.js:124` / `reactor_controller.js:93,102,110` 能力句柄未判空归口 **Issue #2692**；`life_matter_extractor.js`、`mechanical_craft_encoder.js`、`greenhouse_builder.js` 库存转移边界归口 **6.3.1 独立批次 / Issue #2692**。详见本地报告 `tmp-opencode/layout2659-662-machine-resources/report.md`。

## 7 配方及玩法数据化（原第六阶段）

依赖 5.3 已厘清的工艺差异，使用 CDC 能力的条目再依赖对应 6.x。每类在自己的模块中维护显式数据，保留特殊分支和原注册顺序。

- [x] **7.1 屠宰机**。
  - **2026-12-28 重构并完成离线等价校验**：[butchery.js](../../kubejs/server_scripts/machines/mbd2/recipes/butchery.js)（419 行 → 281 行，纯 LF）全部保留在 `ServerEvents.recipes` 回调内，以局部 `BUTCHERY_STRESS = 1024`、`registerButcheryRecipe(entry)` 及 4 组显式数据表（5 大型/家禽胴体、6 兔胴体、5 非兔头、6 兔头，保持各自原注册顺序及 `goat`/`sheep` 字符串流体形态与兔耳/兔尾 `{Damage:0}` NBT）替代重复构建；未混入 **Issue #2708**（兔子皮）玩法改动。
  - **验证结果**：`node --check`、`git diff --check` 与 `node tmp-opencode/layout2659-71-butchery/verify.cjs`（Node `vm` 对照 `HEAD` 深比对）全部通过，**22/22** 条配方的调用顺序、参数、类型、NBT、应力、时长与流体完全一致。详见本地报告 `tmp-opencode/layout2659-71-butchery/report.md`。
  - **实机验收（2026-12-28）**：冷启动加载 `server 378/378`（`0 errors and 0 warnings`）；`/reload` 探针 `tmp_probe_p78.js`（**19/19 PASS**，探针已清理）验收 `7.1_butchery_22`（**22/22 present**）及 `#2708`（`67910876`）6 种兔胴体全部 `count=12, hide=true, head=true` **PASS**。
- [x] **7.2 Tetra 宝石**。
  - **2026-12-28 重构并完成离线等价校验**：[recipes.js](../../kubejs/server_scripts/mods/tetra/recipes.js)（230 行 → 188 行，纯 LF）将 7 条激光切割+研磨序列组装与 4 条无暇宝石切割重构为局部显式数据表（`pristineGemAssemblyRecipes`、`pristineGemCuttingRecipes`），保留原注册顺序、`minecraft:air` 占位、`raw_emerald`/`raw_diamond` 纯字符串产物形态、激光参数 `(10000, 1000)` 与 `loops = 1`；其余锻造方块、`remove_recipes_id` 与灾变核心保持原样。
  - **验证结果**：`node --check`、`git diff --check` 与 `node tmp-opencode/layout2659-72-tetra-gems/verify.cjs`（Node `vm` 对照 `HEAD` 全部两个 `ServerEvents.recipes` 回调）全部通过，**25/25** 条调用记录零差异。详见本地报告 `tmp-opencode/layout2659-72-tetra-gems/report.md`。
  - **实机验收（2026-12-28）**：`/reload` 探针 `tmp_probe_p78.js` 验收 `7.2_tetra_seq_7`（**7/7 present**）与 `7.2_tetra_cut_4`（**4/4 present**）全部 **PASS**。
- [x] **7.3 其余候选**。
  - **2026-12-28 重构与评估并收官第 7 阶段**：
    - **AE2 元件（已数据化）**：[component.js](../../kubejs/server_scripts/mods/ae2/component.js)（311 行 → 229 行，纯 LF）将 10 档存储组件（`1k` → `256m`）收敛为显式 `cellTiers` 数据表并严格按原 4 轮顺序注册（保留 `1k` 动力合成特例、`_a/_b/_c` 后缀及开头 `event.remove` 循环，不动态扫描外部配方）；清理已注释的 `generateRandomStringWithNumbers` 死代码。`node --check`、`git diff --check` 与 `node tmp-opencode/layout2659-73-remaining/verify.cjs`（Node `vm` 对照 `HEAD`）**88/88** 条调用记录零差异。补充批次已将 [cell_housing_blanks.js](../../kubejs/server_scripts/mods/ae2/cell_housing_blanks.js)（251 行 → 158 行）与 [cell_housings.js](../../kubejs/server_scripts/mods/ae2/cell_housings.js)（232 行 → 147 行）的 7 种外壳收敛为局部显式数据表（保留原单步/数组形态与历史步骤占位 ID），`node tmp-opencode/layout2659-73-remaining/verify-housings.cjs` **64/64** 条配方零差异（`45` + `42` 次 builder 调用完全一致）。
    - **金属 / 食品包装 / 其他玩法（保留原位）**：`metallurgy.js` 变体存在独立时长与合成差异，保留原位（零调用 `_2`/`_4` 及全注释 `melting_block.js` 移交 **8.1**，`superheat` 差异留单独核查）；食品装排液已复用 5.3.3/6.2 映射；其余大脚本以异构单条魔改为主，不做过度制表。详见本地报告 `tmp-opencode/layout2659-73-remaining/report.md`。
  - **实机验收（2026-12-28）**：`/reload` 探针 `tmp_probe_p78.js` 验收 AE2 `shaped 10/10`、`seq 26/26`、`mech 10/10`、`removed 10/10 absent`、外壳坯件 `curving 7/7` + `seq 7/7`、外壳 `seq 7/7` + `deploy 4/4` + `final 7/7` 全部 **PASS**。

## 8 清理与交付（原第七阶段）

- [x] **8.1 清理**。
  - **2026-12-28 完成重扫与清理**：删除 **9 个**确认无用的文件（空文件 `create_connected/tags.js`；全注释 `debug/{export_food,mbd2_event_examples}.js`、`createmetallurgy/melting_block.js`、`everyxhotpot/recipes.js`、`minecraft/end_crystal_spawn.js`、`client_scripts/ponder/tags/reactor_tag_removal.js`；纯死代码工具 `util/energy.js`、`mods/brewinandchewin/util.js`）及 **4 个**零调用死函数（`metallurgy.js` 的 `metal_production_line_2`/`_4`、`processing.js` 的 `crushing_ore`、`brewinandchewin.js` 的 `frementing_2`），并同步更新 `kubejs/AGENTS.md`。保留 `recipe_schemas/cuisinedelight.js`（防踩坑说明）、`client_scripts/util/tetra.js`（三端对称）、现役 debug 工具及成对公共工具方法；`butchery_room.js`/`sell_bin.js` 维持归口 **Issue #2692**。
  - **验证结果**：`node --check`（3 个工具文件）、`git diff --check` 及 `git grep -n -w` 复核 6 个已删符号在 `kubejs/` 下全部 **0 命中**。详见本地报告 `tmp-opencode/layout2659-81-cleanup/report.md`。
  - **实机验收（2026-12-28）**：冷启动计数精确对齐（`startup 144/144`、`server 378/378`［`-8`］、`client 46/46`［`-1`］均 `0 errors and 0 warnings`）；`/reload` 探针 `8.1_dead_symbols_absent` **6/6 undefined PASS**（探针已清理）。
- [x] **8.2 格式化**。
  - **2026-12-28 完成全量格式化**：引入原 PR #2659 配置 [kubejs.prettierrc.json](../../scripts/format/kubejs.prettierrc.json)（`5e5cdc09`，同步更新 `kubejs/AGENTS.md`），按三端分批独立格式化并提交：`startup_scripts`（`330267e0`，144 文件 / 变动 128）、`client_scripts`（`a6e0225f`，46 文件 / 变动 44）、`server_scripts`（`2e3e9500`，378 文件 / 变动 361），合计 **568** 个文件 / 变动 **533** 个（`+24967/-22936`）。
  - **验证结果**：`verify-ast.cjs` 三端合计 `Directives=568/568`、`AST=568/568`、`Syntax=568/568`、`Failures=0`（忽略 `semi: false` 自动插入的防 ASI `EmptyStatement`）；全仓 `prettier --check` 幂等性与 `git diff --check` 全部通过。详见本地报告 `tmp-opencode/layout2659-82-format/report.md`。
  - **实机复核（2026-12-28）**：已由 **8.4** 完成冷启动、连续两次 `/reload` 与 `/kubejs reload client_scripts` 全量回归（`startup 144/144`、`server 378/378`、`client 46/46` 均 `0 errors and 0 warnings`）。
- [x] **8.3 自动检查**。
  - **2026-12-28 完成并接入 CI**：新增零依赖 [validate-kubejs.cjs](../../scripts/validate-kubejs.cjs)（语法与 Rhino 箭头解构、路径与 `snake_case`/禁 `tmp_*.js`、按加载域隔离的重复顶层全局声明、配方 ID 格式/合法覆盖/禁 `.removeById(`）、正反例测试 [test-validate-kubejs.cjs](../../scripts/test-validate-kubejs.cjs) 及 CI 工作流 [validate-kubejs.yml](../../.github/workflows/validate-kubejs.yml)，同步更新 `kubejs/AGENTS.md`。
  - **验证结果**：`node scripts/test-validate-kubejs.cjs` **13/13 PASS**；`node scripts/validate-kubejs.cjs` 扫描 **568** 个脚本（`startup=144, client=46, server=378`）、`staticRecipeIds=1438`、**`errors=0`（PASS）**。详见本地报告 `tmp-opencode/layout2659-83-checks/report.md`（另记 4 条既有无命名空间静态配方 ID 与若干无 `.js` 的历史空目录）。
- [x] **8.4 文档与全量回归**。更新 KubeJS 开发约定、技术索引及实际落地的 CDC 接口文档。按下方基线完成冷启动、连续重载及相关交互测试，整理各批提交、差异与回退说明供 PR 审查。
  - **2026-12-28 文档与全量离线校验已完成**：精简 `kubejs/AGENTS.md`（87 → 55 行）修复 `validate-knowledge-base.py` 80 行上限，并在 `docs/dev-knowledge/how-to-index.md` 补录 KubeJS 自动检查/Prettier 与 CDC `CDItemTransfer`/`MoneyUtil` 索引；`validate-knowledge-base.py`、`test-validate-kubejs.cjs`（13/13）、`validate-kubejs.cjs`（568/568）、全仓 `prettier --check` 与 `check-cdc-submodule.sh` 全部通过；完整各批提交与回退说明见 `tmp-opencode/layout2659-84-delivery/report.md`。
  - **实机冷启动与连续重载验收（2026-12-28）**：冷启动 `startup 144/144`（`2.402 s`）、`client 46/46`（`0.213 s`）、`server 378/378`（`0.454 s`）均 `0 errors and 0 warnings`，`Added 4344 / removed 2580 / modified 393 / 14 failed`（与 8.2 格式化前逐数一致）；连续两次 `/reload`（`16:19:03`、`16:19:35`）均 `Loaded 378/378`、`0 errors and 0 warnings`、`Added 4348 / removed 2579 / modified 393 / 14 failed`、`Reloaded with no KubeJS errors!`；`/kubejs reload client_scripts`（`16:20:15`）`Loaded 46/46`（`0.016 s`，`0 errors and 0 warnings`）。

## 单独核查的差异

下列为源码或配方快照中的差异，尚未确认玩家可触发的故障。逐项查实际调用、复现和预期，结论可以是保留、独立修复或有证据后移除。行为修复与等价迁移分开验收。

- [ ] **冶金**。锻钢调用方的 `superheated` 与工具中的 `superheat` 不同，5.3.3 实机快照中批量熔炼最低热量为 6，待核对预期。*(5.4 源码核查：`metallurgy.js` 共 5 处函数全判 `"superheat"`，全仓调用方无一传 `"superheat"`，详见 [5.4 清单](kubejs-phase-5-4-capabilities-audit.md#51-既有三项差异源码已坐实待另批修复与验收)。)*
- [x] **扣款**。JS `extractPlayerMoney` 使用 `containsValue(coinValue)`，CDC 使用 `remainder.isEmpty()`。暂未见 JS 业务直调，核对间接消费者以及未扣金额的返回语义。*(6.4.1 已修复并实机验收：JS 委派至 CDC `MoneyUtil`，回退分支修复反转 Bug 并补齐模拟校验与部分失败自动回滚，Core #226 @ `2bb3c08f` / `6420cad1`。)*
- [x] **装备**。[启动端](../../kubejs/startup_scripts/util/tetra.js#L38)和[客户端](../../kubejs/client_scripts/util/tetra.js#L38)的 `getEffectFromKey(key)` 使用 `effect`，[服务端](../../kubejs/server_scripts/mods/tetra/effect/util.js#L44)使用 `key`，核对三端可达路径和返回值。*(6.6.1 已修复启动/客户端 `getEffectFromKey(key)` 参数错误并补齐空值与非 Tetra 物品安全默认值，服务端保持原样，静态校验与 2026-12-26 实机加载日志均通过。)*

## 每批验收与回退

1. 记录整合包、CDC 版本和本批范围，先在同一环境留一份改前结果。以 [5.2 验收记录](kubejs-phase-5-1-audit.md#52-验收记录)为历史参考，离心按现有 36 个大型离心固定 ID 逐条比较。先前冷启动与热重载另有 4 对非目标 ID 差异，分开对比同种加载方式并追踪具体差异。
2. 按[5.3 验收要点](kubejs-phase-5-1-audit.md#53-验收要点)核对配方 ID、类型、可导出的内容、配方和事件注册顺序、发酵编号及交互。仅能比对 ID 和类型的条目注明验证边界。确认 179 条抛光和 5 条 200 tick 手写烘焙仍在，腐肉烤皮革配方仍不存在。既有解析失败、回退和重复警告逐项比对。
3. 按影响范围跑自动化及实机检查。启动端或 CDC 变更做冷启动，涉及可重载数据时连续重载两次，跨端改动核对专服与客户端。缺少实测的项保留待验状态。
4. 每批独立记录变更与验证证据。CDC 先保留旧调用入口，再逐个迁移消费者，最后清理旧入口。失败时先退回该批调用与登记，再恢复匹配的 CDC 版本，重跑改前样本。新增玩法、缺陷修复和格式化分别处理。
