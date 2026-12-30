import { IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const cInterpreter: IEvaluatorDefinition = {
    id: "cInterpreter",
    name: "Interpreter",
    path: "https://source-academy.github.io/c-slang/CEvaluator.js",
    capabilities: [],
    // every run is a whole program
    replInput: false,
    welcome: `You have chosen the **Interpreter** evaluator for C, an interpreter written in TypeScript that executes your program directly in your browser, without compiling it, and explains memory errors. See [c-interpreter](https://github.com/source-academy/c-slang/tree/main/c-interpreter).\n\nThere is **no \`printf\` or \`scanf\`**. Use \`print(x)\` to show a value. It is not part of C, and is meant for debugging: each value goes on a line of its own, and a string is shown in quotation marks. Programs cannot read input.`
};

const cCompiler: IEvaluatorDefinition = {
    id: "cCompiler",
    name: "C-to-WASM",
    path: "https://source-academy.github.io/c-slang/CCompilerEvaluator.js",
    capabilities: [],
    // every run is a whole program
    replInput: false,
    welcome: `You have chosen the **C-to-WASM** evaluator for C, a compiler written in TypeScript that compiles your program to WebAssembly and runs it in your browser. See [ctowasm](https://github.com/source-academy/c-slang/tree/main/ctowasm).\n\nThere is **no \`printf\` or \`scanf\`**. To show a value, include \`<source_stdlib>\` and call the function for its type, such as \`print_int(x)\` or \`print_string(s)\`. Programs cannot read input.`
};

const specificationUrl = "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n2176.pdf";

export const cLanguage: ILanguageDefinition = {
    id: "c",
    name: "C",
    specificationUrl,
    editorConfig: { aceMode: "c_cpp" },
    evaluators: [cInterpreter, cCompiler],
    // Local #include is not supported.
    foldersEnabled: false,
    defaultFileExtension: "c",
    defaultProgram: `// Type your program in here!

int main() {
    return 42;
}
`,
    welcome: `Welcome to the Source Academy playground!

A subset of [C17](${specificationUrl}) runs here. Each run executes a whole program, starting at \`main\`.`
};
