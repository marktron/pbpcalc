export type TimeLimit = 80 | 84 | 90;

export type StopType = "START" | "CONTROL" | "FOOD" | "END";

export interface Stop {
  /** Stable id, unique within the event. Towns visited twice get two ids. */
  id: string;
  name: string;
  type: StopType;
  /** Cumulative distance from the start. */
  distanceKm: number;
  /** False while the organiser has not published this distance. */
  distanceConfirmed: boolean;
  /** Minutes after the rider's own start at which the stop closes, per time limit. */
  closingMinutes?: Record<TimeLimit, number>;
}

/** Marks a wave that is not a plain solo-bike wave. */
export type WaveNote = "special" | "women" | "all";

export interface Wave {
  id: string;
  /** Wave letter, once the organiser assigns them. */
  letter?: string;
  /** Local start time in the event's timezone, as YYYY-MM-DDTHH:mm. */
  start: string;
  timeLimit: TimeLimit;
  note?: WaveNote;
}

export interface EventData {
  year: number;
  /** IANA timezone every displayed time is in. */
  timeZone: string;
  totalDistanceKm: number;
  /** Approximate local sunrise and sunset during the event, as HH:mm. */
  sunrise: string;
  sunset: string;
  stops: Stop[];
  waves: Wave[];
  defaultWaveId: string;
  /** False while the organiser has only published start windows, not final waves. */
  wavesConfirmed: boolean;
  /**
   * An earlier edition whose closing times are used to estimate this one's
   * for any stop without closingMinutes.
   */
  closingReference?: EventData;
}
