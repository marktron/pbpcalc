"use client";

import { Globe } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/format";
import { localeName, localePath, locales } from "@/lib/i18n";
import Flag from "./Flag";
import styles from "./Nav.module.css";

/**
 * A <details> menu of plain links, so it opens and navigates without
 * JavaScript. The script only adds closing on Escape and on a click outside.
 */
export default function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = menu.current;
      if (e.key !== "Escape" || !el?.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      const el = menu.current;
      if (el?.open && !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <details className={styles.menu} ref={menu}>
      <summary
        className={styles.language}
        title={label}
        aria-label={`${label}: ${localeName[locale]}`}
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
  );
}
