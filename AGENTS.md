# Instructions for AI agents

## Commands

Use the scripts in `package.json`, not the tools directly. The repository uses Yarn (`corepack enable`). The Node version is in `.node-version`.

* Lint: `yarn lint`
* Typecheck: `yarn typecheck`
* Test: `yarn test` (`node --test`); it checks, among other things, that every plugin that an evaluator names exists. Build first: `yarn build`.
* Build: `yarn build` (Rollup, then the JSON files of the directory). `dist/` is the output; it is not committed.
* In a git worktree, run `yarn install` there first.

## Comments

* Write no comment by default. Add one only to say why: a constraint, a non-obvious decision, a workaround, an invariant, or a trap.
* Never say what the code already says. Never tell history: no issue or pull request numbers (a TODO is the exception, below), review findings, "used to" or "previously". That belongs in the commit message and the pull request.
* No commented-out code. Delete it; git remembers.
* A TODO links an issue: `TODO(#123): ...`. This is the one place for an issue number in a comment, because the link is what keeps the TODO from rotting.
* When you change or delete code, fix or delete the comments about it.
* Generated, never hand-edited: `dist/` (not committed).
* To clean up existing comments, follow the guide <https://docs.sourceacademy.org/developer/comment-cleanup> (source: `app/developer/comment-cleanup.md` in the `docs` repository).
