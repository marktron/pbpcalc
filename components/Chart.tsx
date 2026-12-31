"use client";

import {
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  defaults,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Scatter } from "react-chartjs-2";
import { workSans } from "@/app/fonts";
import type { EventData } from "@/data/events/types";
import type { Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import type { Plan } from "@/lib/plan";
import { track } from "@/lib/analytics";
import { chartConfig, chartLegend, colors, DEFAULT_SHOWN, type SeriesId } from "@/lib/view";
import ChartLegend from "./ChartLegend";
import styles from "./Chart.module.css";

ChartJS.register(
  annotationPlugin,
  // Fills the bands that show where an earlier edition's riders were.
  Filler,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
);
defaults.font.size = 14;
defaults.font.family = workSans.style.fontFamily;

/**
 * The page's own font. Pages in a script Work Sans lacks use the system font
 * (app/globals.css), and the chart's labels should match the text around it.
 */
const pageFont = () =>
  typeof document === "undefined" ? undefined : getComputedStyle(document.body).fontFamily;
defaults.color = colors.grayMed;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** Whether a media query matches. False on the server and until hydration. */
function useMediaQuery(media: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia?.(media);
      query?.addEventListener("change", onChange);
      return () => query?.removeEventListener("change", onChange);
    },
    () => window.matchMedia?.(media).matches ?? false,
    () => false,
  );
}

interface Props {
  plan: Plan;
  event: EventData;
  strings: Strings;
  locale: Locale;
}

export default function Chart({ plan, event, strings, locale }: Props) {
  // True when the system asks for less motion.
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const [shown, setShown] = useState(DEFAULT_SHOWN);
  const toggle = (id: SeriesId) => {
    track("toggleChartSeries", { series: id, on: !shown[id] });
    setShown({ ...shown, [id]: !shown[id] });
  };
  const legend = useMemo(() => chartLegend(plan, event, strings), [plan, event, strings]);
  const { data, options } = useMemo(() => {
    const config = chartConfig(plan, event, strings, locale, shown);
    // The line redraws in place, without easing, when motion is reduced.
    if (reducedMotion) config.options.animation = false;
    const family = pageFont();
    if (family) config.options.font = { ...config.options.font, family };
    return config;
  }, [plan, event, strings, locale, reducedMotion, shown]);
  return (
    <div className={styles.wrapper}>
      <div className={styles.plot}>
        {/*
          The preference is only known after hydration. Keyed so the chart is
          rebuilt when it changes: switching animation off on a chart that is
          mid-animation leaves its line frozen at the baseline.
        */}
        <Scatter
          key={reducedMotion ? "still" : "animated"}
          data={data}
          options={options}
          role="img"
          aria-label={strings.chart.label}
        />
      </div>
      <ChartLegend entries={legend} shown={shown} onToggle={toggle} closeLabel={strings.nav.close} />
    </div>
  );
}
