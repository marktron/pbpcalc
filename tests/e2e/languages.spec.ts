import { readdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

// Every language, found the way the site finds them: one file each.
const slugs = readdirSync("lib/i18n/locales")
  .filter((f) => f.endsWith(".ts"))
  .map((f) => f.slice(0, -3));

/**
 * Text that does not fit: an element wider than the page, or one whose
 * content is cut off by its own box. Returns a description of each.
 */
async function overflowing(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const problems: string[] = [];
    const width = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > width) {
      problems.push(`page scrolls sideways: ${document.documentElement.scrollWidth} > ${width}`);
    }
    const name = (el: Element) =>
      `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""} "${(el.textContent ?? "").trim().slice(0, 40)}"`;
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      if (!el.offsetParent && getComputedStyle(el).position !== "fixed") continue;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden") continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const ownText = [...el.childNodes].some(
        (n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim() !== "",
      );
      if (!ownText && !(el instanceof HTMLSelectElement)) continue;
      // Past the right or left edge of the page (the table scrolls in its own box).
      const scroller = el.closest("[data-scrolls]");
      if (!scroller && (rect.right > width + 1 || rect.left < -1)) {
        problems.push(`off the page: ${name(el)}`);
      }
      // Cut off by its own box.
      // (A <select> reports its option list as scroll size; it is checked above.)
      const clips =
        !(el instanceof HTMLSelectElement) &&
        (style.overflowX !== "visible" || style.overflowY !== "visible");
      if (clips && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)) {
        problems.push(`clipped: ${name(el)}`);
      }
    }
    return problems;
  });
}

for (const slug of slugs) {
  const path = slug === "en" ? "/" : `/${slug}/`;

  test(`${slug}: served in its own language with its own title and social image`, async ({
    page,
  }) => {
    await page.goto(path);
    const lang = await page.locator("html").getAttribute("lang");
    expect(lang?.toLowerCase()).toBe(slug);
    await expect(page.getByTestId(/^row-/)).toHaveCount(17);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://pbpcalc.com${path}`,
    );
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute(
      "href",
      `https://pbpcalc.com${path}`,
    );
    const image = slug === "en" ? "/og-image.png" : `/og-image-${slug}.png`;
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `https://pbpcalc.com${image}`,
    );
    expect((await page.request.get(image)).status()).toBe(200);
    if (slug !== "en") {
      // Translated, not the English page under another URL.
      await expect(page).not.toHaveTitle("2027 Paris–Brest–Paris Ride Calculator");
      await expect(page.locator('nav details a[aria-current="page"]')).toHaveAttribute("lang", lang!);
    }
  });

  test(`${slug}: nothing clips or overflows, down to a 320 px phone`, async ({ page }) => {
    for (const width of [320, 360, 412]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await expect(page.getByTestId(/^row-/)).toHaveCount(17);
      expect(await overflowing(page), `${width}px`).toEqual([]);

      // The notes behind the info icons: each opens inside the page, and
      // closes from its own close button and from a press somewhere else.
      const icons = page.locator("button[aria-expanded]");
      expect(await icons.count()).toBe(2);
      for (const icon of await icons.all()) {
        const note = icon.locator("xpath=following-sibling::*[1]");
        await icon.click();
        await expect(note).toBeVisible();
        expect(await overflowing(page), `${width}px, ${await icon.getAttribute("aria-label")}`).toEqual([]);
        await note.getByRole("button").click();
        await expect(note).toBeHidden();

        await icon.click();
        await expect(note).toBeVisible();
        await page.locator("h1").click();
        await expect(note).toBeHidden();
      }

      // A plan that is late everywhere shows the longest warning text.
      const speed = page.locator("input").first();
      await speed.fill("12");
      await speed.blur();
      expect(await overflowing(page), `${width}px, late plan`).toEqual([]);

      await page.locator("nav summary").click();
      expect(await overflowing(page), `${width}px, language menu`).toEqual([]);
      await page.keyboard.press("Escape");

      await page.locator("nav button").click();
      await expect(page.getByRole("dialog")).toBeVisible();
      expect(await overflowing(page), `${width}px, about dialog`).toEqual([]);
    }
  });
}
