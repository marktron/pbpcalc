// Draws the social preview images (1200 x 630) from the built site, one per
// language, so the title and year on the card always match the page.
//
//   npm run og      (builds first, then writes public/og-image*.png)
//
// Run it and commit the images whenever the event year or a page title changes.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

import { localeSlugs } from "./locales.mjs";

const PORT = 4188;
// One card per file in lib/i18n/locales/. English keeps the original file
// name, which is already shared around. To redraw only some languages:
//   node scripts/og-images.mjs nl pl      (after a build)
const only = process.argv.slice(2);
const pages = localeSlugs()
  .filter((slug) => only.length === 0 || only.includes(slug))
  .map((slug) => (slug === "en" ? ["/", "og-image.png"] : [`/${slug}/`, `og-image-${slug}.png`]));
const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const server = spawn(
  "node",
  [fileURLToPath(new URL("../tests/e2e/serve.mjs", import.meta.url)), String(PORT)],
  { stdio: "ignore" },
);

try {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // CHROMIUM_PATH: use an already-installed Chromium instead of Playwright's own.
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  // The cards need nothing from outside the built site (analytics, for one).
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  for (const [path, file] of pages) {
    await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: "networkidle" });
    // Let the page hydrate and draw the chart before rearranging it.
    await page.waitForTimeout(1000);
    await page.evaluate(async () => {
      const chart = document.querySelector("canvas").parentElement;
      const section = chart.parentElement;
      const headline = document.querySelector("header");
      const title = headline.querySelector("h1");
      const tagline = headline.querySelector("em");

      // Hidden, not removed: React still owns these nodes.
      const hide = (el) => el.style.setProperty("display", "none", "important");
      hide(document.querySelector("nav"));
      hide(document.querySelector("footer"));
      for (const child of [...section.children]) {
        if (child !== chart) hide(child);
      }
      const style = document.createElement("style");
      // Anything the page adds later (the instructions banner) stays hidden too.
      style.textContent = "main section > *:not(:has(> canvas)) { display: none !important; }";
      document.head.append(style);
      // The chart fills the card as a faded backdrop; its legend falls below the edge.
      Object.assign(section.style, {
        position: "fixed",
        inset: "40px 0 auto 0",
        margin: "0",
        padding: "0 30px",
        maxWidth: "none",
      });
      Object.assign(chart.style, { height: "680px", maxHeight: "none", opacity: "0.4" });
      Object.assign(headline.style, {
        position: "fixed",
        inset: "0",
        margin: "0",
        padding: "0 40px",
        justifyContent: "center",
        zIndex: "5",
      });
      // Keep "Paris–Brest–Paris" on one line: no break after an en dash.
      const text = title.firstChild;
      text.data = text.data.replaceAll("–", "\u2060–\u2060");
      tagline.style.fontSize = "56px";
      tagline.style.marginBottom = "20px";
      await document.fonts.ready;
      // Two balanced lines at the largest size that allows it; a long title
      // falls back to three lines at the largest size that fits the card.
      title.style.textWrap = "balance";
      title.style.maxWidth = "1060px";
      const lines = (size) => {
        title.style.fontSize = `${size}px`;
        return Math.round(title.getBoundingClientRect().height / size);
      };
      const sizes = [104, 100, 96, 92, 88, 84, 80, 76, 72];
      const size = sizes.find((s) => lines(s) <= 2) ?? sizes.find((s) => lines(s) <= 3) ?? 64;
      title.style.fontSize = `${size}px`;
    });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${publicDir}${file}` });
    console.log(`wrote public/${file}`);
  }
  await browser.close();
} finally {
  server.kill();
}
