import type { Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import About from "./About";
import LanguageMenu from "./LanguageMenu";
import styles from "./Nav.module.css";

interface Props {
  locale: Locale;
  strings: Strings;
  year: number;
}

export default function Nav({ locale, strings: s, year }: Props) {
  return (
    <nav className={styles.nav}>
      <LanguageMenu locale={locale} label={s.nav.language} />
      <About strings={s} year={year} />
    </nav>
  );
}
