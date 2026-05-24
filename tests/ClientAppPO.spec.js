import { test, expect } from "@playwright/test";
import { customTest } from "../Utils/TestDataAsFixturesforClientAppPO";

import { PageObjectManager } from "../pageobjects/PageObjectManager";

// json -> string -> json
const dataset = JSON.parse(
  JSON.stringify(require("../Utils/ClientAppPOTestData.json")),
);

for (const data of dataset) {
  test(
    "Client App login test using parametrization for product " +
      data.productName,
    async ({ page }) => {
      const pageObjectManager = new PageObjectManager(page);
      const loginPage = pageObjectManager.getLoginPage();
      await loginPage.goto();
      await loginPage.login(data.username, data.password);

      const dashboardPage = pageObjectManager.getDashboardPage();
      await dashboardPage.addProductToCart(data.productName);
      await dashboardPage.navigateToCart();

      const checkOutAndPlaceOrder =
        pageObjectManager.getCheckOutAndPlaceOrder();
      await checkOutAndPlaceOrder.checkOut(data.productName);
      await checkOutAndPlaceOrder.placeOrder(data.username);

      const orderReviewPage = pageObjectManager.getOrderReviewPage();
      const orderId = await orderReviewPage.reviewOrder();

      const orderHistoryPage = pageObjectManager.getOrderHistoryPage();
      await orderHistoryPage.reviewOrder(orderId);
    },
  );
}
for (const data of dataset) {
  customTest(
    "Client App login test using fixtures" + data.productName,
    async ({ page, TestDataforOrder }) => {
      const pageObjectManager = new PageObjectManager(page);

      const loginPage = pageObjectManager.getLoginPage();
      await loginPage.goto();
      await loginPage.login(
        TestDataforOrder.username,
        TestDataforOrder.password,
      );

      const dashboardPage = pageObjectManager.getDashboardPage();
      await dashboardPage.addProductToCart(TestDataforOrder.productName);
      await dashboardPage.navigateToCart();

      const checkOutAndPlaceOrder =
        pageObjectManager.getCheckOutAndPlaceOrder();
      await checkOutAndPlaceOrder.checkOut(TestDataforOrder.productName);
      await checkOutAndPlaceOrder.placeOrder(TestDataforOrder.username);

      const orderReviewPage = pageObjectManager.getOrderReviewPage();
      const orderId = await orderReviewPage.reviewOrder();

      const orderHistoryPage = pageObjectManager.getOrderHistoryPage();
      await orderHistoryPage.reviewOrder(orderId);
    },
  );
}
