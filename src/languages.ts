import { cLanguage } from "./languages/c";
import { javaLanguage } from "./languages/java";
import { javascriptLanguage } from "./languages/javascript";
import { javascriptFullLanguage } from "./languages/javascript/javascriptFull";
import { ocamlLanguage } from "./languages/ocaml";
import { pythonLanguage } from "./languages/python";
import { python3ConcurrentLanguage } from "./languages/python/python3Concurrent";
import { scheme3ConcurrentLanguage, schemeLanguage } from "./languages/scheme";
import { ILanguageDefinition } from "./types";
import { generateLanguageMap } from "./util";

// An assessment stores its language as the position in this list, so a new language goes at the
// end: inserting one changes the language of existing assessments.
export const languages: ILanguageDefinition[] = [
    ...pythonLanguage,
    ...javascriptLanguage,
    ...schemeLanguage,
    javaLanguage,
    ocamlLanguage,
    cLanguage,
    javascriptFullLanguage,
    scheme3ConcurrentLanguage,
    python3ConcurrentLanguage,
];

export const languageMap: Map<string, ILanguageDefinition> = /*#__PURE__*/ generateLanguageMap(languages);

if (languages.length !== languageMap.size) {
    console.warn("Non-unique language ID in language directory");
}

// A chapter of a textbook is the language of one language only.
const chapterClaims = languages.flatMap(language =>
    (language.textbook?.chapters ?? []).map(chapter => `${language.textbook?.route} ${chapter}`),
);
if (chapterClaims.length !== new Set(chapterClaims).size) {
    console.warn("A chapter of a textbook is claimed by more than one language in the language directory");
}

export default languages;
