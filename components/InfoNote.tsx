"use client";

import { Info } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./InfoNote.module.css";

interface Props {
  /** Names the icon for screen readers and on hover. */
  label: string;
  /** Id of the note, for `aria-describedby` on the control it explains. */
  id: string;
  /**
   * Which edge of its positioned ancestor the note lines up with. "end" is
   * for an icon near the right of a row; on a phone it centres the note.
   */
  align?: "start" | "end";
  children: ReactNode;
}

/**
 * An info icon that opens a short note. A <details>, like the language menu,
 * so it opens without JavaScript; the script adds closing on Escape and on a
 * click outside. The note is placed against the nearest positioned ancestor.
 */
export default function InfoNote({ label, id, align = "start", children }: Props) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = details.current;
      if (e.key !== "Escape" || !el?.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      const el = details.current;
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
    <details
      className={styles.info}
      ref={details}
      onToggle={(e) => {
        // Slide the note back inside the window if it would run off the right edge.
        const note = e.currentTarget.querySelector("p");
        if (!note) return;
        note.style.transform = "";
        if (!e.currentTarget.open) return;
        const over =
          note.getBoundingClientRect().right - (document.documentElement.clientWidth - 10);
        if (over > 0) note.style.transform = `translateX(${-over}px)`;
      }}
    >
      <summary aria-label={label} title={label}>
        <Info className="icon" aria-hidden />
      </summary>
      <p id={id} className={align === "end" ? `${styles.note} ${styles.end}` : styles.note}>
        {children}
      </p>
    </details>
  );
}
