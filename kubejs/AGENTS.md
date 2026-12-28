# KUBEJS - Create-Delight Remake

Main development area. 5000+ custom recipes, custom items, fluids, and machines. For cross-module conventions, see root `AGENTS.md`.

## STRUCTURE

```
server_scripts/     # mods/<modid>/, features/, machines/mbd2/, common/loot/, util/, debug/
startup_scripts/    # registry/, recipe_schemas/, creative_tabs/, events/, modifiers/, mods/, features/
assets/             # Resource pack overlay (textures, models, lang)
data/               # Datapack overlay (loot, functions, tags)
client_scripts/     # jei/, tooltips/, input/, network/, render/, ponder/, features/, mods/
config/             # KubeJS config files
```

## WHERE TO LOOK

| Task | Location |
|------|----------|
| Add/modify recipes | `server_scripts/mods/{modid}/` (e.g., `create/`, `farmersdelight/`) |
| 跨模组玩法 | `server_scripts/features/` 下的 `food/`、`materials/`、`agriculture/`、`order/machines/` 等 |
| Register items/blocks/fluids | `startup_scripts/registry/` 下的 `items.js` 按顺序调用 `items/` 中的注册函数，方块和流体分别见 `blocks.js`、`fluids.js` |
| Custom textures/models | `assets/createdelight/` |
| Custom loot/functions | `data/{namespace}/`（tag 用 server script，见 CONVENTIONS） |
| OEI replacements | `data/oei/replacements/` |
| Utility functions | 配方工具见 `server_scripts/util/recipes/`，其他工具见 `server_scripts/util/` |

## SEARCH PITFALLS

**KubeJS recipes are in `.js` files, NOT `.json` files!**

- ❌ Searching `kubejs/data/**/*.json` → won't find KubeJS recipes
- ✅ Search `kubejs/server_scripts/**/*.js` for recipe definitions
- ✅ Use: `rg "recipe_id" kubejs/server_scripts -g "*.js"`

**Root cause**: KubeJS generates recipes at runtime from JS scripts, unlike vanilla datapacks.

## CONVENTIONS

- 把原配方移除和替代配方放在同一处。拆分有顺序依赖的长回调时，保留单一事件入口，按原顺序传入事件调用分类函数（见 `mods/bakeries/recipes.js`）。多端功能使用对应路径，例如 `mods/tetra/openholo.js`。
- 配方 ID 使用 `createdelight` 命名空间。模组适配按实际 `modid` 归入 `mods/<modid>/`，整合包玩法在各加载域统一使用 `features/<功能名>/`。目录和文件使用小写 `snake_case`，通用脚本使用 `recipes.js`、`tags.js`、`loot.js`、`trades.js`。
- **自定义配方 schema 注册**：非 KJS 内置的配方类型（如 `bakeries:dough_crafting_table`、`casualness_delight:deep_frying`）需在 `startup_scripts/recipe_schemas/{namespace}.js` 中用 `new Schema("modid:type")` 注册，然后按下方解构规范调用 `{namespace}.{type}(...)`；参数顺序与 `simpleKey`/`complexKey` 声明顺序一致，且 key 声明顺序贴近 KJS 内置 schema 惯例：`result`/`output` 在前，`ingredient(s)`/`input` 在后（对照 `CookingRecipeSchema`、`ShapelessRecipeSchema`），调用侧才能写成 `type(result, input, ...)` 与内置风格一致。尽量用配方命名空间调用而非 `e.custom`，仅当配方含特殊 ingredient type（如 `tetra:scroll`）或复杂嵌套 NBT 时才用 `e.custom`。**不要注册 KJS 已有内置 schema 的配方类型**（如 `ae2:inscriber`、`brewinandchewin:fermenting`、`farmersdelight:cooking`、`youkaishomecoming:kettle`），同名注册会覆盖内置 schema 导致上游 mod 配方解析失败。字段类型必须对齐底层 serializer 的 codec（`youkaishomecoming:drying_rack` 为原版 `SimpleCookingSerializer`，`cookingtime` 用 `intNumber`）；非标准 JSON 形状（如 `farmersrespite:brewing` 的 `{fluid,count}`）用 `complexKey`。注册前对照模组 JAR 的 `data/{ns}/recipes/` 样例核对字段名、类型和默认值。
- **配方命名空间解构**：访问 `<event>.recipes.<namespace>` 的 `ServerEvents.recipes` 回调或配方辅助函数，必须在各自函数体顶部（严禁脚本顶层，避免 Rhino 全局污染及热重载失效）使用 `const { create, kubejs, ... } = e.recipes`（或 `event.recipes`）解构实际用到的命名空间并直接调用 `<namespace>.<type>(...)`；勿使用 `let`、别名赋值或未使用的解构字段，保留原配方命名空间语义（如 `minecraft.crafting_shaped` 不改为 `kubejs.shaped`），事件本体方法（`e.remove`/`e.custom`/`e.shaped` 等）与 `dragonsPlus(e)` 不经 `e.recipes` 解构，且禁止全局缓存事件命名空间。
- **职责边界**：KubeJS 是内容配置层，仅新增或调整配方、标签、战利品表、简单物品移除/隐藏及其必要的兼容数据；可实现无状态的轻量交互（如单次鼠标右键效果）和纯客户端展示（如 tooltip、JEI 信息），不要在此实现新的游戏机制。
- **CDC 优先**：自定义方块/物品的行为、机器或菜单、能力与持久化状态、命令、网络包、服务端/客户端联动、实体/方块交互、tick 逻辑、渲染和跨模组运行时兼容，默认在 `CDC-mod-src/` 的 Create Delight Core 中实现。KubeJS 只引用 CDC 提供的稳定数据或 API 来配置内容。
- **例外处理**：若上游限制使运行时逻辑暂时不能迁入 CDC，必须在 KubeJS 文件中说明原因并关联跟踪 issue；不要新增无迁移计划的事件处理器、Java 反射桥接或客户端网络逻辑。
- 优先复用下方配方工具。按 ID 删除配方用 `remove_recipes_id(e, [...])`，禁止直接调用 `e.remove()` 或 `e.removeById()`。
- OEI 合并与移除/隐藏：除用户特别指定外，OEI 合并默认以本包已有物品为目标；箱装/袋装按相同原料和装拆比例选择本包已有包装。移除/隐藏优先级：物品先用 `StartupEvents.modifyCreativeTab(...).remove(...)` 从创造标签移除，不生效才用 `JEIEvents.hideItems(...)`；无物品形态的流体（如 Create `VirtualFluid` 气体：无方块、无桶、无任何 ItemStack）没有创造标签条目，优先加入 `c:hidden_from_recipe_viewers` 流体 tag 隐藏（JEI 官方机制）；运行时动态隐藏才用 `JEIEvents.hideFluids(...)`。使用 OEI 合并后原物品的隐藏（创造标签、JEI event）由 OEI 预期处理，一般无需在 kubejs 手动隐藏。
- 标签改动默认用 server script：物品/流体 tag 的增删写在 `ServerEvents.tags("item"/"fluid", ...)`；**新增或调整群系标签必须使用 `ServerEvents.tags("minecraft:worldgen/biome", ...)`，禁止用 `kubejs/data/` 数据包 JSON 添加 biome tags**；按模组放在 `server_scripts/mods/{modid}/tags.js`。其他标签仅在确需数据包语义（如 `replace: true` 清空上游 tag）时使用 JSON，并在提交说明中说明理由。
- Hot reload: `/kubejs reload server_scripts` (in-game); LDLib 的 `event.success(root)` 会用 `EventExit` 正常结束事件，不要包进宽泛的 `try/catch`；物品 UI 回调会在服务端和客户端分别构建组件，玩家 `persistentData` 只在服务端有权威内容，客户端只读状态用 `player.sendData()` 写入本地镜像；LDLib 1.0.50 从 `.ui` 反序列化 `SelectorWidget` 会替换其构造器子组件却不重绑 final 内部引用，应在代码中用原位置和尺寸重建原生 Selector，服务端再校验实际状态；服务端世界时间读取用 `level.time`，脚本层没有暴露 `ServerLevel#getGameTime()`。
- Registry changes require game restart; `ServerEvents.commandRegistry` callback changes require restarting the integrated/dedicated server because `/kubejs reload server_scripts` does not rebuild the Brigadier command tree；KubeJS 的 `CommandSourceStack.sendSuccess` 直接接收 `Component`，传箭头函数会被 Rhino 转成 `ArrowFunction` 聊天文本；当前 KubeJS/Rhino 不接受箭头函数参数对象解构（如 `forEach(({ item }) => ...)`），应在回调体内读取 `food.item` 等属性以避免 `SyntaxError: invalid object initializer`；重复调用的 `e.modify` 回调不要声明 `const`/`let` 局部变量，否则 Rhino 可能报重声明，改用无局部变量的链式调用。
- KJS `Java.loadClass` facades are per script domain (`CDStartupJavaClasses`, `CDServerJavaClasses`, `CDClientJavaClasses`); startup is not a shared replacement for server/client because each domain has distinct load timing and side safety.
- Business scripts should access facade members directly, e.g. `global.CDServerJavaClasses.$ModularItem`; top-level aliases still share Rhino scope and can redeclare across files.
- Alex's Caves placement is split: magnetic caves are in `data/northstar/dimension/moon.json`, toxic caves are in `data/northstar/dimension/venus.json`, abyssal chasm is in `data/northstar/dimension/europa.json`, forlorn hollows is in `data/createdelight/dimension/lunar_farside.json`; only primordial caves and candy cavity remain independent dimensions, and `../config/alexscaves_biome_generation/*.json` is disabled so do not infer placement from it.

## UNIQUE STYLES

**服务端配方工具** 位于 [server_scripts/util/recipes/](server_scripts/util/recipes/)，在配方回调内传入当前事件。

| 文件 | 用途 |
|---|---|
| `removal.js` | `remove_recipes_id(e, ids)` 按 ID 数组移除。按输入、输出、类型或模组过滤时分别用 `remove_recipes_input`、`_output`、`_type`、`_mod`。 |
| `ingredients.js` | `FluidIngredients(tag, amount, nbt)` 构造流体标签原料，`multi_item(item, count)` 生成多个独立原料槽。 |
| `processing.js` | `package_item` 双向装拆，`blast_and_smelting` 高炉与熔炉，`make_growing_cluster` 晶簇生长。250 mB 玻璃瓶用 `glass_bottle_recipes(e, item, fluid, path)`，路径默认取物品路径。按原顺序显式调用 `.filling(...)` 或 `.emptying(...)`，每向传 `"fluid_first"` 或 `"bottle_first"`。 |
| `food.js` | `cutting(e, input, outputs)` 先移除同输入的砧板配方，再注册 `#forge:tools/knives` 和 `blade_cut` 两种工具条件。`enchanted_golden_food(e, output, input, cost, transitionalItem)` 循环四轮，`cost` 指定每轮的金料、经验量和能量，过渡物默认用原食材。另有 `make_cake`、`add_tavern_barrel_batch`。 |
| `fermenting.js` | `fermenting(e, results, inputs, time, heat)` 注册盆与批量发酵。同名结果依调用顺序编号，计数表与生成函数放在一起。 |
| `centrifugation.js` | `centrifugation(e, vintageId, results, ingredients, processingTime, minimalRPM)` 的第二个参数传完整 Vintage ID，大型离心配方据此派生固定 ID。返回的构建器只对应 Vintage。另见[大型离心机专用配方](server_scripts/machines/mbd2/recipes/centrifugation.js)与[代理事件](server_scripts/machines/mbd2/recipes/proxy_recipes/centrifugation.js)。 |
| [`ae2.js`](server_scripts/util/recipes/ae2.js) | `custom_inscribe(e, result, top, middle, bottom, mode)` 默认 `press`，刻印传 `"inscribe"`，空槽传 `null`。`transform_explosion(e, result, inputs)` 和 `transform_fluid(e, result, fluidTag, inputs)` 支持单件或数组，嵌套数组为单槽任选。三者均可接 `.id(...)`。 |
| `dragons_plus.js` | 用 `dragonsPlus(e).ending(results, inputs)` 或 `.freezing(results, inputs)` 获取当前事件的配方，避免全局缓存。 |
| 其余专用文件 | [`metallurgy.js`](server_scripts/util/recipes/metallurgy.js) 的 `metal_block_to_plates(event, block, plate)` 将金属块锤打、切割成 9 块板。烘焙见 `refurbished_furniture.js`，其余按模组名查找，如 `ratatouille.js`、`brewinandchewin.js`、`jeed.js`。 |

战利品、交易等非配方工具保留在 `server_scripts/util/` 下，如 `loot.js`、`trades.js`。

## COMMANDS

```bash
/kubejs reload server_scripts   # 重载服务端脚本
/reload                         # 重新注册配方并刷新标签、战利品等数据

# KubeJS 脚本格式检查与格式化
npx --yes prettier --config scripts/format/kubejs.prettierrc.json --check "kubejs/{startup_scripts,client_scripts,server_scripts}/**/*.js"
npx --yes prettier --config scripts/format/kubejs.prettierrc.json --write "kubejs/{startup_scripts,client_scripts,server_scripts}/**/*.js"

# KubeJS 静态自动检查与自测
node scripts/test-validate-kubejs.cjs
node scripts/validate-kubejs.cjs
```
