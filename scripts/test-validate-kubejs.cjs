#!/usr/bin/env node
"use strict"

const assert = require("node:assert/strict")
const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")
const { validateKubejsRoot } = require("./validate-kubejs.cjs")

function withFixture(files, fn) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "validate-kubejs-test-"))
    try {
        for (const [rel, content] of Object.entries(files)) {
            const full = path.join(tmp, rel)
            fs.mkdirSync(path.dirname(full), { recursive: true })
            fs.writeFileSync(full, content, "utf8")
        }
        return fn(validateKubejsRoot(tmp))
    } finally {
        fs.rmSync(tmp, { recursive: true, force: true })
    }
}

const tests = []
function test(name, fn) {
    tests.push({ name, fn })
}

// 1. 语法与 Rhino 兼容性
test("valid scripts pass syntax and rhino checks", () => {
    withFixture(
        {
            "kubejs/server_scripts/00_java_classes.js": "global.CDServerJavaClasses = {}\n",
            "kubejs/server_scripts/mods/demo/recipes.js":
                "ServerEvents.recipes(e => {\n    let list = [{ a: 1 }]\n    list.forEach(item => console.log(item.a))\n})\n"
        },
        res => {
            assert.equal(res.errors.length, 0)
            assert.equal(res.stats.filesScanned, 2)
        }
    )
})

test("syntax error is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/recipes.js": "ServerEvents.recipes(e => { const x = ; })\n"
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "syntax"))
        }
    )
})

test("Rhino arrow parameter object destructuring is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/recipes.js": "let f = ({ item }) => item\n"
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "rhino"))
        }
    )
})

test("object literal argument before arrow callback is allowed", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/recipes.js":
                'ServerEvents.recipes(e => {\n    e.forEachRecipe({ type: "create:filling", output: "minecraft:stick" }, () => {})\n})\n'
        },
        res => {
            assert.equal(res.errors.length, 0)
        }
    )
})

// 2. 路径与命名
test("uppercase filename is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/BadName.js": "let x = 1\n"
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "naming" && e.message.includes("BadName.js")))
        }
    )
})

test("tmp probe file is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/tmp_probe.js": "let x = 1\n"
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "naming" && e.message.includes("tmp_probe.js")))
        }
    )
})

test("unexpected top-level directory is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/unknown_dir/a.js": "let x = 1\n"
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "path" && e.message.includes("unknown_dir")))
        }
    )
})

// 3. 重复顶层全局声明（区分加载域）
test("same top-level declaration across different domains is allowed", () => {
    withFixture(
        {
            "kubejs/startup_scripts/util/tetra.js": "let TetraUtil = {}\n",
            "kubejs/client_scripts/util/tetra.js": "let TetraUtil = {}\n",
            "kubejs/server_scripts/mods/tetra/util.js": "let TetraUtil = {}\n"
        },
        res => {
            assert.equal(res.errors.length, 0)
        }
    )
})

test("duplicate top-level const/function within same domain is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/a/one.js": "const DUP_CONST = 1\nfunction dupFn() {}\n",
            "kubejs/server_scripts/mods/b/two.js": "const DUP_CONST = 2\nfunction dupFn() {}\n"
        },
        res => {
            const dupErrors = res.errors.filter(e => e.rule === "duplicate-global")
            assert.equal(dupErrors.length, 2)
        }
    )
})

// 4. 配方 ID 与移除规范
test("valid recipe ID, explicit override, and if/else branch same ID are allowed", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/recipes.js": [
                "ServerEvents.recipes(e => {",
                '    e.recipes.create.cutting("minecraft:stick", "minecraft:oak_planks").id("createdelight:cutting/apple")',
                '    remove_recipes_id(e, ["createdelight:override/item"])',
                '    e.recipes.create.cutting("minecraft:stick", "minecraft:oak_planks").id("createdelight:override/item")',
                '    e.recipes.create.cutting("minecraft:stick", "minecraft:birch_planks").id("createdelight:override/item")',
                "    if (true) {",
                '        e.recipes.create.cutting("minecraft:stick", "minecraft:spruce_planks").id("createdelight:branch/id")',
                "    } else {",
                '        e.recipes.create.cutting("minecraft:stick", "minecraft:jungle_planks").id("createdelight:branch/id")',
                "    }",
                "})"
            ].join("\n")
        },
        res => {
            assert.equal(res.errors.length, 0)
            assert.equal(res.stats.allowedOverrides, 2)
        }
    )
})

test("invalid recipe ID format is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/recipes.js":
                'ServerEvents.recipes(e => {\n    e.shaped("minecraft:stick", ["A"], { A: "minecraft:oak_planks" }).id("Createdelight:Bad ID")\n})\n'
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "recipe-id-format"))
        }
    )
})

test("unconditional duplicate static recipe ID is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/a/recipes.js":
                'ServerEvents.recipes(e => {\n    e.shaped("minecraft:stick", ["A"], { A: "minecraft:oak_planks" }).id("createdelight:dup/id")\n})\n',
            "kubejs/server_scripts/mods/b/recipes.js":
                'ServerEvents.recipes(e => {\n    e.shaped("minecraft:stick", ["A"], { A: "minecraft:birch_planks" }).id("createdelight:dup/id")\n})\n'
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "duplicate-recipe-id"))
        }
    )
})

test("direct removeById call is rejected", () => {
    withFixture(
        {
            "kubejs/server_scripts/mods/demo/recipes.js":
                'ServerEvents.recipes(e => {\n    e.removeById("minecraft:stick")\n})\n'
        },
        res => {
            assert.ok(res.errors.some(e => e.rule === "recipe-removal"))
        }
    )
})

let passed = 0
for (const t of tests) {
    t.fn()
    passed++
    console.log(`  PASS: ${t.name}`)
}
console.log(`ALL ${passed}/${tests.length} validate-kubejs tests passed`)
