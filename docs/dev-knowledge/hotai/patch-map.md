# hotai 补丁地图

本文记录整合包 `hotai/` 目录下的二进制补丁意图和当前可确认行为。上游 Hotai 本体由 `mods/hotai-1.0.jar` 提供。逐文件方法级明细和自动生成的目标 class 命中表见 [badiff-details.md](badiff-details.md)。

## 文档组织

- 本文只保留 `hotai` 机制、补丁领域概览和维护原则。
- [badiff-details.md](badiff-details.md) 记录每个 `.badiff` 的代码化改动摘要、历史提交依据和当前适用性。
- `badiff-details.md` 中的 `HOTAI_STATUS` 区块由 `scripts/update-hotai-docs.ps1` 生成；人工推测和方法级解释写在区块外。

## 运行机制

- 整合包实际使用的 `hotai-1.0.jar` 是 Forge ModLauncher `ITransformationService`，启动时读取游戏目录 `hotai/` 下的 `.badiff` 或 `.class`。
- `.badiff` 文件路径就是目标 class 的 internal name，例如 `hotai/com/simibubi/create/content/fluids/transfer/FluidDrainingBehaviour.badiff` 会补丁 `com/simibubi/create/content/fluids/transfer/FluidDrainingBehaviour`。
- `.badiff` 是针对目标 class 字节码的二进制 diff，和目标模组版本强绑定。Forge ModLauncher 会为转换器声明、但没有原始字节码的目标创建空 `ClassNode`，因此 `hotai` 可用 `.badiff` 动态创建 class；静态 JAR 未命中时必须看启动日志中的 `Patched class:`，不能直接判为失效。
- GitHub 当前 HEAD 已移植到 NeoForge `ClassProcessorProvider`，但读取 `hotai/`、支持 `.badiff`、支持把 `.class` 转存为 `.badiff` 的核心语义与整合包使用的 Forge 版一致。

## 当前可还原确认的补丁

| 目标领域 | 补丁文件 | 行为变化 |
|---|---|---|
| CDC 难度 HUD 配置 | `io/github/jasonsimpart/createdelightcore/CDConfig.badiff` | 为 CDC 2.2.16j 原有 COMMON 配置增加默认开启的 `showDifficultyHud`，由 Configured 编辑；客户端 HUD 每次绘制时读取配置，保存后立即显示或隐藏难度名称与进度条，不改变难度计算。实现与版本绑定见 [补丁明细](badiff-details.md#cdc-难度-hud-配置)。 |
| More Mod Tetra 纯白容器效果续期 | `com/inolia_zaicek/more_mod_tetra/Modular/ModularWhiteContainer.badiff` | MMT 2.4.15 的妖怪化、半妖怪化、无意识和真隐身统一为普通效果常用的 40 tick 刷新、400 tick 持续，消除原 400/220 tick 组合造成的空档；保留原配置、材料条件和效果自身取消规则。已通过实际 Hotai 转换器离线生成及重放，并已游戏内验证。 |
| Create 分液池/流体搜索 | `com/simibubi/create/content/fluids/transfer/FluidManipulationBehaviour.badiff`、`FluidDrainingBehaviour.badiff`、`compat/jei/category/ItemDrainCategory.badiff` | 抽液搜索增加可覆写的继续搜索钩子，分液池按源方块数量判断无限流体，而不是按访问过的流体方块数量；同时区分源流体和流动流体。JEI 分液展示在复制物品后重新检查 `FLUID_HANDLER_ITEM`，避免 capability 消失导致异常。 |
| Create 连接纹理缓存 | `com/simibubi/create/foundation/block/connected/CTSpriteShifter.badiff` | 将连接纹理缓存从 `HashMap` 改为 `ConcurrentHashMap`，降低并发注册/资源重载时的竞态风险。 |
| Create Liquid Fuel 液体烈焰人燃烧室 | `com/forsteri/createliquidfuel/core/BurnerStomachHandler.badiff`、`mixin/MixinBlazeBurnerTileEntity.badiff` | 液体燃料 tick 只在未超过燃烧时间容量且成功消耗燃料后更新热量、返回已处理并取消原 tick 后续逻辑；向燃烧室倒入流体时先模拟抽取与接收，再按实际容量部分执行并同步容器状态，失败路径显式返回 false，避免容器未扣除、混入不相容流体或溢出。 |
| Create Addition 超导电力线 | `com/mrh0/createaddition/index/CAItems.badiff`、`CABlocks.badiff`、`CABlockEntities.badiff`、`blocks/connector/ConnectorType.badiff`、`energy/WireType.badiff`、`WireConnectResult.badiff`、`IWireNode.badiff`、`energy/network/EnergyNetwork.badiff` | 注册 `superconducting_wire`、`superconducting_spool`、`superconducting_connector`，加入 `SUPERCONDUCTING` 线缆类型和 `Superconducting` 连接器类型；只允许两个超导连接器使用超导线缆互连，禁止超导/普通连接器混接或普通连接器使用超导线；能量网络缓冲上限提升到 `Integer.MAX_VALUE`，使用饱和加法并拒绝非正数推拉。配套资源、配方和掉落位于 `kubejs/assets/createaddition/`、`kubejs/server_scripts/Create Addition/`。 |
| Create Addition Ponder 清理 | `com/mrh0/createaddition/index/CAPonders.badiff` | 从 `FLUIDS` 标签和 `liquid_blaze_burner` 场景入口移除 `CAItems.STRAW`，保留烈焰人燃烧室本体的场景入口，避免吸管重复展示该 Ponder。 |
| Create New Age Ponder 清理 | `org/antarcticgardens/cna/content/ponders/CNAPonders.badiff` | 基于当前包路径移除 heating、heater、reactor、wires 场景和 `WIRING`、`HEATING`、`REACTOR` 标签，保留电气、磁力、发电和电机扩展 Ponder；配套结构位于 `kubejs/assets/create_new_age/ponder/`。 |
| TACZ 创造模式页签图标 | `com/tacz/guns/init/ModCreativeTabs.badiff` | 将 TACZ 弹药、配件和枪械页签图标从默认资产替换为整合包自定义 `create_armorer` / `applied_armorer` 资产，和 Kinetic Pixel、TACZ 配方线保持一致。 |
| TACZ-addon × Shoulder Surfing 5.x 开镜兼容 | `com/mafuyu404/taczaddon/compat/ShoulderSurfingCompatInner.badiff` | 将 TACZ-addon 1.1.8-hotfix2 中已移除的 `ShoulderSurfingImpl` 与旧 `api/model/Perspective` 引用迁移到 Shoulder Surfing 5.0.7 的 `ShoulderSurfing` 与 `api/client/Perspective`；保留开镜时的第三人称镜头恢复逻辑。目标 JAR 由 `mods/taczaddon.pw.toml` 和 `packwiz-files/mods/taczaddon-1.20.1-1.1.8-hotfix2-for-new-soph.jar` 固定提供。 |
| Vintage Improvements Ponder | `com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderScene.badiff`、`VintagePonderTag.badiff` | 从 Ponder 场景和 `KINETIC_APPLIANCES` 标签中移除 `BELT_GRINDER` 条目，避免砂带磨床 Ponder 继续注册。 |
| Neapolitan 客户端页签编辑 | `com/teamabnormals/neapolitan/core/Neapolitan.badiff` | 客户端初始化时跳过 `NeapolitanBlocks.setupTabEditors()` 和 `NeapolitanItems.setupTabEditors()`，避免 Neapolitan 自行编辑创造页签。 |
| Better Compatibility Checker 状态 ping mixin | `dev/wuffs/bcc/mixins/ServerStatusPingerMixin.badiff` | 将匿名内部类捕获的 `ServerData` 改为反射查找，并兼容混淆/反混淆方法名；注入点改到响应处理尾部，降低字段名变化造成的 mixin 失败。 |
| Ice and Fire 寒冰百合冰雪地表放置 | `com/github/alexthe666/iceandfire/block/BlockElementalFlower.badiff` | 仅拓宽寒冰百合的 `mayPlaceOn`（`m_6266_`）：在原土沙/`#sand` 条件失败后，再接受与 `canStay` 相同的 `#ice`/`#snow`/`#snow_layer_can_survive_on`。不改变火/电百合，不改群系或火星地表。由 `ClassReader → ClassNode → ClassWriter(0)` 归一化后经 Hotai `MemoryDiffs` 生成，不能用 `BadiffCli`。详见 [补丁明细](badiff-details.md#ice-and-fire-寒冰百合冰雪地表放置)。 |
| IAF Dragon Fix 地下冰龙穴避海 | `com/iafdragonfix/structure/DragonDenPiece.badiff` | 针对 IAF Dragon Fix 2.0.5：`generateCave` 入口处，仅 `ICE_CAVE` 在中心及 X/Z 偏移 `-16/0/16` 的 3×3 群系采样；任一点命中 `#createdelight:blocks_ice_dragon_caves` 就提前返回，避免木卫二龙穴切入地下海，同时保留木卫二陆地区域和火星的地下冰龙穴。补丁由 Hotai `MemoryDiffs` 路线生成（含手写 StackMapTable 帧），不得使用 `BadiffCli diff` 生成不兼容的 `BadiffFileDiff`；2.0.0 版本的补丁已作废。 |
| Quality Food 方块掉落品质 | `de/cadentem/quality_food/mixin/BlockMixin.badiff` | 只在存在 `DropData` 且方块通过 `Utils.isValidBlock` 时应用方块品质，移除无上下文时对掉落物套品质的 fallback。 |
| Quality Food 品质保留与空品质序列化 | `de/cadentem/quality_food/capability/LevelData.badiff`、`BlockData.badiff` | 空品质仍不能进 `HashMap` 后在 `serializeNBT` 里 `.ordinal()`。品质被取走时，`LevelData` 的守卫直接返回，不再调用 `remove()`，避免真删品质并打断 `lastRemoved` 转移链。`BlockData` 的 add 守卫改为写入 `Quality.NONE`，不再把条目丢掉。读取空的 `lastRemoved` 仍回退 `NONE`，序列化仍跳过空条目。 |
| Ratatouille/炸锅品质继承（050x） | `org/forsteri/ratatouille/content/squeeze_basin/SqueezeBasinBlockEntity.badiff`、`frozen_block/FrozenBlockEntity.badiff`、`demolder/MechanicalDemolderBlockEntity.badiff`、`com/pyzpre/createbitterballen/block/mechanicalfryer/MechanicalFryerEntity.badiff` | 挤压盆扣料前仅采槽 0 品质并写回产物；冷冻方块 getResultItem 先 copy 再 setCount/写品质；机械炸锅扣料前 copy 输入快照再套品质；机械脱模器在 `RecipeApplier.applyRecipeOn` 之后先剥 `quality_food` 再按输入品质写入（避免 QF 掷骰与不覆盖已有品质）。配合 KubeJS material_whitelist。详见 [补丁明细](badiff-details.md#ratatouille--机械炸锅品质-050x)。 |
| 家具煎锅品质 mixin 修复（050x，#2514） | `io/github/jasonsimpart/createdelightcore/mixin/refurbished_furniture/FryingPanBlockEntityMixin.badiff` | CDC 冻结版煎锅 mixin：`storeInput` 的 `@At` 直接匹配 SRG `ItemStack.m_41774_`（`remap=false`），`@Inject` 增加 `require=1`；保留 `applyQuality` 空输入守卫。不依赖 2.2.16j 缺失的 shrink refmap 映射，不升级 CDC。详见 [补丁明细](badiff-details.md)。 |
| CDC OEI 标签镜像空操作（050x） | `io/github/jasonsimpart/createdelightcore/mixin/Minecraft/OEITagMirrorMixin.badiff` | 冻结 CDC 2.2.16j 的 `OEITagMirrorMixin` 在 `createdelightcore$mirrorOeiItemTags` 开头直接返回，不再向物品标签追加 `createdelightcore:oei_tag_mirror` 条目。050x 不 bump CDC；标签镜像改由同线升级的 OEI 1.0.10 原生 `TagLoaderMixin`（source 为 `oneenoughitem:tag_mirror`）承担。补丁由 `ClassReader → ClassNode → ClassWriter(0)` 归一化后经 Hotai `MemoryDiffs` 生成。详见 [补丁明细](badiff-details.md#cdc-oei-标签镜像空操作-050x)。 |
| Quality Food 存储配方品质继承 | `io/github/jasonsimpart/createdelightcore/mixin/create/BasinRecipeMixin.badiff`、`de/cadentem/quality_food/mixin/create/BasinRecipeMixin.badiff`、`com/simibubi/create/content/kinetics/crafter/RecipeGridHandler.badiff`、`com/negodya1/vintageimprovements/content/kinetics/vibration/VibratingTableBlockEntity.badiff`、`org/violetmoon/quark/content/automation/block/be/CrafterBlockEntity.badiff` | 工作盆遵守 CDC 的无品质/保留品质配置；Quality Food 工作盆路径不再复制掉待写品质的输出；Create 动力合成器、Vintage Improvements 振动台和 Quark 合成器在组装或解包后调用 `QualityUtils.handleConversion`，按输入最低品质继承到输出，覆盖压块、解包和混合品质。详见 [品质存储修复-逐指令说明.md](品质存储修复-逐指令说明.md)。 |
| KubeJS 动态数据包空字节 | `dev/latvian/mods/kubejs/script/data/GeneratedData.badiff` | `GeneratedData.get()` 对 `Lazy` 可能返回的 `null` 字节数组直接构造 `ByteArrayInputStream`。补丁在为空时改用空数组，避免数据包重载空指针。 |
| TACZ 网络缓存空 Map | `com/tacz/guns/resource/CommonAssetsManager.badiff`、`resource/manager/CommonDataManager.badiff` | `apply()` 前 `networkCache` 仍为 `null`，`ImmutableMap.put` 拒绝空值。补丁跳过空缓存，并让 `getNetworkCache()` 在未就绪时返回空 Map。 |
| TACZ-addon 精致背包空包装 | `com/mafuyu404/taczaddon/compat/SophisticatedBackpacksCompatInner.badiff` | `addBackpackItems` / `getItemsFromBackpackBLock` 在包装器或列表为空时仍继续取物品。补丁在空值时直接返回，避免背包兼容空指针。 |
| Bakeries 面包刀 × FD 1.3.x 切割结果 | `com/renyigesai/bakeries/item/BreadKnifeItem.badiff` | 面包刀处理掉落物时不再调用 FD 已移除的 `CuttingBoardRecipe.rollResults(RandomSource, int)`，改为本地 `getRollableResults()` + `ChanceResult.rollOutput()`，修复 `NoSuchMethodError` 服务端崩溃。语义对齐上游 master `7c45ac4`。 |
| Alex's Mobs 蟾蜍捕食极值伤害（release-v050x） | `com/github/alexthe666/alexsmobs/entity/EntityWarpedToad.badiff` | 将 `tick`/`m_8119_()` 中绯红蚊分支唯一的 `Float.MAX_VALUE` 改为 `10000.0F`，语义对齐 CDC #130；不 bump 冻结的 CDC 2.2.16j。细节见 [补丁明细](badiff-details.md#release-v050x-蟾蜍捕食极值伤害)。 |
| Alex's Mobs 白头海雕猎鹰飞行强加载（release-v050x） | `com/github/alexthe666/alexsmobs/entity/EntityBaldEagle.badiff` | 将 `loadChunkOnServer` 的持久 `setChunkForced(true)` 改为短寿命 `createdelight:bald_eagle` 区域票，飞行中刷新 3×3，控制结束或实体真正移除时释放；不 bump 冻结的 CDC 2.2.16j，也不清理已泄漏的存档强加载。细节见 [补丁明细](badiff-details.md#release-v050x-白头海雕猎鹰飞行强加载)。 |
| CDC × Quality Food 甜浆果收获防崩溃（release-v050x） | `io/github/jasonsimpart/createdelightcore/mixin/quality_food/QualityFoodMixin.badiff` | 仅在 `isRelevantCropMixin` 收到空方块状态时返回 false，避免甜浆果右键/机械手收获触发 NPE；不移植 CDC #148 的自动化品质与玩家上下文改动。适用于当前 CDC 2.2.16j；升级 CDC 后须复核或移除。 |
| LDLib 防吞与合金电炉输入 | `com/lowdragmc/lowdraglib/` 下的库存、传输与菜单补丁，详见 [方法说明](badiff-details.md#ldlib-传输余量与合金电炉精准输入9sszbk) | 双向传输按实际接收量扣减额度，余量依次退回原槽、其他槽，仍被拒收时服务端记录并掉落。`kubejs/server_scripts/mbd2/alloy_electric_furnace.js` 仅为锻造钢输入库存启用同类独占，批量模拟与客户端 Shift 补料使用相同容量限制。 |

| ExtendedAE Plus 无线收发器卸载能量提供者 | `com/extendedae_plus/ae/wireless/LabelLink.badiff`、`WirelessSlaveLink.badiff`、`content/wireless/LabeledWirelessTransceiverBlockEntity.badiff` | 标注/普通无线链路在区块卸载或拆除时，`IGridConnection.destroy()` / `IManagedGridNode.destroy()` 若撞上 AE2 `ongoingExtractOperation` 会抛 `Cannot modify energy providers while energy is being extracted`，中断存档。 补丁仅在未受 Throwable 保护的 `destroy()` 调用外包 try/catch，失败后仍清理 ConnectionWrapper / 继续拆除；不改 AE2 EnergyService。 绑定 `extendedae_plus-1.5.5`。 |

| Bakeries 面胚制作台品质（#2497） | `com/renyigesai/bakeries/recipe/DoughCraftingRecipe.badiff` | 直接补丁 1.2.5 配方实际 SRG `m_5874_` 返回值；复制、剥离旧品质、按槽 0 有品质输入调用 QF 集合 API，NONE 保持无星。不更新冻结 CDC；配套全部冰棍模具、生派酥皮及蛋挞中间态白名单。见 [逐文件明细](badiff-details.md#bakeries-面胚制作台品质2497050x)。 |
| Refurbished Furniture 家具冰箱品质（#2497） | `com/mrcrayfish/furniture/refurbished/blockentity/ProcessingContainerBlockEntity.badiff` | 直接补丁 1.0.20 基类 `canProcessInput`（`canOutput` 前按继承品质预览堆叠）与 `onCompleteProcess`（`shrink(1)` 前捕获输入品质、`pushOutput` 前剥离模板旧标签并写回品质），严格以 `instanceof FreezerBlockEntity` 隔离，不改冻结 CDC 且不影响烤箱等其他机器。见 [逐文件明细](badiff-details.md#refurbished-furniture-家具冰箱品质2497050x)。 |

## 待首次启动转存的可审阅 class

| 目标领域 | 当前文件 | 行为变化与状态 |
|---|---|---|
| More Mod Tetra × Tetra 6.17 属性精度 | `net/yiran/rebalancing/core/mixins/AttributeHelperMixin.class` | 将 MMT `AttributeHelperMixin` 的 `@ModifyVariable` 局部变量名从旧 `multiplier` 改为 Tetra 6.17 的 `rounding`，并将旧“乘 `1000` 后取整”所需常量改为等价步长 `0.001d`。该完整 class 用于人工反编译审阅；尚未启动客户端，Hotai 还未把它转存为 `.badiff`，也未完成第二次启动重放。 |

## 静态 JAR 外动态创建的超导连接器类

以下 `.badiff` 的目标 class 不在当前 `mods/*.jar` 中；Forge ModLauncher 会提供空 `ClassNode`，由 `hotai` 应用 diff 后动态创建。静态扫描不能还原其完整源码，运行时状态以启动日志为准。

| 补丁文件 | 备注 |
|---|---|
| `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlock.badiff`、`SuperconductingConnectorBlockEntity.badiff`、`SuperconductingConnectorBlockEntity$1.badiff` | 配套注册补丁会引用超导连接器类；当前启动日志已确认前两个 class 被 `hotai` 动态创建。匿名内部类 `$1` 可能按需加载，需在实际使用超导连接器时继续核对日志和游戏内注册结果。 |

## 服务器崩溃防护

Functional Storage 虚拟世界库存隔离（#2614）、MBD2 取消燃料候选（#2616）、Applied Create 停服任务截止（#2617）及节气共享 RNG 隔离（#2619）由四个版本绑定的差分承载。方法语义、版本、验证边界与生成入口统一见 [服务器崩溃兼容补丁](badiff-details.md#服务器崩溃兼容补丁)，不以禁用机器、节气或物理积雪规避问题。供应器 #2615 单独修源码，不在此叠加 AE2 列表替换。

## 维护注意

- 更新目标模组时，先确认目标是上游静态 class 还是由 `hotai` 动态创建；再看 `logs/latest.log` 是否出现每个目标的 `Patched class:`。
- 修改 `hotai/**/*.badiff` 后运行 `scripts/update-hotai-docs.ps1`，再运行 `scripts/update-hotai-docs.ps1 -Check` 或 `scripts/validate-knowledge-base.ps1`；校验会阻止生成状态区过期。
- 新增或替换补丁时优先保留 `.badiff`，不要把目标模组完整 class 当作长期源文件；`hotai` 可在加载 `.class` 后自动转存为 `.badiff`。
- 用户需要先审阅二进制改动时，可短期保留完整 `.class`；必须记录 SHA-256 和待转存状态，不能把静态反汇编当成 Hotai 首次转存或第二次重放已通过。
- 超导连接器不仅依赖 `hotai` 注册补丁，还依赖 `kubejs/assets/createaddition/` 的模型、贴图、语言和 `kubejs/server_scripts/Create Addition/` 的配方、标签、掉落。
