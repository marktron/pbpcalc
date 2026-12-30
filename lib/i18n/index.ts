import { files } from "./locales.generated";
import type { LocaleFile, Strings } from "./types";

export type { LocaleFile, Strings };

/**
 * A language the site has: the name of its file in ./locales, which is also
 * its URL segment ("fr", "zh-hant"). The BCP 47 tag is `htmlLang[locale]`.
 */
export type Locale = keyof typeof files;

/** The language served at "/". Every other language is served at /<locale>/. */
export const DEFAULT_LOCALE: Locale = "en";

const entries = Object.entries(files) as [Locale, LocaleFile][];

for (const [locale, file] of entries) {
  if (file.code.toLowerCase() !== locale) {
    throw new Error(`lib/i18n/locales/${locale}.ts: code "${file.code}" must match the file name`);
  }
}

// Menu order: English, then by each language's own name. Latin names come
// first, then Greek, Cyrillic, Thai, Korean, Chinese and Japanese.
const byName = new Intl.Collator("en");
entries.sort(([a, fa], [b, fb]) =>
  a === DEFAULT_LOCALE
    ? -1
    : b === DEFAULT_LOCALE
      ? 1
      : byName.compare(fa.name, fb.name) || a.localeCompare(b),
);

const record = <T>(pick: (file: LocaleFile, locale: Locale) => T) =>
  Object.fromEntries(entries.map(([locale, file]) => [locale, pick(file, locale)])) as Record<
    Locale,
    T
  >;

/** Every language, in the order the language menu lists them. */
export const locales: Locale[] = entries.map(([locale]) => locale);

export const isLocale = (value: string): value is Locale =>
  Object.prototype.hasOwnProperty.call(files, value);

export const localeFiles = record((file) => file);

export const strings = record((file) => file.strings);

export const localePath = record((_, locale) =>
  locale === DEFAULT_LOCALE ? "/" : `/${locale}/`,
);

/** Each language's own name, for the language menu. */
export const localeName = record((file) => file.name);

/** BCP 47 tag for <html lang> and hreflang, e.g. "zh-Hant". */
export const htmlLang = record((file) => file.code);

/** Open Graph locale codes. */
export const ogLocale = record((file) => file.ogLocale);

/** The tag to format day names with. */
export const intlLocale = record((file) => file.intl ?? file.code);

/** hreflang tag → path, for every language and its `alsoFor` tags. */
export const hreflangPaths: Record<string, string> = Object.fromEntries(
  entries.flatMap(([locale, file]) =>
    [file.code, ...(file.alsoFor ?? [])].map((tag) => [tag, localePath[locale]]),
  ),
);
