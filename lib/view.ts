// Turns a Plan into what the table and the chart show. Pure functions, so the
// display rules can be tested without rendering anything.
import type { ChartData, ChartOptions } from "chart.js";
import type { AnnotationOptions } from "chartjs-plugin-annotation";
import type { EventData, Wave } from "@/data/events/types";
import {
  fill,
  formatClock,
  formatDuration,
  formatKm,
  type Locale,
} from "./format";
import type { Strings } from "./i18n";
import { waveStart, type Plan, type PlanRow } from "./plan";

export const colors = {
  black: "rgba(0,0,0,0.8)",
  blueLight: "rgba(43,198,235,1)",
  blueMed: "rgba(45, 128, 161, 1)",
  blueDark: "rgba(47,57,87,1)",
  blueDarkTranslucent: "rgba(47,57,87,0.6)",
  blueLightTranslucent: "rgba(43,198,235,0.2)",
  white: "rgba(255,255,254,0.9)",
  grayLight: "rgba(175,181,188,1)",
  grayMed: "rgba(95,108,123,1)",
};

/** "≈ 458" for a placeholder distance, "590" for a published one. */
export function distanceLabel(row: PlanRow): string {
  return `${row.stop.distanceConfirmed ? "" : "≈ "}${formatKm(row.stop.distanceKm)}`;
}

// ---------------------------------------------------------------------------
// Start-wave picker

export interface WaveGroup {
  timeLimit: number;
  label: string;
  options: { id: string; label: string }[];
}

export function waveLabel(
  event: EventData,
  wave: Wave,
  s: Strings,
  locale: Locale,
): string {
  const start = waveStart(event, wave);
  const time = wave.letter
    ? `${wave.letter} – ${formatClock(start, locale, false)}`
    : formatClock(start, locale, true);
  const note =
    wave.note === "special"
      ? s.settings.waveSpecial
      : wave.note === "women"
        ? s.settings.waveWomen
        : wave.note === "all"
          ? s.settings.waveAll
          : null;
  return note ? `${time} (${note})` : time;
}

/** Waves grouped by time limit, in the order each limit first starts. */
export function waveGroups(
  event: EventData,
  s: Strings,
  locale: Locale,
): WaveGroup[] {
  const groups: WaveGroup[] = [];
  for (const wave of event.waves) {
    let group = groups.find((g) => g.timeLimit === wave.timeLimit);
    if (!group) {
      group = {
        timeLimit: wave.timeLimit,
        label: fill(s.settings.hoursGroup, { 0: wave.timeLimit }),
        options: [],
      };
      groups.push(group);
    }
    group.options.push({
      id: wave.id,
      label: waveLabel(event, wave, s, locale),
    });
  }
  return groups;
}

// ---------------------------------------------------------------------------
// Timing table

export interface TableRow {
  row: PlanRow;
  isStart: boolean;
  isFinish: boolean;
  elapsed: string;
  /** Null at the start. */
  arrival: string | null;
  /** Null at the finish. */
  departure: string | null;
  /**
   * Closing time minus arrival, e.g. "05:40", with ≈ while the closing time
   * is estimated. Null at the start.
   */
  timeInHand: string | null;
  /** The rider arrives after the stop has closed. */
  behind: boolean;
  /** "Control closed at 06:59" or the over-limit message, when late. */
  warning: string | null;
}

/**
 * Clock labels carry the day name only when the day changes from the label
 * before it, reading across each row and then down.
 */
/** Prefix for a closing time that is estimated, not published. */
const approx = (row: PlanRow) => (row.closingEstimated ? "≈ " : "");

export function tableRows(plan: Plan, s: Strings, locale: Locale): TableRow[] {
  let shownDay: string | null = null;
  const clock = (time: PlanRow["arrival"]) => {
    const day = time.toISODate();
    const label = formatClock(time, locale, day !== shownDay);
    shownDay = day;
    return label;
  };
  const last = plan.rows.length - 1;

  return plan.rows.map((row, i) => {
    const isStart = i === 0;
    const isFinish = i === last;
    const arrival = isStart ? null : clock(row.arrival);
    const departure = isFinish ? null : clock(row.departure);
    let warning: string | null = null;
    if (row.late && row.closing) {
      warning = isFinish
        ? fill(s.timeTable.overLimit, { 0: plan.timeLimit })
        : fill(s.timeTable.controlClosed, {
            0: approx(row) + formatClock(row.closing, locale, false),
          });
    }
    return {
      row,
      isStart,
      isFinish,
      elapsed: formatDuration(row.arrivalHours),
      arrival,
      departure,
      timeInHand: isStart
        ? null
        : approx(row) + formatDuration(row.timeInHandHours),
      behind: !isStart && formatDuration(row.timeInHandHours).startsWith("-"),
      warning,
    };
  });
}

// ---------------------------------------------------------------------------
// Chart

export interface ChartPoint {
  x: number;
  y: number;
  rowIndex: number;
  kind: "arrival" | "departure";
}

export function chartPoints(plan: Plan): ChartPoint[] {
  const last = plan.rows.length - 1;
  return plan.rows.flatMap((row, i): ChartPoint[] => {
    const x = row.stop.distanceKm;
    if (i === 0) return [{ x, y: 0, rowIndex: i, kind: "departure" }];
    const arrival: ChartPoint = { x, y: row.arrivalHours, rowIndex: i, kind: "arrival" };
    if (i === last) return [arrival];
    return [arrival, { x, y: row.departureHours, rowIndex: i, kind: "departure" }];
  });
}

export interface TooltipText {
  title: string;
  label: string;
  closes: string | null;
  timeInHand: string;
  next: string | null;
}

export function tooltipText(
  plan: Plan,
  point: Pick<ChartPoint, "rowIndex" | "kind">,
  s: Strings,
  locale: Locale,
): TooltipText | null {
  const row = plan.rows[point.rowIndex];
  if (!row) return null;
  const next = plan.rows[point.rowIndex + 1];
  const isArrival = point.kind === "arrival";
  return {
    title: `${row.stop.name} ${distanceLabel(row)} km`,
    label: `${isArrival ? s.chart.arrivalTime : s.chart.departureTime}: ${formatClock(
      isArrival ? row.arrival : row.departure,
      locale,
      true,
    )}`,
    // The finish "closing" is just the time limit, which the chart already shows.
    closes:
      row.closing && (row.stop.closingMinutes || row.closingEstimated)
        ? `${s.chart.controlCloses} ${approx(row)}${formatClock(row.closing, locale, true)}`
        : null,
    timeInHand: `${s.chart.timeInHand}: ${formatDuration(row.timeInHandHours)}`,
    next: next
      ? `${s.chart.distanceTo} ${next.stop.name}: ${Math.round(
          next.stop.distanceKm - row.stop.distanceKm,
        )} km`
      : null,
  };
}

export function chartConfig(
  plan: Plan,
  event: EventData,
  s: Strings,
  locale: Locale,
): { data: ChartData<"scatter", ChartPoint[]>; options: ChartOptions<"scatter"> } {
  const total = event.totalDistanceKm;
  // The axis ends at the time limit. A plan that goes over leaves the top of
  // the chart at the point where it runs out of time.
  const yMax = plan.timeLimit;

  const annotations: Record<string, AnnotationOptions> = {};
  plan.nightWindows.forEach((night, i) => {
    if (night.fromHours >= yMax) return;
    annotations[`night${i}`] = {
      type: "box",
      backgroundColor: colors.blueLightTranslucent,
      borderWidth: 0,
      drawTime: "beforeDatasetsDraw",
      label: {
        content: s.chart.night,
        color: colors.blueDarkTranslucent,
        display: true,
        font: { weight: 400, size: 12 },
        position: { x: "start", y: "center" },
      },
      xMin: 0,
      xMax: total,
      yMin: night.fromHours,
      yMax: Math.min(night.toHours, yMax),
    };
  });

  const text = (raw: unknown) => tooltipText(plan, raw as ChartPoint, s, locale);

  return {
    data: {
      datasets: [
        {
          label: s.chart.projectedTime,
          data: chartPoints(plan),
          showLine: true,
          borderColor: colors.blueMed,
          backgroundColor: colors.blueMed,
          pointStyle: "circle",
          borderWidth: 3,
        },
        {
          label: fill(s.chart.limitAverage, { 0: plan.timeLimit }),
          animation: false,
          data: [
            { x: 0, y: 0, rowIndex: -1, kind: "departure" },
            { x: total, y: plan.timeLimit, rowIndex: -1, kind: "arrival" },
          ],
          showLine: true,
          borderWidth: 0.75,
          borderColor: colors.grayLight,
          backgroundColor: colors.grayLight,
          pointStyle: false,
        },
      ],
    },
    options: {
      // Axis numbers follow the page language, e.g. "1.000" in German.
      locale,
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          type: "linear",
          min: 0,
          max: total,
          title: { display: true, text: s.chart.xAxisLabel, color: colors.grayLight },
        },
        y: {
          type: "linear",
          min: 0,
          max: yMax,
          title: { display: true, text: s.chart.yAxisLabel, color: colors.grayLight },
        },
      },
      plugins: {
        legend: { position: "bottom" },
        annotation: { annotations },
        tooltip: {
          padding: 10,
          displayColors: false,
          backgroundColor: colors.blueDark,
          bodyColor: colors.white,
          titleColor: colors.white,
          footerColor: colors.white,
          titleFont: { weight: 600, size: 16 },
          footerFont: { weight: 400 },
          // Only the rider's own line has tooltips.
          filter: (item) => item.datasetIndex === 0,
          callbacks: {
            title: (items) => (items[0] ? (text(items[0].raw)?.title ?? "") : ""),
            label: (item) => text(item.raw)?.label ?? "",
            afterBody: (items) =>
              items[0] ? (text(items[0].raw)?.closes ?? "") : "",
            beforeFooter: (items) =>
              items[0] ? (text(items[0].raw)?.timeInHand ?? "") : "",
            footer: (items) => (items[0] ? (text(items[0].raw)?.next ?? "") : ""),
          },
        },
      },
    },
  };
}
