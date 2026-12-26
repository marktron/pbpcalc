import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { currentEvent } from "@/data/events";
import { htmlLang, locales } from "@/lib/i18n";
import { ogImagePath, pageMetadata } from "@/lib/metadata";

describe("page metadata", () => {
  it.each(locales)("%s has its own canonical URL, social image and every alternate", (locale) => {
    const meta = pageMetadata(locale);
    const path = locale === "en" ? "/" : `/${locale}/`;
    expect(meta.alternates?.canonical).toBe(path);
    const languages = meta.alternates?.languages as Record<string, string>;
    expect(languages).toMatchObject({
      en: "/",
      fr: "/fr/",
      de: "/de/",
      it: "/it/",
      es: "/es/",
      ja: "/ja/",
      "x-default": "/",
    });
    // Every language is an alternate of every other, under its BCP 47 tag.
    for (const other of locales) {
      expect(languages[htmlLang[other]]).toBe(other === "en" ? "/" : `/${other}/`);
    }
    expect(meta.title).toContain(String(currentEvent.year));
    expect((meta.openGraph as { images: string[] }).images).toEqual([ogImagePath(locale)]);
    expect((meta.twitter as { images: string[] }).images).toEqual([ogImagePath(locale)]);
  });

  it.each(locales)("%s has a social image file in public/", (locale) => {
    expect(existsSync(`public${ogImagePath(locale)}`)).toBe(true);
  });

  it("keeps the original file name for English", () => {
    expect(ogImagePath("en")).toBe("/og-image.png");
    expect(ogImagePath("de")).toBe("/og-image-de.png");
  });
});
