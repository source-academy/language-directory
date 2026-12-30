import { EvaluatorCapability, IEvaluatorDefinition, ILanguageDefinition } from "../../types";
import { javascriptRoomScript } from "./roomScript";

const javascript1Js2js: IEvaluatorDefinition = {
    id: "javascript1Default",
    name: "js2js",
    path: "https://source-academy.github.io/js-slang/SourceEvaluator1.js",
    capabilities: [],
    welcome: `You have chosen the **js2js** evaluator for JavaScript §1, which compiles your program to JavaScript and runs it on the browser's own JavaScript engine.`
};

const javascript1Stepper: IEvaluatorDefinition = {
    id: "javascript1Stepper",
    name: "Stepper",
    path: "https://source-academy.github.io/js-slang/SourceStepperEvaluator1.js",
    capabilities: [EvaluatorCapability.STEPPER],
    plugin: "stepper",
};

export const javascript1Language: ILanguageDefinition = {
    id: "javascript1",
    legacyIds: ["source1"],
    name: "JavaScript §1",
    specificationUrl: "https://docs.sourceacademy.org/javascript/javascript_1.pdf",
    textbook: { url: "https://sicp.sourceacademy.org/json/", name: "SICP JS", route: "/sicpjs", chatbot: true, titleImageUrl: "https://source-academy.github.io/sicp/sicpjs.png", chapters: ["1"] },
    documentation: { languageUrl: "https://docs.sourceacademy.org/javascript/javascript_1/" },
    editorConfig: { aceMode: "javascript" },
    evaluators: [
        javascript1Js2js,
        javascript1Stepper
    ],
    roomScript: javascriptRoomScript,
    defaultProgram: "// Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

The book [_Structure and Interpretation of Computer Programs, JavaScript Edition_](https://sourceacademy.org/sicpjs/) uses restricted [JavaScript sublanguages](https://docs.sourceacademy.org/javascript/). You have chosen **JavaScript §1**, matching SICP JS §1.

In the editor, put the cursor on a name: **Ctrl-B** brings you to its declaration, **Ctrl-M** selects all its occurrences so that you can rename it, and **Ctrl-Shift-H** highlights its scope (on a Mac, use Command instead of Ctrl). [More about these shortcuts](https://docs.sourceacademy.org/javascript/javascript_editor_shortcuts.pdf).`
};
