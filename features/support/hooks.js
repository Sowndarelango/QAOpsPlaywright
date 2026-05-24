const {
  Before,
  After,
  BeforeStep,
  AfterStep,
  Status,
} = require("@cucumber/cucumber");
const { PageObjectManager } = require("../../pageobjects/PageObjectManager");
const playwright = require("@playwright/test");

Before(async function () {
  const browser = await playwright.chromium.launch({ headless: false });
  const context = await browser.newContext();
  this.page = await context.newPage();
  this.pageObjectManager = new PageObjectManager(this.page);
});

After(function () {
  console.log("Test execution completed");
});

BeforeStep(async function ({ pickleStep }) {
  // This hook will be executed before all steps in a scenario
  console.log("Executing step: " + pickleStep.text);
});

AfterStep(async function ({ result }) {
  if (result.status === Status.FAILED) {
    await this.page.screenshot({
      path: `CucumberTestScreenshots/failure.png`,
    });
  }
});
