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
import { useMemo } from "react";
import { Scatter } from "react-chartjs-2";
import { workSans } from "@/app/fonts";
import type { EventData } from "@/data/events/types";
import { formatDuration, type Locale } from "@/lib/format";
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

interface Props {
  plan: Plan;
  event: EventData;
  strings: Strings;
  locale: Locale;
}

export default function Chart({ plan, event, strings, locale }: Props) {
  const { data, options } = useMemo(
    () => chartConfig(plan, event, strings, locale),
    [plan, event, strings, locale],
  );
  return (
    <>
      <div className={styles.wrapper}>
        <Scatter
          data={data}
          options={options}
          role="img"
          aria-label={strings.chart.label}
        />
      </div>
      <p className={styles.projection} data-testid="projected-finish">
        {strings.chart.projectedFinishTime} – {formatDuration(plan.finishHours)}
      </p>
    </>
  );
}
