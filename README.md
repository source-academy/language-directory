# Source Academy Language and Plugin Directory

This repository acts as a directory for the languages, and for the Conductor plugins, officially
supported by Source Academy. It is one package with two entry points, because the two refer to each
other: an evaluator of a language names a plugin by its id (`IEvaluatorDefinition.plugin`), and the
plugin's entry says what its tab looks like. The test in `test/directory.test.js` checks that every
plugin that an evaluator names exists.

The plugins used to be in their own repository, `plugin-directory`, which is archived; see
[Moved from plugin-directory](#moved-from-plugin-directory).

## Using this directory

### As a static asset

You may import the `languages` array directly after installing this repository
(as `import { languages } from 'language-directory'`). This will cause the array
to be bundled together at build time.

To use only the plugins, import them from `'language-directory/dist/plugins.js'`:
that file does not load any language data (the test checks this, and the same the other way round
for `'language-directory/dist/languages.js'`).

Caution: when including this repository as a dependency in your `package.json`,
**be sure to specify a specific commit hash or tag**.
Failure to do this may cause problems with CI/CD due to lockfile issues when this
directory is updated.

### Retrieved dynamically

The `languages` array is available dynamically at
[`https://source-academy.github.io/language-directory/directory.json`](https://source-academy.github.io/language-directory/directory.json).

In this case, you probably do not want to bundle the array at build time. You may
bundle only the utility functions by importing from `'language-directory/dist/util'` instead.

You can reconstruct the `languageMap` using the `generateLanguageMap` utility function.

The `plugins` array is available dynamically at
[`https://source-academy.github.io/language-directory/plugins.json`](https://source-academy.github.io/language-directory/plugins.json),
and you can reconstruct the `pluginMap` using the `generatePluginMap` utility function (also in
`'language-directory/dist/util'`).

`directory.json` is, and stays, the array of languages only: frontends that are already deployed
read it as such.

## Language definitions

Language definitions should follow the `ILanguageDefinition` interface.

Languages consist of an ID, a name, an array of evaluators capable of running the given language,
and optional settings such as an editor configuration, a textbook, and documentation links.

A language that was renamed lists its former ids in `legacyIds`. This is legacy support: links and
saved data from before the rename still name the language by the old id, and `findLanguage(languages,
id)` finds the language by its id or by a legacy id. Nothing new should use a legacy id. The
JavaScript languages were called `source1` to `source4`.

The optional `textbook` field makes the frontend offer a textbook button for the language: `name` is
the label, `route` the textbook's path in the frontend (e.g. `/sicpy`), `url` the base URL of its
content, and `titleImageUrl` its cover image. A language without a `textbook` has no textbook button.

`textbook.chapters` lists the chapters of the book (as it numbers them) that are written in this
language, so that a snippet in a chapter runs in the right language: `javascript3` has `["3"]` of
`/sicpjs`, `python2` has `["2"]` of `/sicpy`. At most one language of a book names a chapter, and a
language that is not the language of a chapter (such as Python §4 Typed, an extension of §4) leaves
the field out. `getLanguageOfTextbookChapter(languages, route, chapter)` finds the language of a
chapter.

The `specificationUrl` field links the document that defines the language: for the JavaScript,
Python and Scheme sublanguages, Source Academy's own specification on
[docs.sourceacademy.org](https://docs.sourceacademy.org), and otherwise the official reference of
the language. It is meant to be opened as a link, not framed.

The optional `documentation` field sets the pages shown in the frontend's Documentation tab:
`languageUrl` for the language's own documentation, and `modulesUrl` for its modules documentation.
A language without `documentation` has no Documentation tab, and one without `modulesUrl` has no
modules page.

To add a new language to the languages directory, define your language according to the interface,
and add the definition to the `languages` array in `src/languages.ts`.

## Evaluator definitions

Evaluator definitions should follow the `IEvaluatorDefinition` interface.

Evaluators consist of an ID, a name, a URL to the evaluator's entrypoint file, an array of its capabilities, and optionally the plugin (an id in `plugins`) whose side-content tab presents what it computes, as the Stepper's does. A host hides such an evaluator from the evaluator dropdown and selects it when the user opens the plugin's tab. An evaluator that keeps nothing between runs and entries has `replInput: false`, and a host then offers no REPL input for it.

## Plugin definitions

Plugin definitions should follow the `IPluginDefinition` interface.

Plugins consist of an ID, a name, an optional description, an optional `tab`, and a record
mapping execution environment to a URL to the plugin's entrypoint file.

A plugin that contributes a side-content tab says so in `tab` (its id, label and icon, and whether
it hides the host's REPL or keeps the side content from being resized), so that a host can show a
placeholder for the tab, and know how it behaves, before the plugin is loaded. What the plugin
registers when it loads (`ITabService.registerTab` of `@sourceacademy/common-tabs`) should agree
with it.

To add a new plugin, define your plugin according to the interface, and add the definition to the
`plugins` array in `src/plugins.ts`. If an evaluator is to use it, give the evaluator `plugin: "<id>"`.

For plugins meant to use Conductor's Module API, create an entry for
`PluginType.MODULE`, and do not create one for `PluginType.RUNNER`.

For plugins meant to use the Source Academy Frontend's API, create an entry for
`PluginType.WEB`.

## Local testing

Building needs Node 24 (the version in `.node-version`; see the [Node.js version](https://docs.sourceacademy.org/developer/node-version) page).

Run `yarn typecheck`, `yarn lint`, `yarn build` and then `yarn test` (the test reads the build); the pull request check does the same.

You may test any changes (e.g. adding your new language) locally by running `yarn start`.
This starts a development server and compiles the directory in watch mode (recompiling on any changes).

The directory will be available at [`http://localhost:8125/directory.json`](http://localhost:8125/directory.json).
On the Source Academy frontend, ensure the feature flag `directory.language.enable` is toggled to `true`, and
set the flag `directory.language.url` to point to this location. The plugins are at
[`http://localhost:8125/plugins.json`](http://localhost:8125/plugins.json).

## Moved from plugin-directory

The plugin directory was merged into this repository. If you used it:

| Before | Now |
| --- | --- |
| `import { plugins } from 'plugin-directory'` | `import { plugins } from 'language-directory/dist/plugins.js'` |
| `plugin-directory/dist/util` | `language-directory/dist/util` (it has `generatePluginMap` too) |
| `plugin-directory/dist/types` | `language-directory/dist/types` |
| `https://source-academy.github.io/plugin-directory/directory.json` | `https://source-academy.github.io/language-directory/plugins.json` |

The old files on `source-academy.github.io/plugin-directory/` stay where they are, as they were at
the last deployment, but no longer change.
