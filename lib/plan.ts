import { DateTime } from "luxon";
import { estimateClosingMinutes } from "./estimateClosing";
import type { EventData, Stop, TimeLimit, Wave } from "@/data/events/types";

export const DEFAULT_SPEED_KMH = 20;
export const DEFAULT_STOP_HOURS = 0.5;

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
}

export interface PlanRow {
  stop: Stop;
  index: number;
  /** Distance from the previous stop. Zero for the start. */
  legKm: number;
  /** Speed used for the leg into this stop. Null for the start. */
  speedKmh: number | null;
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

    const arrivalHours = clock + (speedKmh === null ? 0 : legKm / speedKmh);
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
