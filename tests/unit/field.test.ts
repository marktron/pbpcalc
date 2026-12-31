import { DateTime } from "luxon";
import { describe, expect, it } from "vitest";
import { pbp2023, pbp2027 } from "@/data/events";
import { fieldBand } from "@/lib/field";

const at = (iso: string) => DateTime.fromISO(iso, { zone: "Europe/Paris" });

describe("2023 field data", () => {
  const field = pbp2023.field!;

  it("runs from the start to the finish at timed stops only", () => {
    expect(field[0]!.distanceKm).toBe(0);
    expect(field.at(-1)!.distanceKm).toBe(pbp2023.totalDistanceKm);
    const stops = new Set(pbp2023.stops.map((s) => s.distanceKm));
    for (const point of field) expect(stops.has(point.distanceKm)).toBe(true);
  });

  it("keeps the busiest fifth inside the busiest half, each later at every stop", () => {
    field.forEach(({ distanceKm, half, fifth }, i) => {
      expect(half[0]).toBeLessThanOrEqual(fifth[0]);
      expect(fifth[0]).toBeLessThan(fifth[1]);
      expect(fifth[1]).toBeLessThanOrEqual(half[1]);
      if (i === 0) return;
      const before = field[i - 1]!;
      expect(distanceKm).toBeGreaterThan(before.distanceKm);
      [...half, ...fifth].forEach((h, k) =>
        expect(h).toBeGreaterThan([...before.half, ...before.fifth][k]!),
      );
    });
  });

  it("is a bulge: a fifth of the riders in far less than a fifth of the time", () => {
    // The 2023 field took about a day to pass each control after Brest.
    for (const { half, fifth } of field) {
      expect(fifth[1] - fifth[0]).toBeLessThan(3.5);
      expect(half[1] - half[0]).toBeLessThan(10.5);
    }
  });

  it("starts with the waves and ends inside the event", () => {
    // Sunday 16:00 is hour 16; the last wave left on Monday at 06:00, hour 30.
    expect(field[0]!.half[0]).toBeGreaterThanOrEqual(16);
    expect(field[0]!.half[1]).toBeLessThan(30.5);
    // Nobody can finish in time after Thursday midday (hour 108) by much.
    expect(field.at(-1)!.half[1]).toBeLessThan(30 + 84);
  });
});

describe("fieldBand", () => {
  it("measures the field from the rider's own start", () => {
    const band = fieldBand(pbp2023, at("2023-08-20T17:30"))!;
    expect(band.year).toBe(2023);
    expect(band.points).toHaveLength(pbp2023.field!.length);
    const brest = band.points.find((p) => p.km === 604.3)!;
    // Brest was busiest on Tuesday from 08:13 to 10:13, hours 56.21 to 58.21.
    expect(brest.fifth[0]).toBeCloseTo(56.21 - 17.5, 6);
    expect(brest.fifth[1]).toBeCloseTo(58.21 - 17.5, 6);
    expect(brest.half[0]).toBeCloseTo(54.4 - 17.5, 6);
    expect(brest.half[1]).toBeCloseTo(61.34 - 17.5, 6);
  });

  it("puts the field ahead of a rider who starts on Monday morning", () => {
    const sunday = fieldBand(pbp2023, at("2023-08-20T17:30"))!;
    const monday = fieldBand(pbp2023, at("2023-08-21T05:15"))!;
    monday.points.forEach((p, i) => {
      expect(p.fifth[0]).toBeCloseTo(sunday.points[i]!.fifth[0] - 11.75, 6);
      expect(p.half[1]).toBeCloseTo(sunday.points[i]!.half[1] - 11.75, 6);
    });
    // The crowd has left before a Monday starter rolls out.
    expect(monday.points[0]!.half[1]).toBeLessThan(0);
  });

  it("borrows an earlier edition, by the same day and time of start", () => {
    const band = fieldBand(pbp2027, at("2027-08-22T17:45"))!;
    expect(band.year).toBe(2023);
    const finish = band.points.at(-1)!;
    expect(finish.km).toBe(1220);
    // The finish was busiest on Thursday from 09:40 to 11:39, just inside the limit.
    expect(finish.fifth[0]).toBeCloseTo(105.66 - 17.75, 6);
    expect(finish.fifth[1]).toBeCloseTo(107.65 - 17.75, 6);
  });

  it("matches a borrowed edition by fraction of the route", () => {
    const longer = { ...pbp2027, totalDistanceKm: 1342 };
    const band = fieldBand(longer, at("2027-08-22T17:45"))!;
    expect(band.points.at(-1)!.km).toBeCloseTo(1342, 6);
    expect(band.points.find((p) => Math.abs(p.km - 604.3 * 1.1) < 1e-6)).toBeDefined();
  });

  it("prefers the event's own riders to a reference", () => {
    const own = {
      ...pbp2027,
      field: [{ distanceKm: 0, half: [1, 4] as [number, number], fifth: [2, 3] as [number, number] }],
    };
    const band = fieldBand(own, at("2027-08-22T00:00"))!;
    expect(band.year).toBe(2027);
    expect(band.points).toEqual([{ km: 0, half: [1, 4], fifth: [2, 3] }]);
  });

  it("is absent when no edition has been ridden", () => {
    expect(fieldBand({ ...pbp2027, fieldReference: undefined }, at("2027-08-22T17:45"))).toBeNull();
    expect(fieldBand({ ...pbp2023, field: [] }, at("2023-08-20T17:30"))).toBeNull();
  });
});
