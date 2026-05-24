const { test, expect } = require("@playwright/test");

class OrderReviewPage {
  constructor(page) {
    this.page = page;
    this.message = page.locator(".hero-primary");
    this.orderIdmessage = page.locator(".em-spacer-1 .ng-star-inserted");
  }
  async reviewOrder() {
    await expect(this.message).toHaveText(" Thankyou for the order. ");
    const orderId = await this.orderIdmessage.textContent();
    console.log(orderId);
    return orderId;
  }
}
module.exports = { OrderReviewPage };
