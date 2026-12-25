import type { MetadataRoute } from "next";
import { localePath, locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({ url: `${SITE_URL}${localePath[locale]}` }));
}
