import { IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const javascriptFullJs: IEvaluatorDefinition = {
    id: "javascriptFullDefault",
    name: "JavaScript",
    path: "https://source-academy.github.io/js-slang/FullJSEvaluator.js",
    capabilities: [],
    welcome: `You have chosen the **JavaScript** evaluator, which runs your program on the browser's own JavaScript engine. The SICP JS library is preloaded: all functions of [**JavaScript §4**](https://docs.sourceacademy.org/javascript/javascript_4/) are predeclared. Use \`display\` to show a value: \`console.log\` writes to the browser's developer console. Source Academy's own modules (e.g. Runes) can be imported with \`import\`; their functions answer asynchronously, so write \`await\` before a call, as in \`await show(heart);\`.`
};

export const javascriptFullLanguage: ILanguageDefinition = {
    id: "javascriptFull",
    name: "JavaScript",
    specificationUrl: "https://tc39.es/ecma262/",
    editorConfig: { aceMode: "javascript" },
    evaluators: [
        javascriptFullJs
    ],
    defaultProgram: "// Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

This language is [**JavaScript**](https://developer.mozilla.org/en-US/docs/Web/JavaScript), as the engine of your browser runs it. The book [_Structure and Interpretation of Computer Programs, JavaScript Edition_](https://sourceacademy.org/sicpjs/) uses restricted [JavaScript sublanguages](https://docs.sourceacademy.org/javascript/) (JavaScript §1 to §4), which you can choose instead.`
};
