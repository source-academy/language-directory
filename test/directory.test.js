// Checks the built directory (run `yarn build` first). The languages name plugins by id, and the
// plugins are in the same package, so this is the one place where the two are checked together.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { languages } from "../dist/languages.js";
import { plugins } from "../dist/plugins.js";
import { findLanguage } from "../dist/util.js";

const dist = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const duplicates = ids => ids.filter((id, i) => ids.indexOf(id) !== i);
const evaluators = languages.flatMap(language => language.evaluators.map(evaluator => ({ language, evaluator })));

describe("the plugins that the languages name", () => {
    test("every evaluator that names a plugin names one that is in the plugins", () => {
        const known = new Set(plugins.map(plugin => plugin.id));
        const missing = evaluators
            .filter(({ evaluator }) => evaluator.plugin !== undefined && !known.has(evaluator.plugin))
            .map(({ language, evaluator }) => `${language.id}/${evaluator.id} names "${evaluator.plugin}"`);
        assert.deepEqual(missing, []);
    });

    test("some evaluators do name a plugin (so that the check above is not vacuous)", () => {
        assert.ok(evaluators.some(({ evaluator }) => evaluator.plugin !== undefined));
    });
});

describe("the identifiers", () => {
    test("plugin ids are unique", () => {
        assert.deepEqual(duplicates(plugins.map(plugin => plugin.id)), []);
    });

    test("tab ids are unique", () => {
        assert.deepEqual(duplicates(plugins.flatMap(plugin => (plugin.tab ? [plugin.tab.id] : []))), []);
    });

    test("language ids are unique", () => {
        assert.deepEqual(duplicates(languages.map(language => language.id)), []);
    });

    test("a legacy language id is not the id of any language, and belongs to one language", () => {
        const ids = new Set(languages.map(language => language.id));
        const legacy = languages.flatMap(language => language.legacyIds ?? []);
        assert.deepEqual(legacy.filter(id => ids.has(id)), []);
        assert.deepEqual(duplicates(legacy), []);
    });

    test("evaluator ids are unique within a language", () => {
        for (const language of languages) {
            assert.deepEqual(duplicates(language.evaluators.map(evaluator => evaluator.id)), [], language.id);
        }
    });
});

describe("the specifications", () => {
    test("every language links its specification", () => {
        const missing = languages.filter(language => !language.specificationUrl?.startsWith("https://")).map(language => language.id);
        assert.deepEqual(missing, []);
    });
});

describe("the published files", () => {
    test("directory.json is the languages", () => {
        assert.deepEqual(JSON.parse(readFileSync(resolve(dist, "directory.json"), "utf8")), JSON.parse(JSON.stringify(languages)));
    });

    test("plugins.json is the plugins", () => {
        assert.deepEqual(JSON.parse(readFileSync(resolve(dist, "plugins.json"), "utf8")), JSON.parse(JSON.stringify(plugins)));
    });
});

describe("the entry points", () => {
    // Everything that dist/<entry> loads, following the static imports between the built files.
    function reachable(entry, seen = new Set()) {
        if (seen.has(entry)) return seen;
        seen.add(entry);
        const source = readFileSync(resolve(dist, entry), "utf8");
        for (const [, specifier] of source.matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)) {
            reachable(specifier, seen);
        }
        return seen;
    }
    const text = entry => [...reachable(entry)].map(file => readFileSync(resolve(dist, file), "utf8")).join("\n");

    test("plugins.js does not load any language data", () => {
        const body = text("plugins.js");
        const leaked = evaluators.filter(({ evaluator }) => body.includes(evaluator.path)).map(({ evaluator }) => evaluator.path);
        assert.deepEqual(leaked, []);
        assert.ok(text("languages.js").includes(evaluators[0].evaluator.path), "languages.js has the language data");
    });

    test("languages.js does not load any plugin data", () => {
        const body = text("languages.js");
        const leaked = plugins.flatMap(plugin => Object.values(plugin.resolutions)).filter(url => body.includes(url));
        assert.deepEqual(leaked, []);
    });
});

describe("the legacy language ids", () => {
    test("the ids of the languages that were called source resolve to the javascript languages", () => {
        for (const chapter of [1, 2, 3, 4]) {
            assert.equal(findLanguage(languages, `source${chapter}`)?.id, `javascript${chapter}`);
            assert.equal(findLanguage(languages, `javascript${chapter}`)?.id, `javascript${chapter}`);
        }
    });

    test("an unknown id resolves to nothing", () => {
        assert.equal(findLanguage(languages, "source5"), undefined);
    });
});

describe("the room scripts", () => {
    const roomLanguages = languages.filter(language => language.roomScript !== undefined);

    test("some languages do have room scripts (so that the checks below are not vacuous)", () => {
        assert.ok(roomLanguages.length > 0);
    });

    test("the first evaluator of a language with room scripts is a plain one, as the room runs in it", () => {
        for (const { id, evaluators } of roomLanguages) {
            assert.deepEqual(evaluators[0].capabilities, [], id);
            assert.equal(evaluators[0].plugin, undefined, id);
        }
    });

    test("the registration names the function, and the prologue is one line", () => {
        for (const { id, roomScript } of roomLanguages) {
            assert.ok(roomScript.registration.includes("{name}"), id);
            assert.ok(!roomScript.prologue.includes("\n"), id);
        }
    });

    // What the frontend does: blank what is not code, keeping the line breaks, keep the top-level
    // segments, and match the patterns against each segment.
    const topLevelSegments = (code, nesting) => {
        if (nesting === "indentation") {
            return code.split("\n").flatMap(line => (/^\s/.test(line) ? [] : line.split(";").map((part, i) => (i === 0 ? part : part.trimStart()))));
        }
        let depth = 0;
        let top = "";
        for (const char of code) {
            if (char === "{") {
                depth += 1;
            } else if (char === "}") {
                depth = Math.max(0, depth - 1);
                if (depth === 0) {
                    top += ";";
                }
            } else if (depth === 0) {
                top += char;
            }
        }
        return top.split(/[;\n]/);
    };
    const declaredNames = ({ nonCode, nesting, declarations }, program) => {
        const blanked = program.replace(new RegExp(nonCode.join("|"), "g"), match => match.replace(/[^\n]/g, " "));
        const patterns = declarations.map(pattern => new RegExp(pattern));
        return topLevelSegments(blanked, nesting).flatMap(segment =>
            patterns.map(pattern => segment.match(pattern)?.[1]).filter(name => name !== undefined),
        );
    };
    const roomScriptOf = id => languages.find(language => language.id === id).roomScript;

    test("the patterns find the functions of the default program", () => {
        for (const { id, roomScript } of roomLanguages) {
            const found = declaredNames(roomScript, roomScript.defaultProgram);
            assert.deepEqual(["preload", "create", "update"].filter(name => !found.includes(name)), [], id);
        }
    });

    test("a function that is commented out is not found", () => {
        assert.deepEqual(
            declaredNames(roomScriptOf("javascript1"), "/*\nfunction update() {}\n*/\n// function create() {}\nfunction preload() {}\n"),
            ["preload"],
        );
        assert.deepEqual(
            declaredNames(roomScriptOf("python1"), '"""\ndef update():\n    pass\n"""\n# def create():\nprint(1)\ndef preload():\n    pass\n'),
            ["preload"],
        );
    });

    test("a comment mark inside a string does not hide the code after it", () => {
        assert.deepEqual(
            declaredNames(roomScriptOf("javascript1"), 'const open = "/*";\nfunction create() {}\nconst close = "*/";\n'),
            ["open", "create", "close"],
        );
        assert.deepEqual(
            declaredNames(roomScriptOf("python1"), `x = "'''"\ndef create():\n    pass\ny = "'''"\n`),
            ["x", "create", "y"],
        );
    });

    test("JavaScript finds a top-level function whatever the whitespace, and not a nested one", () => {
        const js = roomScriptOf("javascript1");
        assert.deepEqual(declaredNames(js, "  function create() {}\n"), ["create"]);
        assert.deepEqual(declaredNames(js, "/* set up the room */ function create() {}\n"), ["create"]);
        assert.deepEqual(declaredNames(js, "function helper() {\n  function update() {}\n}\nfunction create() {}\n"), ["helper", "create"]);
    });

    test("declarations that share a line are all found", () => {
        const js = roomScriptOf("javascript1");
        assert.deepEqual(declaredNames(js, "function other() {\n} function create() {}\n"), ["other", "create"]);
        assert.deepEqual(declaredNames(js, "function preload() {} function create() { /* draw */ }\n"), ["preload", "create"]);
        assert.deepEqual(declaredNames(js, "const x = 1; function create() {}\n"), ["x", "create"]);
        assert.deepEqual(declaredNames(roomScriptOf("python1"), "x = 1; create = 2\n"), ["x", "create"]);
    });

    test("Python finds a function in the first column only", () => {
        assert.deepEqual(declaredNames(roomScriptOf("python1"), "def create():\n    def update():\n        pass\n"), ["create"]);
    });
});
