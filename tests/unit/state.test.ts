import { describe, expect, it } from "vitest";
import { pbp2027 } from "@/data/events";
import {
  defaultState,
  reducer,
  restoreState,
  serializeState,
  storageKey,
  type PlannerState,
} from "@/lib/state";

const base = defaultState(pbp2027);

describe("reducer", () => {
  it("never mutates the previous state", () => {
    const before: PlannerState = { ...base, overrides: { brest: { stopHours: 3 } } };
    const snapshot = structuredClone(before);
    const after = reducer(before, {
      type: "setOverride", stopId: "brest", field: "speedKmh", value: 18,
    });
    expect(before).toEqual(snapshot);
    expect(after.overrides.brest).toEqual({ stopHours: 3, speedKmh: 18 });
    expect(after.overrides).not.toBe(before.overrides);
  });

  it("stores a zero-hour stop", () => {
    const next = reducer(base, {
      type: "setOverride", stopId: "brest", field: "stopHours", value: 0,
    });
    expect(next.overrides.brest).toEqual({ stopHours: 0 });
  });

  it("clears an override with null and drops the empty entry", () => {
    const set = reducer(base, {
      type: "setOverride", stopId: "brest", field: "stopHours", value: 4,
    });
    const cleared = reducer(set, {
      type: "setOverride", stopId: "brest", field: "stopHours", value: null,
    });
    expect(cleared.overrides).toEqual({});
  });

  it("rejects values that make no sense", () => {
    expect(reducer(base, { type: "setAvgSpeed", value: 0 })).toBe(base);
    expect(reducer(base, { type: "setAvgSpeed", value: Number.NaN })).toBe(base);
    expect(reducer(base, { type: "setAvgSpeed", value: 500 })).toBe(base);
    expect(reducer(base, { type: "setAvgStop", value: -1 })).toBe(base);
    expect(
      reducer(base, { type: "setOverride", stopId: "brest", field: "speedKmh", value: 0 }),
    ).toBe(base);
  });

  it("turns the night slowdown on and off", () => {
    expect(base.nightSlowdown).toBe(false);
    const on = reducer(base, { type: "setNightSlowdown", value: true });
    expect(on.nightSlowdown).toBe(true);
    expect(reducer(on, { type: "setNightSlowdown", value: false }).nightSlowdown).toBe(false);
  });

  it("accepts zero average stop time", () => {
    expect(reducer(base, { type: "setAvgStop", value: 0 }).avgStopHours).toBe(0);
  });

  it("updates wave and averages", () => {
    let s = reducer(base, { type: "setWave", waveId: "mon-0500" });
    s = reducer(s, { type: "setAvgSpeed", value: 23.5 });
    s = reducer(s, { type: "setAvgStop", value: 0.75 });
    expect(s).toMatchObject({
      waveId: "mon-0500", avgSpeedKmh: 23.5, avgStopHours: 0.75,
    });
  });
});

describe("persistence", () => {
  it("uses a key per event year", () => {
    expect(storageKey(pbp2027)).toBe("pbpcalc:2027:v1");
  });

  it("round-trips a full state, including per-stop overrides", () => {
    const state: PlannerState = {
      waveId: "mon-0515",
      avgSpeedKmh: 22,
      avgStopHours: 0,
      overrides: { brest: { stopHours: 4, speedKmh: 17 }, pontivy: { stopHours: 0 } },
      nightSlowdown: true,
    };
    expect(restoreState(serializeState(state), pbp2027)).toEqual(state);
  });

  it("returns defaults for nothing, garbage or the wrong shape", () => {
    expect(restoreState(null, pbp2027)).toEqual(base);
    expect(restoreState("{not json", pbp2027)).toEqual(base);
    expect(restoreState("42", pbp2027)).toEqual(base);
    expect(restoreState("null", pbp2027)).toEqual(base);
  });

  it("repairs individual bad fields and keeps the good ones", () => {
    const raw = JSON.stringify({
      waveId: "G", // a 2023 letter
      avgSpeedKmh: "fast",
      avgStopHours: 1.25,
      overrides: {
        brest: { stopHours: 4, speedKmh: -2 },
        quedillac: { stopHours: 1 }, // not on the 2027 route
        pontivy: "nope",
      },
      introDismissed: true, // written by an earlier build, now ignored
    });
    expect(restoreState(raw, pbp2027)).toEqual({
      waveId: pbp2027.defaultWaveId,
      avgSpeedKmh: 20,
      avgStopHours: 1.25,
      overrides: { brest: { stopHours: 4 } },
      nightSlowdown: false,
    });
  });

  it("restores the night slowdown only from a real true", () => {
    const on = serializeState({ ...base, nightSlowdown: true });
    expect(restoreState(on, pbp2027).nightSlowdown).toBe(true);
    const odd = JSON.stringify({ ...base, nightSlowdown: "yes" });
    expect(restoreState(odd, pbp2027).nightSlowdown).toBe(false);
    // Saved before the setting existed.
    const { nightSlowdown: _, ...older } = base;
    expect(restoreState(JSON.stringify(older), pbp2027).nightSlowdown).toBe(false);
  });

  it("carries the general pace over from the 2023 site on a first visit", () => {
    expect(
      restoreState(null, pbp2027, {
        avgSpeed: "23.5", avgCtrlTime: "0.75",
      }),
    ).toEqual({ ...base, avgSpeedKmh: 23.5, avgStopHours: 0.75 });
  });

  it("ignores unusable 2023 values", () => {
    expect(restoreState(null, pbp2027, { avgSpeed: "", avgCtrlTime: "abc" })).toEqual(base);
  });

  it("prefers saved 2027 settings over 2023 leftovers", () => {
    const raw = serializeState({ ...base, avgSpeedKmh: 25 });
    expect(restoreState(raw, pbp2027, { avgSpeed: "18" }).avgSpeedKmh).toBe(25);
  });
});
