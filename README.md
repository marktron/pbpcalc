# pbpcalc

Unofficial ride calculator for Paris-Brest-Paris, at [pbpcalc.com](https://pbpcalc.com). Pick a start wave, an average speed and a time at controls, then adjust each leg, and it shows when you reach every control, how much time you have in hand, and which parts fall at night. Turn on "Estimated bulge" under the chart to see where most riders are likely to be, from PBP 2023 arrival times, so you can tell whether your plan keeps you with the crowd, ahead of it or behind it. Tick "Ride slower at night" to slow the legs at your general speed in the dark by what PBP 2023 riders lost: 11%, 12% and 10% on the second, third and fourth nights. Print the page for a one-sheet version of the plan: the summary, the chart and the table.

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

**The estimated bulge on the chart.** Off until its legend entry is pressed. The grey bands show when each control was busiest in 2023: `field` in `data/events/2023.ts` holds, for each timed control, the shortest stretch of time in which half of the riders stamped there arrived (the lighter band) and the shortest in which a fifth of them did (the darker one). Late in the ride that is just inside the time limit, well after the middle rider. They are worked out from every starter's arrival times, with no rider's own times in the repository. 2027 borrows them through `fieldReference`, matched by fraction of the route and by day and time of start (`lib/field.ts`). Once an edition has been ridden, give it its own `field` and it is used in place of the reference.

For a new edition, copy the file, point `currentEvent` in `data/events/index.ts` at it, and saved settings start fresh (the localStorage key includes the year). Then run `npm run og` and commit the images: the social preview cards carry the year and each language's page title.

## Adding a language

A language is one file: `lib/i18n/locales/<tag>.ts`, named after its BCP 47 tag in lower case (`nl.ts`, `zh-hant.ts`). Copy `en.ts`, translate the strings, and fill in the fields at the top: `code`, `name` (the language's own name), `ogLocale`, `flag` (SVG for the menu icon) and, for a script other than Latin, `script`. `lib/i18n/types.ts` documents each field.

Everything else follows from the file: the route (`/<tag>/`) with its own `<html lang>`, the page title and description, the entry in the language menu, the hreflang links on every other page, the sitemap entry and the 404 page's link home. Nothing else is edited. (`scripts/locales.mjs` writes the list of imports, `lib/i18n/locales.generated.ts`, before every dev, build, type-check and test run; it is not committed.)

Then:

```sh
npm run check      # every key present, placeholders intact, tags valid
npm run og         # draws public/og-image-<tag>.png, the social preview card
npm run test:e2e   # every language: served correctly, nothing clips or overflows at 320 to 412 px
```

Commit the file and its image. Use the words that country's randonneurs use (their national club's pages are the reference), keep `{year}`, `{0}`, `{1}` as they are, and keep the short labels short: most visitors are on a phone.

To remove a language, delete its file and its image.

## Layout

| Path | What |
|---|---|
| `data/events/` | Typed event data: stops, waves, sunrise and sunset. 2023 is kept as a test fixture. |
| `lib/plan.ts` | The calculation. Pure functions, no React. All times are Europe/Paris. |
| `lib/field.ts` | Where an earlier edition's riders were, seen from the rider's own start. |
| `lib/view.ts` | Turns a plan into table rows, chart config and tooltip text. Also pure. |
| `lib/state.ts` | Reducer and localStorage validation. |
| `lib/i18n/locales/` | One file per language: its strings, name, menu icon and tags. See “Adding a language”. |
| `components/` | React components and their CSS Modules. |
| `app/` | Two root layouts, `(en)` for `/` and `[locale]` for every other language (`/fr/`, `/ja/`, `/zh-hant/`…), so each page is served with the right `<html lang>`. |
| `tests/` | `unit` and `components` run under Vitest, `e2e` under Playwright. |

**Printing.** The page prints as one portrait sheet, on Letter or A4. The rules are in each component's `@media print` block, and they size everything in `em`. `app/globals.css` ties the `em` to the width of the paper, so the sheet scales as one piece. That holds only while the sheet stays less than about 1.2 times as tall as it is wide: an event with more stops needs smaller rows or a shorter chart, and `tests/e2e/print.spec.ts` says so when it does. `components/Chart.tsx` redraws the chart for paper when a print starts and for the screen when it ends.

`tests/fixtures/legacy-2023.json` is the output of the original 2023 calculation. The engine is tested against it.
