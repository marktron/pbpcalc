import type { Metadata } from "next";
import { currentEvent } from "@/data/events";
import { fill } from "./format";
import {
  DEFAULT_LOCALE,
  hreflangPaths,
  localePath,
  ogLocale,
  strings,
  type Locale,
} from "./i18n";

export const SITE_URL = "https://pbpcalc.com";

/**
 * The social preview image for a language, drawn by scripts/og-images.mjs.
 * English keeps the original file name.
 */
export const ogImagePath = (locale: Locale) =>
  locale === DEFAULT_LOCALE ? "/og-image.png" : `/og-image-${locale}.png`;

export function pageMetadata(locale: Locale): Metadata {
  const s = strings[locale];
  const values = { year: currentEvent.year };
  const title = fill(s.meta.title, values);
  const description = fill(s.meta.description, values);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: fill(s.meta.keywords, values),
    alternates: {
      canonical: localePath[locale],
      // x-default: where to send a visitor whose language is none of these.
      languages: { ...hreflangPaths, "x-default": localePath[DEFAULT_LOCALE] },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: localePath[locale],
      locale: ogLocale[locale],
      images: [ogImagePath(locale)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImagePath(locale)],
    },
  };
}
