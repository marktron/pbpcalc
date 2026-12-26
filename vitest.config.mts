import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { generateLocales } from "./scripts/locales.mjs";

// One import per file in lib/i18n/locales/, rewritten before every run.
generateLocales();

// Run the suite in a non-French timezone on purpose: every time shown on the
// site must be Europe/Paris no matter where the visitor (or the CI box) is.
process.env.TZ = "America/Toronto";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/unit/**/*.test.ts", "tests/components/**/*.test.tsx"],
    css: false,
  },
});
