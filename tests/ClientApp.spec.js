import { test, expect } from "@playwright/test";

test("Client App Login", async ({ page }) => {
  const email = "dhonisowndar@gmail.com";

  await page.goto("https://rahulshettyacademy.com/client");

  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill("Tcs@2020");

  // Trigger login
  await page.locator("[value='Login']").click();

  // Product container locator (used after login)
  const products = page.locator(".card-body");

  // Anyone of following can be used.
  // Wait for backend/API calls to settle after login
  await page.waitForLoadState("networkidle");
  // Critical wait: ensures dashboard/products are actually loaded
  await products.first().waitFor();

  // Extract all product texts
  const titles = await products.allTextContents();

  console.log(titles);
});

test("ecommerce website E2E Automation", async ({ page }) => {
  const email = "dhonisowndar@gmail.com";
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill("Tcs@2020");
  // Trigger login
  await page.locator("[value='Login']").click();

  // Product container locator (used after login)
  const product = page.locator(".card-body", { hasText: "ZARA COAT 3" });

  // Anyone of following can be used.
  // Wait for backend/API calls to settle after login
  await page.waitForLoadState("networkidle");
  // Critical wait: ensures dashboard/products are actually loaded
  // Wait until the correct product card is visible
  await product.waitFor();
  // Click "Add to Cart" inside that card
  // IMPORTANT **** Product.locator **** IMPORTANT
  await product.locator('button:has-text("Add To Cart")').click();
  // Extract product texts
  const titles = await product.allTextContents();

  console.log(titles);
  // await page.pause();
  await page.locator("button.btn.btn-custom", { hasText: "Cart" }).click();

  const Item = page.locator(".wrap.cf");
  const Item_text = await Item.allTextContents();
  console.log(Item_text);
  await expect(Item).toContainText("ZARA COAT 3");
  await Item.locator('button:has-text("Checkout")').click();

  const CheckOutPage = page.locator(".container-fluid");
  const CheckOutPage_text = await CheckOutPage.allTextContents();
  console.log(CheckOutPage_text);
  await expect(CheckOutPage).toContainText("ZARA COAT 3");
  await expect(CheckOutPage).toContainText("Quantity: 1");
  const Credit_Card_Number = CheckOutPage.locator(".field", {
    hasText: "Credit Card Number",
  });
  await Credit_Card_Number.locator(".input.txt.text-validated").fill(""); // Clear Credit_Card_Number field
  await Credit_Card_Number.locator(".input.txt.text-validated").fill(
    "1111222233334444",
  );
  const CVV = CheckOutPage.locator(".field", { hasText: "CVV Code" });
  await CVV.locator(".input.txt").fill("666");
  const NameOnCC = CheckOutPage.locator(".field", { hasText: "Name on Card" });
  await NameOnCC.locator(".input.txt").fill("Sowndarrajan Elango");
  const Coupon = CheckOutPage.locator(".field", { hasText: "Apply Coupon" });
  await Coupon.locator(".input.txt").fill("rahulshettyacademy");
  await Coupon.locator(".btn.btn-primary.mt-1").click();

  const shippingEmail = CheckOutPage.locator(
    ".input.txt.text-validated.ng-untouched.ng-pristine.ng-valid",
  );
  console.log(await shippingEmail.inputValue());
  await expect(shippingEmail).toHaveValue(email);
  // const countryInput = CheckOutPage.locator(
  //   ".form-group input.txt.text-validated",
  // );
  // await countryInput.fill("Ind");
  const countryInput = CheckOutPage.locator(
    ".form-group input.txt.text-validated",
  );
  await countryInput.click();
  await countryInput.pressSequentially("ind", { delay: 200 });
  const dropdown = page.locator(".ta-results");
  // wait for options
  await dropdown.locator("button").first().waitFor();

  const Option = dropdown.locator("button").filter({
    hasText: /\bIndia$/,
  });
  console.log(Option);
  await expect(Option).toHaveCount(1);
  await Option.click();
  await CheckOutPage.locator(".btnn.action__submit.ng-star-inserted").click();
  await expect(page.locator(".hero-primary")).toHaveText(
    " Thankyou for the order. ",
  );
  const orderId = await page
    .locator(".em-spacer-1 .ng-star-inserted")
    .textContent();
  console.log(orderId);
  await page
    .locator("label")
    .filter({ hasText: "Orders History Page" })
    .first()
    .click();

  await page.locator("tbody").waitFor();
  const rows = page.locator("tbody tr");

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    if (orderId.includes(rowOrderId)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }
  const orderIdDetails = await page.locator(".col-text").textContent();
  expect(orderId.includes(orderIdDetails)).toBeTruthy();
});
