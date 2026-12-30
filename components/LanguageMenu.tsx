"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Nav.module.css";

/**
 * A <details> menu of plain links, so it opens and navigates without
 * JavaScript. The script only adds closing on Escape and on a click outside.
 * The button and the list are rendered on the server (see Nav.tsx), so the
 * browser never downloads the other languages' strings or flags as script.
 */
export default function LanguageMenu({
  title,
  label,
  button,
  children,
}: {
  title: string;
  label: string;
  button: ReactNode;
  children: ReactNode;
}) {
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
      <summary className={styles.language} title={title} aria-label={label}>
        {button}
      </summary>
      {children}
    </details>
  );
}
