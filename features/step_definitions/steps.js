const { Given, When, Then } = require("@cucumber/cucumber");
const { PageObjectManager } = require("../../pageobjects/PageObjectManager");
const { expect } = require("@playwright/test");
const playwright = require("@playwright/test");

Given(
  "Login to the Ecommerce application with username {string} and password {string}",
  { timeout: 10 * 1000 },
  async function (username, password) {
    this.username = username;
    this.password = password;
    // Write code here that turns the phrase above into concrete actions
    const loginPage = this.pageObjectManager.getLoginPage();
    await loginPage.goto();
    await loginPage.login(this.username, this.password);
  },
);

When("Add {string} to the cart", async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this.productName = productName;
  const dashboardPage = this.pageObjectManager.getDashboardPage();
  await dashboardPage.addProductToCart(this.productName);
  await dashboardPage.navigateToCart();
});

Then(
  "Enter valid details for checkout and submit the order",
  async function () {
    // Write code here that turns the phrase above into concrete actions
    const checkOutAndPlaceOrder =
      this.pageObjectManager.getCheckOutAndPlaceOrder();
    await checkOutAndPlaceOrder.checkOut(this.productName);
    await checkOutAndPlaceOrder.placeOrder(this.username);
  },
);

Then(
  "Verify the order is present in the order history page with order details",
  async function () {
    // Write code here that turns the phrase above into concrete actions
    const orderReviewPage = this.pageObjectManager.getOrderReviewPage();
    this.orderId = await orderReviewPage.reviewOrder();
    const orderHistoryPage = this.pageObjectManager.getOrderHistoryPage();
    await orderHistoryPage.reviewOrder(this.orderId);
  },
);
