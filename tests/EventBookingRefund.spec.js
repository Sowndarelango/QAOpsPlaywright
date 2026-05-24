import { test, expect } from "@playwright/test";

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const EMAIL = "dhonisowndar@gmail.com";
const PASSWORD = "Tcs@2020";

async function login(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByPlaceholder("you@email.com").fill(EMAIL);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.locator("#login-btn").click();
  await expect(
    page.getByRole("link", { name: "Browse Events →" }),
  ).toBeVisible();
}

test("create event via UI, book it, and verify seat reduction", async ({
  page,
}) => {
  await login(page);

  await page
    .locator("#event-card")
    .first()
    .locator("[data-testid='book-now-btn']")
    .click();
  const Name = "Sowndar";
  await page.getByRole("textbox", { name: "Full Name*" }).fill(Name);
  await page.getByTestId("customer-email").fill("elango@gmail.com");
  await page.getByRole("textbox", { name: "Phone Number*" }).fill("9876543210");
  await page.getByRole("button", { name: "Confirm Booking" }).click();

  await Promise.all([
    await page.getByRole("button", { name: "View My Bookings" }).click(),
    await page.locator("#booking-card").first().waitFor(),
  ]);
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page
    .locator("#booking-card")
    .first()
    .getByRole("button")
    .first()
    .click();
  await expect(page.getByText("Booking Information")).toBeVisible();
  const BookingRef = await page
    .locator(".font-mono.font-bold.text-indigo-600")
    .textContent();
  const EventName = await page
    .locator(".text-2xl.font-bold.text-gray-900")
    .textContent();
  expect(BookingRef[0]).toBe(EventName[0]);
  await page.locator("#check-refund-btn").click();
  await expect(page.locator("#refund-spinner")).toBeVisible();
  await expect(page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 });
  const result = page.locator("#refund-result");
  await expect(result).toBeVisible();
  await expect(result).toContainText("Eligible for refund");
  await expect(result).toContainText(
    "Single-ticket bookings qualify for a full refund",
  );
});

test("Group ticket booking is NOT eligible for refund", async ({ page }) => {
  await login(page);

  await page
    .locator("#event-card")
    .first()
    .locator("[data-testid='book-now-btn']")
    .click();
  const Name = "Sowndar";
  await page.getByRole("button", { name: "+" }).click();
  await page.getByRole("button", { name: "+" }).click();
  await page.getByRole("textbox", { name: "Full Name*" }).fill(Name);
  await page.getByTestId("customer-email").fill("elango@gmail.com");
  await page.getByRole("textbox", { name: "Phone Number*" }).fill("9876543210");
  await page.getByRole("button", { name: "Confirm Booking" }).click();
  await Promise.all([
    await page.getByRole("button", { name: "View My Bookings" }).click(),
    await page.locator("#booking-card").first().waitFor(),
  ]);

  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page
    .locator("#booking-card")
    .first()
    .getByRole("button")
    .first()
    .click();
  await expect(page.getByText("Booking Information")).toBeVisible();
  const BookingRef = await page
    .locator(".font-mono.font-bold.text-indigo-600")
    .textContent();
  const EventName = await page
    .locator(".text-2xl.font-bold.text-gray-900")
    .textContent();
  expect(BookingRef[0]).toBe(EventName[0]);
  await page.locator("#check-refund-btn").click();
  await expect(page.locator("#refund-spinner")).toBeVisible();
  await expect(page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 });

  const result = page.locator("#refund-result");
  await expect(result).toBeVisible();
  await expect(result).toContainText("Not eligible for refund");
  await expect(result).toContainText(
    "Group bookings (3 tickets) are non-refundable",
  );
});
