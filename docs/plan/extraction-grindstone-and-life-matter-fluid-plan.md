# 萃取砂轮与生命质流体化重构设计

- **日期**：2026-12-24
- **状态**：设计评审中
- **追踪 Issue**：[Jasons-impart/Create-Delight-Remake#2704](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2704)
- **前置设计**：[品质收割与生命质回收设计](quality-harvest-life-matter-plan.md)
- **相关现有入口**：
  - [mechanic_grinding_wheel.js](../../kubejs/server_scripts/machines/mbd2/events/mechanic_grinding_wheel.js)
  - [life_matter_extractor.js](../../kubejs/server_scripts/machines/mbd2/events/life_matter_extractor.js)
  - [absorber.js](../../kubejs/server_scripts/mods/quality_food/absorber.js)
  - [Feast_Afoot.snbt](../../config/ftbquests/quests/chapters/Feast_Afoot.snbt)

## 1. 背景与目标

当前整合包内与「品质处理 / 打磨 / 生命质回收」相关的设备较为分散且存在两台独立 MBD2 机器：
- `createdelight:mechanic_grinding_wheel`（MBD2 动力砂轮）：仅做去星合堆与 Tetra 手动打磨，不产生命质，与附魔工业（CEI）机械砂轮高度重叠。
- `createdelight:life_matter_extractor`（MBD2 生命质萃取仓）：自动化销毁指定品质原材料，按铁/金/钻产出 `1 / 3 / 6` 生命质，体验偏黑盒且与流体物流脱节。
- `createdelight:quality_absorber`（品质吸收器）：手持右键提取背包内指定品质原材料，保留物品本体，按铁/金/钻产出 `1 / 3 / 8` 生命质。

**重构目标**：
1. **双机退役、一脉收束**：同时移除 `mechanic_grinding_wheel` 与 `life_matter_extractor` 两台 MBD2 机器。手动打磨迁入 CEI 基础机械砂轮；前期保留**品质吸收器**手动提取，中期直接用**品质吸收器右键 CEI 砂轮**升级为**萃取砂轮**实现自动化。
2. **引入生命质流体**：将生命质全面接入 Create 流体工业体系，换算比例对齐 Create 经验体系（**`1` 生命质 = `3 mB` 生命质流体**），形成「祛星产液 ↔ 流体储运 ↔ 凝结回固 / 进阶提纯」的统一闭环。

## 2. 机器形态与交互设计

```mermaid
flowchart LR
    A["品质吸收器（前期手动）"] -- "右键升级" --> D["萃取砂轮"]
    A -- "右键升级" --> F["萃取砂轮分液池"]
    C["CEI 机械砂轮（基础）"] -. "升级基座" .-> D
    E["CEI 砂轮分液池（基础）"] -. "升级基座" .-> F
    D -- "置于分液池上" --> F
    F -- "萃取（Extraction）" --> G["无星物品本体 + 生命质流体（3/9/24 mB）"]
    G -- "压块 / 冷冻 / 注液" --> H["固体生命质（3 mB → 1 个）"]
    H -- "萃取配方" --> G
```

### 2.1 两档砂轮能力对照

| 能力 | 基础 CEI 机械砂轮 / 砂轮分液池 | 萃取砂轮 / 萃取砂轮分液池 |
|---|---|---|
| CEI 原有研磨配方（经验块/颗粒等） | 支持 | 完整继承 |
| 砂纸打磨（SandPaper Polishing） | 支持 | 完整继承 |
| 原版祛魔产液态经验 | 支持 | 完整继承 |
| 手动右键打磨 Tetra 工具（刷 Honing 进度） | **新增迁入** | 完整继承 |
| 自动祛星 & **萃取（Extraction）** 产生命质流体 | 不支持 | **专属能力** |

### 2.2 双形态镜像与原地升级
- 镜像 CEI 自身的双方块结构，在 CDC 中注册 **`extraction_grindstone`（萃取砂轮）** 与 **`extraction_grindstone_drain`（萃取砂轮分液池）**（复用 CEI 模型结构，采用生命质主题色系贴图以便玩家一眼区分）。
- **升级交互**：
  - 手持 **`createdelight:quality_absorber`（品质吸收器）** 右键 **CEI 机械砂轮** → 消耗吸收器，原地转换为**萃取砂轮**（再放置到 `create:item_drain` 上即变为萃取砂轮分液池）。
  - 手持 **品质吸收器** 直接右键 **CEI 砂轮分液池** → 原地直接升级为**萃取砂轮分液池**（保留朝向、应力连接及既有库存/流体）。
- **拆卸与掉落**：正常掉落萃取砂轮（及分液池），不丢失材料；也可同步提供合成台/机械合成的直接制作或拆解配方供参考。

## 3. 核心机制：`萃取（Extraction）` RecipeType 与数值

### 3.1 配方类型与执行优先级
新增专用配方类型 **`createdelightcore:extraction`（显示名：萃取）**，由萃取砂轮分液池执行。

物品进入萃取砂轮分液池时的处理优先级：
1. **显式 `extraction` 数据包配方**（如 `1× 固体生命质 → 3 mB 生命质流体`，及未来扩展的精华萃取配方）；
2. **CEI 原有 `grinding` / 砂纸打磨配方**；
3. **动态品质祛星萃取**：检测输入物品 `QualityUtils.getQuality(stack).level() > 0` → 剥离品质标签保留无星本体 + 产出生命质流体；
4. **CEI 原版祛魔（`GrindstoneHelper`）** 产出液态经验。

### 3.2 生命质流体换算与品质产出表

基准换算：**`1` 个生命质 = `3 mB` 生命质流体**（与 Create `1` 经验颗粒 = `3 mB` 液态经验对称）。

| 物品品质档位 | 品质吸收器（手动） | 萃取砂轮产出（生命质流体） | 物品本体处理 |
|---|---:|---:|---|
| 铁星（Level 1） | 1 个 | **3 mB** | 祛星后保留无星本体 |
| 金星（Level 2） | 3 个 | **9 mB** | 祛星后保留无星本体 |
| 钻星（Level 3） | 8 个 | **24 mB** | 祛星后保留无星本体 |

### 3.3 流体槽安全与拆批规则
- 传送带成组输入（如 64 个钻星物品总计需 `1536 mB`）可能超过单槽容量（如 `1000 mB`），执行时按 `tank` 剩余容量**逐个或拆批处理**，防止整组卡死。
- 当流体槽已满或存有其他流体（如液态经验）时自动暂停等待排液，**不混液、不吞物**。

### 3.4 JEI 虚拟祛星配方展示
- 不预先注册数千条静态配方，避免拖慢 JEI 加载。
- 为 `createdelightcore:extraction` 提供独立 JEI 分类（催化器挂 `extraction_grindstone_drain`），通过 **`IRecipeManagerPlugin` 按需动态生成虚拟配方**：
  - 查询任意可带品质物品的**用途（U）**时，实时展示其铁/金/钻三档「祛星 → 无星本体 + 对应生命质流体」配方；
  - 查询**生命质流体来源（R）**时，展示代表性标签条目与显式 `extraction` 配方（如固体生命质转流体）。

## 4. Ponder（思索）教学设计

由于「品质吸收器原地升级砂轮」「Tetra 手动打磨」「砂轮分液池祛星产液」均为强场景交互，必须配套完整的 **Ponder（思索）** 场景：

### 4.1 场景一：机械砂轮打磨与原地升级
- **挂载入口**：`create_enchantment_industry:mechanical_grindstone`（追加思索页）、`createdelight:quality_absorber`、`createdelightcore:extraction_grindstone`。
- **分镜内容**：
  1. 展示通入应力的基础机械砂轮，提示手持 **Tetra 工具/武器** 右键可消耗少量耐久快速推进前期磨砺（Honing）进度；
  2. 提示基础机械砂轮无法提取品质；
  3. 演示手持 **`createdelight:quality_absorber`（品质吸收器）** 右键基础机械砂轮或砂轮分液池 → 原地升级为**萃取砂轮 / 萃取砂轮分液池**，并保留全部原有研磨与打磨能力。

### 4.2 场景二：萃取砂轮自动祛星与生命质流体
- **挂载入口**：`createdelightcore:extraction_grindstone`、`createdelightcore:extraction_grindstone_drain`、`createdelight:life_matter`（及生命质流体桶）。
- **分镜内容**：
  1. 演示将萃取砂轮置于 `create:item_drain` 上组成**萃取砂轮分液池**，接入传送带、流体管道与流体储罐；
  2. 传送带送入带品质的指定原材料 → 经萃取砂轮后输出**无星本体**，底部流体槽同步产生**生命质流体**（标注铁/金/钻分别产出 `3 / 9 / 24 mB`）；
  3. 补充规则提示：非指定原材料的带品质加工品进入时仍会去星合堆（不产液）；若底部流体槽已满或存有液态经验等异液，处理会暂停直到流体抽空；
  4. 尾段演示**液固双向互转**：生命质流体通过成型工艺转为固体生命质，固体生命质亦可经萃取砂轮还原为生命质流体（`1 个 ↔ 3 mB`）。

### 4.3 Ponder 标签归类
- 将 `extraction_grindstone`、`extraction_grindstone_drain`、`quality_absorber` 统一加入对应的品质/机械动力 Ponder 标签，方便玩家按 `W` 跳转浏览相关设备。

## 5. 防刷平衡与旧内容退场

### 5.1 杜绝多步加工链永动刷液
去星后的物品必须保持 **100% 干净无额外 NBT**（确保能正常合堆与进产线），因此按白名单标签区分产液而非写入防重标记：
- **所有带品质物品**均可在萃取砂轮中正常**去星并保留本体**（完整替代旧动力砂轮的去星合堆功能）；
- **仅 `#createdelightcore:life_matter_sources`（指定原始农产品/食材）**去星时产出 `3 / 9 / 24 mB` 生命质流体；
- 加工品/料理去星仅移除品质、产出 `0 mB`，从机制上封死「原料加工掷星 → 萃取保本体 → 继续加工掷星」的循环刷液漏洞。

### 5.2 退役两台旧 MBD2 机器
- **`createdelight:mechanic_grinding_wheel`（旧动力砂轮）**：去星合堆与 Tetra 手动打磨已 100% 迁入 CEI 砂轮体系，直接移除。
- **`createdelight:life_matter_extractor`（旧生命质萃取仓）**：直接移除；FTB 任务线由「品质吸收器 / 动力砂轮 → 生命质萃取仓」精简为「品质吸收器（手动）→ 右键 CEI 砂轮升级为萃取砂轮（自动产液）」。
- *老存档过渡提示*：若在同一大版本内更新，可先停用旧配方并隐藏 JEI，待下一个不兼容大版本再正式删除两台 MBD2 方块注册。

## 6. 后续延展畅想（二期规划方向）

1. **液固双向互转（一期同步上线）**：`3 mB` 生命质流体经压块 / 冷冻 / 注液凝结为 `1` 个固体生命质；`1` 个固体生命质经萃取砂轮还原为 `3 mB` 生命质流体。
2. **品控收割链流体化**：允许车载品控收割控制器通过 Create **移动式流体接口**直接接收液态生命质（`3 mB = 1` 储量），或让生命质注入器支持流体管道直供。
3. **对标 CEI「超经验」：浓缩生命质与定向升星**：工作盆加热催化提纯为**浓缩生命质**，经注液器或专用工位注入无星/低星食材实现定向升星，设定净消耗比例（如铁→金耗 `15–20 mB`、金→钻耗 `45–60 mB`）。
4. **与 QFF（品质流体）联动**：在工作盆/酿造链中掺入生命质流体提升饮品、酒液或汤底品质，或缩短森罗酒桶/发酵桶陈酿并保底提星。
5. **生物与通用萃取扩展**：衔接 [Issue #2702](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2702)（怪物掉落物品质兼容），支持生命质流体喷洒/喂养提升掉落品质；通用 `extraction` 配方类型未来也可直接承接花蜜、香草精、幽匿精华等特色风味/活性流体榨取。

## 7. 待评审确认项

1. **升级消耗件确认**：直接使用 **`createdelight:quality_absorber`（品质吸收器）** 右键 CEI 砂轮/砂轮分液池完成升级（不再新增额外中间道具），是否认可？
2. **加工品产液规则**：非 `#createdelightcore:life_matter_sources` 的带品质料理/加工品进萃取砂轮时，确认采用「仅祛星合堆、产 `0 mB`」防刷，还是希望给极低保底？
3. **液→固工艺选择**：`3 mB` 生命质流体转回 `1` 个固体生命质偏向哪种工艺？（A. 工作盆压块 / B. 冷冻成型 / C. 注液到催化剂物品）
4. **Ponder 实现载体**：两段思索场景放在 **CDC Java Ponder** 还是 **KubeJS PonderJS** 维护？（推荐 CDC Java Ponder，方便直接复用 CEI 的砂轮动画/渲染）
5. **落地排期**：一期落地「CEI 基础砂轮 Tetra 打磨 + 品质吸收器右键升级萃取砂轮双形态 + `extraction` 配方与动态 JEI + Ponder 思索 + 液固互转 + 退役两台旧 MBD2 机器」，二期推进「流体品控收割 / 浓缩升星 / QFF 联动」，是否合适？
