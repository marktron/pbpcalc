import { DateTime } from "luxon";
import { estimateClosingMinutes } from "./estimateClosing";
import type { EventData, Stop, TimeLimit, Wave } from "@/data/events/types";

export const DEFAULT_SPEED_KMH = 20;
export const DEFAULT_STOP_HOURS = 0.5;

/**
 * How much slower riders rode in the dark at PBP 2023, by night of the event
 * (night 1 follows the first start day). Measured on 6,001 riders' arrival
 * times, each rider compared with themselves and each leg with itself, using
 * each rider's fastest legs so that sleep stops are left out. Riding speed
 * was 11%, 12% and 10% down on nights 2, 3 and 4. The first night showed no
 * slowdown. Later nights reuse the last value.
 */
export const NIGHT_SLOWDOWN = [0, 0.11, 0.12, 0.1];

export interface Override {
  /** Speed on the leg arriving at this stop. */
  speedKmh?: number;
  /** Time spent at this stop. Zero is a valid value. */
  stopHours?: number;
}

export interface PlanSettings {
  waveId: string;
  avgSpeedKmh: number;
  avgStopHours: number;
  /** Per-stop overrides, keyed by stop id. */
  overrides: Record<string, Override>;
  /**
   * Ride slower in the dark, by NIGHT_SLOWDOWN, on legs that use the general
   * speed. A leg with its own speed is ridden at exactly that speed.
   */
  nightSlowdown?: boolean;
}

export interface PlanRow {
  stop: Stop;
  index: number;
  /** Distance from the previous stop. Zero for the start. */
  legKm: number;
  /** Speed set for the leg into this stop. Null for the start. */
  speedKmh: number | null;
  /**
   * Average speed actually ridden on the leg. Lower than speedKmh when the
   * night slowdown applies to part of it. Null for the start.
   */
  effectiveSpeedKmh: number | null;
  /** Time spent here. Null for the start and the finish. */
  stopHours: number | null;
  /** Hours since the rider's start. */
  arrivalHours: number;
  departureHours: number;
  arrival: DateTime;
  departure: DateTime;
  arrivalAtNight: boolean;
  departureAtNight: boolean;
  /** When this stop closes for the rider's time limit, if known. */
  closingHours: number | null;
  closing: DateTime | null;
  /** The closing time is estimated from an earlier edition, not published. */
  closingEstimated: boolean;
  /** Arrived after a control (or the finish) closed. */
  late: boolean;
  /** Closing time minus arrival. Negative when behind. */
  timeInHandHours: number;
  /**
   * "closing" when measured against the published closing time, "estimate"
   * against an estimated one, "average" when it falls back to a straight
   * line from start to time limit.
   */
  timeInHandBasis: "closing" | "estimate" | "average";
}

export interface NightWindow {
  /** Hours since the rider's start. */
  fromHours: number;
  toHours: number;
}

export interface Plan {
  wave: Wave;
  timeLimit: TimeLimit;
  start: DateTime;
  rows: PlanRow[];
  finishHours: number;
  overLimit: boolean;
  nightWindows: NightWindow[];
}

export function findWave(event: EventData, waveId: string): Wave {
  const wave =
    event.waves.find((w) => w.id === waveId) ??
    event.waves.find((w) => w.id === event.defaultWaveId) ??
    event.waves[0];
  if (!wave) throw new Error(`Event ${event.year} has no start waves`);
  return wave;
}

export function waveStart(event: EventData, wave: Wave): DateTime {
  const start = DateTime.fromISO(wave.start, { zone: event.timeZone });
  if (!start.isValid) {
    throw new Error(`Wave ${wave.id} has an invalid start: ${wave.start}`);
  }
  return start;
}

const isPositive = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n > 0;
const isNonNegative = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= 0;

function minutesOfDay(hhmm: string): number {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** True from sunset to sunrise inclusive, in the event's timezone. */
export function isNight(event: EventData, time: DateTime): boolean {
  const local = time.setZone(event.timeZone);
  const minutes = local.hour * 60 + local.minute;
  return (
    minutes >= minutesOfDay(event.sunset) ||
    minutes <= minutesOfDay(event.sunrise)
  );
}

/** Sunset-to-sunrise spans between the start and `untilHours` later. */
export function nightWindows(
  event: EventData,
  start: DateTime,
  untilHours: number,
): NightWindow[] {
  const sunset = minutesOfDay(event.sunset);
  const sunrise = minutesOfDay(event.sunrise);
  const firstDay = start.setZone(event.timeZone).startOf("day");
  const days = Math.ceil(untilHours / 24) + 1;
  const windows: NightWindow[] = [];
  // Start the evening before, so a pre-dawn start is inside a night window.
  for (let d = -1; d <= days; d++) {
    const dusk = firstDay.plus({ days: d }).plus({ minutes: sunset });
    const dawn = firstDay.plus({ days: d + 1 }).plus({ minutes: sunrise });
    const fromHours = Math.max(0, dusk.diff(start, "hours").hours);
    const toHours = Math.min(untilHours, dawn.diff(start, "hours").hours);
    if (toHours > fromHours) windows.push({ fromHours, toHours });
  }
  return windows;
}

const HOURS_PER_DAY = 24;

/** Share of daytime speed kept on the event's nth night (1-based). */
function nightFactor(night: number): number {
  const index = Math.min(Math.max(night, 1), NIGHT_SLOWDOWN.length) - 1;
  return 1 - (NIGHT_SLOWDOWN[index] ?? 0);
}

/**
 * Hours needed to ride `km` from `fromHours` after the rider's start, at
 * `speedKmh` by day and slower by NIGHT_SLOWDOWN between sunset and sunrise.
 */
export function nightAdjustedRideHours(
  event: EventData,
  start: DateTime,
  fromHours: number,
  km: number,
  speedKmh: number,
): number {
  if (km <= 0) return 0;
  const startDay = start.setZone(event.timeZone).startOf("day");
  const firstStart = event.waves
    .map((w) => waveStart(event, w))
    .reduce((a, b) => (b < a ? b : a), start);
  // Night 1 begins at sunset on the event's first start day.
  const dayOfEvent = Math.round(
    startDay.diff(firstStart.setZone(event.timeZone).startOf("day"), "days").days,
  );
  const dusk0 = startDay
    .plus({ minutes: minutesOfDay(event.sunset) })
    .diff(start, "hours").hours;
  const dawn0 = startDay
    .plus({ days: 1, minutes: minutesOfDay(event.sunrise) })
    .diff(start, "hours").hours;
  const lastFactor = nightFactor(NIGHT_SLOWDOWN.length);

  let clock = fromHours;
  let left = km;
  // Day -1 is the night the start day began in, for a start before sunrise.
  for (let d = Math.floor(fromHours / HOURS_PER_DAY) - 1; ; d++) {
    let dusk = dusk0 + d * HOURS_PER_DAY;
    let dawn = dawn0 + d * HOURS_PER_DAY;
    if (dawn <= clock) continue;

    // Once every remaining night slows by the same amount, whole days can be
    // skipped in one step. Keeps very slow speeds from looping for long.
    if (dayOfEvent + d + 1 >= NIGHT_SLOWDOWN.length && clock <= dusk) {
      const nightHours = dawn - dusk;
      const perDay =
        speedKmh * (HOURS_PER_DAY - nightHours + nightHours * lastFactor);
      const skip = Math.floor(left / perDay) - 1;
      if (skip > 0) {
        clock += skip * HOURS_PER_DAY;
        left -= skip * perDay;
        d += skip;
        dusk += skip * HOURS_PER_DAY;
        dawn += skip * HOURS_PER_DAY;
      }
    }
    const night = dayOfEvent + d + 1;

    if (clock < dusk) {
      const reach = speedKmh * (dusk - clock);
      if (reach >= left) return clock + left / speedKmh - fromHours;
      left -= reach;
      clock = dusk;
    }
    const nightSpeed = speedKmh * nightFactor(night);
    const reach = nightSpeed * (dawn - clock);
    if (reach >= left) return clock + left / nightSpeed - fromHours;
    left -= reach;
    clock = dawn;
  }
}

export function computePlan(event: EventData, settings: PlanSettings): Plan {
  const wave = findWave(event, settings.waveId);
  const timeLimit = wave.timeLimit;
  const start = waveStart(event, wave);
  const avgSpeed = isPositive(settings.avgSpeedKmh)
    ? settings.avgSpeedKmh
    : DEFAULT_SPEED_KMH;
  const avgStop = isNonNegative(settings.avgStopHours)
    ? settings.avgStopHours
    : DEFAULT_STOP_HOURS;
  const lastIndex = event.stops.length - 1;

  const rows: PlanRow[] = [];
  let clock = 0;
  let previousKm = 0;

  event.stops.forEach((stop, index) => {
    const override = settings.overrides[stop.id];
    const isStart = index === 0;
    const isFinish = index === lastIndex;

    const legKm = isStart ? 0 : stop.distanceKm - previousKm;
    const speedKmh = isStart
      ? null
      : isPositive(override?.speedKmh)
        ? override.speedKmh
        : avgSpeed;
    const stopHours =
      isStart || isFinish
        ? null
        : isNonNegative(override?.stopHours)
          ? override.stopHours
          : avgStop;

    // A leg with its own speed is ridden at that speed, day or night.
    const slowedAtNight =
      settings.nightSlowdown === true &&
      speedKmh !== null &&
      !isPositive(override?.speedKmh);
    const rideHours =
      speedKmh === null
        ? 0
        : slowedAtNight
          ? nightAdjustedRideHours(event, start, clock, legKm, speedKmh)
          : legKm / speedKmh;
    const effectiveSpeedKmh =
      speedKmh === null
        ? null
        : slowedAtNight && rideHours > 0
          ? legKm / rideHours
          : speedKmh;
    const arrivalHours = clock + rideHours;
    const departureHours = arrivalHours + (stopHours ?? 0);
    const arrival = start.plus({ seconds: Math.round(arrivalHours * 3600) });
    const departure = start.plus({
      seconds: Math.round(departureHours * 3600),
    });

    const published = stop.closingMinutes?.[timeLimit];
    const closingEstimated =
      !isStart &&
      !isFinish &&
      published === undefined &&
      event.closingReference !== undefined;
    const closingMinutes =
      closingEstimated && event.closingReference
        ? estimateClosingMinutes(
            event.closingReference,
            timeLimit,
            stop.distanceKm,
            event.totalDistanceKm,
          )
        : published;
    const closingHours = isFinish
      ? timeLimit
      : closingMinutes === undefined
        ? null
        : closingMinutes / 60;
    const enforced = stop.type === "CONTROL" || stop.type === "END";

    rows.push({
      stop,
      index,
      legKm,
      speedKmh,
      effectiveSpeedKmh,
      stopHours,
      arrivalHours,
      departureHours,
      arrival,
      departure,
      arrivalAtNight: isNight(event, arrival),
      departureAtNight: isNight(event, departure),
      closingHours,
      closing:
        closingHours === null
          ? null
          : start.plus({ seconds: Math.round(closingHours * 3600) }),
      closingEstimated,
      late: enforced && closingHours !== null && arrivalHours > closingHours,
      timeInHandHours:
        closingHours !== null
          ? closingHours - arrivalHours
          : (timeLimit / event.totalDistanceKm) * stop.distanceKm -
            arrivalHours,
      timeInHandBasis:
        closingHours === null
          ? "average"
          : closingEstimated
            ? "estimate"
            : "closing",
    });

    clock = departureHours;
    previousKm = stop.distanceKm;
  });

  const finishHours = rows[rows.length - 1]?.arrivalHours ?? 0;
  return {
    wave,
    timeLimit,
    start,
    rows,
    finishHours,
    overLimit: finishHours > timeLimit,
    nightWindows: nightWindows(event, start, Math.max(timeLimit, finishHours)),
  };
}

/**
 * True while any organiser data for the event is still missing. Estimated
 * closing times still count as missing.
 */
export function provisionalStatus(event: EventData) {
  const distances = event.stops.some((s) => !s.distanceConfirmed);
  const closingTimes = event.stops.some(
    (s) => s.type === "CONTROL" && !s.closingMinutes,
  );
  const waves = !event.wavesConfirmed;
  return {
    distances,
    closingTimes,
    waves,
    any: distances || closingTimes || waves,
  };
}
