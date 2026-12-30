import type { DateTime } from "luxon";

/** A BCP 47 language tag, for formatting. The site's languages are `Locale` in lib/i18n. */
export type Locale = string;

/** Hours as hh:mm, truncated to the minute. Negative values get a minus sign. */
export function formatDuration(hours: number): string {
  if (!Number.isFinite(hours)) return "--:--";
  // The epsilon keeps values like 3.9999999 from truncating a minute short.
  const totalMinutes = Math.floor(Math.abs(hours) * 60 + 1e-6);
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const mm = String(totalMinutes % 60).padStart(2, "0");
  return `${hours < 0 && totalMinutes > 0 ? "-" : ""}${hh}:${mm}`;
}

/**
 * Clock time in the DateTime's own zone, e.g. "Sun 17:30" or "dim. 17:30".
 * Always 24-hour, as on ACP's schedule and the brevet card. (Luxon's
 * locale-aware "T" token gave 12- or 24-hour output depending on the machine.)
 */
export function formatClock(
  time: DateTime,
  locale: Locale,
  withDay: boolean,
): string {
  return time.setLocale(locale).toFormat(withDay ? "ccc HH:mm" : "HH:mm");
}

/** Distances with at most one decimal, no trailing zero. */
export function formatKm(km: number): string {
  return String(Math.round(km * 10) / 10);
}

/** Number shown in an input: up to three decimals, no trailing zeros. */
export function formatNumberInput(value: number): string {
  return String(Math.round(value * 1000) / 1000);
}

export type ParsedNumber =
  | { kind: "empty" }
  | { kind: "invalid" }
  | { kind: "value"; value: number };

/** Parses what a rider types into a number field. Accepts a decimal comma. */
export function parseNumberInput(raw: string): ParsedNumber {
  const text = raw.trim().replace(",", ".");
  if (text === "") return { kind: "empty" };
  if (!/^(\d+\.?\d*|\.\d+)$/.test(text)) return { kind: "invalid" };
  return { kind: "value", value: Number(text) };
}

/** Replaces {0}, {1}… and named {tokens} in a template. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
