import { EvaluatorCapability, IEvaluatorDefinition, ILanguageDefinition } from "../../types";
import { javascriptRoomScript } from "./roomScript";

const javascript4Js2js: IEvaluatorDefinition = {
    id: "javascript4Default",
    name: "js2js",
    path: "https://source-academy.github.io/js-slang/SourceEvaluator4.js",
    capabilities: [],
    welcome: `You have chosen the **js2js** evaluator for JavaScript §4, which compiles your program to JavaScript and runs it on the browser's own JavaScript engine.`
};

const javascript4Cse: IEvaluatorDefinition = {
    id: "javascript4Cse",
    name: "CSE machine",
    path: "https://source-academy.github.io/js-slang/SourceCseEvaluator4.js",
    capabilities: [EvaluatorCapability.CSE],
    plugin: "cse-machine",
    welcome: `You have chosen the **CSE machine** evaluator for JavaScript §4, which runs your program step by step so the Control, Stash and Environment can be visualised.`
};

export const javascript4Language: ILanguageDefinition = {
    id: "javascript4",
    legacyIds: ["source4"],
    name: "JavaScript §4",
    specificationUrl: "https://docs.sourceacademy.org/javascript/javascript_4.pdf",
    textbook: { url: "https://sicp.sourceacademy.org/json/", name: "SICP JS", route: "/sicpjs", chatbot: true, titleImageUrl: "https://source-academy.github.io/sicp/sicpjs.png", chapters: ["4", "5"] },
    documentation: { languageUrl: "https://docs.sourceacademy.org/javascript/javascript_4/" },
    editorConfig: { aceMode: "javascript" },
    evaluators: [
        javascript4Js2js,
        javascript4Cse
    ],
    roomScript: javascriptRoomScript,
    defaultProgram: "// Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

The book [_Structure and Interpretation of Computer Programs, JavaScript Edition_](https://sourceacademy.org/sicpjs/) uses restricted [JavaScript sublanguages](https://docs.sourceacademy.org/javascript/). You have chosen **JavaScript §4**, matching SICP JS §4.

In the editor, put the cursor on a name: **Ctrl-B** brings you to its declaration, **Ctrl-M** selects all its occurrences so that you can rename it, and **Ctrl-Shift-H** highlights its scope (on a Mac, use Command instead of Ctrl). [More about these shortcuts](https://docs.sourceacademy.org/javascript/javascript_editor_shortcuts.pdf).`
};
