import { expect, test, type Page } from "@playwright/test";

const pages = [
  { path: "/", heading: /naturally grown/i },
  { path: "/our-farm", heading: /a family farm/i },
  { path: "/dragon-fruit", heading: /dragon fruit, explained/i },
  { path: "/farming", heading: /how our dragon fruit is actually grown/i },
  { path: "/farm-visit", heading: /come and see where your fruit grows/i },
  { path: "/order", heading: /fresh dragon fruit, straight from the farm/i },
  { path: "/contact", heading: /get in touch/i },
  { path: "/privacy", heading: /privacy policy/i },
  { path: "/terms", heading: /terms & conditions/i },
];

/** Fails if anything pushes the document wider than the viewport. */
async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth - doc.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
}

test.describe("pages", () => {
  for (const entry of pages) {
    test(`${entry.path} renders with exactly one h1`, async ({ page }) => {
      await page.goto(entry.path);

      const h1 = page.locator("h1");
      await expect(h1).toHaveCount(1);
      await expect(h1).toContainText(entry.heading);

      await expectNoHorizontalScroll(page);
    });
  }
});

test.describe("navigation", () => {
  test("the header links through to the main pages", async ({
    page,
    isMobile,
  }) => {
    test.skip(
      !!isMobile,
      "the inline nav is hidden below lg — see mobile drawer specs",
    );
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });

    await nav.getByRole("link", { name: "Dragon Fruit" }).click();
    await expect(page).toHaveURL(/\/dragon-fruit$/);

    await nav.getByRole("link", { name: "Farm Visit" }).click();
    await expect(page).toHaveURL(/\/farm-visit$/);

    await nav.getByRole("link", { name: "Order", exact: true }).click();
    await expect(page).toHaveURL(/\/order$/);
  });

  test("the header turns solid once the page is scrolled", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header").first();

    await expect(header).toHaveClass(/bg-transparent/);
    // `mouse.wheel` is unsupported in mobile WebKit; scroll the document instead.
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(header).toHaveClass(/bg-cream/);
  });

  test("product cards deep-link to the order form with the variety chosen", async ({
    page,
  }) => {
    await page.goto("/");
    const cta = page.getByRole("link", { name: /order this variety/i }).first();
    await cta.scrollIntoViewIfNeeded();
    await cta.click();

    await expect(page).toHaveURL(/\/order\?product=red-dragon-fruit/);
    await expect(page.getByLabel("Variety")).toHaveValue("red-dragon-fruit");
  });

  test("the skip link moves focus to the main content", async ({
    page,
    isMobile,
  }) => {
    // Safari does not move focus to links with Tab unless full keyboard access
    // is switched on, which is not something we can toggle from a test.
    test.skip(!!isMobile, "keyboard navigation is a desktop concern");
    await page.goto("/");
    await page.keyboard.press("Tab");

    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});

test.describe("infrastructure", () => {
  test("returns 404 for an unknown route", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/doesn't lead anywhere/i)).toBeVisible();
  });

  test("exposes a healthy health endpoint", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toMatchObject({ status: "ok" });
  });

  test("sends the baseline security headers", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["content-security-policy"]).toContain("frame-ancestors");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("does not force TLS upgrades on a plain-HTTP origin", async ({
    request,
  }) => {
    // `upgrade-insecure-requests` over http:// rewrites every asset URL to
    // https:// — Safari honours it even on localhost and renders the site with
    // no CSS, JS or images at all.
    const response = await request.get("/");
    const csp = response.headers()["content-security-policy"] ?? "";
    const servesHttps = (process.env.NEXT_PUBLIC_APP_URL ?? "").startsWith(
      "https://",
    );

    if (servesHttps) {
      expect(csp).toContain("upgrade-insecure-requests");
    } else {
      expect(csp).not.toContain("upgrade-insecure-requests");
      expect(response.headers()["strict-transport-security"]).toBeUndefined();
    }
  });

  test("publishes a sitemap and robots file", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    expect(await sitemap.text()).toContain("/order");

    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).toContain("Sitemap:");
  });

  test("emits FAQ structured data on the home page", async ({ page }) => {
    await page.goto("/");
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const types = blocks.map((block) => JSON.parse(block)["@type"]);

    expect(types).toContain("FAQPage");
    expect(types).toContain("Organization");
    // Placeholder contact details must never be published as LocalBusiness.
    expect(types).not.toContain("LocalBusiness");
  });
});
