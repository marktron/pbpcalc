import { describe, expect, it } from "vitest";
import { pbp2023, pbp2027 } from "@/data/events";
import type { TimeLimit } from "@/data/events/types";
import { estimateClosingMinutes } from "@/lib/estimateClosing";

const limits: TimeLimit[] = [80, 84, 90];

describe("estimateClosingMinutes", () => {
  it("reproduces the reference edition at its own stops", () => {
    for (const stop of pbp2023.stops) {
      if (!stop.closingMinutes) continue;
      for (const limit of limits) {
        expect(estimateClosingMinutes(pbp2023, limit, stop.distanceKm)).toBeCloseTo(
          stop.closingMinutes[limit],
          8,
        );
      }
    }
  });

  it("runs from zero at the start to the time limit at the finish", () => {
    for (const limit of limits) {
      expect(estimateClosingMinutes(pbp2023, limit, 0)).toBe(0);
      expect(estimateClosingMinutes(pbp2023, limit, 1220)).toBe(limit * 60);
      expect(estimateClosingMinutes(pbp2023, limit, 1300)).toBe(limit * 60);
    }
  });

  it("interpolates between two reference stops", () => {
    // Halfway from Mortagne (119 km, 478 min) to Villaines (203 km, 809 min).
    expect(estimateClosingMinutes(pbp2023, 90, 161)).toBeCloseTo((478 + 809) / 2, 8);
    // Before the first reference stop it runs straight from the start.
    expect(estimateClosingMinutes(pbp2023, 90, 59.5)).toBeCloseTo(239, 8);
  });

  it("increases along the 2027 route and with the time limit", () => {
    const at = (limit: TimeLimit) =>
      pbp2027.stops.map((s) => estimateClosingMinutes(pbp2023, limit, s.distanceKm, 1220));
    for (const limit of limits) {
      const times = at(limit);
      times.slice(1).forEach((t, i) => expect(t).toBeGreaterThan(times[i]!));
    }
    at(80).forEach((t, i) => {
      if (i === 0) return;
      expect(t).toBeLessThan(at(84)[i]!);
      expect(at(84)[i]!).toBeLessThan(at(90)[i]!);
    });
  });

  it("matches by fraction of the route when the totals differ", () => {
    // Half of a 2440 km route reads the reference at half of its 1220 km.
    expect(estimateClosingMinutes(pbp2023, 90, 1220, 2440)).toBeCloseTo(
      estimateClosingMinutes(pbp2023, 90, 610),
      8,
    );
  });
});
