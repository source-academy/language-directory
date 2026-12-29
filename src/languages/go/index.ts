import { IEvaluatorDefinition, ILanguageDefinition } from "../../types";

const goInterpreter: IEvaluatorDefinition = {
    id: "goInterpreter",
    name: "Interpreter",
    path: "https://source-academy.github.io/go-slang/GoEvaluator.js",
    capabilities: [],
    // every run is a whole program
    replInput: false,
    welcome: `You have chosen the **Interpreter** evaluator for Go, a virtual machine written in TypeScript that compiles your program and runs it directly in your browser. See [go-slang](https://github.com/source-academy/go-slang).\n\nPrint with \`fmt.Println\` or \`fmt.Print\`. \`fmt.Printf\` does not format, and escapes such as \`\\n\` are not interpreted in strings. Programs cannot read input.`
};

export const goLanguage: ILanguageDefinition = {
    id: "go",
    name: "Go (experimental)",
    editorConfig: { aceMode: "golang" },
    evaluators: [goInterpreter],
    foldersEnabled: false,
    defaultFileExtension: "go",
    defaultProgram: `// Type your program in here!

package main

import "fmt"

func main() {
    fmt.Println("Hello, world!")
}
`,
    welcome: `Welcome to the Source Academy playground!

A small subset of [Go](https://go.dev/ref/spec) runs here, and it is experimental: many features are missing. Each run executes a whole program, starting at \`main\`.`
};
