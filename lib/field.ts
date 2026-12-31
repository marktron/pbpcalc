import { DateTime } from "luxon";
import type { EventData } from "@/data/events/types";

/** When one point of the route was busiest, in hours since the rider's start. */
export interface FieldBandPoint {
  /** Distance on this event's route. */
  km: number;
  /** The shortest stretch in which half of the riders arrived: its start and end. */
  half: [from: number, to: number];
  /** The shortest stretch in which a fifth of them did. */
  fifth: [from: number, to: number];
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
 * Where an edition's riders were thickest along the route, seen from a rider
 * who starts at `start`: at each timed point, how many hours after that
 * start its busiest stretches began and ended. Negative while the crowd is
 * ahead of a rider who has not started yet.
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
    points: source.field.map(({ distanceKm, half, fifth }) => ({
      km: distanceKm * scale,
      half: [half[0] - startHours, half[1] - startHours],
      fifth: [fifth[0] - startHours, fifth[1] - startHours],
    })),
  };
}
