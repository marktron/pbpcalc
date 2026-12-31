import { DateTime } from "luxon";
import type { EventData } from "@/data/events/types";

/** Where the field was at one point of the route, in hours since the rider's start. */
export interface FieldBandPoint {
  /** Distance on this event's route. */
  km: number;
  /** 8 riders in 10 arrived between `p10` and `p90`, half between `p25` and `p75`. */
  p10: number;
  p25: number;
  p50: number;
  p75: number;
  p90: number;
}

export interface FieldBand {
  /** The edition the riders rode. */
  year: number;
  points: FieldBandPoint[];
}

/** 00:00 on the day the event's first wave starts. */
function firstStartDay(event: EventData): DateTime {
  const first = event.waves.map((w) => w.start).sort()[0] ?? "";
  return DateTime.fromISO(first, { zone: event.timeZone }).startOf("day");
}

/**
 * Where an edition's riders were along the route, seen from a rider who
 * starts at `start`: at each timed point, how many hours after that start
 * the middle of the field came through. Negative while they are ahead of a
 * rider who has not started yet.
 *
 * The event's own riders are used when it has been ridden, otherwise those
 * of its `fieldReference`. A reference is matched like estimated closing
 * times, by fraction of the route, and by clock: a rider leaving at 17:45 on
 * the first day is set against riders as they were at each hour of theirs.
 */
export function fieldBand(event: EventData, start: DateTime): FieldBand | null {
  const source = event.field ? event : event.fieldReference;
  if (!source?.field?.length) return null;
  const startHours = start.diff(firstStartDay(event)).as("hours");
  const scale = event.totalDistanceKm / source.totalDistanceKm;
  return {
    year: source.year,
    points: source.field.map(({ distanceKm, hours: [p10, p25, p50, p75, p90] }) => ({
      km: distanceKm * scale,
      p10: p10 - startHours,
      p25: p25 - startHours,
      p50: p50 - startHours,
      p75: p75 - startHours,
      p90: p90 - startHours,
    })),
  };
}
