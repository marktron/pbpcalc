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
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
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

/**
 * The size the chart is drawn at for printing, in CSS pixels. The print
 * styles scale the result to the width of the paper, so the chart's text
 * keeps the same size beside the table's whatever screen it is printed from.
 */
const PRINT = { width: 1000, height: 450 };
/** Canvas pixels per CSS pixel on paper, where a screen's ratio looks soft. */
const PRINT_PIXEL_RATIO = 3;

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

  // The canvas is a picture at the screen's size. Redraw it for paper when a
  // print starts, and for the screen again when it ends.
  const chart = useRef<ChartJS<"scatter"> | null>(null);
  useEffect(() => {
    const print = window.matchMedia?.("print");
    let held: ChartJS<"scatter"> | null = null;
    const forScreen = () => {
      if (!held) return;
      const c = held;
      held = null;
      delete (c as { resize?: unknown }).resize;
      c.options.devicePixelRatio = undefined;
      if (c.canvas) c.resize();
    };
    const forPaper = () => {
      const c = chart.current;
      if (!c || held) return;
      held = c;
      c.options.devicePixelRatio = Math.max(window.devicePixelRatio || 1, PRINT_PIXEL_RATIO);
      // Chart.js puts off a resize while the line is still animating, which
      // would be too late for the print. End the animation where it is, and
      // draw everything in its final place.
      c.stop();
      c.resize(PRINT.width, PRINT.height);
      c.update("none");
      // Chart.js redraws to fit its box whenever the box changes size, as it
      // does when the print layout is applied. Keep the paper size until the
      // print is over.
      c.resize = () => {};
    };
    // Browsers differ on which of these they send, and when.
    const onMedia = (e: MediaQueryListEvent) => (e.matches ? forPaper() : forScreen());
    window.addEventListener("beforeprint", forPaper);
    window.addEventListener("afterprint", forScreen);
    print?.addEventListener("change", onMedia);
    // Should a browser never say the print is over, the reader using the page
    // again says it: the print dialog takes the mouse and keyboard while open.
    const INPUT = ["pointerdown", "keydown", "wheel"] as const;
    for (const type of INPUT) window.addEventListener(type, forScreen, { passive: true });
    return () => {
      window.removeEventListener("beforeprint", forPaper);
      window.removeEventListener("afterprint", forScreen);
      print?.removeEventListener("change", onMedia);
      for (const type of INPUT) window.removeEventListener(type, forScreen);
      forScreen();
    };
  }, []);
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
      <div
        className={styles.plot}
        style={{ "--print-shape": `${PRINT.width} / ${PRINT.height}` } as CSSProperties}
      >
        {/*
          The preference is only known after hydration. Keyed so the chart is
          rebuilt when it changes: switching animation off on a chart that is
          mid-animation leaves its line frozen at the baseline.
        */}
        <Scatter
          key={reducedMotion ? "still" : "animated"}
          ref={chart}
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
