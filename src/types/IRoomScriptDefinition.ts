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
     * Regular expressions that match what is not code in the program: its comments, and strings
     * that span lines and are used as comments. The frontend joins them into one alternation (so
     * that the leftmost match wins) and blanks the matches, keeping the line breaks, before it
     * looks for declarations. A function that is commented out is then not registered.
     */
    readonly comments: readonly string[];

    /**
     * Regular expressions that find the name of a function declared at the top level of the
     * program: matched against each line of the program (after the comments are blanked), without
     * flags; capture group 1 is the name.
     */
    readonly declarations: readonly string[];

    /** The program that a new room starts with. */
    readonly defaultProgram: string;
}

export type { IRoomScriptDefinition };
