// import { test, expect } from "@playwright/test";

// const BASE_URL = "https://eventhub.rahulshettyacademy.com";

// // 🔹 Reusable Login Helper
// async function loginAndGoToBooking(page) {
//   await page.goto(`${BASE_URL}/login`);

//   await page.getByPlaceholder("you@email.com").fill("dhonisowndar@gmail.com");
//   await page.getByLabel("Password").fill("Tcs@2020");
//   await page.locator("#login-btn").click();

//   // Confirm successful login
//   await expect(page.getByRole("link", { name: "Browse Events" })).toBeVisible();
// }

// // ============================
// // ✅ Test 1 — Single Ticket
// // ============================
// test("Single ticket booking is eligible for refund", async ({ page }) => {
//   // Step 1 — Login
//   await loginAndGoToBooking(page);

//   // Step 2 — Book first event (1 ticket default)
//   await page.goto(`${BASE_URL}/events`);

//   await page
//     .locator('[data-testid="event-card"]')
//     .first()
//     .locator('[data-testid="book-now-btn"]')
//     .click();

//   await page.getByPlaceholder("Full Name").fill("Test User");
//   await page.getByPlaceholder("Email").fill("YOUR_EMAIL");
//   await page.getByPlaceholder("Phone").fill("9999999999");

//   await page.locator(".confirm-booking-btn").click();

//   // Step 3 — Navigate to booking detail
//   await page.getByRole("link", { name: "View My Bookings" }).click();

//   await expect(page).toHaveURL(`${BASE_URL}/bookings`);

//   await page.getByRole("link", { name: "View Details" }).first().click();

//   await expect(page.getByText("Booking Information")).toBeVisible();

//   // Step 4 — Validate booking ref vs event title
//   const bookingRef = await page
//     .locator(".font-medium.text-gray-900")
//     .first()
//     .textContent();
//   const eventTitle = await page.locator("h1").textContent();

//   expect(bookingRef[0]).toBe(eventTitle[0]);

//   // Step 5 — Refund eligibility check
//   await page.getByRole("button", { name: "Check Refund Eligibility" }).click();

//   await expect(page.locator("#refund-spinner")).toBeVisible();
//   await expect(page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 });

//   // Step 6 — Validate result
//   const result = page.locator("#refund-result");

//   await expect(result).toBeVisible();
//   await expect(result).toContainText("Eligible for refund");
//   await expect(result).toContainText(
//     "Single-ticket bookings qualify for a full refund",
//   );
// });

// // ============================
// // ✅ Test 2 — Group Booking
// // ============================
// test("Group ticket booking is NOT eligible for refund", async ({ page }) => {
//   // Step 1 — Login
//   await loginAndGoToBooking(page);

//   // Step 2 — Book first event (increase to 3 tickets)
//   await page.goto(`${BASE_URL}/events`);

//   await page
//     .locator('[data-testid="event-card"]')
//     .first()
//     .locator('[data-testid="book-now-btn"]')
//     .click();

//   // Increase ticket count to 3
//   const incrementBtn = page.locator('button:has-text("+")');
//   await incrementBtn.click();
//   await incrementBtn.click();

//   await page.getByPlaceholder("Full Name").fill("Test User");
//   await page.getByPlaceholder("Email").fill("YOUR_EMAIL");
//   await page.getByPlaceholder("Phone").fill("9999999999");

//   await page.locator(".confirm-booking-btn").click();

//   // Step 3 — Navigate to booking detail
//   await page.getByRole("link", { name: "View My Bookings" }).click();

//   await expect(page).toHaveURL(`${BASE_URL}/bookings`);

//   await page.getByRole("link", { name: "View Details" }).first().click();

//   await expect(page.getByText("Booking Information")).toBeVisible();

//   // Step 4 — Validate booking ref vs event title
//   const bookingRef = await page
//     .locator(".font-medium.text-gray-900")
//     .first()
//     .textContent();
//   const eventTitle = await page.locator("h1").textContent();

//   expect(bookingRef[0]).toBe(eventTitle[0]);

//   // Step 5 — Refund eligibility check
//   await page.getByRole("button", { name: "Check Refund Eligibility" }).click();

//   await expect(page.locator("#refund-spinner")).toBeVisible();
//   await expect(page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 });

//   // Step 6 — Validate result
//   const result = page.locator("#refund-result");

//   await expect(result).toBeVisible();
//   await expect(result).toContainText("Not eligible for refund");
//   await expect(result).toContainText(
//     "Group bookings (3 tickets) are non-refundable",
//   );
// });
