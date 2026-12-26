export type Language = "en" | "ms";

/** Picks the English or the Malay version of a text. */
export type Translate = (english: string, malay: string) => string;

/** Builds the same content once per language, so both versions of a text sit side by side. */
export function inBothLanguages<T>(build: (t: Translate) => T): Record<Language, T> {
  return { en: build((english) => english), ms: build((_, malay) => malay) };
}
