const { test, expect } = require("@playwright/test");

class OrderHistoryPage {
  constructor(page) {
    this.page = page;
    this.orderHistoryButton = page.locator("button[routerlink*='myorders']");
    this.loadmessage = page.locator("tbody");
    this.orders = page.locator("tbody tr");
    this.orderIdDetails = page.locator(".col-text");
  }
  async reviewOrder(orderId) {
    await this.orderHistoryButton.click();
    await this.loadmessage.waitFor();
    const rows = this.orders;
    for (let i = 0; i < (await rows.count()); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
        await rows.nth(i).locator("button").first().click();
        break;
      }
    }
    const orderIdDetails = await this.orderIdDetails.textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
  }
}
module.exports = { OrderHistoryPage };
