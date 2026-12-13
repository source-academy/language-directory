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
     * What makes a declaration top-level: `"braces"` (the program is a sequence of statements and
     * declarations: what is inside braces is dropped, after the non-code is blanked, and a closing
     * brace, a semicolon or a line break ends a segment, so several declarations can share a line)
     * or `"indentation"` (a declaration is top-level when it starts in the first column of a line,
     * or follows a semicolon on such a line).
     */
    readonly nesting: "braces" | "indentation";

    /**
     * Regular expressions that find the name of a function declared in a top-level segment of the
     * program (without flags; capture group 1 is the name), after the non-code is blanked. A
     * pattern is matched against the start of a segment, which may begin with whitespace.
     */
    readonly declarations: readonly string[];

    /** The program that a new room starts with. */
    readonly defaultProgram: string;
}

export type { IRoomScriptDefinition };
