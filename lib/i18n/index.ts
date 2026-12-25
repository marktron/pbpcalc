import type { Locale } from "@/lib/format";
import { de } from "./de";
import { en, type Strings } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ja } from "./ja";

export type { Strings };

/** In the order the language menu lists them. */
export const locales: Locale[] = ["en", "fr", "de", "it", "es", "ja"];

export const strings: Record<Locale, Strings> = { en, fr, de, it, es, ja };

export const localePath: Record<Locale, string> = {
  en: "/",
  fr: "/fr/",
  de: "/de/",
  it: "/it/",
  es: "/es/",
  ja: "/ja/",
};

/** Each language's own name, for the language menu. */
export const localeName: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  es: "Español",
  ja: "日本語",
};

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  es: "es_ES",
  ja: "ja_JP",
};
