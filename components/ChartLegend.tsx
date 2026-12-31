"use client";

import type { LegendEntry, SeriesId, SeriesShown } from "@/lib/view";
import InfoNote from "./InfoNote";
import styles from "./ChartLegend.module.css";

interface Props {
  entries: LegendEntry[];
  shown: SeriesShown;
  onToggle: (id: SeriesId) => void;
  /** Names the close button of an entry's note. */
  closeLabel: string;
}

/**
 * The chart's legend. Each entry is a button that shows or hides its series;
 * a hidden one is drawn lighter. An entry with more to say gets an info icon.
 */
export default function ChartLegend({ entries, shown, onToggle, closeLabel }: Props) {
  return (
    <ul className={styles.legend}>
      {entries.map(({ id, label, info, infoLabel }) => (
        <li key={id} className={styles.entry}>
          <button
            type="button"
            className={styles.toggle}
            aria-pressed={shown[id]}
            aria-describedby={info ? `legend-note-${id}` : undefined}
            onClick={() => onToggle(id)}
          >
            <span className={`${styles.swatch} ${styles[id]}`} aria-hidden />
            {label}
          </button>
          {info && (
            <InfoNote
              label={infoLabel ?? label}
              closeLabel={closeLabel}
              id={`legend-note-${id}`}
              align="end"
            >
              {info}
            </InfoNote>
          )}
        </li>
      ))}
    </ul>
  );
}
