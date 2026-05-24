const { test, expect } = require("@playwright/test");

class DashboardPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator(".card-body");
    this.cartButton = page.locator("[routerlink*='cart']");
  }

  async addProductToCart(productName) {
    await this.page.locator(".card-body b").first().waitFor();
    const titles = await this.page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await this.products.count();
    for (let i = 0; i < count; ++i) {
      if (
        (await this.products.nth(i).locator("b").textContent()) === productName
      ) {
        //add to cart
        await this.products.nth(i).locator("text= Add To Cart").click();
        break;
      }
    }
  }

  async navigateToCart() {
    await this.cartButton.click();
  }
}

module.exports = { DashboardPage };
