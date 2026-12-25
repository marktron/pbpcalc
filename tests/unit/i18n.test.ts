import { describe, expect, it } from "vitest";
import type { Locale } from "@/lib/format";
import { localeName, localePath, locales, ogLocale, strings } from "@/lib/i18n";

/** Every leaf string of a strings object, keyed by its dotted path. */
function leaves(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leaves(child, path ? `${path}.${key}` : key),
  );
}

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe("translations", () => {
  const english = new Map(leaves(strings.en));

  it("covers six languages, each with a path, a name and an Open Graph locale", () => {
    expect(locales).toEqual(["en", "fr", "de", "it", "es", "ja"]);
    for (const locale of locales) {
      expect(strings[locale]).toBeDefined();
      expect(localePath[locale]).toBe(locale === "en" ? "/" : `/${locale}/`);
      expect(localeName[locale]).not.toBe("");
      expect(ogLocale[locale]).toMatch(new RegExp(`^${locale}_[A-Z]{2}$`));
    }
  });

  it.each(locales.filter((l) => l !== "en"))("%s has every string, none empty", (locale: Locale) => {
    const translated = new Map(leaves(strings[locale]));
    expect([...translated.keys()].sort()).toEqual([...english.keys()].sort());
    for (const [key, text] of translated) {
      expect(text.trim(), key).not.toBe("");
    }
  });

  it.each(locales.filter((l) => l !== "en"))("%s keeps the placeholders of the English string", (locale: Locale) => {
    for (const [key, text] of leaves(strings[locale])) {
      expect(placeholders(text), key).toEqual(placeholders(english.get(key)!));
    }
  });
});
