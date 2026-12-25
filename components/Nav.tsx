import { Globe } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/format";
import { localeName, localePath, locales, type Strings } from "@/lib/i18n";
import About from "./About";
import Flag from "./Flag";
import styles from "./Nav.module.css";

interface Props {
  locale: Locale;
  strings: Strings;
  year: number;
}

export default function Nav({ locale, strings: s, year }: Props) {
  return (
    <nav className={styles.nav}>
      {/* A <details> menu of plain links, so it works without JavaScript. */}
      <details className={styles.menu}>
        <summary
          className={styles.language}
          title={s.nav.language}
          aria-label={`${s.nav.language}: ${localeName[locale]}`}
        >
          <Globe className={`icon ${styles.globe}`} aria-hidden />
          <Flag locale={locale} />
        </summary>
        <ul className={styles.list}>
          {locales.map((l) => (
            <li key={l}>
              <Link
                className={styles.item}
                href={localePath[l]}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "page" : undefined}
              >
                <Flag locale={l} />
                {localeName[l]}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <About strings={s} year={year} />
    </nav>
  );
}
