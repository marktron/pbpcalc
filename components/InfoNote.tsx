"use client";

import { Info, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./InfoNote.module.css";

interface Props {
  /** Names the icon for screen readers and on hover. */
  label: string;
  /** Names the note's close button. */
  closeLabel: string;
  /** Id of the note's text, for `aria-describedby` on the control it explains. */
  id: string;
  /**
   * Which edge of its positioned ancestor the note lines up with. "end" is
   * for an icon near the right of a row; on a phone it centres the note.
   */
  align?: "start" | "end";
  children: ReactNode;
}

/** Whatever tells us the reader has pressed or moved somewhere else. */
const ELSEWHERE = ["pointerdown", "mousedown", "touchstart", "focusin"] as const;

/**
 * An info icon that opens a short note. The note closes from its own close
 * button, a press on the note, a press anywhere else, Escape, or the icon
 * again. It is placed against the nearest positioned ancestor.
 */
export default function InfoNote({ label, closeLabel, id, align = "start", children }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);
  const icon = useRef<HTMLButtonElement>(null);
  const note = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      icon.current?.focus();
    };
    const onElsewhere = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    for (const type of ELSEWHERE) document.addEventListener(type, onElsewhere);
    return () => {
      document.removeEventListener("keydown", onKey);
      for (const type of ELSEWHERE) document.removeEventListener(type, onElsewhere);
    };
  }, [open]);

  // Slide the note back inside the window if it would run off the right edge.
  useLayoutEffect(() => {
    const el = note.current;
    if (!el) return;
    el.style.transform = "";
    if (!open) return;
    const over = el.getBoundingClientRect().right - (document.documentElement.clientWidth - 10);
    if (over > 0) el.style.transform = `translateX(${-over}px)`;
  }, [open]);

  return (
    <span className={styles.info} ref={root}>
      <button
        type="button"
        ref={icon}
        className={styles.icon}
        aria-label={label}
        title={label}
        aria-expanded={open}
        onClick={() => setOpen((was) => !was)}
      >
        <Info className="icon" aria-hidden />
      </button>
      <span
        ref={note}
        className={align === "end" ? `${styles.note} ${styles.end}` : styles.note}
        hidden={!open}
        onClick={(e) => {
          // A press on the note closes it, unless it was to select its text.
          const selection = window.getSelection();
          const selecting =
            selection && !selection.isCollapsed && e.currentTarget.contains(selection.anchorNode);
          if (!selecting) setOpen(false);
        }}
      >
        <span id={id}>{children}</span>
        <button
          type="button"
          className={styles.close}
          aria-label={closeLabel}
          title={closeLabel}
          onClick={() => {
            setOpen(false);
            icon.current?.focus();
          }}
        >
          <X className="icon" aria-hidden />
        </button>
      </span>
    </span>
  );
}
