# pbpcalc

Unofficial ride calculator for Paris-Brest-Paris, at [pbpcalc.com](https://pbpcalc.com). Pick a start wave, an average speed and a time at controls, then adjust each leg, and it shows when you reach every control, how much time you have in hand, and which parts fall at night. Tick "Ride slower at night" to slow the legs at your general speed in the dark by what PBP 2023 riders lost: 11%, 12% and 10% on the second, third and fourth nights.

Next.js (App Router, static export), TypeScript, Chart.js. Hosted on Netlify.

## Commands

```sh
npm install
npm run dev        # http://localhost:3000
npm run check      # type-check + unit and component tests
npm run test:e2e   # builds, serves out/ and runs the Playwright smoke tests
npm run build      # static site in out/
npm run og         # builds, then redraws the social preview images in public/
```

The first `test:e2e` run needs `npx playwright install chromium`.

## Updating the event data

Everything about an edition lives in one file, `data/events/2027.ts`. When ACP publishes the final route:

1. **Distances.** Set each stop's `distanceKm` and change `placeholder(...)` to `confirmed(...)`.
2. **Closing times.** Add `closingMinutes: { 80: …, 84: …, 90: … }` to each stop: minutes after the rider's own start. Until then each stop's closing time is estimated from the 2023 schedule at the same distance (`lib/estimateClosing.ts`) and shown with ≈.
3. **Start waves.** Replace the generated `waves` list with the final one, add `letter` to each wave, and set `wavesConfirmed: true`. Check `defaultWaveId` still exists.
4. Run `npm run check`. `tests/unit/events.test.ts` has a block pinned to what ACP had published on 2026-12-25 (which distances are confirmed, the start windows). Update it to match.

The red "Provisional" banner and the ≈ marks disappear on their own once all stops are confirmed, every control has closing times and `wavesConfirmed` is true.

For a new edition, copy the file, point `currentEvent` in `data/events/index.ts` at it, and saved settings start fresh (the localStorage key includes the year). Then run `npm run og` and commit the images: the social preview cards carry the year and each language's page title.

## Layout

| Path | What |
|---|---|
| `data/events/` | Typed event data: stops, waves, sunrise and sunset. 2023 is kept as a test fixture. |
| `lib/plan.ts` | The calculation. Pure functions, no React. All times are Europe/Paris. |
| `lib/view.ts` | Turns a plan into table rows, chart config and tooltip text. Also pure. |
| `lib/state.ts` | Reducer and localStorage validation. |
| `lib/i18n/` | Strings for English, French, German, Italian, Spanish and Japanese. |
| `components/` | React components and their CSS Modules. |
| `app/` | One root layout per language (`/`, `/fr`, `/de`, `/it`, `/es`, `/ja`), so each page has the right `<html lang>`. |
| `tests/` | `unit` and `components` run under Vitest, `e2e` under Playwright. |

`tests/fixtures/legacy-2023.json` is the output of the original 2023 calculation. The engine is tested against it.
