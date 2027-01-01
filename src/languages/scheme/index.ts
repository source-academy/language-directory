import { IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const evaluator = (id: string, file: string, language: string): IEvaluatorDefinition => ({
    id,
    name: "scm-CSE",
    path: `https://source-academy.github.io/scm-slang/${file}.js`,
    capabilities: [],
    welcome: `You have chosen the **scm-CSE** evaluator for ${language}, which runs your program on the CSE machine of [scm-slang](https://github.com/source-academy/scm-slang), an interpreter written in TypeScript, directly in your browser.`,
});

const specification = (file: string): string => `https://docs.sourceacademy.org/scheme/${file}.pdf`;

const chapterWelcome = (chapter: number, chapters: string[]): string => {
    const sections = chapters.map(c => `[**SICP §${c}**](https://sourceacademy.org/sicp/${c})`).join(" and ");
    return `Welcome to the Source Academy playground!

The book [_Structure and Interpretation of Computer Programs_](https://sourceacademy.org/sicp/) uses Scheme sublanguages that match the textbook chapters. You have chosen [**Scheme §${chapter}**](${specification(`scheme_${chapter}`)}), matching ${sections}.`;
};

const sicp = { url: "https://sicp.sourceacademy.org/json_scm/", name: "SICP", route: "/sicp", titleImageUrl: "https://sicp.sourceacademy.org/sicp.png" };

// Scheme §1 to §4 are the languages of the chapters of SICP; §4 is also that of chapter 5
const chapterLanguage = (chapter: number, chapters: string[]): ILanguageDefinition => ({
    id: `scheme${chapter}`,
    name: `Scheme §${chapter}`,
    documentation: { languageUrl: specification(`scheme_${chapter}`) },
    specificationUrl: specification(`scheme_${chapter}`),
    textbook: { ...sicp, chapters },
    editorConfig: { aceMode: "scheme" },
    evaluators: [evaluator(`scheme${chapter}Default`, `scm-slang-evaluator-${chapter}`, `Scheme §${chapter}`)],
    defaultFileExtension: "scm",
    defaultProgram: ";; Type your program in here!\n\n",
    welcome: chapterWelcome(chapter, chapters),
});

// Scheme §3 with threads. It is not the language of a chapter of SICP: section 3.4 alone uses it.
const scheme3ConcurrentLanguage: ILanguageDefinition = {
    id: "scheme3Concurrent",
    name: "Scheme §3 Concurrent",
    documentation: { languageUrl: specification("scheme_3_concurrent") },
    specificationUrl: specification("scheme_3_concurrent"),
    textbook: sicp,
    editorConfig: { aceMode: "scheme" },
    evaluators: [evaluator("scheme3ConcurrentDefault", "scm-slang-evaluator-3-concurrent", "Scheme §3 Concurrent")],
    defaultFileExtension: "scm",
    defaultProgram: ";; Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

You have chosen [**Scheme §3 Concurrent**](${specification("scheme_3_concurrent")}): Scheme §3 with threads, for [**SICP §3.4**](https://sourceacademy.org/sicp/3.4). \`parallel-execute\` runs procedures in threads that take turns, so that a program can give another result when you run it again.`,
};

const schemeFullLanguage: ILanguageDefinition = {
    id: "scheme",
    name: "Scheme",
    documentation: { languageUrl: specification("scheme_full") },
    specificationUrl: specification("scheme_full"),
    editorConfig: { aceMode: "scheme" },
    evaluators: [evaluator("schemeDefault", "scm-slang-evaluator", "Scheme")],
    defaultFileExtension: "scm",
    defaultProgram: ";; Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

This language is [**Scheme**](${specification("scheme_full")}), without the restrictions of the chapter languages. The book [_Structure and Interpretation of Computer Programs_](https://sourceacademy.org/sicp/) uses sublanguages of Scheme (Scheme §1 to §4), which you can choose instead.`,
};

export const schemeLanguage: ILanguageDefinition[] = [
    chapterLanguage(1, ["1"]),
    chapterLanguage(2, ["2"]),
    chapterLanguage(3, ["3"]),
    scheme3ConcurrentLanguage,
    chapterLanguage(4, ["4", "5"]),
    schemeFullLanguage,
];
