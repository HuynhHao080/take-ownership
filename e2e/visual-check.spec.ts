import { expect, test } from "@playwright/test";

// UI inspection: console must stay clean, brand colors must be applied,
// the cart must survive a refresh, sold-out must disable buying.
test("UI, console and brand check", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  await page.goto("/");
  await expect(page.getByTestId("home-product-grid").locator(".product-panel")).toHaveCount(10);

  // Brand: Sea Green #06D6A0 on grade A badge, brand fonts linked.
  const badge = page.getByTestId("grade-badge-A").first();
  await expect(badge).toBeVisible();
  const bg = await badge.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe("rgb(6, 214, 160)");
  // Fonts load from Google Fonts (the one allowed network call). The link
  // must be present and the family must be applied to the body.
  expect(await page.content()).toContain("fonts.googleapis.com");
  const bodyFont = await page.evaluate(
    () => getComputedStyle(document.body).fontFamily
  );
  expect(bodyFont).toContain("Instrument Sans");

  // Photos served by the backend.
  const img = page.getByTestId("product-card-d01").locator("img");
  expect(await img.getAttribute("src")).toContain("macbook-air-m1.jpg");
  // Scroll into view to trigger lazy-load, then wait for decode.
  await img.scrollIntoViewIfNeeded();
  await expect.poll(
    () => img.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0),
    { timeout: 10000 }
  ).toBe(true);

  // Sold-out device has no add-to-cart on its product page.
  await page.getByTestId("product-name-d03").click();
  await expect(page.getByTestId("sold-out")).toBeVisible();
  await expect(page.getByTestId("product-add-to-cart")).toHaveCount(0);

  // Cart survives a browser refresh (localStorage).
  await page.goto("/");
  await page.getByTestId("product-name-d05").click();
  await page.getByTestId("product-qty-plus").click();
  await page.getByTestId("product-add-to-cart").click();
  await expect(page.getByTestId("header-cart-count")).toHaveText("2");
  await page.reload();
  await expect(page.getByTestId("header-cart-count")).toHaveText("2");
  await page.getByTestId("header-cart-link").click();
  await expect(page.getByTestId("cart-name-d05")).toBeVisible();

  // Admin pages render with tables and no console errors.
  await page.getByTestId("header-admin-link").click();
  await expect(page.getByTestId("admin-product-table").locator("tbody tr")).toHaveCount(10);
  await page.getByRole("link", { name: "Đơn hàng" }).first().click();
  await expect(page.getByTestId("admin-order-table")).toHaveCount(0);

  if (consoleErrors.length) console.log("CONSOLE ERRORS:", consoleErrors);
  expect(consoleErrors).toEqual([]);

  await page.goto("/");
  await page.screenshot({ path: "test-results/home.png", fullPage: true });
  await page.getByTestId("header-admin-link").click();
  await page.screenshot({ path: "test-results/admin.png", fullPage: true });
});
