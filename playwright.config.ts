import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;
// Set E2E_BASE_URL to run the same tests against a deployed site, e.g.
//   E2E_BASE_URL=https://deploy-preview-8--pbpcalc.netlify.app npm run test:e2e
const remote = process.env.E2E_BASE_URL;

// Smoke tests against the real static export in out/, in a visitor timezone
// that is not France.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: remote ?? `http://localhost:${PORT}`,
    timezoneId: "America/Toronto",
    locale: "en-CA",
    // CHROMIUM_PATH: use an already-installed Chromium instead of Playwright's own.
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: remote
    ? undefined
    : {
        command: `npm run build && node tests/e2e/serve.mjs ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
