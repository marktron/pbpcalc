import { describe, expect, it } from "vitest";
import { pbp2023, pbp2027 } from "@/data/events";
import type { EventData } from "@/data/events";
import {
  computePlan,
  findWave,
  isNight,
  nightAdjustedRideHours,
  NIGHT_SLOWDOWN,
  provisionalStatus,
  waveStart,
  type Override,
  type PlanSettings,
} from "@/lib/plan";
import legacy from "../fixtures/legacy-2023.json";

const settings = (over: Partial<PlanSettings> = {}): PlanSettings => ({
  waveId: "G",
  avgSpeedKmh: 20,
  avgStopHours: 0.5,
  overrides: {},
  ...over,
});

const row = (plan: ReturnType<typeof computePlan>, id: string) => {
  const found = plan.rows.find((r) => r.stop.id === id);
  if (!found) throw new Error(`no row ${id}`);
  return found;
};

describe("matches the 2023 Gatsby site", () => {
  // The old code rounded to 3 decimals at every step, so its error grows
  // along the route. 0.02 h is a little over a minute.
  const TOLERANCE_HOURS = 0.02;

  for (const scenario of legacy.scenarios) {
    it(`reproduces the "${scenario.name}" scenario`, () => {
      const overrides: Record<string, Override> = {};
      for (const [index, o] of Object.entries(scenario.overrides) as [
        string,
        { speedToControl?: number; timeAtControl?: number },
      ][]) {
        const stop = pbp2023.stops[Number(index)]!;
        overrides[stop.id] = {
          ...(o.speedToControl ? { speedKmh: o.speedToControl } : {}),
          ...(o.timeAtControl ? { stopHours: o.timeAtControl } : {}),
        };
      }
      const plan = computePlan(
        pbp2023,
        settings({
          avgSpeedKmh: scenario.avgSpeed,
          avgStopHours: scenario.avgCtrlTime,
          overrides,
        }),
      );

      // The old output is a flat list: start, then arrival + departure for
      // each stop, then arrival only at the finish.
      const flat = plan.rows.flatMap((r, i) =>
        i === 0 || i === plan.rows.length - 1
          ? [r.arrivalHours]
          : [r.arrivalHours, r.departureHours],
      );
      expect(flat).toHaveLength(scenario.points.length);
      scenario.points.forEach((point, i) => {
        expect(Math.abs(flat[i]! - point.elapsedTime)).toBeLessThan(
          TOLERANCE_HOURS,
        );
      });
    });
  }
});

describe("start time", () => {
  it("is in Europe/Paris whatever the machine timezone is", () => {
    expect(process.env.TZ).toBe("America/Toronto");
    const plan = computePlan(pbp2023, settings());
    expect(plan.start.toISO()).toBe("2023-08-20T17:30:00.000+02:00");
    expect(plan.start.zoneName).toBe("Europe/Paris");
  });

  it("puts 84h waves on the following morning", () => {
    const plan = computePlan(pbp2023, settings({ waveId: "W" }));
    expect(plan.start.toISO()).toBe("2023-08-21T05:00:00.000+02:00");
    expect(plan.timeLimit).toBe(84);
  });

  it("falls back to the default wave when the saved one no longer exists", () => {
    const plan = computePlan(pbp2027, settings({ waveId: "G" }));
    expect(plan.wave.id).toBe(pbp2027.defaultWaveId);
    expect(plan.start.isValid).toBe(true);
  });
});

describe("legs and stops", () => {
  it("rides each leg at the average speed and stops for the average time", () => {
    const plan = computePlan(pbp2023, settings());
    const mortagne = row(plan, "mortagne-au-perche-out");
    expect(mortagne.legKm).toBe(119);
    expect(mortagne.arrivalHours).toBeCloseTo(5.95, 10);
    expect(mortagne.departureHours).toBeCloseTo(6.45, 10);
    expect(mortagne.arrival.toISO()).toBe("2023-08-20T23:27:00.000+02:00");
  });

  it("has no leg into the start and no stop at the finish", () => {
    const plan = computePlan(pbp2023, settings());
    const first = plan.rows[0]!;
    const last = plan.rows.at(-1)!;
    expect(first.speedKmh).toBeNull();
    expect(first.arrivalHours).toBe(0);
    expect(first.departureHours).toBe(0);
    expect(last.stopHours).toBeNull();
    expect(last.departureHours).toBe(last.arrivalHours);
    expect(plan.finishHours).toBe(last.arrivalHours);
  });

  it("applies a per-stop speed to the leg arriving at that stop only", () => {
    const base = computePlan(pbp2023, settings());
    const plan = computePlan(
      pbp2023,
      settings({ overrides: { "villaines-la-juhel-out": { speedKmh: 28 } } }),
    );
    expect(row(plan, "mortagne-au-perche-out").arrivalHours).toBe(
      row(base, "mortagne-au-perche-out").arrivalHours,
    );
    const villaines = row(plan, "villaines-la-juhel-out");
    expect(villaines.speedKmh).toBe(28);
    expect(villaines.arrivalHours).toBeCloseTo(6.45 + 84 / 28, 10);
  });

  it("honours a zero-hour stop instead of falling back to the average", () => {
    const plan = computePlan(
      pbp2023,
      settings({ overrides: { "mortagne-au-perche-out": { stopHours: 0 } } }),
    );
    const mortagne = row(plan, "mortagne-au-perche-out");
    expect(mortagne.stopHours).toBe(0);
    expect(mortagne.departureHours).toBe(mortagne.arrivalHours);
  });

  it("ignores unusable speeds rather than producing infinite times", () => {
    const plan = computePlan(
      pbp2023,
      settings({
        avgSpeedKmh: 0,
        overrides: { brest: { speedKmh: Number.NaN } },
      }),
    );
    expect(plan.rows.every((r) => Number.isFinite(r.arrivalHours))).toBe(true);
    expect(row(plan, "brest").speedKmh).toBe(20);
  });

  it("keeps stops apart even when two share a distance", () => {
    const event: EventData = {
      ...pbp2023,
      stops: [
        pbp2023.stops[0]!,
        { id: "a", name: "A", type: "FOOD", distanceKm: 100, distanceConfirmed: true },
        { id: "b", name: "B", type: "CONTROL", distanceKm: 100, distanceConfirmed: true },
        { id: "finish", name: "End", type: "END", distanceKm: 200, distanceConfirmed: true },
      ],
      totalDistanceKm: 200,
    };
    const plan = computePlan(
      event,
      settings({ overrides: { b: { stopHours: 2 } } }),
    );
    expect(plan.rows.map((r) => r.stop.id)).toEqual(["start", "a", "b", "finish"]);
    expect(row(plan, "a").stopHours).toBe(0.5);
    expect(row(plan, "b").stopHours).toBe(2);
    expect(row(plan, "b").arrivalHours).toBeCloseTo(5.5, 10);
  });
});

describe("closing times", () => {
  it("uses the closing time for the rider's own time limit", () => {
    const ninety = computePlan(pbp2023, settings({ waveId: "G" }));
    const eighty = computePlan(pbp2023, settings({ waveId: "A" }));
    expect(row(ninety, "villaines-la-juhel-out").closingHours).toBeCloseTo(809 / 60, 10);
    expect(row(eighty, "villaines-la-juhel-out").closingHours).toBeCloseTo(713 / 60, 10);
    expect(row(ninety, "villaines-la-juhel-out").closing?.toISO()).toBe(
      "2023-08-21T06:59:00.000+02:00",
    );
  });

  it("flags a control reached after it closed", () => {
    const plan = computePlan(pbp2023, settings({ avgSpeedKmh: 12 }));
    expect(row(plan, "villaines-la-juhel-out").late).toBe(true);
  });

  it("never flags a food-only stop as closed", () => {
    const plan = computePlan(pbp2023, settings({ avgSpeedKmh: 12 }));
    const mortagne = row(plan, "mortagne-au-perche-out");
    expect(mortagne.arrivalHours).toBeGreaterThan(mortagne.closingHours!);
    expect(mortagne.late).toBe(false);
  });

  it("flags a finish outside the time limit", () => {
    const slow = computePlan(pbp2023, settings({ avgSpeedKmh: 15, avgStopHours: 1 }));
    expect(slow.overLimit).toBe(true);
    expect(slow.rows.at(-1)!.late).toBe(true);
    const fine = computePlan(pbp2023, settings());
    expect(fine.overLimit).toBe(false);
    expect(fine.rows.at(-1)!.late).toBe(false);
  });

  it("measures time in hand against the published closing time", () => {
    const plan = computePlan(pbp2023, settings());
    const villaines = row(plan, "villaines-la-juhel-out");
    expect(villaines.timeInHandBasis).toBe("closing");
    expect(villaines.timeInHandHours).toBeCloseTo(809 / 60 - villaines.arrivalHours, 10);
  });

  it("falls back to a straight-line average when no closing time is published", () => {
    const noReference = { ...pbp2027, closingReference: undefined };
    const plan = computePlan(noReference, settings({ waveId: "sun-1745" }));
    const pontivy = row(plan, "pontivy");
    expect(pontivy.closingHours).toBeNull();
    expect(pontivy.closingEstimated).toBe(false);
    expect(pontivy.late).toBe(false);
    expect(pontivy.timeInHandBasis).toBe("average");
    expect(pontivy.timeInHandHours).toBeCloseTo(
      (90 / 1220) * pontivy.stop.distanceKm - pontivy.arrivalHours,
      10,
    );
  });

  it("estimates a missing closing time from the reference edition", () => {
    const plan = computePlan(pbp2027, settings({ waveId: "sun-1745" }));
    const brest = row(plan, "brest");
    // 590 km sits between Carhaix (514.9 km, 2058 min) and Brest (604.3 km,
    // 2419 min) on the 2023 90 hour schedule.
    const expected = (2058 + ((2419 - 2058) * (590 - 514.9)) / (604.3 - 514.9)) / 60;
    expect(brest.closingEstimated).toBe(true);
    expect(brest.closingHours).toBeCloseTo(expected, 10);
    expect(brest.timeInHandBasis).toBe("estimate");
    expect(brest.timeInHandHours).toBeCloseTo(expected - brest.arrivalHours, 10);
    expect(row(plan, "start").closingEstimated).toBe(false);
    expect(row(plan, "finish").closingEstimated).toBe(false);
    expect(row(plan, "finish").closingHours).toBe(90);
  });

  it("flags a rider who arrives after an estimated closing time", () => {
    const plan = computePlan(pbp2027, settings({ waveId: "sun-1745", avgSpeedKmh: 12 }));
    expect(row(plan, "villaines-out").late).toBe(true);
    // Not a control, so never late.
    expect(row(plan, "mortagne-out").late).toBe(false);
  });

  it("prefers a published closing time over the estimate", () => {
    const event = {
      ...pbp2027,
      stops: pbp2027.stops.map((s) =>
        s.id === "brest" ? { ...s, closingMinutes: { 80: 2100, 84: 2200, 90: 2300 } } : s,
      ),
    };
    const brest = row(computePlan(event, settings({ waveId: "sun-1745" })), "brest");
    expect(brest.closingEstimated).toBe(false);
    expect(brest.closingHours).toBeCloseTo(2300 / 60, 10);
    expect(brest.timeInHandBasis).toBe("closing");
  });

  it("goes negative when the rider is behind", () => {
    const plan = computePlan(pbp2023, settings({ avgSpeedKmh: 12 }));
    expect(row(plan, "villaines-la-juhel-out").timeInHandHours).toBeLessThan(0);
  });
});

describe("night", () => {
  const at = (iso: string) => waveStart(pbp2023, { ...findWave(pbp2023, "G"), start: iso });

  it("runs from sunset to sunrise inclusive", () => {
    expect(isNight(pbp2023, at("2023-08-20T20:59"))).toBe(false);
    expect(isNight(pbp2023, at("2023-08-20T21:00"))).toBe(true);
    expect(isNight(pbp2023, at("2023-08-21T03:00"))).toBe(true);
    expect(isNight(pbp2023, at("2023-08-21T07:00"))).toBe(true);
    expect(isNight(pbp2023, at("2023-08-21T07:01"))).toBe(false);
  });

  it("marks arrivals and departures after dark", () => {
    const plan = computePlan(pbp2023, settings());
    const mortagne = row(plan, "mortagne-au-perche-out"); // 23:27 → 23:57
    expect(mortagne.arrivalAtNight).toBe(true);
    expect(plan.rows[0]!.departureAtNight).toBe(false); // 17:30
  });

  it("gives an evening start four nights inside 90 hours", () => {
    const plan = computePlan(pbp2023, settings()); // starts 17:30
    expect(plan.nightWindows).toEqual([
      { fromHours: 3.5, toHours: 13.5 },
      { fromHours: 27.5, toHours: 37.5 },
      { fromHours: 51.5, toHours: 61.5 },
      { fromHours: 75.5, toHours: 85.5 },
    ]);
  });

  it("starts a pre-dawn wave inside the first night", () => {
    const plan = computePlan(pbp2023, settings({ waveId: "W" })); // 05:00
    expect(plan.nightWindows[0]).toEqual({ fromHours: 0, toHours: 2 });
    expect(plan.nightWindows[1]).toEqual({ fromHours: 16, toHours: 26 });
    expect(plan.nightWindows.at(-1)!.toHours).toBeLessThanOrEqual(84);
  });

  it("keeps working across a month end", () => {
    const event: EventData = {
      ...pbp2023,
      waves: [{ id: "x", start: "2023-08-30T17:30", timeLimit: 90 }],
      defaultWaveId: "x",
    };
    const plan = computePlan(event, settings({ waveId: "x" }));
    expect(plan.nightWindows).toHaveLength(4);
    expect(plan.nightWindows[2]).toEqual({ fromHours: 51.5, toHours: 61.5 });
    expect(plan.rows.at(-1)!.arrival.month).toBe(9);
  });

  it("extends the windows when the plan runs past the time limit", () => {
    const plan = computePlan(pbp2023, settings({ avgSpeedKmh: 12, avgStopHours: 1 }));
    expect(plan.finishHours).toBeGreaterThan(99.5);
    expect(plan.nightWindows.at(-1)!.fromHours).toBe(99.5);
  });
});

describe("provisional status", () => {
  it("is clear for a fully published event", () => {
    expect(provisionalStatus(pbp2023)).toEqual({
      distances: false,
      closingTimes: false,
      waves: false,
      any: false,
    });
  });

  it("is set while 2027 data is missing", () => {
    expect(provisionalStatus(pbp2027).any).toBe(true);
    // Estimated closing times do not count as published.
    expect(provisionalStatus(pbp2027).closingTimes).toBe(true);
  });
});

describe("night slowdown", () => {
  // Wave G starts Sunday 17:30: nights run 3.5-13.5 h, 27.5-37.5 h, 51.5-61.5 h, 75.5-85.5 h.
  const start = waveStart(pbp2023, findWave(pbp2023, "G"));
  const ride = (fromHours: number, km: number, speed = 20) =>
    nightAdjustedRideHours(pbp2023, start, fromHours, km, speed);

  it("holds the measured slowdown for each night, none on the first", () => {
    expect(NIGHT_SLOWDOWN).toEqual([0, 0.11, 0.12, 0.1]);
  });

  it("is off unless asked for", () => {
    const flat = computePlan(pbp2023, settings());
    expect(computePlan(pbp2023, settings({ nightSlowdown: false })).finishHours).toBe(
      flat.finishHours,
    );
    expect(flat.rows.every((r) => r.effectiveSpeedKmh === r.speedKmh)).toBe(true);
  });

  it("rides by day and through the first night at the set speed", () => {
    expect(ride(0, 60)).toBeCloseTo(3, 10); // 17:30 to 20:30
    expect(ride(4, 100)).toBeCloseTo(5, 10); // wholly inside night 1
    expect(ride(14, 200)).toBeCloseTo(10, 10); // Monday daytime
  });

  it("slows a leg inside the second, third and fourth nights", () => {
    expect(ride(28, 50)).toBeCloseTo(50 / (20 * 0.89), 10);
    expect(ride(52, 50)).toBeCloseTo(50 / (20 * 0.88), 10);
    expect(ride(76, 50)).toBeCloseTo(50 / (20 * 0.9), 10);
  });

  it("slows only the dark part of a leg that crosses sunset or sunrise", () => {
    // One hour of daylight covers 20 km, the other 20 km are ridden at 17.8.
    expect(ride(26.5, 40)).toBeCloseTo(1 + 20 / 17.8, 10);
    // Half an hour of night covers 8.9 km, the rest is daylight.
    expect(ride(37, 30)).toBeCloseTo(0.5 + (30 - 8.9) / 20, 10);
    // Right through the second night: 10 h at 17.8, with daylight either side.
    expect(ride(27, 10 + 178 + 10)).toBeCloseTo(0.5 + 10 + 0.5, 10);
  });

  it("counts nights from the event's first day for a Monday start", () => {
    const monday = waveStart(pbp2023, findWave(pbp2023, "W")); // 05:00
    const from = (hours: number, km: number) =>
      nightAdjustedRideHours(pbp2023, monday, hours, km, 20);
    expect(from(0, 40)).toBeCloseTo(2, 10); // before sunrise is still night 1
    expect(from(17, 17.8)).toBeCloseTo(1, 10); // Monday evening is night 2
    expect(from(41, 17.6)).toBeCloseTo(1, 10); // Tuesday evening is night 3
  });

  it("agrees with a step-by-step ride, even at a crawl", () => {
    const stepByStep = (fromHours: number, km: number, speed: number) => {
      const dt = 0.001;
      let t = fromHours;
      let left = km;
      while (left > 0) {
        const night = Math.floor((t - 3.5) / 24);
        const dark = t - 3.5 - night * 24 < 10;
        const slow = dark ? (NIGHT_SLOWDOWN[Math.min(night, 3)] ?? 0) : 0;
        left -= speed * (1 - slow) * dt;
        t += dt;
      }
      return t - fromHours;
    };
    expect(ride(5, 1220, 14)).toBeCloseTo(stepByStep(5, 1220, 14), 1);
    expect(ride(30, 700, 3)).toBeCloseTo(stepByStep(30, 700, 3), 1);
    expect(ride(0, 1220, 1)).toBeCloseTo(stepByStep(0, 1220, 1), 1);
    expect(Number.isFinite(ride(0, 1220, 0.001))).toBe(true);
  });

  it("changes nothing before the second night and finishes later", () => {
    const flat = computePlan(pbp2023, settings());
    const slowed = computePlan(pbp2023, settings({ nightSlowdown: true }));
    slowed.rows.forEach((r, i) => {
      if (r.arrivalHours <= 27.5) expect(r.arrivalHours).toBeCloseTo(flat.rows[i]!.arrivalHours, 10);
    });
    expect(slowed.finishHours).toBeGreaterThan(flat.finishHours);
    expect(slowed.finishHours - flat.finishHours).toBeLessThan(4);
    const lowered = slowed.rows.filter(
      (r) => r.effectiveSpeedKmh !== null && r.effectiveSpeedKmh < 20,
    );
    expect(lowered.length).toBeGreaterThan(0);
    for (const r of lowered) expect(r.effectiveSpeedKmh!).toBeGreaterThan(20 * 0.88 - 1e-9);
    expect(slowed.rows.every((r) => r.speedKmh === null || r.speedKmh === 20)).toBe(true);
  });

  it("leaves a leg with its own speed alone", () => {
    const base = settings({ nightSlowdown: true, avgStopHours: 0 });
    const plan = computePlan(pbp2023, base);
    const night = plan.rows.find((r) => r.effectiveSpeedKmh !== null && r.effectiveSpeedKmh < 20)!;
    const own = computePlan(pbp2023, {
      ...base,
      overrides: { [night.stop.id]: { speedKmh: 20 } },
    });
    const leg = row(own, night.stop.id);
    expect(leg.effectiveSpeedKmh).toBe(20);
    expect(leg.arrivalHours - own.rows[leg.index - 1]!.departureHours).toBeCloseTo(
      leg.legKm / 20,
      10,
    );
  });
});
