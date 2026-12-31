import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

// One language per file in lib/i18n/locales.
const LANGUAGES = readdirSync("lib/i18n/locales").filter((f) => f.endsWith(".ts")).length;

const row = (page: import("@playwright/test").Page, id: string) =>
  page.getByTestId(`row-${id}`);

test.beforeEach(async ({ page }) => {
  // The tests are about the site, not about reaching Google Analytics.
  await page.route(/googletagmanager\.com/, (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  (page as unknown as { errors: string[] }).errors = errors;
});

test.afterEach(async ({ page }) => {
  expect((page as unknown as { errors: string[] }).errors).toEqual([]);
});

test("loads the English page with a plan and a drawn chart", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("2027 Paris–Brest–Paris Ride Calculator");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "2027 Paris–Brest–Paris Ride Calculator",
  );
  await expect(page.getByTestId(/^row-/)).toHaveCount(17);
  await expect(page.getByTestId("summary-elapsed")).toHaveText(/^\d\d:\d\d$/);
  await expect(page.getByTestId("summary-in-hand")).toHaveText(/^\d\d:\d\d$/);

  // The chart actually painted something.
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  const painted = await canvas.evaluate((c: HTMLCanvasElement) => {
    const data = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    return data.some((v) => v !== 0);
  });
  expect(painted).toBe(true);
});

test("keeps the estimated bulge off until its legend entry is pressed", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  // Pixels of the bulge: its grey, see-through. (The canvas has no background
  // of its own, so a translucent fill reads back as its colour and its alpha.)
  const greys = () =>
    canvas.evaluate((c: HTMLCanvasElement) => {
      const { data } = c.getContext("2d")!.getImageData(0, 0, c.width, c.height);
      let count = 0;
      for (let i = 0; i < data.length; i += 4) {
        const near = (v: number, to: number) => Math.abs(v - to) < 14;
        const alpha = data[i + 3]!;
        if (alpha > 20 && alpha < 110 && near(data[i]!, 95) && near(data[i + 1]!, 108) && near(data[i + 2]!, 123)) {
          count++;
        }
      }
      return count;
    });
  const bulge = page.getByRole("button", { name: "Estimated bulge", exact: true });
  await expect(page.getByRole("button", { name: "Projected Time", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(bulge).toHaveAttribute("aria-pressed", "false");
  const before = await greys();

  await bulge.click();
  await expect(bulge).toHaveAttribute("aria-pressed", "true");
  await expect.poll(greys).toBeGreaterThan(before + 2000);

  // The note opens from the icon and does not switch the bulge off.
  await page.getByLabel("About the estimated bulge").click();
  await expect(page.getByText(/^When each control is likely to be busiest, from PBP 2023/)).toBeVisible();
  await expect(bulge).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");

  await bulge.click();
  await expect(bulge).toHaveAttribute("aria-pressed", "false");
  await expect.poll(greys).toBeLessThan(before + 200);

  // Off again after a reload.
  await bulge.click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Estimated bulge", exact: true })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});

test("shows Paris time to a visitor in another timezone", async ({ page }) => {
  await page.goto("/");
  await expect(row(page, "start")).toContainText("Sun 17:45");
});

test("recalculates on input and keeps settings across a reload", async ({ page }) => {
  await page.goto("/");
  const finish = page.getByTestId("summary-elapsed");
  const before = await finish.textContent();

  await page.getByLabel("Starting Wave").selectOption("mon-0500");
  await expect(row(page, "start")).toContainText("Mon 05:00");

  await page.getByLabel("Speed (km/h)").fill("25");
  await expect(finish).not.toHaveText(before!);
  const faster = await finish.textContent();

  await page.getByLabel("Hours at Brest").fill("4");
  await expect(finish).not.toHaveText(faster!);
  const withSleep = await finish.textContent();

  await page.reload();
  await expect(finish).toHaveText(withSleep!);
  await expect(page.getByLabel("Starting Wave")).toHaveValue("mon-0500");
  await expect(page.getByLabel("Speed (km/h)")).toHaveValue("25");
  await expect(page.getByLabel("Hours at Brest")).toHaveValue("4");

  // Clearing the override goes back to the general setting.
  await page.getByLabel("Hours at Brest").fill("");
  await expect(finish).toHaveText(faster!);
});

test("switches to French and back", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Language: English").click();
  await page.getByRole("link", { name: "Français" }).click();
  await expect(page).toHaveURL(/\/fr\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page).toHaveTitle("Calculateur de parcours Paris–Brest–Paris 2027");
  await expect(row(page, "start")).toContainText("dim. 17:45");
  await expect(page.getByLabel("Heures à Brest")).toBeVisible();

  await page.getByLabel("Langue: Français").click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

for (const [path, lang, title, day, stopLabel] of [
  ["/de/", "de", "Paris–Brest–Paris 2027 Fahrtplaner", /So\.? 17:45/, "Stunden in Brest"],
  ["/it/", "it", "Calcolatore di tabella di marcia Paris–Brest–Paris 2027", /dom\.? 17:45/, "Ore a Brest"],
  ["/es/", "es", "Calculadora de ruta París–Brest–París 2027", /dom\.? 17:45/, "Horas en Brest"],
  ["/ja/", "ja", "パリ・ブレスト・パリ（PBP）2027 走行計画ツール", /日 17:45/, "Brestでの滞在時間"],
] as const) {
  test(`serves the ${lang} page`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page).toHaveTitle(title);
    // Whether the short day name carries a full stop depends on the browser.
    await expect(row(page, "start")).toContainText(day);
    await expect(page.getByLabel(stopLabel)).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://pbpcalc.com${path}`,
    );
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute(
      "href",
      `https://pbpcalc.com${path}`,
    );
    // The menu lists every language and marks the current one.
    await page.locator("nav summary").click();
    await expect(page.locator("nav details a")).toHaveCount(LANGUAGES);
    // Flags are SVG, not emoji, so they also show on Windows.
    await expect(page.locator("nav details a svg[data-flag]")).toHaveCount(LANGUAGES);
    await expect(page.locator(`summary svg[data-flag="${lang}"]`)).toBeVisible();
    await expect(page.locator('nav details a[aria-current="page"]')).toHaveAttribute("lang", lang);
  });
}

test("opens and closes the about dialog, keeping keyboard focus where it belongs", async ({
  page,
}) => {
  await page.goto("/");
  const about = page.getByRole("button", { name: "About", exact: true });
  await about.click();
  const dialog = page.getByRole("dialog", { name: "About this site" });
  await expect(dialog).toBeVisible();

  // Focus moves into the dialog and Tab cannot leave it for the page behind.
  const focusInDialog = () =>
    page.evaluate(() => !!document.activeElement?.closest("dialog"));
  expect(await focusInDialog()).toBe(true);
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    // Either inside the dialog, or on <body> while focus is in the browser's own UI.
    expect(
      await page.evaluate(() => {
        const el = document.activeElement;
        return el === document.body || !!el?.closest("dialog");
      }),
    ).toBe(true);
  }

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(about).toBeFocused();

  // The close button and a click on the backdrop also close it.
  await about.click();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await about.click();
  await page.mouse.click(5, 5);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("closes the language menu on Escape and on a click outside", async ({ page }) => {
  await page.goto("/");
  const menu = page.locator("nav details");
  const button = page.getByLabel("Language: English");
  await button.click();
  await expect(menu).toHaveAttribute("open", "");
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(button).toBeFocused();

  await button.click();
  // Outside the list, which on a phone is long enough to cover the heading.
  await page.locator("footer").click({ position: { x: 5, y: 5 } });
  await expect(menu).not.toHaveAttribute("open", "");
});

test("has no accessibility violations axe can detect", async ({ page }) => {
  const scan = async () => {
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    return page.evaluate(async () => {
      const axe = (window as unknown as { axe: { run: (...a: unknown[]) => Promise<{ violations: { id: string; nodes: unknown[] }[] }> } }).axe;
      const result = await axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
      });
      return result.violations.map((v) => `${v.id} (${v.nodes.length})`);
    });
  };
  await page.goto("/");
  expect(await scan()).toEqual([]);

  // The legend with the bulge on and its note open.
  await page.getByRole("button", { name: "Estimated bulge", exact: true }).click();
  await page.getByLabel("About the estimated bulge").click();
  expect(await scan()).toEqual([]);
  await page.keyboard.press("Escape");

  // A plan that is late everywhere shows every warning style.
  await page.getByLabel("Speed (km/h)").fill("12");
  await page.getByLabel("Speed (km/h)").blur();
  await expect(row(page, "brest").getByTitle(/Control closed at/)).toContainText(/-\d\d:\d\d/);
  expect(await scan()).toEqual([]);

  await page.getByLabel("Language: English").click();
  expect(await scan()).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "About", exact: true }).click();
  expect(await scan()).toEqual([]);
});

test("turns off CSS transitions when the system asks for reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const transition = await page
    .getByRole("button", { name: "About", exact: true })
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(transition).toBe("0s");
});

test("draws the projected line through its points under reduced motion", async ({ page }) => {
  // Blue line pixels in the top half of the canvas, well above where a line
  // stuck at the baseline would sit.
  const linePixels = async () => {
    await page.goto("/");
    await page.waitForTimeout(1800);
    return page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
      const ctx = canvas.getContext("2d")!;
      const { data } = ctx.getImageData(0, 0, canvas.width, Math.floor(canvas.height * 0.5));
      let count = 0;
      for (let i = 0; i < data.length; i += 4) {
        // --blue-med, the projected line: rgb(44, 127, 161) or close to it.
        if (Math.abs(data[i]! - 44) < 12 && Math.abs(data[i + 1]! - 127) < 12 && Math.abs(data[i + 2]! - 161) < 12) count++;
      }
      return count;
    });
  };
  const animated = await linePixels();
  await page.emulateMedia({ reducedMotion: "reduce" });
  const still = await linePixels();
  expect(animated).toBeGreaterThan(500);
  expect(still).toBeGreaterThan(animated * 0.9);
});

test("has correct social metadata", async ({ page }) => {
  await page.goto("/fr/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://pbpcalc.com/og-image-fr.png",
  );
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    "href",
    "https://pbpcalc.com/",
  );
  // The image the tag points at is really served, as is robots.txt.
  expect((await page.request.get("/og-image-fr.png")).status()).toBe(200);
  const robots = await page.request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap: https://pbpcalc.com/sitemap.xml");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    "https://pbpcalc.com/fr/",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://pbpcalc.com/fr/",
  );
});

test("serves a 404 page for unknown URLs", async ({ page }) => {
  const response = await page.goto("/nope/");
  expect(response?.status()).toBe(404);
  // The browser logs the 404 itself as a console error; that one is expected.
  const errors = (page as unknown as { errors: string[] }).errors;
  errors.splice(0, errors.length, ...errors.filter((e) => !e.includes("status of 404")));
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link")).toHaveCount(LANGUAGES);
  await page.getByRole("link", { name: "Go home" }).click();
  await expect(page).toHaveURL(/\/$/);
});
