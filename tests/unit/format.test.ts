import { DateTime } from "luxon";
import { describe, expect, it } from "vitest";
import {
  fill,
  formatClock,
  formatDuration,
  formatKm,
  formatNumberInput,
  parseNumberInput,
} from "@/lib/format";

describe("formatDuration", () => {
  it.each([
    [0, "00:00"],
    [5.95, "05:57"],
    [70, "70:00"],
    [99.334, "99:20"],
    [0.999, "00:59"],
    [4, "04:00"],
    [3.9999999999, "04:00"],
    [-1.5, "-01:30"],
    [-0.001, "00:00"],
    [Number.POSITIVE_INFINITY, "--:--"],
  ])("%s hours is %s", (hours, text) => {
    expect(formatDuration(hours)).toBe(text);
  });
});

describe("formatClock", () => {
  const time = DateTime.fromISO("2027-08-22T17:45", { zone: "Europe/Paris" });

  it("shows Paris time, not the machine's", () => {
    expect(formatClock(time, "fr", false)).toBe("17:45");
  });

  it("adds a localized day name when asked", () => {
    expect(formatClock(time, "fr", true)).toBe("dim. 17:45");
    expect(formatClock(time, "en", true)).toBe("Sun 17:45");
    expect(formatClock(time, "en", false)).toBe("17:45");
  });
});

describe("numbers", () => {
  it("formats distances without trailing zeros", () => {
    expect(formatKm(119)).toBe("119");
    expect(formatKm(292.5)).toBe("292.5");
    expect(formatKm(82.30000000000001)).toBe("82.3");
  });

  it("formats input values", () => {
    expect(formatNumberInput(20)).toBe("20");
    expect(formatNumberInput(0.5)).toBe("0.5");
    expect(formatNumberInput(0)).toBe("0");
  });

  it.each([
    ["", { kind: "empty" }],
    ["   ", { kind: "empty" }],
    ["20", { kind: "value", value: 20 }],
    ["0", { kind: "value", value: 0 }],
    ["0.5", { kind: "value", value: 0.5 }],
    ["0,5", { kind: "value", value: 0.5 }],
    [".5", { kind: "value", value: 0.5 }],
    ["22.", { kind: "value", value: 22 }],
    [".", { kind: "invalid" }],
    ["abc", { kind: "invalid" }],
    ["-3", { kind: "invalid" }],
    ["1e3", { kind: "invalid" }],
    ["1.2.3", { kind: "invalid" }],
  ])("parses %j", (raw, expected) => {
    expect(parseNumberInput(raw)).toEqual(expected);
  });
});

describe("fill", () => {
  it("replaces named and numbered tokens and leaves unknown ones", () => {
    expect(fill("{year} PBP, closed at {0}, {nope}", { year: 2027, 0: "06:59" })).toBe(
      "2027 PBP, closed at 06:59, {nope}",
    );
  });
});
