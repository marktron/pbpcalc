import type { Metadata } from "next";
import Link from "next/link";
import { strings } from "@/lib/i18n";
import { fontClasses } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: strings.en.notFound.title };

// One 404 page for the whole site, in both languages, because a missing URL
// does not tell us which language the visitor wants.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <main style={{ padding: "96px 24px", maxWidth: 480, margin: "0 auto" }}>
          <h1 style={{ color: "var(--blue-dark)", marginBottom: 24 }}>
            {strings.en.notFound.title}
          </h1>
          <p style={{ marginBottom: 12 }}>
            {strings.en.notFound.body}{" "}
            <Link className="link" href="/">
              {strings.en.notFound.home}
            </Link>
          </p>
          <p lang="fr">
            {strings.fr.notFound.body}{" "}
            <Link className="link" href="/fr/">
              {strings.fr.notFound.home}
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
