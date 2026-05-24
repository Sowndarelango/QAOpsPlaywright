const { test, expect } = require("@playwright/test");

class CheckOutAndPlaceOrder {
  constructor(page) {
    this.page = page;
    this.products = page.locator("div li");
    this.CheckOut = page.locator("text=Checkout");
    this.countryInput = page.locator("[placeholder*='Country']");
    this.dropdown = page.locator(".ta-results");
    this.userNameInput = page.locator(".user__name [type='text']").first();
    this.submitButton = page.locator(".action__submit");
  }

  async checkOut(productName) {
    await this.products.first().waitFor();
    const bool = await this.page
      .locator(`h3:has-text("${productName}")`)
      .isVisible();
    expect(bool).toBeTruthy();
    await this.CheckOut.click();
  }
  async placeOrder(username) {
    await this.countryInput.pressSequentially("ind", { delay: 150 });
    const dropdown = this.dropdown;
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
        await dropdown.locator("button").nth(i).click();
        break;
      }
    }
    const isPageHaveUserName = await this.userNameInput;
    await expect(isPageHaveUserName).toHaveText(username);
    await this.submitButton.click();
  }
}

module.exports = { CheckOutAndPlaceOrder };
