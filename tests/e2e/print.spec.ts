import { readdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

// Every language, found the way the site finds them: one file each.
const slugs = readdirSync("lib/i18n/locales")
  .filter((f) => f.endsWith(".ts"))
  .map((f) => f.slice(0, -3));

// The printable area inside the page's 10 mm margins, in CSS pixels.
const PAPER = {
  Letter: { width: 741, height: 980 },
  A4: { width: 718, height: 1047 },
} as const;

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager\.com/, (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
});

/** The page as a printer would lay it out, on paper of the given size. */
async function printLayout(page: Page, path: string, size: { width: number; height: number }) {
  await page.setViewportSize(size);
  await page.goto(path);
  await expect(page.getByTestId(/^row-/)).toHaveCount(17);
  await page.emulateMedia({ media: "print" });
  return page.evaluate(() => {
    const main = document.querySelector("main")!.getBoundingClientRect();
    return {
      bottom: Math.ceil(main.bottom),
      shape: main.height / main.width,
      scrollWidth: document.documentElement.scrollWidth,
    };
  });
}

for (const slug of slugs) {
  const path = slug === "en" ? "/" : `/${slug}/`;
  test(`${slug}: prints on one sheet, Letter or A4`, async ({ page }) => {
    for (const [name, size] of Object.entries(PAPER)) {
      const sheet = await printLayout(page, path, size);
      expect(sheet.bottom, `${name}: height`).toBeLessThanOrEqual(size.height);
      expect(sheet.scrollWidth, `${name}: width`).toBeLessThanOrEqual(size.width);
      // Room to spare for a browser that prints with wider margins than ours.
      expect(sheet.shape, `${name}: shape`).toBeLessThan(1.22);
      await page.emulateMedia({ media: null });
    }
  });
}

test("the printed sheet has the title, the summary, the chart and the table, and none of the controls", async ({
  page,
}) => {
  await printLayout(page, "/", PAPER.Letter);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByTestId("summary-elapsed")).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.getByTestId("row-finish")).toBeVisible();
  await expect(page.getByRole("note")).toBeVisible();

  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator("select").first()).toBeHidden();
  await expect(page.locator("button[aria-expanded]").first()).toBeHidden();
  // A series that is switched off is left out of the legend.
  await expect(page.getByRole("button", { name: "Projected Time", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Estimated bulge", exact: true })).toBeHidden();

  // The whole sheet scales with the paper: half the width, half the type.
  const type = () =>
    page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('[role="table"]')!).fontSize));
  const full = await type();
  await page.setViewportSize({ width: Math.round(PAPER.Letter.width / 2), height: PAPER.Letter.height });
  expect((await type()) / full).toBeCloseTo(0.5, 1);
});

test("a browser that prints sideways still gets one sheet", async ({ page }) => {
  // A4 on its side, with wide margins.
  const size = { width: 1075, height: 680 };
  const sheet = await printLayout(page, "/de/", size);
  expect(sheet.bottom).toBeLessThanOrEqual(size.height);
});

test("a real print is one page, with the chart drawn for paper and put back afterwards", async ({
  page,
}) => {
  // A phone-sized screen, the bulge switched on, and a plan that is late everywhere.
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Estimated bulge", exact: true }).click();
  const speed = page.locator("input").first();
  await speed.fill("12");
  await speed.blur();

  const canvas = page.locator("canvas");
  const onScreen = await canvas.evaluate((c: HTMLCanvasElement) => [c.clientWidth, c.clientHeight]);
  // Note the canvas when the print layout is applied.
  await page.evaluate(() => {
    matchMedia("print").addEventListener("change", (e) => {
      const c = document.querySelector("canvas")!;
      if (e.matches) (window as unknown as { printed: number[] }).printed = [c.width, c.height];
    });
  });

  for (const format of ["Letter", "A4"] as const) {
    const pdf = (await page.pdf({ format, preferCSSPageSize: true })).toString("latin1");
    expect(pdf.match(/\/Type\s*\/Page\b/g), format).toHaveLength(1);
  }
  // Drawn 1000 by 450, three canvas pixels or more to each.
  const printed = await page.evaluate(() => (window as unknown as { printed: number[] }).printed);
  expect(printed[0]! / printed[1]!).toBeCloseTo(1000 / 450, 2);
  expect(printed[0]).toBeGreaterThanOrEqual(3000);

  await expect
    .poll(() => canvas.evaluate((c: HTMLCanvasElement) => [c.clientWidth, c.clientHeight]))
    .toEqual(onScreen);
});
