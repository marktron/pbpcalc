import Script from "next/script";
import type { ReactNode } from "react";
import { fontClasses } from "@/app/fonts";
import { GA_ID } from "@/lib/analytics";
import { htmlLang, localeFiles, type Locale } from "@/lib/i18n";

/** <html> and <body> for one language. Each language has its own root layout. */
export default function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={htmlLang[locale]} className={fontClasses} data-script={localeFiles[locale].script}>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
