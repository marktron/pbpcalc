import type { EventData, TimeLimit } from "@/data/events/types";

/**
 * Estimates when a stop closes, in minutes after the rider's start, by
 * reading the closing times of an earlier edition at the same fraction of
 * the route and interpolating between its stops.
 *
 * ACP does not close PBP controls on the plain BRM table: the 90 hour group
 * follows it to Brest and then runs slower, and the 80 and 84 hour groups
 * have their own schedules. An earlier edition's published times carry all
 * of that, so they are the better guide until the organiser publishes.
 */
export function estimateClosingMinutes(
  reference: EventData,
  timeLimit: TimeLimit,
  distanceKm: number,
  totalDistanceKm: number = reference.totalDistanceKm,
): number {
  const limitMinutes = timeLimit * 60;
  const km = (distanceKm / totalDistanceKm) * reference.totalDistanceKm;
  if (km <= 0) return 0;

  const curve: Array<[km: number, minutes: number]> = [[0, 0]];
  for (const stop of reference.stops) {
    if (stop.closingMinutes) {
      curve.push([stop.distanceKm, stop.closingMinutes[timeLimit]]);
    }
  }
  curve.push([reference.totalDistanceKm, limitMinutes]);

  for (let i = 1; i < curve.length; i++) {
    const [x0, y0] = curve[i - 1]!;
    const [x1, y1] = curve[i]!;
    if (km <= x1) return y0 + ((y1 - y0) * (km - x0)) / (x1 - x0);
  }
  return limitMinutes;
}
