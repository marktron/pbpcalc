"use client";

import { CircleHelp, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import type { Strings } from "@/lib/i18n";
import styles from "./About.module.css";

/** Replaces {0}, {1}… in a template with React nodes. */
function fillNodes(template: string, nodes: ReactNode[]): ReactNode[] {
  return template.split(/\{(\d+)\}/).map((part, i) => (
    // Odd entries are the captured placeholder numbers.
    <Fragment key={i}>{i % 2 === 1 ? nodes[Number(part)] : part}</Fragment>
  ));
}

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="link" href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

export default function About({ strings: s, year }: { strings: Strings; year: number }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  // A native modal <dialog>: the browser moves focus in, keeps Tab inside,
  // closes on Escape and hands focus back to the button afterwards.
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    if (typeof el.showModal === "function") {
      if (!el.open) el.showModal();
    } else {
      el.setAttribute("open", "");
    }
  }, [open]);

  // Closing through the element, not just unmounting it, is what returns focus.
  const close = () => {
    const el = dialog.current;
    if (el?.open && typeof el.close === "function") el.close();
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        title={s.nav.about}
        aria-label={s.nav.about}
        onClick={() => {
          setOpen(true);
          track("showAboutModal", { show: true });
        }}
      >
        <CircleHelp className="icon" aria-hidden />
      </button>
      {open && (
        <dialog
          className={styles.modal}
          ref={dialog}
          aria-labelledby="about-title"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            // A click on the dialog itself is a click on the backdrop.
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className={styles.content}>
            <div className={styles.header}>
              <h2 id="about-title">{s.about.title}</h2>
              <button
                type="button"
                className={styles.close}
                aria-label={s.nav.close}
                onClick={close}
              >
                <X className="icon" aria-hidden />
              </button>
            </div>
            <div className={styles.body}>
              <p>
                {fillNodes(s.about.aboutCopy.replace("{year}", String(year)), [
                  <External key="pbp" href="https://www.paris-brest-paris.org/">
                    Paris-Brest-Paris
                  </External>,
                  <Fragment key="br">
                    <br />
                    <br />
                  </Fragment>,
                ])}
              </p>
              <h3>{s.about.factorsTitle}</h3>
              <ul>
                <li>{s.about.factorsStart}</li>
                <li>{s.about.factorsNight}</li>
                <li>{s.about.factorsWeather}</li>
                <li>{s.about.factorsPrepared}</li>
              </ul>
              <h3>{s.about.questionsTitle}</h3>
              <p>
                {fillNodes(s.about.questionsCopy, [
                  <External key="gh" href="https://github.com/marktron/pbpcalc/issues">
                    Github
                  </External>,
                ])}
              </p>
              <p>{fillNodes(s.about.signOff, [<br key="br" />])}</p>
              <p>
                <External href="https://markallen.io">markallen.io</External> •{" "}
                <External href="https://www.strava.com/athletes/marktron3k">Strava</External> •{" "}
                <External href="https://www.instagram.com/moustache/">Instagram</External> •{" "}
                <External href="https://www.twitter.com/moustache/">Twitter</External>
              </p>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
