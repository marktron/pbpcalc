import type { EventData } from "./types";

// PBP 2023, as shipped on the Gatsby site. Kept as a test fixture so the
// calculation engine can be checked against known closing times.
// Wave V: the 2023 picker said 04:45 but the calculation used 04:50; the
// calculation's value is kept here.
export const pbp2023: EventData = {
  year: 2023,
  timeZone: "Europe/Paris",
  totalDistanceKm: 1220,
  sunrise: "07:00",
  sunset: "21:00",
  defaultWaveId: "G",
  wavesConfirmed: true,
  stops: [
    { id: "start", name: "Rambouillet", type: "START", distanceKm: 0, distanceConfirmed: true },
    { id: "mortagne-au-perche-out", name: "Mortagne-au-Perche", type: "FOOD", distanceKm: 119, distanceConfirmed: true, closingMinutes: { 80: 422, 84: 434, 90: 478 } },
    { id: "villaines-la-juhel-out", name: "Villaines-la-Juhel", type: "CONTROL", distanceKm: 203, distanceConfirmed: true, closingMinutes: { 80: 713, 84: 744, 90: 809 } },
    { id: "fougeres-out", name: "Fougères", type: "CONTROL", distanceKm: 292.5, distanceConfirmed: true, closingMinutes: { 80: 1029, 84: 1079, 90: 1166 } },
    { id: "tinteniac-out", name: "Tinténiac", type: "CONTROL", distanceKm: 353.5, distanceConfirmed: true, closingMinutes: { 80: 1245, 84: 1308, 90: 1411 } },
    { id: "quedillac-out", name: "Quédillac", type: "FOOD", distanceKm: 378.5, distanceConfirmed: true, closingMinutes: { 80: 1336, 84: 1406, 90: 1515 } },
    { id: "loudeac-out", name: "Loudéac", type: "CONTROL", distanceKm: 435.3, distanceConfirmed: true, closingMinutes: { 80: 1539, 84: 1621, 90: 1744 } },
    { id: "st-nicolas-du-pelem-out", name: "St Nicolas-du-Pélem", type: "FOOD", distanceKm: 482, distanceConfirmed: true, closingMinutes: { 80: 1713, 84: 1806, 90: 1930 } },
    { id: "carhaix-out", name: "Carhaix", type: "CONTROL", distanceKm: 514.9, distanceConfirmed: true, closingMinutes: { 80: 1833, 84: 1934, 90: 2058 } },
    { id: "brest", name: "Brest", type: "CONTROL", distanceKm: 604.3, distanceConfirmed: true, closingMinutes: { 80: 2171, 84: 2295, 90: 2419 } },
    { id: "carhaix-back", name: "Carhaix", type: "CONTROL", distanceKm: 697.1, distanceConfirmed: true, closingMinutes: { 80: 2568, 84: 2694, 90: 2884 } },
    { id: "gouarec-back", name: "Gouarec", type: "FOOD", distanceKm: 731.6, distanceConfirmed: true, closingMinutes: { 80: 2707, 84: 2834, 90: 3047 } },
    { id: "loudeac-back", name: "Loudéac", type: "CONTROL", distanceKm: 782.2, distanceConfirmed: true, closingMinutes: { 80: 2933, 84: 3059, 90: 3310 } },
    { id: "quedillac-back", name: "Quédillac", type: "FOOD", distanceKm: 842.3, distanceConfirmed: true, closingMinutes: { 80: 3192, 84: 3319, 90: 3589 } },
    { id: "tinteniac-back", name: "Tinténiac", type: "CONTROL", distanceKm: 867.3, distanceConfirmed: true, closingMinutes: { 80: 3300, 84: 3426, 90: 3705 } },
    { id: "fougeres-back", name: "Fougères", type: "CONTROL", distanceKm: 928.2, distanceConfirmed: true, closingMinutes: { 80: 3560, 84: 3686, 90: 3985 } },
    { id: "villaines-la-juhel-back", name: "Villaines-la-Juhel", type: "CONTROL", distanceKm: 1017.7, distanceConfirmed: true, closingMinutes: { 80: 3944, 84: 4070, 90: 4401 } },
    { id: "mortagne-au-perche-back", name: "Mortagne-au-Perche", type: "CONTROL", distanceKm: 1099, distanceConfirmed: true, closingMinutes: { 80: 4292, 84: 4446, 90: 4807 } },
    { id: "dreux-back", name: "Dreux", type: "CONTROL", distanceKm: 1176.9, distanceConfirmed: true, closingMinutes: { 80: 4622, 84: 4831, 90: 5192 } },
    { id: "finish", name: "Rambouillet", type: "END", distanceKm: 1220, distanceConfirmed: true },
  ],
  waves: [
    { id: "A", letter: "A", start: "2023-08-20T16:00", timeLimit: 80 },
    { id: "B", letter: "B", start: "2023-08-20T16:15", timeLimit: 80 },
    { id: "C", letter: "C", start: "2023-08-20T16:30", timeLimit: 80 },
    { id: "D", letter: "D", start: "2023-08-20T16:45", timeLimit: 80 },
    { id: "E", letter: "E", start: "2023-08-20T17:00", timeLimit: 80 },
    { id: "F", letter: "F", start: "2023-08-20T17:15", timeLimit: 90 },
    { id: "G", letter: "G", start: "2023-08-20T17:30", timeLimit: 90 },
    { id: "H", letter: "H", start: "2023-08-20T17:45", timeLimit: 90 },
    { id: "I", letter: "I", start: "2023-08-20T18:00", timeLimit: 90 },
    { id: "J", letter: "J", start: "2023-08-20T18:15", timeLimit: 90 },
    { id: "K", letter: "K", start: "2023-08-20T18:30", timeLimit: 90 },
    { id: "L", letter: "L", start: "2023-08-20T18:45", timeLimit: 90 },
    { id: "M", letter: "M", start: "2023-08-20T19:00", timeLimit: 90 },
    { id: "N", letter: "N", start: "2023-08-20T19:15", timeLimit: 90 },
    { id: "O", letter: "O", start: "2023-08-20T19:30", timeLimit: 90 },
    { id: "P", letter: "P", start: "2023-08-20T19:45", timeLimit: 90 },
    { id: "Q", letter: "Q", start: "2023-08-20T20:00", timeLimit: 90 },
    { id: "R", letter: "R", start: "2023-08-20T20:15", timeLimit: 90 },
    { id: "S", letter: "S", start: "2023-08-20T20:30", timeLimit: 90 },
    { id: "T", letter: "T", start: "2023-08-20T20:45", timeLimit: 90 },
    { id: "U", letter: "U", start: "2023-08-20T21:00", timeLimit: 90 },
    { id: "V", letter: "V", start: "2023-08-21T04:50", timeLimit: 84 },
    { id: "W", letter: "W", start: "2023-08-21T05:00", timeLimit: 84 },
    { id: "X", letter: "X", start: "2023-08-21T05:15", timeLimit: 84 },
    { id: "Y", letter: "Y", start: "2023-08-21T05:30", timeLimit: 84 },
    { id: "Z", letter: "Z", start: "2023-08-21T05:45", timeLimit: 84 },
    { id: "+", letter: "+", start: "2023-08-21T06:00", timeLimit: 84 },
  ],  // When each timed control was busiest in 2023, from the arrival time of
  // every starter there (about 6,400 riders at the start, 5,100 at the
  // finish; pbpresults.com): the shortest stretch that holds half of the
  // arrivals, and the shortest that holds a fifth. No rider's own times are
  // here.
  // The untimed stops (Quédillac, St Nicolas-du-Pélem, Gouarec) are left out.
  field: [
    { distanceKm: 0, half: [17.55, 20.07], fifth: [18.03, 18.84] },
    { distanceKm: 119, half: [22.83, 25.83], fifth: [23.62, 24.66] },
    { distanceKm: 203, half: [25.86, 29.52], fifth: [27.13, 28.31] },
    { distanceKm: 292.5, half: [31.0, 35.66], fifth: [31.89, 33.42] },
    { distanceKm: 353.5, half: [33.8, 39.17], fifth: [35.56, 37.26] },
    { distanceKm: 435.3, half: [38.69, 45.57], fifth: [40.86, 43.15] },
    { distanceKm: 514.9, half: [44.84, 54.73], fifth: [49.85, 53.24] },
    { distanceKm: 604.3, half: [54.4, 61.34], fifth: [56.21, 58.21] },
    { distanceKm: 697.1, half: [61.29, 68.03], fifth: [63.84, 66.02] },
    { distanceKm: 782.2, half: [66.03, 74.18], fifth: [68.28, 70.88] },
    { distanceKm: 867.3, half: [77.06, 86.18], fifth: [78.3, 80.87] },
    { distanceKm: 928.2, half: [80.46, 88.34], fifth: [82.34, 84.7] },
    { distanceKm: 1017.7, half: [86.15, 94.3], fifth: [89.94, 92.44] },
    { distanceKm: 1099, half: [90.37, 100.18], fifth: [94.31, 97.44] },
    { distanceKm: 1176.9, half: [96.88, 106.97], fifth: [102.13, 104.6] },
    { distanceKm: 1220, half: [100.99, 110.37], fifth: [105.66, 107.65] },
  ],
};
