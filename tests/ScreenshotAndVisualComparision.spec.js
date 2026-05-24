import { test, expect } from "@playwright/test";

test("Screenshot Validation", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page
    .locator("#displayed-text")
    .screenshot({ path: "TestScreenshot/elementScreenshot.png" });
  await page.locator("#hide-textbox").click();
  await page.screenshot({ path: "TestScreenshot/screenshot.png" });
  await expect(page.locator("#displayed-text")).toBeHidden();
});

//screenshot -store -> screenshot ->
test("Visual", async ({ page }) => {
  await page.goto("https://flightaware.com/");
  expect(await page.screenshot()).toMatchSnapshot("landing.png");
});
