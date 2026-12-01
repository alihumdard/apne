import { defineConfig, devices } from "@playwright/test";

/**
 * Smoke tests run against the dev server on :3000.
 *
 * They are deliberately shallow: every route renders, nothing overflows its
 * viewport, and no page logs a console error. Anything deeper belongs in the
 * API's own suite, where it runs in milliseconds rather than seconds.
 */
export default defineConfig({
  testDir: "./e2e",
  // A failure here is usually a real one, so a retry would only hide it.
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
