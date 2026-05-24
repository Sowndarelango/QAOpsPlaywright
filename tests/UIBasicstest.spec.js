const { test, expect } = require("@playwright/test");

// Test Suite 1 - Using browser fixture
test("@Web Browser Playwright test", async ({ browser }) => {
  // Step 1: Create a new browser context (like a fresh incognito session)
  // Chrome - plugins, cookies
  const context = await browser.newContext();

  // Step 2: Open a new page inside the context
  const page = await context.newPage();

  // Step 3: Navigate to the application URL
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  // Step 4: Print page title in console
  console.log(await page.title());

  // Step 5: Validate page title
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

  // Step 6: Define locators for reuse
  // CSS
  // Assigning locators to variables, so it can be re-used
  const UserName = page.locator("#username");
  const Password = page.locator("#password");
  const Signin = page.locator("[name='signin']");

  // Step 7: Negative Flow -- Invalid login scenario
  await UserName.fill("rahulshettyacademy111"); // Enter wrong username
  await Password.fill("Learning@830$3mK2"); // Enter password
  await Signin.click(); // Click login

  // Step 8: Capture and print error message
  console.log(await page.locator("[style*='block']").textContent());

  // Step 9: Validate error message contains "Incorrect"
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");

  // Step 10: Positive Flow -- Valid login scenario
  await UserName.fill(""); // Clear username field
  await UserName.fill("rahulshettyacademy"); // Enter correct username
  await Signin.click(); // Click login

  // Step 11: Fetch and print product titles
  const products = page.locator(".card-body a");
  console.log(await page.locator(".card-body a").nth(0).textContent());
  console.log(await products.first().textContent());
  console.log(await products.nth(1).textContent());

  // Extract all product texts
  const allProducts = await products.allTextContents();
  console.log(allProducts);
});

// Test Suite 2 - Using page fixture directly
test("@Web UI Control", async ({ page }) => {
  //await page.pause();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  const UserName = page.locator("#username");
  const Password = page.locator("#password");
  await UserName.fill("rahulshettyacademy"); // Enter wrong username
  await Password.fill("Learning@830$3mK2"); // Enter password
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("consult");
  const radio = page.locator(".radiotextsty");
  await radio.last().click(); // User
  await page.locator("#okayBtn").click();
  console.log(await radio.last().isChecked());
  expect(await radio.last().isChecked()).toBeTruthy(); // dont use this
  await expect(radio.last()).toBeChecked(); // use this
  await page.locator("#terms").check();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy(); // dont use this
  await expect(page.locator("#terms")).not.toBeChecked(); // use this
  const Signin = page.locator("[name='signin']");
  const documentlink = page.locator("[href*='document']");
  await expect(documentlink).toHaveAttribute("class", "blinkingText");
  //  await Signin.click();                         // Click login
});

// Test Suite 3 - Child Windows Handling
test("@Web Child Windows Handling", async ({ page, context }) => {
  // Create a new browser context (isolated session like incognito)
  // const context = await browser.newContext({recordVideo: { dir: "videos/" },});
  // const context = await browser.newContext();
  // const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  // await page.pause(); //It can interfere with execution and sometimes video finalization.
  const documentlink = page.locator("[href*='document']");
  // Promise.all is used to handle two async actions happening together:
  // 1. Wait for a new page (tab) to open
  // 2. Click the link that triggers the new page
  //
  // Why this is important:
  // - If you click first and then wait → you might miss the event
  // - So both are started at the same time
  // - Promise.all ensures we capture the new page reliably
  const [newPage] = await Promise.all([
    context.waitForEvent("page"), // listens for new tab opening
    documentlink.click(), // action that triggers new tab
  ]);

  const text = await newPage.locator(".im-para.red").textContent();
  console.log(text);
  const arrayText = text.split("@");
  const domain = arrayText[1].split(" ")[0];
  console.log(domain);
  await page.locator("#username").fill(domain);
  console.log(await page.locator("#username").inputValue());
  // ✅ MUST be added — this finalizes and saves the video
  await context.close();
});
