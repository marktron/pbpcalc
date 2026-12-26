import { currentEvent } from "@/data/events";
import { fill } from "@/lib/format";
import { intlLocale, strings, type Locale } from "@/lib/i18n";
import { provisionalStatus } from "@/lib/plan";
import Nav from "./Nav";
import Planner from "./Planner";
import styles from "./HomePage.module.css";

/** The whole page for one language. Everything outside Planner is static. */
export default function HomePage({ locale }: { locale: Locale }) {
  const s = strings[locale];
  const { year } = currentEvent;
  return (
    <>
      <main>
        <div className={styles.flag} aria-hidden>
          <div className={styles.stripeBlue} />
          <div className={styles.stripeWhite} />
          <div className={styles.stripeRed} />
        </div>
        <Nav locale={locale} strings={s} year={year} />
        <header className={styles.headline}>
          <em>{s.header.unofficial}</em>
          <h1>{fill(s.header.title, { year })}</h1>
        </header>
        <section className={styles.content}>
          {provisionalStatus(currentEvent).any && (
            <p className={styles.provisional} role="note">
              {fill(s.provisional, { year })}
            </p>
          )}
          <Planner locale={intlLocale[locale]} strings={s} />
        </section>
      </main>
      <footer className={styles.footer}>
        <span aria-hidden>🍁 </span>
        {s.footer.madeBy}{" "}
        <a
          className="link"
          href="https://www.strava.com/athletes/marktron3k"
          target="_blank"
          rel="noreferrer"
        >
          Mark Allen
        </a>
      </footer>
    </>
  );
}
