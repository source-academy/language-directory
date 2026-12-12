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
     * Regular expressions (matched against each line of the program, without flags) that find the
     * name of a function declared at the top level of the program: capture group 1 is the name.
     */
    readonly declarations: readonly string[];

    /** The program that a new room starts with. */
    readonly defaultProgram: string;
}

export type { IRoomScriptDefinition };
