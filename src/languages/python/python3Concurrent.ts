import { ILanguageDefinition } from "../../types";

// It is not the language of a chapter of SICPy: section 3.4 alone uses it.
export const python3ConcurrentLanguage: ILanguageDefinition = {
    id: "python3Concurrent",
    name: "Python §3 Concurrent",
    specificationUrl: "https://docs.sourceacademy.org/python/python_3_concurrent.pdf",
    textbook: { url: "https://sicp.sourceacademy.org/json_py/", name: "SICPy", route: "/sicpy", titleImageUrl: "https://source-academy.github.io/sicp/sicpy.png" },
    documentation: { languageUrl: "https://docs.sourceacademy.org/python/python_3_concurrent/" },
    editorConfig: { aceMode: "python" },
    evaluators: [
        {
            id: "python3ConcurrentDefault",
            name: "Threads",
            path: "https://source-academy.github.io/py-slang/PyConcurrentEvaluator3.js",
            capabilities: [],
            welcome: `You have chosen the evaluator for Python §3 Concurrent, which runs the threads of your program in turns on the CSE machine of [py-slang](https://github.com/source-academy/py-slang), an interpreter written in TypeScript, directly in your browser.\n\nThis evaluator supports all [Source Academy modules](https://source-academy.github.io/modules/documentation/).`,
        },
    ],
    defaultFileExtension: "py",
    defaultProgram: "# Type your program in here!\n\n",
    welcome: `Welcome to the Source Academy playground!

You have chosen [**Python §3 Concurrent**](https://docs.sourceacademy.org/python/python_3_concurrent/): Python §3 with threads, for [**SICPy §3.4**](https://sourceacademy.org/sicpy/3.4). \`concurrent_execute\` runs functions in threads that take turns, so that a program can give another result when you run it again.

In the editor, put the cursor on a name: **Ctrl-B** brings you to its declaration, **Ctrl-M** selects all its occurrences so that you can rename it, and **Ctrl-Shift-H** highlights its scope (on a Mac, use Command instead of Ctrl). [More about these shortcuts](https://docs.sourceacademy.org/python/python_editor_shortcuts.pdf).`,
};
