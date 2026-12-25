import { Globe } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/format";
import { localePath, type Strings } from "@/lib/i18n";
import About from "./About";
import styles from "./Nav.module.css";

interface Props {
  locale: Locale;
  strings: Strings;
  year: number;
}

export default function Nav({ locale, strings: s, year }: Props) {
  const other: Locale = locale === "en" ? "fr" : "en";
  return (
    <nav className={styles.nav}>
      <Link
        className={styles.language}
        href={localePath[other]}
        hrefLang={other}
        lang={other}
        title={s.nav.switchLanguage}
        aria-label={s.nav.switchLanguage}
      >
        <Globe className={`icon ${styles.globe}`} aria-hidden />
        <span aria-hidden>{locale === "en" ? "🇬🇧" : "🇫🇷"}</span>
      </Link>
      <About strings={s} year={year} />
    </nav>
  );
}
