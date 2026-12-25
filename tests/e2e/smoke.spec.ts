import { expect, test } from "@playwright/test";

const row = (page: import("@playwright/test").Page, id: string) =>
  page.getByTestId(`row-${id}`);

test.beforeEach(async ({ page }) => {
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
  await expect(page.getByTestId("projected-finish")).toHaveText(/Projected Finish Time – \d\d:\d\d/);

  // The chart actually painted something.
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  const painted = await canvas.evaluate((c: HTMLCanvasElement) => {
    const data = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    return data.some((v) => v !== 0);
  });
  expect(painted).toBe(true);
});

test("shows Paris time to a visitor in another timezone", async ({ page }) => {
  await page.goto("/");
  await expect(row(page, "start")).toContainText("Sun 17:45");
});

test("recalculates on input and keeps settings across a reload", async ({ page }) => {
  await page.goto("/");
  const finish = page.getByTestId("projected-finish");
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
    await page.locator("summary").click();
    await expect(page.locator("nav details a")).toHaveCount(5);
    // Flags are SVG, not emoji, so they also show on Windows.
    await expect(page.locator("nav details a svg[data-flag]")).toHaveCount(5);
    await expect(page.locator(`summary svg[data-flag="${lang}"]`)).toBeVisible();
    await expect(page.locator('nav details a[aria-current="page"]')).toHaveAttribute("lang", lang);
  });
}

test("opens and closes the about dialog", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "About" }).click();
  await expect(page.getByRole("dialog", { name: "About this site" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("has correct social metadata", async ({ page }) => {
  await page.goto("/fr/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://pbpcalc.com/og-image.png",
  );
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
  await expect(page.getByRole("link")).toHaveCount(5);
  await page.getByRole("link", { name: "Go home" }).click();
  await expect(page).toHaveURL(/\/$/);
});
