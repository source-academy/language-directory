import { IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const evaluator = (id: string, file: string): IEvaluatorDefinition => ({
    id,
    name: "Default",
    path: `https://source-academy.github.io/scm-slang/${file}.js`,
    capabilities: [],
});

// Scheme §1 to §4 are the languages of the chapters of SICP; §4 is also that of chapter 5
const chapterLanguage = (chapter: number, chapters: string[]): ILanguageDefinition => ({
    id: `scheme${chapter}`,
    name: `Scheme §${chapter}`,
    textbook: { url: "https://sicp.sourceacademy.org/json_scm/", name: "SICP", route: "/sicp", titleImageUrl: "https://sicp.sourceacademy.org/sicp.png", chapters },
    editorConfig: { aceMode: "scheme" },
    evaluators: [evaluator(`scheme${chapter}Default`, `scm-slang-evaluator-${chapter}`)],
    defaultFileExtension: "scm",
    defaultProgram: ";; Type your program in here!\n\n",
});

const schemeFullLanguage: ILanguageDefinition = {
    id: "scheme",
    name: "Scheme",
    editorConfig: { aceMode: "scheme" },
    evaluators: [evaluator("schemeDefault", "scm-slang-evaluator")],
    defaultFileExtension: "scm",
    defaultProgram: ";; Type your program in here!\n\n",
};

export const schemeLanguage: ILanguageDefinition[] = [
    chapterLanguage(1, ["1"]),
    chapterLanguage(2, ["2"]),
    chapterLanguage(3, ["3"]),
    chapterLanguage(4, ["4", "5"]),
    schemeFullLanguage,
];
