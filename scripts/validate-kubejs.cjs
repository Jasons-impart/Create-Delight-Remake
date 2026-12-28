#!/usr/bin/env node
"use strict"

const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")

const DOMAIN_TOP_DIRS = {
    startup_scripts: new Set([
        "creative_tabs",
        "effects",
        "events",
        "features",
        "modifiers",
        "mods",
        "recipe_schemas",
        "registry",
        "state",
        "util"
    ]),
    client_scripts: new Set([
        "features",
        "input",
        "jei",
        "mods",
        "network",
        "ponder",
        "render",
        "tooltips",
        "util"
    ]),
    server_scripts: new Set(["common", "debug", "features", "machines", "mods", "util"])
}

const ALLOWED_ROOT_FILES = new Set(["00_java_classes.js"])
const SNAKE_DIR_RE = /^[a-z0-9_]+$/
const SNAKE_FILE_RE = /^[a-z0-9_]+\.js$/
const RECIPE_ID_RE = /^(?:[a-z0-9_.-]+:)?[a-z0-9_./-]+$/
const RHINO_ARROW_DESTRUCT_RE = /\(\s*(?:[A-Za-z_$][\w$]*\s*,\s*)*\{[^{}()]*\}(?:\s*,\s*[A-Za-z_$][\w$]*(?:\s*=\s*[^,()]+)?)?\s*\)\s*=>/g

function walkJsFiles(dir) {
    const out = []
    if (!fs.existsSync(dir)) return out
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
            out.push(...walkJsFiles(full))
        } else if (entry.isFile() && entry.name.endsWith(".js")) {
            out.push(full)
        }
    }
    return out.sort()
}

function lineNumberAt(source, index) {
    let line = 1
    for (let i = 0; i < index; i++) {
        if (source.charCodeAt(i) === 10) line++
    }
    return line
}

/**
 * 轻量词法扫描：
 * - 返回剥离注释和字符串内容后的代码（保留换行以维持行号）
 * - 同时提取顶层（braceDepth === 0）的 const/let/var/function 声明
 * - 提取所有字符串字面量及其源码位置，供后续 .id("...") / remove 检查复用
 */
function scanSource(source) {
    const len = source.length
    const strippedChars = []
    const topDecls = []
    const braceStack = [] // 追踪是否处于模板表达式内: 'brace' | 'template'
    let i = 0
    let depth = 0
    let parenDepth = 0
    let prevSigChar = ""
    let prevWord = ""
    let lineStart = true
    let inTopDecl = false
    let waitingTopName = false
    let expectMoreDecl = false
    let templateDepth = 0

    const REGEX_PREV_WORDS = new Set([
        "return",
        "throw",
        "case",
        "delete",
        "void",
        "typeof",
        "in",
        "of",
        "instanceof",
        "new",
        "else",
        "do",
        "yield",
        "await"
    ])

    function pushBlank(ch) {
        strippedChars.push(ch === "\n" ? "\n" : " ")
    }

    function pushCode(ch) {
        strippedChars.push(ch)
        if (ch !== " " && ch !== "\t" && ch !== "\r" && ch !== "\n") {
            prevSigChar = ch
            lineStart = false
        } else if (ch === "\n") {
            lineStart = true
        }
    }

    function canStartRegex() {
        if (prevSigChar === "") return true
        if ("([{:;,=!?&|+-*%^~".includes(prevSigChar)) return true
        if (REGEX_PREV_WORDS.has(prevWord)) return true
        return false
    }

    function isIdentStart(c) {
        return /[A-Za-z_$]/.test(c)
    }

    function isIdentPart(c) {
        return /[A-Za-z0-9_$]/.test(c)
    }

    function readString(quote) {
        pushCode(" ")
        i++
        while (i < len) {
            const c = source[i]
            if (c === "\\") {
                pushBlank(c)
                i++
                if (i < len) {
                    pushBlank(source[i])
                    i++
                }
                continue
            }
            if (c === quote) {
                pushBlank(c)
                i++
                prevSigChar = '"'
                prevWord = ""
                return
            }
            pushBlank(c)
            i++
        }
    }

    function readRegex() {
        pushCode(" ")
        i++
        let inClass = false
        while (i < len) {
            const c = source[i]
            if (c === "\\") {
                pushBlank(c)
                i++
                if (i < len) {
                    pushBlank(source[i])
                    i++
                }
                continue
            }
            if (c === "[") inClass = true
            else if (c === "]") inClass = false
            else if (c === "/" && !inClass) {
                pushBlank(c)
                i++
                while (i < len && /[a-z]/i.test(source[i])) {
                    pushBlank(source[i])
                    i++
                }
                prevSigChar = ")"
                prevWord = ""
                return
            }
            pushBlank(c)
            i++
        }
    }

    function readTemplateChunk() {
        while (i < len) {
            const c = source[i]
            if (c === "\\") {
                pushBlank(c)
                i++
                if (i < len) {
                    pushBlank(source[i])
                    i++
                }
                continue
            }
            if (c === "`") {
                pushBlank(c)
                i++
                templateDepth--
                prevSigChar = '"'
                prevWord = ""
                return
            }
            if (c === "$" && source[i + 1] === "{") {
                pushBlank("$")
                pushBlank("{")
                i += 2
                braceStack.push("template")
                depth++
                prevSigChar = "{"
                prevWord = ""
                return
            }
            pushBlank(c)
            i++
        }
    }

    while (i < len) {
        const c = source[i]
        const next = source[i + 1]

        // 单行注释
        if (c === "/" && next === "/") {
            while (i < len && source[i] !== "\n") {
                pushBlank(source[i])
                i++
            }
            continue
        }
        // 多行注释
        if (c === "/" && next === "*") {
            pushBlank(c)
            pushBlank(next)
            i += 2
            while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
                pushBlank(source[i])
                i++
            }
            if (i < len) {
                pushBlank(source[i])
                pushBlank(source[i + 1])
                i += 2
            }
            continue
        }
        // 字符串
        if (c === "'" || c === '"') {
            readString(c)
            continue
        }
        // 模板字符串
        if (c === "`") {
            pushBlank(c)
            i++
            templateDepth++
            prevSigChar = '"'
            prevWord = ""
            readTemplateChunk()
            continue
        }
        // 正则字面量
        if (c === "/" && canStartRegex()) {
            readRegex()
            continue
        }

        // 标识符
        if (isIdentStart(c)) {
            const start = i
            while (i < len && isIdentPart(source[i])) {
                pushCode(source[i])
                i++
            }
            const word = source.slice(start, i)
            if (depth === 0 && parenDepth === 0) {
                if (waitingTopName && word !== "from" && word !== "async") {
                    if (prevSigChar !== "." && word !== "get" && word !== "set") {
                        topDecls.push({ name: word, kind: inTopDecl, line: lineNumberAt(source, start) })
                        waitingTopName = false
                        inTopDecl = false
                    }
                } else if (
                    (word === "const" || word === "let" || word === "var" || word === "function") &&
                    prevSigChar !== "." &&
                    prevWord !== "export"
                ) {
                    inTopDecl = word
                    waitingTopName = true
                    expectMoreDecl = false
                } else if (word === "async" && source.slice(i).match(/^\s+function\b/)) {
                    // 交由下一个 function 识别
                }
            }
            prevWord = word
            continue
        }

        if (c === "(") {
            parenDepth++
            waitingTopName = false
            inTopDecl = false
            pushCode(c)
            i++
            prevWord = ""
            continue
        }
        if (c === ")") {
            if (parenDepth > 0) parenDepth--
            pushCode(c)
            i++
            prevWord = ""
            continue
        }

        if (c === "{") {
            braceStack.push("brace")
            depth++
            waitingTopName = false
            inTopDecl = false
            pushCode(c)
            i++
            prevWord = ""
            continue
        }
        if (c === "}") {
            const kind = braceStack.pop()
            if (depth > 0) depth--
            pushCode(c)
            i++
            prevWord = ""
            if (kind === "template") {
                readTemplateChunk()
            }
            continue
        }
        if (c === ";" || c === "\n") {
            if (c === ";") {
                waitingTopName = false
                inTopDecl = false
                expectMoreDecl = false
            }
            pushCode(c)
            i++
            if (c === ";") prevWord = ""
            continue
        }

        if (c === "," && depth === 0 && expectMoreDecl) {
            waitingTopName = true
        }
        if (c === "=" && depth === 0) {
            waitingTopName = false
            inTopDecl = false
        }

        pushCode(c)
        i++
        if (!/\s/.test(c)) {
            prevWord = ""
        }
    }

    return {
        stripped: strippedChars.join(""),
        topDecls
    }
}

/**
 * 提取文件中的静态字面量配方 ID：
 * - 仅识别处于 ServerEvents.recipes(...) 回调范围或带 ":" 的配方 .id("...") 调用
 * - 排除明显属于 UI/widget 的无冒号 .id("...") 调用
 */
function extractRecipeIds(source, stripped) {
    const ids = []
    const removedIds = new Set()

    // 采集 remove_recipes_id(...) 与 .remove({ id: ... }) 中的静态字符串
    const removeBlockRe = /\bremove_recipes_id\s*\([^)]*\[([\s\S]*?)\]\s*\)/g
    let rmMatch
    while ((rmMatch = removeBlockRe.exec(source)) !== null) {
        const strRe = /["']([^"']+)["']/g
        let s
        while ((s = strRe.exec(rmMatch[1])) !== null) {
            removedIds.add(s[1])
        }
    }
    const removeObjRe = /\.remove\s*\(\s*\{\s*id\s*:\s*["']([^"']+)["']/g
    while ((rmMatch = removeObjRe.exec(source)) !== null) {
        removedIds.add(rmMatch[1])
    }

    // 检查是否处于 ServerEvents.recipes 文件/回调内，或调用了 .id("ns:path")
    const hasRecipeEvent = /\bServerEvents\.recipes\s*\(/.test(stripped)
    const idCallRe = /\.id\s*\(\s*(["'])([^"'\r\n]+)\1\s*\)/g
    let m
    while ((m = idCallRe.exec(source)) !== null) {
        const idx = m.index
        // 确认不是注释或字符串里的 ".id("
        const strippedPrefix = stripped.slice(idx, idx + 3)
        if (strippedPrefix !== ".id") continue

        const value = m[2]
        const isNamespaced = value.includes(":")
        // 忽略明显是模板占位符或非配方 widget ID
        if (value.includes("${")) continue
        if (!hasRecipeEvent && !isNamespaced) continue
        // 在 ServerEvents.recipes 文件内，若无冒号仍需检查是否非法配方 ID
        const line = lineNumberAt(source, idx)
        ids.push({ id: value, line, index: idx })
    }

    return { ids, removedIds }
}

/**
 * 粗略检测同一文件内两个同名 .id(...) 是否分别位于同一 if/else 互斥分支。
 */
function areInIfElseBranches(stripped, idxA, idxB) {
    const between = stripped.slice(idxA, idxB)
    return /\belse\b/.test(between)
}

function validateKubejsRoot(rootDir) {
    const errors = []
    const stats = {
        filesScanned: 0,
        byDomain: {
            startup_scripts: 0,
            client_scripts: 0,
            server_scripts: 0
        },
        staticRecipeIds: 0,
        allowedOverrides: 0
    }

    const kubejsDir = path.join(rootDir, "kubejs")

    for (const domain of Object.keys(DOMAIN_TOP_DIRS)) {
        const domainDir = path.join(kubejsDir, domain)
        const files = walkJsFiles(domainDir)
        const declMap = new Map() // name -> [{ file, line, kind }]
        const recipeIdMap = new Map() // id -> [{ file, line, index, stripped, removedIds }]

        for (const fullPath of files) {
            stats.filesScanned++
            stats.byDomain[domain]++
            const relFromRoot = path.relative(rootDir, fullPath).replace(/\\/g, "/")
            const relFromDomain = path.relative(domainDir, fullPath).replace(/\\/g, "/")
            const parts = relFromDomain.split("/")
            const fileName = parts[parts.length - 1]
            const source = fs.readFileSync(fullPath, "utf8")

            // 1. 路径与命名检查
            if (parts.length === 1) {
                if (!ALLOWED_ROOT_FILES.has(fileName)) {
                    errors.push({
                        rule: "path",
                        file: relFromRoot,
                        line: 1,
                        message: `Unexpected root file in ${domain}: ${fileName}`
                    })
                }
            } else {
                const topDir = parts[0]
                if (!DOMAIN_TOP_DIRS[domain].has(topDir)) {
                    errors.push({
                        rule: "path",
                        file: relFromRoot,
                        line: 1,
                        message: `Unexpected top-level directory in ${domain}: ${topDir}/`
                    })
                }
                for (const dirSeg of parts.slice(0, -1)) {
                    if (!SNAKE_DIR_RE.test(dirSeg)) {
                        errors.push({
                            rule: "naming",
                            file: relFromRoot,
                            line: 1,
                            message: `Directory segment is not lowercase snake_case: ${dirSeg}`
                        })
                    }
                }
                if (!SNAKE_FILE_RE.test(fileName)) {
                    errors.push({
                        rule: "naming",
                        file: relFromRoot,
                        line: 1,
                        message: `Filename is not lowercase snake_case: ${fileName}`
                    })
                }
            }
            if (/^tmp_/i.test(fileName)) {
                errors.push({
                    rule: "naming",
                    file: relFromRoot,
                    line: 1,
                    message: `Temporary probe file should not remain in repo: ${fileName}`
                })
            }

            // 2. 语法校验
            try {
                new vm.Script(source, { filename: relFromRoot })
            } catch (err) {
                errors.push({
                    rule: "syntax",
                    file: relFromRoot,
                    line: 1,
                    message: `Syntax error: ${err.message}`
                })
                continue
            }

            const { stripped, topDecls } = scanSource(source)

            // Rhino 不支持箭头函数参数对象解构
            let arrowMatch
            RHINO_ARROW_DESTRUCT_RE.lastIndex = 0
            while ((arrowMatch = RHINO_ARROW_DESTRUCT_RE.exec(stripped)) !== null) {
                errors.push({
                    rule: "rhino",
                    file: relFromRoot,
                    line: lineNumberAt(stripped, arrowMatch.index),
                    message: "Arrow function parameter object destructuring is unsupported in Rhino"
                })
            }

            // 3. 记录顶层声明（按加载域隔离）
            for (const decl of topDecls) {
                if (!declMap.has(decl.name)) declMap.set(decl.name, [])
                declMap.get(decl.name).push({ file: relFromRoot, line: decl.line, kind: decl.kind })
            }

            // 4. 服务端配方 ID 与移除规范
            if (domain === "server_scripts") {
                const removeByIdRe = /\.removeById\s*\(/g
                let rbm
                while ((rbm = removeByIdRe.exec(stripped)) !== null) {
                    errors.push({
                        rule: "recipe-removal",
                        file: relFromRoot,
                        line: lineNumberAt(stripped, rbm.index),
                        message: "Avoid calling .removeById(); use remove_recipes_id(e, [...]) instead"
                    })
                }

                const { ids, removedIds } = extractRecipeIds(source, stripped)
                for (const rec of ids) {
                    stats.staticRecipeIds++
                    if (!RECIPE_ID_RE.test(rec.id)) {
                        errors.push({
                            rule: "recipe-id-format",
                            file: relFromRoot,
                            line: rec.line,
                            message: `Invalid recipe ID format: "${rec.id}"`
                        })
                        continue
                    }
                    if (!recipeIdMap.has(rec.id)) recipeIdMap.set(rec.id, [])
                    recipeIdMap.get(rec.id).push({
                        file: relFromRoot,
                        line: rec.line,
                        index: rec.index,
                        stripped,
                        removedIds
                    })
                }
            }
        }

        // 检查同域跨文件重复顶层声明
        for (const [name, list] of declMap.entries()) {
            const uniqueFiles = new Set(list.map(item => item.file))
            if (uniqueFiles.size > 1) {
                const detail = list.map(item => `${item.file}:${item.line} (${item.kind})`).join(", ")
                errors.push({
                    rule: "duplicate-global",
                    file: list[0].file,
                    line: list[0].line,
                    message: `Duplicate top-level declaration "${name}" in ${domain}: ${detail}`
                })
            }
        }

        // 检查重复静态配方 ID
        for (const [id, list] of recipeIdMap.entries()) {
            if (list.length <= 1) continue
            const hasExplicitRemove = list.some(item => item.removedIds.has(id))
            const allSameFileIfElse =
                list.every(item => item.file === list[0].file) &&
                list.every((item, idx) => idx === 0 || areInIfElseBranches(item.stripped, list[idx - 1].index, item.index))

            if (hasExplicitRemove || allSameFileIfElse) {
                stats.allowedOverrides++
                continue
            }

            const detail = list.map(item => `${item.file}:${item.line}`).join(", ")
            errors.push({
                rule: "duplicate-recipe-id",
                file: list[0].file,
                line: list[0].line,
                message: `Duplicate static recipe ID "${id}": ${detail}`
            })
        }
    }

    return { errors, stats }
}

if (require.main === module) {
    let rootDir = process.cwd()
    const rootArgIdx = process.argv.indexOf("--root")
    if (rootArgIdx !== -1 && process.argv[rootArgIdx + 1]) {
        rootDir = path.resolve(process.argv[rootArgIdx + 1])
    }

    const { errors, stats } = validateKubejsRoot(rootDir)
    console.log(
        `Scanned ${stats.filesScanned} KubeJS scripts ` +
            `(startup=${stats.byDomain.startup_scripts}, client=${stats.byDomain.client_scripts}, server=${stats.byDomain.server_scripts}), ` +
            `staticRecipeIds=${stats.staticRecipeIds}, allowedOverrides=${stats.allowedOverrides}, errors=${errors.length}`
    )
    if (errors.length > 0) {
        for (const err of errors) {
            console.error(`[${err.rule}] ${err.file}:${err.line} - ${err.message}`)
        }
        process.exit(1)
    }
    console.log("PASS: KubeJS validation succeeded")
}

module.exports = {
    validateKubejsRoot
}
