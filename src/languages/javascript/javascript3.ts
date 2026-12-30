import { EvaluatorCapability, IEvaluatorDefinition, ILanguageDefinition } from "../../types";
import { javascriptRoomScript } from "./roomScript";

const javascript3Js2js: IEvaluatorDefinition = {
    id: "javascript3Default",
    name: "js2js",
    path: "https://source-academy.github.io/js-slang/SourceEvaluator3.js",
    capabilities: [],
    welcome: `You have chosen the **js2js** evaluator for JavaScript §3, which compiles your program to JavaScript and runs it on the browser's own JavaScript engine.`
};

const javascript3Cse: IEvaluatorDefinition = {
    id: "javascript3Cse",
    name: "CSE machine",
    path: "https://source-academy.github.io/js-slang/SourceCseEvaluator3.js",
    capabilities: [EvaluatorCapability.CSE],
    plugin: "cse-machine",
    welcome: `You have chosen the **CSE machine** evaluator for JavaScript §3, which runs your program step by step so the Control, Stash and Environment can be visualised.`
};

export const javascript3Language: ILanguageDefinition = {
    id: "javascript3",
    legacyIds: ["source3"],
    name: "JavaScript §3",
    specificationUrl: "https://docs.sourceacademy.org/javascript/javascript_3.pdf",
    textbook: { url: "https://sicp.sourceacademy.org/json/", name: "SICP JS", route: "/sicpjs", chatbot: true, titleImageUrl: "https://source-academy.github.io/sicp/sicpjs.png", chapters: ["3"] },
    documentation: { languageUrl: "https://docs.sourceacademy.org/javascript/javascript_3/" },
    editorConfig: { aceMode: "javascript" },
    evaluators: [
        javascript3Js2js,
        javascript3Cse
    ],
    roomScript: javascriptRoomScript,
    defaultProgram: "// Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

The book [_Structure and Interpretation of Computer Programs, JavaScript Edition_](https://sourceacademy.org/sicpjs/) uses restricted [JavaScript sublanguages](https://docs.sourceacademy.org/javascript/). You have chosen **JavaScript §3**, matching SICP JS §3.

In the editor, put the cursor on a name: **Ctrl-B** brings you to its declaration, **Ctrl-M** selects all its occurrences so that you can rename it, and **Ctrl-Shift-H** highlights its scope (on a Mac, use Command instead of Ctrl). [More about these shortcuts](https://docs.sourceacademy.org/javascript/javascript_editor_shortcuts.pdf).`
};
