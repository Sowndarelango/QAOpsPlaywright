const { LoginPage } = require("./LoginPage");
const { DashboardPage } = require("./DashboardPage");
const { CheckOutAndPlaceOrder } = require("./CheckOutAndPlaceOrder");
const { OrderReviewPage } = require("./OrderReviewPage");
const { OrderHistoryPage } = require("./OrderHistoryPage");

class PageObjectManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.checkoutAndPlaceOrder = new CheckOutAndPlaceOrder(this.page);
    this.orderReviewPage = new OrderReviewPage(this.page);
    this.orderHistoryPage = new OrderHistoryPage(this.page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }

  getCheckOutAndPlaceOrder() {
    return this.checkoutAndPlaceOrder;
  }

  getOrderReviewPage() {
    return this.orderReviewPage;
  }

  getOrderHistoryPage() {
    return this.orderHistoryPage;
  }
}

module.exports = { PageObjectManager };
