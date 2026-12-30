// Turns a Plan into what the table and the chart show. Pure functions, so the
// display rules can be tested without rendering anything.
import type { ChartData, ChartDataset, ChartOptions } from "chart.js";
import type { AnnotationOptions } from "chartjs-plugin-annotation";
import type { EventData, Wave } from "@/data/events/types";
import {
  fill,
  formatClock,
  formatDuration,
  formatKm,
  type Locale,
} from "./format";
import { fieldBand, type FieldBandPoint } from "./field";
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
  redText: "rgb(201, 35, 74)",
  // The earlier edition's riders: grey, so they sit behind both lines.
  fieldOuter: "rgba(95,108,123,0.13)",
  fieldInner: "rgba(95,108,123,0.2)",
  fieldMedian: "rgba(95,108,123,0.55)",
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
  /** "Control closes: Mon 06:59", for stops between the start and the finish. */
  closes: string | null;
}

/**
 * Clock labels carry the day name only when the day changes from the label
 * before it, reading across each row and then down.
 */
/** Prefix for a closing time that is estimated, not published. */
const approx = (row: PlanRow) => (row.closingEstimated ? "≈ " : "");

/** "Control closes: ≈ Mon 06:59". Null at the start, the finish, or without a closing time. */
function closesText(row: PlanRow, s: Strings, locale: Locale): string | null {
  // The finish "closing" is just the time limit, which is shown elsewhere.
  return row.closing && (row.stop.closingMinutes || row.closingEstimated)
    ? `${s.chart.controlCloses} ${approx(row)}${formatClock(row.closing, locale, true)}`
    : null;
}

// ---------------------------------------------------------------------------
// Summary

export interface Summary {
  /** Finish day and time, e.g. "Thu 05:30". */
  finish: string;
  /** Total time from start to finish, e.g. "83:45". */
  elapsed: string;
  /** Time limit minus elapsed, e.g. "06:15" or "-04:38". */
  inHand: string;
  overLimit: boolean;
}

export function summary(plan: Plan, locale: Locale): Summary {
  const last = plan.rows[plan.rows.length - 1];
  return {
    finish: last ? formatClock(last.arrival, locale, true) : "",
    elapsed: formatDuration(plan.finishHours),
    inHand: formatDuration(plan.timeLimit - plan.finishHours),
    overLimit: plan.overLimit,
  };
}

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
      closes: closesText(row, s, locale),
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
    closes: closesText(row, s, locale),
    timeInHand: `${s.chart.timeInHand}: ${formatDuration(
      isArrival
        ? row.timeInHandHours
        : row.timeInHandHours - (row.departureHours - row.arrivalHours),
    )}`,
    next: next
      ? `${s.chart.distanceTo} ${next.stop.name}: ${Math.round(
          next.stop.distanceKm - row.stop.distanceKm,
        )} km`
      : null,
  };
}

/**
 * Which tick labels to draw so that none sits closer than `minGap` pixels to
 * its neighbour. Works left to right and always keeps the first and the last.
 */
export function visibleTicks(pixels: number[], minGap: number): boolean[] {
  const shown = pixels.map(() => false);
  let last = -1;
  pixels.forEach((px, i) => {
    if (last === -1 || px - pixels[last]! >= minGap) {
      shown[i] = true;
      last = i;
    }
  });
  const end = pixels.length - 1;
  if (end > 0 && !shown[end]) {
    // The finish matters more than the stop just before it.
    if (last > 0) shown[last] = false;
    shown[end] = true;
  }
  return shown;
}

interface TickScale {
  ticks: { value: number }[];
  min: number;
  max: number;
  chart: { width: number };
}

/** Roughly what the y axis and the padding take from the chart's width. */
const PLOT_MARGIN_PX = 70;

/**
 * Whether a scale's tick label has room. Works from the chart's width, not
 * the scale's pixel positions, which are not settled while ticks are built.
 * True when called outside a chart.
 */
function labelShown(scale: unknown, index: number, minGap: number): boolean {
  const s = scale as Partial<TickScale> | undefined;
  if (!s?.ticks || !s.chart?.width || s.min === undefined || !s.max) return true;
  const perUnit = (s.chart.width - PLOT_MARGIN_PX) / (s.max - s.min);
  const pixels = s.ticks.map((t) => (t.value - s.min!) * perUnit);
  return visibleTicks(pixels, minGap)[index] ?? true;
}

/** Below this chart width the x axis shows distances without town names. */
const NARROW_CHART_PX = 700;

/**
 * The line the rider must stay under: each stop's closing time when every
 * stop has one, otherwise a straight line from the start to the time limit.
 */
function limitLine(
  plan: Plan,
  event: EventData,
  s: Strings,
): { label: string; points: ChartPoint[] } {
  const total = event.totalDistanceKm;
  const stops = plan.rows.slice(1);
  if (stops.length > 0 && stops.every((r) => r.closingHours !== null)) {
    const estimated = stops.some((r) => r.closingEstimated);
    return {
      label: `${estimated ? "≈ " : ""}${s.chart.closingLine}`,
      points: [
        { x: 0, y: 0, rowIndex: -1, kind: "departure" },
        ...stops.map(
          (r): ChartPoint => ({
            x: r.stop.distanceKm,
            y: r.closingHours ?? 0,
            rowIndex: -1,
            kind: "arrival",
          }),
        ),
      ],
    };
  }
  return {
    label: fill(s.chart.limitAverage, { 0: plan.timeLimit }),
    points: [
      { x: 0, y: 0, rowIndex: -1, kind: "departure" },
      { x: total, y: plan.timeLimit, rowIndex: -1, kind: "arrival" },
    ],
  };
}

/** The plan and the limit line come first; the field's datasets follow. */
const FIELD_FROM = 2;

/**
 * An earlier edition's riders, drawn behind the plan: a light band holding 8
 * riders in 10, a darker one holding the middle half, and the middle rider
 * as a thin line. Each band is one edge filled up to the next dataset.
 */
function fieldDatasets(
  points: FieldBandPoint[],
  label: string,
): ChartDataset<"scatter", ChartPoint[]>[] {
  // Each dataset needs a label of its own: the chart tells datasets apart by
  // label when the plan changes. Only the first is shown, in the legend.
  const edge = (
    name: string,
    pick: (p: FieldBandPoint) => number,
    style: Partial<ChartDataset<"line", ChartPoint[]>>,
  ) =>
    ({
      label: name ? `${label} · ${name}` : label,
      animation: false,
      data: points.map(
        (p): ChartPoint => ({ x: p.km, y: pick(p), rowIndex: -1, kind: "arrival" }),
      ),
      showLine: true,
      borderWidth: 0,
      borderColor: "transparent",
      pointRadius: 0,
      pointHoverRadius: 0,
      pointHitRadius: 0,
      ...style,
    }) as ChartDataset<"scatter", ChartPoint[]>;
  return [
    edge("", (p) => p.p10, { fill: "+1", backgroundColor: colors.fieldOuter }),
    edge("90", (p) => p.p90, {}),
    edge("25", (p) => p.p25, { fill: "+1", backgroundColor: colors.fieldInner }),
    edge("75", (p) => p.p75, {}),
    edge("50", (p) => p.p50, { borderWidth: 1, borderColor: colors.fieldMedian }),
  ];
}

/**
 * A legend entry on two lines for a narrow chart, broken before its bracket:
 * "2023 riders" over "(middle 50% and 80%)".
 */
export function legendLines(label: string): string[] {
  const at = label.search(/[(（]/);
  return at > 0 ? [label.slice(0, at).trimEnd(), label.slice(at)] : [label];
}

/**
 * `compact` is for a chart about a phone's width: the legend stacks, so its
 * rows sit closer and the longest entry takes two lines.
 */
export function chartConfig(
  plan: Plan,
  event: EventData,
  s: Strings,
  locale: Locale,
  compact = false,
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
  const limit = limitLine(plan, event, s);
  const field = fieldBand(event, plan.start);
  const fieldLabel = field ? fill(s.chart.fieldBand, { 0: field.year }) : "";
  const stopAt = new Map(plan.rows.map((r) => [r.stop.distanceKm, r.stop.name]));
  const stopTicks = (axis: { ticks: { value: number }[] }) => {
    axis.ticks = plan.rows.map((r) => ({ value: r.stop.distanceKm }));
  };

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
          label: limit.label,
          animation: false,
          data: limit.points,
          showLine: true,
          borderWidth: 1.5,
          borderDash: [6, 4],
          borderColor: colors.redText,
          backgroundColor: colors.redText,
          // No points on the line; "line" is only for its legend swatch.
          pointStyle: "line",
          pointRadius: 0,
          pointHoverRadius: 0,
        },
        ...(field ? fieldDatasets(field.points, fieldLabel) : []),
      ],
    },
    options: {
      // Axis numbers follow the page language, e.g. "1.000" in German.
      locale,
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        // Distances, small and grey, directly under the plot: one tick, and
        // so one grid line, per stop.
        x: {
          type: "linear",
          min: 0,
          max: total,
          afterBuildTicks: stopTicks,
          ticks: {
            autoSkip: false,
            maxRotation: 0,
            color: colors.grayLight,
            font: { size: 11 },
            padding: 2,
            callback(value, index) {
              return labelShown(this, index, 34) ? String(Math.round(Number(value))) : "";
            },
          },
        },
        // Town names on their own axis below the distances, so the two read
        // as different things. A narrow chart has no room for them.
        towns: {
          type: "linear",
          position: "bottom",
          min: 0,
          max: total,
          title: { display: true, text: s.chart.xAxisLabel, color: colors.grayLight },
          afterBuildTicks: stopTicks,
          grid: { display: false, drawTicks: false },
          border: { display: false },
          ticks: {
            autoSkip: false,
            minRotation: 35,
            maxRotation: 35,
            padding: 0,
            callback(value, index) {
              const narrow = (this?.chart?.width ?? Infinity) < NARROW_CHART_PX;
              if (narrow || !labelShown(this, index, 18)) return "";
              return stopAt.get(Number(value)) ?? "";
            },
          },
        },
        y: {
          type: "linear",
          min: 0,
          max: yMax,
          title: { display: true, text: s.chart.yAxisLabel, color: colors.grayLight },
        },
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: compact ? 12 : 28,
            // Both lines get a line swatch, and the field one swatch for
            // all of its datasets.
            usePointStyle: true,
            pointStyleWidth: 30,
            generateLabels: (chart) =>
              chart.data.datasets.slice(0, FIELD_FROM + 1).map((dataset, i) =>
                i === FIELD_FROM
                  ? {
                      // Chart.js draws an array as lines; its type only names strings.
                      text: (compact
                        ? legendLines(dataset.label ?? "")
                        : (dataset.label ?? "")) as string,
                      datasetIndex: i,
                      hidden: !chart.isDatasetVisible(i),
                      fontColor: colors.grayMed,
                      strokeStyle: colors.fieldMedian,
                      fillStyle: colors.fieldInner,
                      lineWidth: 1,
                      pointStyle: "rect" as const,
                    }
                  : {
                      text: dataset.label ?? "",
                      datasetIndex: i,
                      hidden: !chart.isDatasetVisible(i),
                      fontColor: colors.grayMed,
                      strokeStyle: String(dataset.borderColor),
                      fillStyle: String(dataset.borderColor),
                      lineWidth: i === 0 ? 3 : 1.5,
                      lineDash: i === 0 ? [] : [6, 4],
                      pointStyle: "line" as const,
                    },
              ),
          },
          // The field's entry shows and hides all of its datasets together.
          onClick: (_event, item, legend) => {
            const chart = legend.chart;
            const index = item.datasetIndex ?? 0;
            const show = !chart.isDatasetVisible(index);
            const last = index === FIELD_FROM ? chart.data.datasets.length - 1 : index;
            for (let i = index; i <= last; i++) chart.setDatasetVisibility(i, show);
            chart.update();
          },
        },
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
