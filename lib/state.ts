import type { EventData } from "@/data/events/types";
import {
  DEFAULT_SPEED_KMH,
  DEFAULT_STOP_HOURS,
  type Override,
  type PlanSettings,
} from "./plan";

export interface PlannerState extends PlanSettings {
  introDismissed: boolean;
}

export const MAX_SPEED_KMH = 80;
export const MAX_STOP_HOURS = 48;

export const isValidSpeed = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n > 0 && n <= MAX_SPEED_KMH;
export const isValidStop = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= MAX_STOP_HOURS;

export function defaultState(event: EventData): PlannerState {
  return {
    waveId: event.defaultWaveId,
    avgSpeedKmh: DEFAULT_SPEED_KMH,
    avgStopHours: DEFAULT_STOP_HOURS,
    overrides: {},
    introDismissed: false,
  };
}

export type Action =
  | { type: "hydrate"; state: PlannerState }
  | { type: "setWave"; waveId: string }
  | { type: "setAvgSpeed"; value: number }
  | { type: "setAvgStop"; value: number }
  | {
      type: "setOverride";
      stopId: string;
      field: keyof Override;
      /** null clears the override so the general average applies again. */
      value: number | null;
    }
  | { type: "dismissIntro" };

export function reducer(state: PlannerState, action: Action): PlannerState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "setWave":
      return { ...state, waveId: action.waveId };
    case "setAvgSpeed":
      return isValidSpeed(action.value)
        ? { ...state, avgSpeedKmh: action.value }
        : state;
    case "setAvgStop":
      return isValidStop(action.value)
        ? { ...state, avgStopHours: action.value }
        : state;
    case "setOverride": {
      const { stopId, field, value } = action;
      const valid = field === "speedKmh" ? isValidSpeed : isValidStop;
      if (value !== null && !valid(value)) return state;
      const next: Override = { ...state.overrides[stopId] };
      if (value === null) delete next[field];
      else next[field] = value;
      const overrides = { ...state.overrides };
      if (Object.keys(next).length === 0) delete overrides[stopId];
      else overrides[stopId] = next;
      return { ...state, overrides };
    }
    case "dismissIntro":
      return { ...state, introDismissed: true };
  }
}

// ---------------------------------------------------------------------------
// Persistence. One versioned key per event year, so settings saved for one
// edition never leak into the next.

export const storageKey = (event: EventData) => `pbpcalc:${event.year}:v1`;

/** Keys written by the 2023 Gatsby site. Read once, never written. */
export interface LegacyValues {
  avgSpeed?: string | null;
  avgCtrlTime?: string | null;
  showIntroInstructions?: string | null;
}

export function serializeState(state: PlannerState): string {
  return JSON.stringify(state);
}

/**
 * Turns whatever is in storage into a valid state for this event. Anything
 * missing, malformed or no longer applicable falls back to the default.
 */
export function restoreState(
  raw: string | null,
  event: EventData,
  legacy: LegacyValues = {},
): PlannerState {
  const base = defaultState(event);

  if (raw === null) {
    // First visit to this edition: carry over the rider's general pace from
    // the 2023 site if it is there. The wave is not carried over.
    const speed = Number(legacy.avgSpeed);
    const stop = Number(legacy.avgCtrlTime);
    return {
      ...base,
      avgSpeedKmh:
        legacy.avgSpeed && isValidSpeed(speed) ? speed : base.avgSpeedKmh,
      avgStopHours:
        legacy.avgCtrlTime && isValidStop(stop) ? stop : base.avgStopHours,
      introDismissed: legacy.showIntroInstructions === "false",
    };
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return base;
  }
  if (typeof data !== "object" || data === null) return base;
  const stored = data as Record<string, unknown>;

  const stopIds = new Set(event.stops.map((s) => s.id));
  const overrides: Record<string, Override> = {};
  if (typeof stored.overrides === "object" && stored.overrides !== null) {
    for (const [stopId, value] of Object.entries(stored.overrides)) {
      if (!stopIds.has(stopId) || typeof value !== "object" || !value) continue;
      const { speedKmh, stopHours } = value as Record<string, unknown>;
      const clean: Override = {};
      if (isValidSpeed(speedKmh)) clean.speedKmh = speedKmh;
      if (isValidStop(stopHours)) clean.stopHours = stopHours;
      if (Object.keys(clean).length > 0) overrides[stopId] = clean;
    }
  }

  return {
    waveId: event.waves.some((w) => w.id === stored.waveId)
      ? (stored.waveId as string)
      : base.waveId,
    avgSpeedKmh: isValidSpeed(stored.avgSpeedKmh)
      ? stored.avgSpeedKmh
      : base.avgSpeedKmh,
    avgStopHours: isValidStop(stored.avgStopHours)
      ? stored.avgStopHours
      : base.avgStopHours,
    overrides,
    introDismissed: stored.introDismissed === true,
  };
}
