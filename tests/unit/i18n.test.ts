import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  htmlLang,
  hreflangPaths,
  intlLocale,
  localeFiles,
  localeName,
  localePath,
  locales,
  ogLocale,
  strings,
  type Locale,
} from "@/lib/i18n";

/** Every leaf string of a strings object, keyed by its dotted path. */
function leaves(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leaves(child, path ? `${path}.${key}` : key),
  );
}

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
const translated = locales.filter((l) => l !== DEFAULT_LOCALE);

describe("translations", () => {
  const english = new Map(leaves(strings.en));

  it("has one language per file in lib/i18n/locales, English first", () => {
    const onDisk = readdirSync("lib/i18n/locales").map((f) => f.replace(/\.ts$/, ""));
    expect([...locales].sort()).toEqual(onDisk.sort());
    expect(locales[0]).toBe("en");
    // The six the site had before the registry, so none is dropped by accident.
    expect(locales).toEqual(expect.arrayContaining(["en", "fr", "de", "it", "es", "ja"]));
  });

  it.each(locales)("%s has a path, a name, valid language tags and a menu icon", (locale) => {
    expect(localePath[locale]).toBe(locale === "en" ? "/" : `/${locale}/`);
    expect(localeName[locale].trim()).not.toBe("");
    // The file name is the BCP 47 tag in lower case.
    expect(htmlLang[locale].toLowerCase()).toBe(locale);
    // Well-formed. ("sh" is canonicalised to sr-Latn, so no equality check.)
    expect(() => Intl.getCanonicalLocales(htmlLang[locale])).not.toThrow();
    expect(Intl.DateTimeFormat.supportedLocalesOf(intlLocale[locale])).toHaveLength(1);
    expect(ogLocale[locale]).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
    const { flag } = localeFiles[locale];
    expect(flag).toMatch(/^<(rect|g|path|circle)\b/);
    expect(flag).not.toMatch(/<script|href=|url\((?!#\{id\}\))|\son\w+=/i);
  });

  it("gives every hreflang tag to exactly one language", () => {
    const tags = locales.flatMap((l) => [htmlLang[l], ...(localeFiles[l].alsoFor ?? [])]);
    expect(new Set(tags).size).toBe(tags.length);
    expect(Object.keys(hreflangPaths).sort()).toEqual([...tags].sort());
  });

  it("gives every language a different name", () => {
    expect(new Set(locales.map((l) => localeName[l])).size).toBe(locales.length);
  });

  it.each(translated)("%s has every string, none empty", (locale: Locale) => {
    const own = new Map(leaves(strings[locale]));
    expect([...own.keys()].sort()).toEqual([...english.keys()].sort());
    for (const [key, text] of own) {
      expect(text.trim(), key).not.toBe("");
    }
  });

  it.each(translated)("%s keeps the placeholders of the English string", (locale: Locale) => {
    for (const [key, text] of leaves(strings[locale])) {
      expect(placeholders(text), key).toEqual(placeholders(english.get(key)!));
    }
  });
});
