import { test, expect } from "@playwright/test";

test("Playwright Special locators", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page
    .locator("//div[@class='form-group']//input[@name='name']")
    .fill("Sowndarrajan Elango");
  await page.locator("[name='email']").fill("dhonisowndar@gmail.com");
  await page.getByLabel("Check me out if you Love IceCreams!").click();
  await page.getByLabel("Employed").check();
  await page.getByLabel("Gender").selectOption("Male");
  await page
    .locator("[name='bday']")
    .pressSequentially("09071999", { delay: 150 });
  await page.getByPlaceholder("Password").fill("Tcs@2020");
  await page.getByRole("button", { name: "Submit" }).click();
  await page
    .getByText("Success! The Form has been submitted successfully!.")
    .isVisible();
  await page.getByRole("link", { name: "Shop" }).click();
  await page
    .locator("app-card")
    .filter({ hasText: "Nokia Edge" })
    .getByRole("button")
    .click();
});
