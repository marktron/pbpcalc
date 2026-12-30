import { describe, expect, it } from "vitest";
import { pbp2023, pbp2027 } from "@/data/events";
import { strings } from "@/lib/i18n";
import { computePlan, type PlanSettings } from "@/lib/plan";
import {
  chartConfig,
  chartPoints,
  distanceLabel,
  legendLines,
  tableRows,
  tooltipText,
  waveGroups,
  summary,
  visibleTicks,
} from "@/lib/view";

const en = strings.en;
const fr = strings.fr;
const settings = (over: Partial<PlanSettings> = {}): PlanSettings => ({
  waveId: "G",
  avgSpeedKmh: 20,
  avgStopHours: 0.5,
  overrides: {},
  ...over,
});

describe("wave picker", () => {
  it("builds 2023 labels from the data, so picker and calculation cannot disagree", () => {
    const groups = waveGroups(pbp2023, en, "en");
    expect(groups.map((g) => g.label)).toEqual(["80 hours", "90 hours", "84 hours"]);
    expect(groups[0]!.options[0]).toEqual({ id: "A", label: "A – 16:00" });
    const v = groups[2]!.options.find((o) => o.id === "V")!;
    const start = pbp2023.waves.find((w) => w.id === "V")!.start;
    expect(v.label).toBe(`V – ${start.slice(11)}`);
    expect(groups.flatMap((g) => g.options)).toHaveLength(pbp2023.waves.length);
  });

  it("labels 2027 waves by day and time until letters exist", () => {
    const groups = waveGroups(pbp2027, en, "en");
    expect(groups.map((g) => g.label)).toEqual(["80 hours", "90 hours", "84 hours"]);
    expect(groups[0]!.options[0]!.label).toBe("Sun 16:00");
    expect(groups[1]!.options.slice(0, 3).map((o) => o.label)).toEqual([
      "Sun 17:00 (special machines)",
      "Sun 17:15 (women's wave)",
      "Sun 17:45",
    ]);
    expect(groups[2]!.options.at(-1)!.label).toBe("Mon 06:00 (all bikes)");
  });

  it("localizes labels", () => {
    const groups = waveGroups(pbp2027, fr, "fr");
    expect(groups[1]!.label).toBe("90 heures");
    expect(groups[2]!.options[0]!.label).toBe("lun. 05:00");
  });
});

describe("timing table rows", () => {
  it("has no arrival at the start and no departure at the finish", () => {
    const rows = tableRows(computePlan(pbp2023, settings()), en, "en");
    expect(rows[0]).toMatchObject({ isStart: true, arrival: null, elapsed: "00:00" });
    expect(rows.at(-1)).toMatchObject({ isFinish: true, departure: null, elapsed: "70:00" });
  });

  it("shows the day name only when the day changes", () => {
    const rows = tableRows(computePlan(pbp2023, settings()), en, "en");
    expect(rows[0]!.departure).toBe("Sun 17:30");
    // Mortagne: in 23:27, out 23:57, same day as the start.
    expect(rows[1]).toMatchObject({ arrival: "23:27", departure: "23:57" });
    // Villaines: in 04:09 the next morning.
    expect(rows[2]!.arrival).toBe("Mon 04:09");
    expect(rows[2]!.departure).toBe("04:39");
  });

  it("uses French day names", () => {
    const rows = tableRows(computePlan(pbp2023, settings()), fr, "fr");
    expect(rows[0]!.departure).toBe("dim. 17:30");
    expect(rows[2]!.arrival).toBe("lun. 04:09");
  });

  it("warns at a closed control with its closing time", () => {
    const rows = tableRows(computePlan(pbp2023, settings({ avgSpeedKmh: 12 })), en, "en");
    const villaines = rows.find((r) => r.row.stop.id === "villaines-la-juhel-out")!;
    expect(villaines.warning).toBe("Control closed at 06:59");
    const mortagne = rows.find((r) => r.row.stop.id === "mortagne-au-perche-out")!;
    expect(mortagne.warning).toBeNull();
  });

  it("marks a warning based on an estimated closing time", () => {
    const rows = tableRows(
      computePlan(pbp2027, settings({ waveId: "sun-1745", avgSpeedKmh: 12 })),
      en,
      "en",
    );
    const villaines = rows.find((r) => r.row.stop.id === "villaines-out")!;
    expect(villaines.warning).toMatch(/^Control closed at ≈ \d\d:\d\d$/);
  });

  it("gives time in hand at arrival, blank at the start", () => {
    const rows = tableRows(computePlan(pbp2023, settings()), en, "en");
    expect(rows[0]!.timeInHand).toBeNull();
    expect(rows[0]!.behind).toBe(false);
    // Villaines closes at 13:29 elapsed; arrival at 20 km/h is 10:39.
    expect(rows[2]!.timeInHand).toBe("02:50");
    expect(rows[2]!.behind).toBe(false);
    // The finish is measured against the time limit: 90 h minus 70 h.
    expect(rows.at(-1)!.timeInHand).toBe("20:00");
  });

  it("shows negative time in hand when the rider arrives after closing", () => {
    const rows = tableRows(computePlan(pbp2023, settings({ avgSpeedKmh: 12 })), en, "en");
    const villaines = rows.find((r) => r.row.stop.id === "villaines-la-juhel-out")!;
    expect(villaines.timeInHand).toMatch(/^-\d\d:\d\d$/);
    expect(villaines.behind).toBe(true);
  });

  it("marks time in hand against an estimated closing time", () => {
    const rows = tableRows(computePlan(pbp2027, settings({ waveId: "sun-1745" })), en, "en");
    expect(rows.find((r) => r.row.stop.id === "brest")!.timeInHand).toMatch(/^≈ \d\d:\d\d$/);
    // The finish closes at the time limit, which is not an estimate.
    expect(rows.at(-1)!.timeInHand).toMatch(/^\d\d:\d\d$/);
  });

  it("warns at the finish when over the limit", () => {
    const rows = tableRows(
      computePlan(pbp2023, settings({ avgSpeedKmh: 15, avgStopHours: 1 })),
      en,
      "en",
    );
    expect(rows.at(-1)!.warning).toBe("Over the 90 hour limit");
  });

  it("has no warnings on a comfortable plan", () => {
    const rows = tableRows(computePlan(pbp2023, settings({ avgSpeedKmh: 25 })), en, "en");
    expect(rows.every((r) => r.warning === null)).toBe(true);
  });
});

describe("summary", () => {
  it("gives the finish, elapsed time and time in hand", () => {
    const plan = computePlan(pbp2023, settings());
    expect(summary(plan, "en")).toEqual({
      finish: "Wed 15:30",
      elapsed: "70:00",
      inHand: "20:00",
      overLimit: false,
    });
  });

  it("shows a late plan as over the limit with a negative margin", () => {
    const plan = computePlan(pbp2023, settings({ avgSpeedKmh: 15, avgStopHours: 1 }));
    const result = summary(plan, "fr");
    expect(result.overLimit).toBe(true);
    expect(result.inHand).toMatch(/^-\d\d:\d\d$/);
    expect(result.finish).toMatch(/^[a-zé]+\. \d\d:\d\d$/);
  });
});

describe("closing time hints in the table", () => {
  it("says when each stop closes, except the start and the finish", () => {
    const rows = tableRows(computePlan(pbp2023, settings()), en, "en");
    expect(rows[0]!.closes).toBeNull();
    expect(rows[2]!.closes).toBe("Control closes: Mon 06:59");
    expect(rows.at(-1)!.closes).toBeNull();
  });
});

describe("distance labels", () => {
  it("marks placeholder distances", () => {
    const plan = computePlan(pbp2027, settings({ waveId: "sun-1745" }));
    const label = (id: string) => distanceLabel(plan.rows.find((r) => r.stop.id === id)!);
    expect(label("brest")).toBe("590");
    expect(label("pontivy")).toMatch(/^≈ \d+$/);
  });
});

describe("chart", () => {
  const plan = computePlan(pbp2023, settings());

  it("plots arrival and departure for each stop, one point at each end", () => {
    const points = chartPoints(plan);
    expect(points).toHaveLength(2 * pbp2023.stops.length - 2);
    expect(points[0]).toEqual({ x: 0, y: 0, rowIndex: 0, kind: "departure" });
    expect(points[1]).toMatchObject({ x: 119, rowIndex: 1, kind: "arrival" });
    expect(points[2]).toMatchObject({ x: 119, rowIndex: 1, kind: "departure" });
    expect(points.at(-1)).toMatchObject({ x: 1220, kind: "arrival" });
    expect(points.at(-1)!.y).toBeCloseTo(70, 10);
  });

  it("describes a control in the tooltip", () => {
    expect(tooltipText(plan, { rowIndex: 2, kind: "arrival" }, en, "en")).toEqual({
      title: "Villaines-la-Juhel 203 km",
      label: "Arrival time: Mon 04:09",
      closes: "Control closes: Mon 06:59",
      timeInHand: "Time in hand: 02:50",
      next: "Distance to Fougères: 90 km",
    });
    expect(tooltipText(plan, { rowIndex: 2, kind: "departure" }, en, "en")!.label).toBe(
      "Departure time: Mon 04:39",
    );
  });

  it("takes the stop out of the time in hand on departure", () => {
    expect(
      tooltipText(plan, { rowIndex: 2, kind: "departure" }, en, "en")!.timeInHand,
    ).toBe("Time in hand: 02:20");
  });

  it("shows negative time in hand when behind", () => {
    const slow = computePlan(pbp2023, settings({ avgSpeedKmh: 12 }));
    expect(tooltipText(slow, { rowIndex: 2, kind: "arrival" }, en, "en")!.timeInHand).toMatch(
      /^Time in hand: -\d\d:\d\d$/,
    );
  });

  it("has no next stop at the finish and no closing line without data", () => {
    const last = plan.rows.length - 1;
    const finish = tooltipText(plan, { rowIndex: last, kind: "arrival" }, en, "en")!;
    expect(finish.next).toBeNull();
    expect(finish.closes).toBeNull();
    expect(finish.timeInHand).toBe("Time in hand: 20:00");

    const p27 = computePlan(pbp2027, settings({ waveId: "sun-1745" }));
    const pontivy = tooltipText(p27, { rowIndex: 5, kind: "arrival" }, fr, "fr")!;
    expect(pontivy.closes).toMatch(/ ≈ lun\. \d\d:\d\d$/);
    expect(pontivy.closes!.startsWith(fr.chart.controlCloses)).toBe(true);
    const bare = computePlan(
      { ...pbp2027, closingReference: undefined },
      settings({ waveId: "sun-1745" }),
    );
    expect(tooltipText(bare, { rowIndex: 5, kind: "arrival" }, fr, "fr")!.closes).toBeNull();
    expect(pontivy.title).toMatch(/^Pontivy ≈ \d+ km$/);
  });

  it("returns nothing for a point that is not a stop", () => {
    expect(tooltipText(plan, { rowIndex: -1, kind: "arrival" }, en, "en")).toBeNull();
  });

  it("draws one night box per night, spanning the whole route left to right", () => {
    const { options } = chartConfig(plan, pbp2023, en, "en");
    const boxes = Object.values(
      (options.plugins!.annotation as { annotations: Record<string, any> }).annotations,
    );
    expect(boxes).toHaveLength(4);
    for (const box of boxes) {
      expect(box.xMin).toBe(0);
      expect(box.xMax).toBe(1220);
      expect(box.yMax).toBeGreaterThan(box.yMin);
    }
  });

  it("scales the axes to the route and time limit, even for a slow plan", () => {
    const { options, data } = chartConfig(plan, pbp2023, en, "en");
    const scales = options.scales as Record<string, { max: number }>;
    expect(scales.x!.max).toBe(1220);
    expect(scales.y!.max).toBe(90);
    expect(data.datasets[1]!.data.at(-1)).toMatchObject({ x: 1220, y: 90 });

    const slow = computePlan(pbp2023, settings({ avgSpeedKmh: 15, avgStopHours: 1 }));
    const slowScales = chartConfig(slow, pbp2023, en, "en").options.scales as Record<
      string,
      { max: number }
    >;
    expect(slow.finishHours).toBeGreaterThan(90);
    expect(slowScales.y!.max).toBe(90);
  });

  it("ends the axis at the chosen wave's limit and keeps night boxes inside it", () => {
    for (const [waveId, limit] of [["A", 80], ["W", 84], ["G", 90]] as const) {
      const slow = computePlan(pbp2023, settings({ waveId, avgSpeedKmh: 8, avgStopHours: 2 }));
      const { options } = chartConfig(slow, pbp2023, en, "en");
      expect((options.scales as Record<string, { max: number }>).y!.max).toBe(limit);
      const boxes = Object.values(
        (options.plugins!.annotation as { annotations: Record<string, { yMin: number; yMax: number }> })
          .annotations,
      );
      expect(boxes.length).toBeGreaterThan(0);
      for (const box of boxes) {
        expect(box.yMin).toBeLessThan(limit);
        expect(box.yMax).toBeLessThanOrEqual(limit);
      }
    }
  });

  it("formats axis numbers in the page language", () => {
    expect(chartConfig(plan, pbp2023, strings.de, "de").options.locale).toBe("de");
    expect(chartConfig(plan, pbp2023, en, "en").options.locale).toBe("en");
  });

  it("draws the closing times as the line to stay under", () => {
    const line = chartConfig(plan, pbp2023, en, "en").data.datasets[1]!;
    expect(line.label).toBe("Control closing times");
    // The start, then every stop at its 90 hour closing time.
    expect(line.data).toHaveLength(pbp2023.stops.length);
    expect(line.data[0]).toMatchObject({ x: 0, y: 0 });
    expect(line.data[2]).toMatchObject({ x: 203, y: 809 / 60 });
    expect(line.data.at(-1)).toMatchObject({ x: 1220, y: 90 });

    const p84 = computePlan(pbp2023, settings({ waveId: "W" }));
    const line84 = chartConfig(p84, pbp2023, fr, "fr").data.datasets[1]!;
    expect(line84.label).toBe("Fermeture des contrôles");
    expect(line84.data[2]).toMatchObject({ x: 203, y: 744 / 60 });
    expect(line84.data.at(-1)).toMatchObject({ x: 1220, y: 84 });
  });

  it("marks the closing line as estimated while the times are estimates", () => {
    const p27 = computePlan(pbp2027, settings({ waveId: "sun-1745" }));
    expect(chartConfig(p27, pbp2027, en, "en").data.datasets[1]!.label).toBe(
      "≈ Control closing times",
    );
  });

  it("falls back to a straight average when there are no closing times at all", () => {
    const bare = { ...pbp2027, closingReference: undefined };
    const p84 = computePlan(bare, settings({ waveId: "mon-0500" }));
    const line = chartConfig(p84, bare, fr, "fr").data.datasets[1]!;
    expect(line.label).toBe(fr.chart.limitAverage.replace("{0}", "84"));
    expect(line.data).toEqual([
      { x: 0, y: 0, rowIndex: -1, kind: "departure" },
      { x: 1220, y: 84, rowIndex: -1, kind: "arrival" },
    ]);
  });

  it("puts a tick at every stop on both x axes: distances above, towns below", () => {
    const { options } = chartConfig(plan, pbp2023, en, "en");
    const { x, towns } = options.scales as Record<string, any>;
    for (const scale of [x, towns]) {
      const axis = { ticks: [] as { value: number }[] };
      scale.afterBuildTicks(axis);
      expect(axis.ticks.map((tick) => tick.value)).toEqual(pbp2023.stops.map((s) => s.distanceKm));
      expect(scale.max).toBe(1220);
    }
    expect(x.ticks.callback(604.3, 9)).toBe("604");
    expect(towns.ticks.callback(604.3, 9)).toBe("Brest");
    expect(towns.ticks.callback(0, 0)).toBe("Rambouillet");
    // A narrow chart drops the town names and keeps the distances.
    expect(towns.ticks.callback.call({ chart: { width: 360 } }, 604.3, 9)).toBe("");
    expect(towns.ticks.callback.call({ chart: { width: 1100 } }, 604.3, 9)).toBe("Brest");
  });

  it("hides a tick label that would collide with its neighbour", () => {
    // Spacing comes from the chart's width alone: the scale's own pixel
    // positions are not reliable while it is still being laid out.
    const scale = {
      chart: { width: 370 },
      min: 0,
      max: 300,
      ticks: [{ value: 0 }, { value: 100 }, { value: 110 }, { value: 300 }],
      getPixelForValue: () => 0,
    };
    const { x } = chartConfig(plan, pbp2023, en, "en").options.scales as Record<string, any>;
    expect(scale.ticks.map((t, i) => x.ticks.callback.call(scale, t.value, i))).toEqual([
      "0",
      "100",
      "",
      "300",
    ]);
  });

  it("gives both lines a line swatch and the field one block", () => {
    const { options, data } = chartConfig(plan, pbp2023, en, "en");
    const chart = { data, isDatasetVisible: () => true };
    const labels = (options.plugins!.legend!.labels as any).generateLabels(chart);
    expect(labels.map((l: any) => [l.text, l.pointStyle, l.lineDash])).toEqual([
      ["Projected Time", "line", []],
      ["Control closing times", "line", [6, 4]],
      ["2023 riders (middle 50% and 80%)", "rect", undefined],
    ]);
  });

  it("stacks the legend tighter on a phone, with the field's entry on two lines", () => {
    const { options, data } = chartConfig(plan, pbp2023, en, "en", true);
    const legend = options.plugins!.legend!.labels as any;
    expect(legend.padding).toBe(12);
    const labels = legend.generateLabels({ data, isDatasetVisible: () => true });
    expect(labels.map((l: any) => l.text)).toEqual([
      "Projected Time",
      "Control closing times",
      ["2023 riders", "(middle 50% and 80%)"],
    ]);
    const wide = chartConfig(plan, pbp2023, en, "en").options.plugins!.legend!.labels as any;
    expect(wide.padding).toBe(28);
  });

  it("can break the field's legend entry before its bracket in every language", () => {
    for (const [locale, s] of Object.entries(strings)) {
      const lines = legendLines(s.chart.fieldBand.replace("{0}", "2023"));
      expect(lines, locale).toHaveLength(2);
      expect(lines[0], locale).toContain("2023");
      expect(lines[1], locale).toMatch(/^[(（].*50.*80.*[)）]$/);
    }
    expect(legendLines("No bracket")).toEqual(["No bracket"]);
  });

  it("draws the earlier riders behind the plan as two bands and a middle line", () => {
    const { data } = chartConfig(plan, pbp2023, en, "en");
    expect(data.datasets).toHaveLength(7);
    // The plan and the limit line keep their places.
    expect(data.datasets[0]!.label).toBe("Projected Time");
    expect(data.datasets[1]!.label).toBe("Control closing times");
    const field = data.datasets.slice(2) as any[];
    expect(field.map((d) => d.fill)).toEqual(["+1", undefined, "+1", undefined, undefined]);
    // Wave G left at 17:30; half the 2023 field was at Brest by Tuesday 08:50.
    const brest = (d: any) => d.data.find((p: any) => p.x === 604.3).y;
    expect(field.map(brest)).toEqual(
      [43.54, 62.9, 49.83, 59.57, 56.84].map((h) => expect.closeTo(h - 17.5, 2)),
    );
    for (const d of field) {
      expect(d.data).toHaveLength(pbp2023.field!.length);
      expect(d.pointRadius).toBe(0);
      expect(d.pointHitRadius).toBe(0);
    }
    // The chart tells datasets apart by label when the plan changes.
    expect(new Set(data.datasets.map((d) => d.label)).size).toBe(7);
    // Only the middle rider has a stroke.
    expect(field.map((d) => d.borderWidth)).toEqual([0, 0, 0, 0, 1]);
  });

  it("uses the 2023 riders on the 2027 chart, named by their year", () => {
    const p27 = computePlan(pbp2027, settings({ waveId: "sun-1745" }));
    const { data } = chartConfig(p27, pbp2027, fr, "fr");
    expect(data.datasets).toHaveLength(7);
    expect(data.datasets[2]!.label).toBe("Participants 2023 (50 % et 80 % centraux)");
    expect((data.datasets[6]!.data as any[]).at(-1)).toMatchObject({ x: 1220 });
  });

  it("draws no field when there is none to draw", () => {
    const bare = { ...pbp2027, fieldReference: undefined };
    const p27 = computePlan(bare, settings({ waveId: "sun-1745" }));
    const { data, options } = chartConfig(p27, bare, en, "en");
    expect(data.datasets).toHaveLength(2);
    const chart = { data, isDatasetVisible: () => true };
    expect((options.plugins!.legend!.labels as any).generateLabels(chart)).toHaveLength(2);
  });

  it("keeps tooltips to the rider's own line", () => {
    const { options } = chartConfig(plan, pbp2023, en, "en");
    const filter = options.plugins!.tooltip!.filter as any;
    expect(filter({ datasetIndex: 0 })).toBe(true);
    for (let i = 1; i < 7; i++) expect(filter({ datasetIndex: i })).toBe(false);
  });

  it("shows and hides the whole field from its one legend entry", () => {
    const { options, data } = chartConfig(plan, pbp2023, en, "en");
    const visible = data.datasets.map(() => true);
    let updates = 0;
    const chart = {
      data,
      isDatasetVisible: (i: number) => visible[i],
      setDatasetVisibility: (i: number, on: boolean) => (visible[i] = on),
      update: () => updates++,
    };
    const click = options.plugins!.legend!.onClick as any;
    click({}, { datasetIndex: 2 }, { chart });
    expect(visible).toEqual([true, true, false, false, false, false, false]);
    click({}, { datasetIndex: 2 }, { chart });
    expect(visible.every(Boolean)).toBe(true);
    // The two lines still toggle on their own.
    click({}, { datasetIndex: 1 }, { chart });
    expect(visible).toEqual([true, false, true, true, true, true, true]);
    expect(updates).toBe(3);
  });
});

describe("tick label thinning", () => {
  it("keeps labels that are far enough apart", () => {
    expect(visibleTicks([0, 50, 100], 30)).toEqual([true, true, true]);
  });

  it("drops a label too close to the one before it", () => {
    expect(visibleTicks([0, 50, 60, 100], 30)).toEqual([true, true, false, true]);
  });

  it("always keeps the last label, at the cost of the one before", () => {
    expect(visibleTicks([0, 50, 90, 100], 30)).toEqual([true, true, false, true]);
    expect(visibleTicks([0], 30)).toEqual([true]);
    expect(visibleTicks([], 30)).toEqual([]);
  });
});

describe("translations", () => {
  const keys = (o: object, prefix = ""): string[] =>
    Object.entries(o).flatMap(([k, v]) =>
      typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
    );
  const get = (o: any, path: string) => path.split(".").reduce((a, k) => a[k], o) as string;
  const tokens = (text: string) => [...text.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();

  it("has the same keys in both languages", () => {
    expect(keys(fr)).toEqual(keys(en));
  });

  it("uses the same placeholders in both languages", () => {
    for (const key of keys(en)) {
      expect(tokens(get(fr, key)), key).toEqual(tokens(get(en, key)));
    }
  });

  it("has no empty strings", () => {
    for (const key of keys(en)) {
      expect(get(en, key).trim(), key).not.toBe("");
      expect(get(fr, key).trim(), key).not.toBe("");
    }
  });
});
