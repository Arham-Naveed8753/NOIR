import { defineConfig, devices } from "@playwright/test";

const port = 3100;

/** Runs against the production build: `npm run build` first. */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL: `http://localhost:${port}` },
  webServer: {
    command: `npm start -- -p ${port}`,
    port,
    reuseExistingServer: true,
  },
  projects: [
    // The full browser, not the headless shell, so the 3D scenes get real graphics
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel: "chromium" } },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
  ],
});
