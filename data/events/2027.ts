import { pbp2023 } from "./2023";
import type { EventData, Stop, Wave, WaveNote, TimeLimit } from "./types";

// PBP 2027, from https://www.paris-brest-paris.org/en/route/ (read 2026-12-25).
//
// WHEN ACP PUBLISHES THE FINAL DATA, edit this file only:
//   1. Stops: set each distanceKm and flip distanceConfirmed to true.
//   2. Stops: add closingMinutes (minutes after the rider's start) per time limit.
//   3. Waves: replace the generated list with the final waves and letters,
//      then set wavesConfirmed to true.
// The provisional banner disappears once all three are done. Closing times
// are estimated from 2023 (closingReference below) for any stop without them.
//
// Published so far: the stage towns and their order, which are controls,
// three distances (Mortagne 119, Brest 590, finish 1220) and the start
// windows by group.
//
// Every other distance is a placeholder measured from Mark's rough draft of
// the route (traced from an ACP presentation slide, not the official track).
// The draft matches ACP at Mortagne and Brest but runs 1230.7 km in total, so
// the return leg (640.5 km in the draft, 630 km per ACP) is scaled down
// evenly to end at 1220. They are NOT from ACP.

const confirmed = (
  id: string,
  name: string,
  type: Stop["type"],
  distanceKm: number,
): Stop => ({ id, name, type, distanceKm, distanceConfirmed: true });

const placeholder = (
  id: string,
  name: string,
  type: Stop["type"],
  distanceKm: number,
): Stop => ({ id, name, type, distanceKm, distanceConfirmed: false });

const stops: Stop[] = [
  confirmed("start", "Rambouillet", "START", 0),
  // ACP's table shows catering and mechanics here, but no control.
  confirmed("mortagne-out", "Mortagne-au-Perche", "FOOD", 119),
  placeholder("villaines-out", "Villaines-la-Juhel", "CONTROL", 201),
  placeholder("fougeres-out", "Fougères", "CONTROL", 285),
  placeholder("tinteniac-out", "Tinténiac", "CONTROL", 346),
  placeholder("pontivy", "Pontivy", "CONTROL", 446),
  placeholder("pleyben", "Pleyben", "CONTROL", 537),
  confirmed("brest", "Brest", "CONTROL", 590),
  placeholder("callac", "Callac", "CONTROL", 689),
  placeholder("loudeac", "Loudéac", "CONTROL", 761),
  placeholder("tinteniac-back", "Tinténiac", "CONTROL", 841),
  placeholder("roz-sur-couesnon", "Roz-sur-Couesnon", "CONTROL", 883),
  placeholder("fougeres-back", "Fougères", "CONTROL", 930),
  placeholder("villaines-back", "Villaines-la-Juhel", "CONTROL", 1020),
  placeholder("mortagne-back", "Mortagne-au-Perche", "CONTROL", 1100),
  placeholder("chartres", "Chartres", "CONTROL", 1182),
  confirmed("finish", "Rambouillet", "END", 1220),
];

const SUNDAY = "2027-08-22";
const MONDAY = "2027-08-23";

/** One wave every 15 minutes from `from` to `to` inclusive (HH:mm). */
function window(
  day: string,
  from: string,
  to: string,
  timeLimit: TimeLimit,
  note?: WaveNote,
): Wave[] {
  const toMinutes = (hhmm: string) => {
    const [h = 0, m = 0] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };
  const waves: Wave[] = [];
  for (let m = toMinutes(from); m <= toMinutes(to); m += 15) {
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    const prefix = day === SUNDAY ? "sun" : "mon";
    waves.push({
      id: `${prefix}-${hh}${mm}`,
      start: `${day}T${hh}:${mm}`,
      timeLimit,
      ...(note ? { note } : {}),
    });
  }
  return waves;
}

const waves: Wave[] = [
  ...window(SUNDAY, "16:00", "16:45", 80),
  ...window(SUNDAY, "17:00", "17:00", 90, "special"),
  ...window(SUNDAY, "17:15", "17:15", 90, "women"),
  ...window(SUNDAY, "17:45", "21:15", 90),
  ...window(MONDAY, "05:00", "05:45", 84),
  ...window(MONDAY, "06:00", "06:00", 84, "all"),
];

export const pbp2027: EventData = {
  year: 2027,
  timeZone: "Europe/Paris",
  totalDistanceKm: 1220,
  // Approximate, for Brittany in late August.
  sunrise: "07:00",
  sunset: "21:00",
  stops,
  waves,
  defaultWaveId: "sun-1745",
  wavesConfirmed: false,
  // Until ACP publishes closing times, they are estimated from the 2023
  // schedule at the same distance. Published closingMinutes on a stop win.
  closingReference: pbp2023,
  // The chart shows where the 2023 riders were, at the same fraction of the
  // route and the same day and time of start. The route differs, so it is a
  // guide to where the crowd will be, not a forecast.
  fieldReference: pbp2023,
};
