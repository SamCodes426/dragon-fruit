import { expect, test } from "@playwright/test";

test.describe("order form", () => {
  test("blocks submission and reports the first invalid field", async ({
    page,
  }) => {
    await page.goto("/order#order-form");

    await page.getByRole("button", { name: /place order request/i }).click();

    await expect(page.getByText("Please tell us your name")).toBeVisible();
    await expect(page.getByLabel("Your name")).toBeFocused();
    await expect(page.getByLabel("Your name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(page.getByText(/order request received/i)).toBeHidden();
  });

  test("rejects a malformed phone number", async ({ page }) => {
    await page.goto("/order#order-form");

    await page.getByLabel("Your name").fill("Test Person");
    await page.getByLabel("Mobile number").fill("not a number");
    await page.getByRole("button", { name: /place order request/i }).click();

    await expect(
      page.getByText("Please enter a valid contact number"),
    ).toBeVisible();
  });

  test("offers only the sizes stocked for the chosen variety", async ({
    page,
  }) => {
    await page.goto("/order#order-form");

    await page.getByLabel("Variety").selectOption("yellow-dragon-fruit");
    const sizes = page.getByLabel("Order size");
    await expect(sizes.locator("option")).toHaveCount(3); // placeholder + 1 KG + 2 KG

    await page.getByLabel("Variety").selectOption("red-dragon-fruit");
    await expect(sizes.locator("option")).toHaveCount(5);
  });

  test("confirms a valid request and says nothing was transmitted", async ({
    page,
  }) => {
    await page.goto("/order#order-form");

    await page.getByLabel("Your name").fill("Test Person");
    await page.getByLabel("Mobile number").fill("+91 98765 43210");
    await page.getByLabel("Variety").selectOption("white-dragon-fruit");
    await page.getByLabel("Order size").selectOption("2 KG");
    await page.getByLabel("How many boxes?").fill("3");
    await page
      .getByLabel("Delivery address")
      .fill("12 Example Street, Example Area, Example City, 000000");

    await page.getByRole("button", { name: /place order request/i }).click();

    await expect(page.getByText(/order request received/i)).toBeVisible();
    // No backend is configured, and the UI must not pretend otherwise.
    await expect(page.getByText(/demo mode/i)).toBeVisible();

    await page.getByRole("button", { name: /place another request/i }).click();
    await expect(page.getByLabel("Your name")).toBeVisible();
  });
});

test.describe("farm visit form", () => {
  test("validates then confirms a visit request", async ({ page }) => {
    await page.goto("/farm-visit#book-visit");

    await page.getByRole("button", { name: /request a farm visit/i }).click();
    await expect(page.getByText("Please tell us your name")).toBeVisible();

    await page.getByLabel("Your name").fill("Test Person");
    await page.getByLabel("Mobile number").fill("9876543210");
    await page.getByLabel("Number of visitors").fill("4");
    await page.getByLabel("Preferred date").fill("2026-09-15");
    await page.getByLabel("Preferred time").selectOption({ index: 1 });
    await page.getByLabel("Purpose of visit").selectOption("Family visit");

    await page.getByRole("button", { name: /request a farm visit/i }).click();
    await expect(page.getByText(/visit request received/i)).toBeVisible();
  });
});

test.describe("bulk enquiry form", () => {
  test("requires a business email and confirms on success", async ({
    page,
  }) => {
    await page.goto("/order#bulk-enquiry");
    const form = page.locator("#bulk-enquiry");

    await form.getByLabel("Contact name").fill("Test Person");
    await form.getByLabel("Business name").fill("Example Cafe");
    await form.getByLabel("Phone").fill("9876543210");
    await form.getByLabel("Email").fill("not-an-email");
    await form.getByLabel("Quantity required").fill("50 kg per week");
    await form.getByLabel("Delivery location").fill("Example City");
    await form
      .getByLabel("Your requirement")
      .fill("Weekly supply of red-fleshed fruit for our juice counter.");

    await form
      .getByRole("button", { name: /enquire for bulk orders/i })
      .click();
    await expect(
      form.getByText("Please enter a valid email address"),
    ).toBeVisible();

    await form.getByLabel("Email").fill("orders@example.com");
    await form
      .getByRole("button", { name: /enquire for bulk orders/i })
      .click();
    await expect(page.getByText(/enquiry received/i)).toBeVisible();
  });
});

test.describe("contact form", () => {
  test("confirms a valid message", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel("Your name").fill("Test Person");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Subject").fill("Question about varieties");
    await page
      .getByLabel("Message")
      .fill("Which variety would you recommend for a first order?");

    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByText(/message received/i)).toBeVisible();
  });
});
