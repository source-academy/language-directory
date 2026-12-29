import { IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const schemeEvaluator: IEvaluatorDefinition = {
    id: "schemeDefault",
    name: "Default",
    path: "https://source-academy.github.io/scm-slang/scm-slang-evaluator.js",
    capabilities: []
};

export const schemeLanguage: ILanguageDefinition = {
    id: "scheme",
    name: "Scheme",
    textbook: { url: "https://sicp.sourceacademy.org/json_scm/", name: "SICP", route: "/sicp", titleImageUrl: "https://sicp.sourceacademy.org/sicp.png", chapters: ["1", "2", "3", "4", "5"] },
    editorConfig: { aceMode: "scheme" },
    evaluators: [schemeEvaluator],
    defaultFileExtension: "scm",
    defaultProgram: ";; Type your program in here!\n\n",
};

