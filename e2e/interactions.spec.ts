import { expect, test } from "@playwright/test";

test.describe("mobile navigation", () => {
  // Runs on the phone projects only; the drawer is `lg:hidden`.
  test.skip(({ isMobile }) => !isMobile, "phone layout only");

  test("opens, navigates and closes", async ({ page }) => {
    await page.goto("/");

    const trigger = page.getByRole("button", { name: "Open menu" });
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const drawer = page.getByRole("dialog", { name: "Site menu" });
    await expect(drawer).toBeVisible();

    // `exact` matters here: "Visit our farm" would otherwise also match.
    await drawer.getByRole("link", { name: "Our Farm", exact: true }).click();
    await expect(page).toHaveURL(/\/our-farm$/);
    await expect(drawer).toBeHidden();
  });

  test("closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  });

  test("shows the bottom action bar", async ({ page }) => {
    await page.goto("/");
    const bar = page.getByRole("navigation", { name: "Quick actions" });

    await expect(bar).toBeVisible();
    await expect(bar.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      /wa\.me/,
    );
    await bar.getByRole("link", { name: "Visit farm" }).click();
    await expect(page).toHaveURL(/\/farm-visit$/);
  });
});

test.describe("FAQ", () => {
  test("expands and collapses an answer", async ({ page }) => {
    await page.goto("/#faq");

    const question = page
      .getByText("What varieties of dragon fruit do you grow?")
      .first();
    const answer = page.getByText(/Red-fleshed and white-fleshed dragon fruit/);

    await expect(answer).toBeHidden();
    await question.click();
    await expect(answer).toBeVisible();
    await question.click();
    await expect(answer).toBeHidden();
  });
});

test.describe("gallery", () => {
  test("opens a lightbox, moves between images and closes", async ({
    page,
  }) => {
    await page.goto("/");

    const thumbnail = page
      .getByRole("button", { name: /the rows at first light/i })
      .first();
    await thumbnail.scrollIntoViewIfNeeded();
    await thumbnail.click();

    const lightbox = page.getByRole("dialog", { name: /image 1 of/i });
    await expect(lightbox).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(
      page.getByRole("dialog", { name: /image 2 of/i }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    // Focus returns to the thumbnail that opened it.
    await expect(thumbnail).toBeFocused();
  });
});

test.describe("responsive layout", () => {
  // Drives the viewport directly, so it must not fight device emulation.
  test.skip(({ isMobile }) => !!isMobile, "sets its own viewport");

  const widths = [320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920];

  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      // Force every lazy section to lay out.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(300);

      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth - doc.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});
