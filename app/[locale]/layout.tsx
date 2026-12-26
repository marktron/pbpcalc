import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import { DEFAULT_LOCALE, isLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import "../globals.css";

// One root layout for every language but English (which is app/(en), at /),
// so each page is served with its own <html lang> from the first byte.
// The languages come from the files in lib/i18n/locales/.
export const dynamicParams = false;

type Params = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.filter((l) => l !== DEFAULT_LOCALE).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale) : {};
}

export default async function Layout({ children, params }: Params & { children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
