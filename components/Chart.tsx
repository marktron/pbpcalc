"use client";

import {
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  defaults,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import { useMemo, useSyncExternalStore } from "react";
import { Scatter } from "react-chartjs-2";
import { workSans } from "@/app/fonts";
import type { EventData } from "@/data/events/types";
import type { Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import type { Plan } from "@/lib/plan";
import { chartConfig, colors } from "@/lib/view";
import styles from "./Chart.module.css";

ChartJS.register(
  annotationPlugin,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);
defaults.font.size = 14;
defaults.font.family = workSans.style.fontFamily;
defaults.color = colors.grayMed;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** True when the system asks for less motion. */
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia?.(REDUCED_MOTION);
      query?.addEventListener("change", onChange);
      return () => query?.removeEventListener("change", onChange);
    },
    () => window.matchMedia?.(REDUCED_MOTION).matches ?? false,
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
  const reducedMotion = usePrefersReducedMotion();
  const { data, options } = useMemo(() => {
    const config = chartConfig(plan, event, strings, locale);
    // The line redraws in place, without easing, when motion is reduced.
    if (reducedMotion) config.options.animation = false;
    return config;
  }, [plan, event, strings, locale, reducedMotion]);
  return (
    <div className={styles.wrapper}>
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
  );
}
