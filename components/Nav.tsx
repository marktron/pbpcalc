import { Globe } from "lucide-react";
import { htmlLang, localeName, localePath, locales, type Locale, type Strings } from "@/lib/i18n";
import About from "./About";
import Flag from "./Flag";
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
      <LanguageMenu
        title={s.nav.language}
        label={`${s.nav.language}: ${localeName[locale]}`}
        button={
          <>
            <Globe className={`icon ${styles.globe}`} aria-hidden />
            <Flag locale={locale} />
          </>
        }
      >
        <ul className={styles.list}>
          {locales.map((l) => (
            <li key={l}>
              {/* A plain link: each language has its own root layout, so
                  changing language is a full page load either way. */}
              <a
                className={styles.item}
                href={localePath[l]}
                hrefLang={htmlLang[l]}
                lang={htmlLang[l]}
                aria-current={l === locale ? "page" : undefined}
              >
                <Flag locale={l} />
                {localeName[l]}
              </a>
            </li>
          ))}
        </ul>
      </LanguageMenu>
      <About strings={s} year={year} />
    </nav>
  );
}
