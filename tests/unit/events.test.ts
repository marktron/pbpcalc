import { DateTime } from "luxon";
import { describe, expect, it } from "vitest";
import { pbp2023, pbp2027, type EventData } from "@/data/events";

describe.each([
  ["2023", pbp2023],
  ["2027", pbp2027],
] as [string, EventData][])("event data %s", (_, event) => {
  it("starts at zero and ends at the total distance", () => {
    expect(event.stops[0]).toMatchObject({ type: "START", distanceKm: 0 });
    expect(event.stops.at(-1)).toMatchObject({
      type: "END",
      distanceKm: event.totalDistanceKm,
    });
  });

  it("has exactly one start and one finish", () => {
    expect(event.stops.filter((s) => s.type === "START")).toHaveLength(1);
    expect(event.stops.filter((s) => s.type === "END")).toHaveLength(1);
  });

  it("has distances that only increase", () => {
    for (let i = 1; i < event.stops.length; i++) {
      expect(event.stops[i]!.distanceKm).toBeGreaterThan(
        event.stops[i - 1]!.distanceKm,
      );
    }
  });

  it("has unique stop and wave ids", () => {
    const stopIds = event.stops.map((s) => s.id);
    const waveIds = event.waves.map((w) => w.id);
    expect(new Set(stopIds).size).toBe(stopIds.length);
    expect(new Set(waveIds).size).toBe(waveIds.length);
  });

  it("has a default wave that exists", () => {
    expect(event.waves.some((w) => w.id === event.defaultWaveId)).toBe(true);
  });

  it("has valid wave start times in the event year", () => {
    for (const wave of event.waves) {
      const start = DateTime.fromISO(wave.start, { zone: event.timeZone });
      expect(start.isValid, wave.id).toBe(true);
      expect(start.year).toBe(event.year);
    }
  });

  it("has closing times that increase along the route and with the time limit", () => {
    const withClosing = event.stops.filter((s) => s.closingMinutes);
    withClosing.forEach((stop, i) => {
      const c = stop.closingMinutes!;
      expect(c[80]).toBeLessThan(c[84]);
      expect(c[84]).toBeLessThan(c[90]);
      const prev = withClosing[i - 1]?.closingMinutes;
      if (prev) expect(c[90]).toBeGreaterThan(prev[90]);
    });
  });
});

describe("2027 as published by ACP on 2026-12-25", () => {
  it("has the 16 stages in order", () => {
    expect(pbp2027.stops.slice(1).map((s) => s.name)).toEqual([
      "Mortagne-au-Perche",
      "Villaines-la-Juhel",
      "Fougères",
      "Tinténiac",
      "Pontivy",
      "Pleyben",
      "Brest",
      "Callac",
      "Loudéac",
      "Tinténiac",
      "Roz-sur-Couesnon",
      "Fougères",
      "Villaines-la-Juhel",
      "Mortagne-au-Perche",
      "Chartres",
      "Rambouillet",
    ]);
  });

  it("marks only the published distances as confirmed", () => {
    expect(
      pbp2027.stops.filter((s) => s.distanceConfirmed).map((s) => [s.id, s.distanceKm]),
    ).toEqual([
      ["start", 0],
      ["mortagne-out", 119],
      ["brest", 590],
      ["finish", 1220],
    ]);
  });

  it("treats outbound Mortagne as food only", () => {
    expect(pbp2027.stops.find((s) => s.id === "mortagne-out")?.type).toBe("FOOD");
    expect(pbp2027.stops.find((s) => s.id === "mortagne-back")?.type).toBe("CONTROL");
  });

  it("has the published start windows", () => {
    const starts = (limit: number) =>
      pbp2027.waves.filter((w) => w.timeLimit === limit).map((w) => w.start.slice(5));
    expect(starts(80)).toEqual(["08-22T16:00", "08-22T16:15", "08-22T16:30", "08-22T16:45"]);
    expect(starts(90)[0]).toBe("08-22T17:00");
    expect(starts(90)[1]).toBe("08-22T17:15");
    expect(starts(90)[2]).toBe("08-22T17:45");
    expect(starts(90).at(-1)).toBe("08-22T21:15");
    expect(starts(90)).toHaveLength(17);
    expect(starts(84)).toEqual([
      "08-23T05:00", "08-23T05:15", "08-23T05:30", "08-23T05:45", "08-23T06:00",
    ]);
  });

  it("starts on a Sunday", () => {
    const first = DateTime.fromISO(pbp2027.waves[0]!.start, { zone: "Europe/Paris" });
    expect(first.weekdayLong).toBe("Sunday");
  });
});
