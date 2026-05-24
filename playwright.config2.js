// @ts-check
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  retries: 1,
  timeout: 50 * 1000,
  expect: {
    timeout: 20 * 1000,
  },
  reporter: "html",
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        headless: false,
        screenshot: "only-on-failure",
        video: "retain-on-failure",
        trace: "on", // off , on
        // viewport: { width: 1280, height: 720 },
        ignoreHTTPSErrors: true,
        permissions: ["geolocation"],
        // ...devices["Galaxy Tab S9"],
      },
    },
    {
      name: "firefox",
      use: {
        browserName: "firefox",
        headless: true,
        screenshot: "only-on-failure",
        video: "off",
        trace: "retain-on-failure", // off , on
      },
    },
  ],
});
