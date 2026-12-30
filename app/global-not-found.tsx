import type { Metadata } from "next";
import Link from "next/link";
import Flag from "@/components/Flag";
import { htmlLang, localePath, locales, strings } from "@/lib/i18n";
import { fontClasses } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: strings.en.notFound.title };

// One 404 page for the whole site, because a missing URL does not tell us
// which language the visitor wants: English text, then a way home in each
// language.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <main style={{ padding: "96px 24px", maxWidth: 480, margin: "0 auto" }}>
          <h1 style={{ color: "var(--blue-dark)", marginBottom: 24 }}>
            {strings.en.notFound.title}
          </h1>
          <p style={{ marginBottom: 24 }}>{strings.en.notFound.body}</p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {locales.map((l) => (
              <li key={l} lang={htmlLang[l]} style={{ marginBottom: 12 }}>
                <Flag locale={l} />{" "}
                <Link className="link" href={localePath[l]}>
                  {strings[l].notFound.home}
                </Link>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
