// Writes the two JSON files that are published next to the package:
//   dist/directory.json  the languages (this is the file that frontends fetch at run time)
//   dist/plugins.json    the plugins (what plugin-directory used to publish as directory.json)
import { writeFileSync } from "node:fs";
import { languages } from "../dist/languages.js";
import { plugins } from "../dist/plugins.js";

writeFileSync(new URL("../dist/directory.json", import.meta.url), JSON.stringify(languages) + "\n");
writeFileSync(new URL("../dist/plugins.json", import.meta.url), JSON.stringify(plugins) + "\n");
