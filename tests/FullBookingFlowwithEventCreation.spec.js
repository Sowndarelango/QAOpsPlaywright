import { test, expect } from "@playwright/test";

test("E2E Automation of Event Booking", async ({ page }) => {
  const BASE_URL = "https://eventhub.rahulshettyacademy.com";

  await page.goto(BASE_URL);
  await page.getByPlaceholder("you@email.com").fill("dhonisowndar@gmail.com");
  await page.getByLabel("password").fill("Tcs@2020");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(
    page.getByRole("link", { name: "Browse Events →" }),
  ).toBeVisible();
  await page.getByTestId("nav-events").click();
  await page.getByRole("button", { name: "Add New Event" }).click();
  const EventTitle = `Test Event ${Date.now()}`;
  await page.getByTestId("event-title-input").fill(EventTitle);
  await page
    .getByRole("textbox", { name: "Describe the event…" })
    .fill(
      "Join the massive TVK celebration in Perambur as we gear up for the 2030 Tamil Nadu Legislative Assembly Election. This event brings together supporters, volunteers, and the public to showcase strength, unity, and commitment toward change. Expect powerful speeches, energetic participation, and a clear message of progress and leadership. Be part of the movement that aims to shape Tamil Nadu’s future.",
    );
  await page.getByRole("textbox", { name: "City*" }).fill("Chennai");
  await page.getByRole("textbox", { name: "Venue*" }).fill("Perambur");
  await page
    .getByRole("textbox", { name: "Event Date & Time*" })
    .fill("2030-05-08T10:00");
  await page.getByRole("spinbutton", { name: "Price ($)*" }).fill("2030");
  await page.getByRole("spinbutton", { name: "Total Seats*" }).fill("10000000");
  await page
    .getByPlaceholder("https://…")
    .fill(
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&w=3840&q=75",
    );
  await page.getByTestId("add-event-btn").click();
  await expect(page.getByText("Event created!")).toBeVisible();
  await page.getByTestId("nav-events").click();
  const seatsBeforeBooking = await page
    .locator("#event-card")
    .filter({
      hasText: EventTitle,
    })
    .locator(".text-xs.font-semibold.text-emerald-600")
    .textContent();
  const seatsCountBeforeBooking = parseInt(seatsBeforeBooking, 10);
  await page
    .getByRole("article")
    .filter({
      hasText: EventTitle,
    })
    .getByTestId("book-now-btn")
    .click();
  await expect(page.locator("#ticket-count")).toContainText("1");
  await page.getByRole("textbox", { name: "Full Name*" }).fill("Sowndar");
  await page.getByTestId("customer-email").fill("elango@gmail.com");
  await page.getByRole("textbox", { name: "Phone Number*" }).fill("9876543210");
  await page.getByRole("button", { name: "Confirm Booking" }).click();
  const BookingRef = await page
    .locator(".font-medium.text-gray-900")
    .first()
    .textContent();
  await expect(page.getByRole("main")).toContainText(BookingRef);
  await Promise.all([
    await page.getByRole("button", { name: "View My Bookings" }).click(),
    await page.locator("#booking-card").first().waitFor(),
  ]);
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await expect(page.getByRole("main")).toContainText(EventTitle);
  await expect(page.getByText(BookingRef)).toBeVisible();
  await expect(page.getByRole("heading", { name: EventTitle })).toBeVisible();
  await page.getByTestId("nav-events").click();
  const Events = page.locator("#event-card");
  await Events.first().waitFor();
  await expect(page.getByRole("link", { name: EventTitle })).toBeVisible();
  const seatsAfterBooking = await page
    .locator("#event-card")
    .filter({
      hasText: EventTitle,
    })
    .locator(".text-xs.font-semibold.text-emerald-600")
    .textContent();
  const seatsCountAfterBooking = parseInt(seatsAfterBooking, 10);
  expect(seatsCountAfterBooking).toBe(seatsCountBeforeBooking - 1);
});
