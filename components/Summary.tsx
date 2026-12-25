import type { Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import type { Plan } from "@/lib/plan";
import { summary } from "@/lib/view";
import styles from "./Summary.module.css";

/** The plan's headline numbers: when you finish and how much room you have. */
export default function Summary({
  plan,
  strings: s,
  locale,
}: {
  plan: Plan;
  strings: Strings;
  locale: Locale;
}) {
  const { finish, elapsed, inHand, overLimit } = summary(plan, locale);
  return (
    <dl className={styles.summary} aria-label={s.summary.label}>
      <div>
        <dt>{s.summary.finish}</dt>
        <dd>{finish}</dd>
      </div>
      <div>
        <dt>{s.summary.elapsed}</dt>
        <dd data-testid="summary-elapsed">{elapsed}</dd>
      </div>
      <div>
        <dt>{s.summary.inHand}</dt>
        <dd className={overLimit ? styles.behind : undefined} data-testid="summary-in-hand">
          {inHand}
        </dd>
      </div>
    </dl>
  );
}
