import { EvaluatorCapability, IEvaluatorDefinition, ILanguageDefinition } from "../../types";
import { javascriptRoomScript } from "./roomScript";

const javascript2Js2js: IEvaluatorDefinition = {
    id: "javascript2Default",
    name: "js2js",
    path: "https://source-academy.github.io/js-slang/SourceEvaluator2.js",
    capabilities: [],
    welcome: `You have chosen the **js2js** evaluator for JavaScript §2, which compiles your program to JavaScript and runs it on the browser's own JavaScript engine.`
};

const javascript2Stepper: IEvaluatorDefinition = {
    id: "javascript2Stepper",
    name: "Stepper",
    path: "https://source-academy.github.io/js-slang/SourceStepperEvaluator2.js",
    capabilities: [EvaluatorCapability.STEPPER],
    plugin: "stepper",
};

export const javascript2Language: ILanguageDefinition = {
    id: "javascript2",
    legacyIds: ["source2"],
    name: "JavaScript §2",
    specificationUrl: "https://docs.sourceacademy.org/javascript/javascript_2.pdf",
    textbook: { url: "https://sicp.sourceacademy.org/json/", name: "SICP JS", route: "/sicpjs", chatbot: true, titleImageUrl: "https://source-academy.github.io/sicp/sicpjs.png", chapters: ["2"] },
    documentation: { languageUrl: "https://docs.sourceacademy.org/javascript/javascript_2/" },
    editorConfig: { aceMode: "javascript" },
    evaluators: [
        javascript2Js2js,
        javascript2Stepper
    ],
    roomScript: javascriptRoomScript,
    defaultProgram: "// Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

The book [_Structure and Interpretation of Computer Programs, JavaScript Edition_](https://sourceacademy.org/sicpjs/) uses restricted [JavaScript sublanguages](https://docs.sourceacademy.org/javascript/). You have chosen **JavaScript §2**, matching SICP JS §2.

In the editor, put the cursor on a name: **Ctrl-B** brings you to its declaration, **Ctrl-M** selects all its occurrences so that you can rename it, and **Ctrl-Shift-H** highlights its scope (on a Mac, use Command instead of Ctrl). [More about these shortcuts](https://docs.sourceacademy.org/javascript/javascript_editor_shortcuts.pdf).`
};
