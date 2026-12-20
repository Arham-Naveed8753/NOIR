import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const mailPort = 3101;

/** Runs against the production build: `npm run build` first. */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL: `http://localhost:${port}` },
  webServer: [
    {
      command: `node tests/fake-resend.mjs ${mailPort}`,
      port: mailPort,
      reuseExistingServer: true,
    },
    {
      command: `npm start -- -p ${port}`,
      port,
      reuseExistingServer: true,
      // These win over .env.local, so tests never send real email
      env: {
        RESEND_URL: `http://localhost:${mailPort}`,
        RESEND_API_KEY: "test",
        CONTACT_TO: "studio@example.com",
        CONTACT_FROM: "NOIR <website@example.com>",
      },
    },
  ],
  projects: [
    // The full browser, not the headless shell, so the 3D scenes get real graphics
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel: "chromium" } },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
  ],
});
