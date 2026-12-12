/**
 * How a language runs the room scripts of the game: the student's program defines `preload`,
 * `create` and `update`, and the frontend registers them with the `game` module (which calls them
 * back) by adding code in front of and after the program.
 */
interface IRoomScriptDefinition {
    /**
     * Put in front of the student's program: the import of the registration function. One line, so
     * that the frontend knows how far the positions of errors are shifted.
     */
    readonly prologue: string;

    /**
     * Put after the student's program, once for each of `preload`, `create` and `update` that the
     * program defines. `{name}` is the name of the function.
     */
    readonly registration: string;

    /**
     * Regular expressions that match what is not code in the program: its comments, its string
     * literals, and strings that span lines and are used as comments. The frontend joins them into
     * one alternation (so that the leftmost match wins, and a comment mark inside a string is not
     * a comment) and blanks the matches, keeping the line breaks, before it looks for declarations.
     * A function that is commented out is then not registered.
     */
    readonly nonCode: readonly string[];

    /**
     * What makes a declaration top-level: `"braces"` (the program is a sequence of declarations,
     * and a line is top-level where no brace is open: the frontend counts the braces of the lines
     * before it, after the non-code is blanked) or `"indentation"` (a declaration is top-level when
     * it starts in the first column).
     */
    readonly nesting: "braces" | "indentation";

    /**
     * Regular expressions that find the name of a function declared on a line of the program
     * (without flags; capture group 1 is the name). The frontend matches the lines that are
     * top-level, as `nesting` says, after the non-code is blanked. With `"indentation"` the
     * patterns start at the first column; with `"braces"` they may allow leading whitespace.
     */
    readonly declarations: readonly string[];

    /** The program that a new room starts with. */
    readonly defaultProgram: string;
}

export type { IRoomScriptDefinition };
