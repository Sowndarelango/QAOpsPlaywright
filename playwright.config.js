// @ts-check
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  workers: 5,
  retries: 2,
  timeout: 50 * 1000,

  expect: {
    timeout: 20 * 1000,
  },

  reporter: "html",

  use: {
    browserName: "chromium",
    headless: false,
    video: "off",
    trace: "retain-on-failure", // off , on
  },
});
