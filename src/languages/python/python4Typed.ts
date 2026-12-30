import { EvaluatorCapability, IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const python4TypedPy2js: IEvaluatorDefinition = {
    id: "python4TypedPy2js",
    name: "py2js",
    path: "https://source-academy.github.io/py-slang/TypedPy2JsEvaluator4.js",
    capabilities: [],
    welcome: `You have chosen the **Py2JS** evaluator for Python §4 Typed. It checks the types of your program, and then compiles it directly to JavaScript and runs it on the browser's own JavaScript engine, rather than through an interpreter loop.\n\nA program with type errors is not run: every error is shown, with its line. You can import the [Source Academy modules](https://source-academy.github.io/modules/documentation/) \`binary_tree\`, \`curve\`, \`matrix\`, \`repeat\`, \`rune\`, \`scrabble\` and \`sound\`: their types are checked too. Other modules cannot be imported in Python §4 Typed yet.`
};

const python4TypedEStepper: IEvaluatorDefinition = {
    id: "python4TypedEStepper",
    name: "Python §4 Typed",
    path: "https://source-academy.github.io/py-slang/TypedPyEStepperEvaluator4.js",
    capabilities: [EvaluatorCapability.E_STEPPER],
    plugin: "e-stepper",
};

const python4TypedCse: IEvaluatorDefinition = {
    id: "python4TypedCse",
    name: "CSE machine",
    path: "https://source-academy.github.io/py-slang/TypedPyCseEvaluator4.js",
    capabilities: [EvaluatorCapability.CSE],
    plugin: "cse-machine",
    welcome: `You have chosen the **CSE machine** evaluator for Python §4 Typed, which runs your program step by step so the Control, Stash and Environment can be visualised.`
};

export const python4TypedLanguage: ILanguageDefinition = {
    id: "python4Typed",
    name: "Python §4 Typed",
    specificationUrl: "https://docs.sourceacademy.org/python/python_4_typed.pdf",
    textbook: { url: "https://sicp.sourceacademy.org/json_py/", name: "SICPy", route: "/sicpy", titleImageUrl: "https://source-academy.github.io/sicp/sicpy.png" },
    // The page of Python §4 Typed: the types, the annotations, the modules, and the types of the library
    // (which is that of Python §4).
    documentation: { languageUrl: "https://docs.sourceacademy.org/python/python_4_typed/" },
    editorConfig: { aceMode: "python" },
    evaluators: [
        python4TypedPy2js,
        python4TypedCse,
        python4TypedEStepper,
    ],
    defaultFileExtension: "py",
    defaultProgram: "# Type your program in here!\n# Every function says the types of its parameters and of its result, as in\n#\n#     def double(x: int) -> int:\n#         return 2 * x\n\n",
    welcome: `Welcome to the Source Academy playground!

You have chosen [**Python §4 Typed**](https://docs.sourceacademy.org/python/python_4_typed/): [Python §4](https://docs.sourceacademy.org/python/python_4/) with type annotations, which are checked before your program runs, using [Pyright](https://github.com/microsoft/pyright). Every function says the types of its parameters and of its result, \`Pair\`, \`LList\` and \`Stream\` are the types of pairs, linked lists and streams, and a function that works for any type has a type parameter, as in \`def identity[A](a: A) -> A\`. Read the [Python Style Guide](https://docs.sourceacademy.org/python/python_styleguide.pdf) for how to lay out your programs.

In the editor, put the cursor on a name: **Ctrl-B** brings you to its declaration, **Ctrl-M** selects all its occurrences so that you can rename it, and **Ctrl-Shift-H** highlights its scope (on a Mac, use Command instead of Ctrl). [More about these shortcuts](https://docs.sourceacademy.org/python/python_editor_shortcuts.pdf).`
};
