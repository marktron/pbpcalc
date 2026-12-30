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

  it("has percentiles in order, each later at every stop", () => {
    field.forEach((point, i) => {
      const sorted = [...point.hours].sort((a, b) => a - b);
      expect(point.hours).toEqual(sorted);
      if (i === 0) return;
      expect(point.distanceKm).toBeGreaterThan(field[i - 1]!.distanceKm);
      point.hours.forEach((h, k) => expect(h).toBeGreaterThan(field[i - 1]!.hours[k]!));
    });
  });

  it("starts with the waves and ends inside the event", () => {
    // Sunday 16:00 is hour 16; the last wave left on Monday at 06:00, hour 30.
    expect(field[0]!.hours[0]).toBeGreaterThanOrEqual(16);
    expect(field[0]!.hours[4]).toBeLessThan(30.5);
    // Nobody can finish in time after Thursday midday (hour 108) by much.
    expect(field.at(-1)!.hours[4]).toBeLessThan(30 + 84);
  });
});

describe("fieldBand", () => {
  it("measures the field from the rider's own start", () => {
    const band = fieldBand(pbp2023, at("2023-08-20T17:30"))!;
    expect(band.year).toBe(2023);
    expect(band.points).toHaveLength(pbp2023.field!.length);
    const brest = band.points.find((p) => p.km === 604.3)!;
    expect(brest.p50).toBeCloseTo(56.84 - 17.5, 6);
    expect(brest.p10).toBeCloseTo(43.54 - 17.5, 6);
    expect(brest.p90).toBeCloseTo(62.9 - 17.5, 6);
  });

  it("puts the field ahead of a rider who starts on Monday morning", () => {
    const sunday = fieldBand(pbp2023, at("2023-08-20T17:30"))!;
    const monday = fieldBand(pbp2023, at("2023-08-21T05:15"))!;
    monday.points.forEach((p, i) => {
      expect(p.p50).toBeCloseTo(sunday.points[i]!.p50 - 11.75, 6);
    });
    // Most riders have left before a Monday starter rolls out.
    expect(monday.points[0]!.p75).toBeLessThan(0);
  });

  it("borrows an earlier edition, by the same day and time of start", () => {
    const band = fieldBand(pbp2027, at("2027-08-22T17:45"))!;
    expect(band.year).toBe(2023);
    const finish = band.points.at(-1)!;
    expect(finish.km).toBe(1220);
    expect(finish.p50).toBeCloseTo(103.77 - 17.75, 6);
  });

  it("matches a borrowed edition by fraction of the route", () => {
    const longer = { ...pbp2027, totalDistanceKm: 1342 };
    const band = fieldBand(longer, at("2027-08-22T17:45"))!;
    expect(band.points.at(-1)!.km).toBeCloseTo(1342, 6);
    expect(band.points.find((p) => Math.abs(p.km - 604.3 * 1.1) < 1e-6)).toBeDefined();
  });

  it("prefers the event's own riders to a reference", () => {
    const own = { ...pbp2027, field: [{ distanceKm: 0, hours: [1, 2, 3, 4, 5] as [number, number, number, number, number] }] };
    const band = fieldBand(own, at("2027-08-22T00:00"))!;
    expect(band.year).toBe(2027);
    expect(band.points).toEqual([{ km: 0, p10: 1, p25: 2, p50: 3, p75: 4, p90: 5 }]);
  });

  it("is absent when no edition has been ridden", () => {
    expect(fieldBand({ ...pbp2027, fieldReference: undefined }, at("2027-08-22T17:45"))).toBeNull();
    expect(fieldBand({ ...pbp2023, field: [] }, at("2023-08-20T17:30"))).toBeNull();
  });
});
