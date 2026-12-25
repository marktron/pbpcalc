import type { Metadata } from "next";
import { currentEvent } from "@/data/events";
import { fill, type Locale } from "./format";
import { localePath, strings } from "./i18n";

export const SITE_URL = "https://pbpcalc.com";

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
      languages: { en: localePath.en, fr: localePath.fr },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: localePath[locale],
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}
