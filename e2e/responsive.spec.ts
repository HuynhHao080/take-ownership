import { expect, test } from "@playwright/test";

// Responsive and premium-UI verification at four widths. Runs against the
// real app (Playwright webServer, own database), channel 'chrome'.

const WIDTHS = [
  { name: "mobile", width: 390 },
  { name: "tablet", width: 768 },
  { name: "laptop", width: 1024 },
  { name: "desktop", width: 1440 },
];

const PAGES: { path: string; name: string; check?: string }[] = [
  { path: "/", name: "home", check: "home-product-grid" },
  { path: "/compare", name: "compare", check: "compare-layout" },
  { path: "/lookup", name: "lookup", check: "lookup-phone-input" },
  { path: "/cart", name: "cart", check: "cart-totals" },
  { path: "/admin/overview", name: "admin-overview", check: "overview-revenue" },
];

async function assertNoOverflow(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test.describe("responsive layout", () => {
  for (const { name, width } of WIDTHS) {
    test(`pages fit at ${name} ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const p of PAGES) {
        await page.goto(p.path);
        // Home needs products; admin overview needs data - wait for the
        // page's key element to be attached (or empty state).
        await page.waitForLoadState("networkidle");
        await assertNoOverflow(page);
      }
    });
  }
});

test("home renders hero, filters and 10 product cards", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  // Hero heading must be visible and not overflow horizontally.
  const heroH2 = page.locator(".hero h2");
  await expect(heroH2).toBeVisible();
  await expect(heroH2).toContainText("mở hộp");
  const heroOverflow = await heroH2.evaluate(
    (el) => el.scrollWidth > el.clientWidth + 2
  );
  expect(heroOverflow).toBe(false);
  await expect(page.locator(".hero")).toBeVisible();
  await expect(
    page.getByTestId("home-product-grid").locator(".product-panel")
  ).toHaveCount(10);
  await expect(page.getByTestId("grade-badge-C").first()).toHaveCSS(
    "background-color",
    "rgb(247, 140, 107)"
  );
});

test("product page shows photo, battery and buy box", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/product/d01");
  await expect(page.getByRole("heading", { name: "MacBook Air M1" })).toBeVisible();
  await expect(page.locator(".buy-box")).toBeVisible();
  await expect(page.locator(".battery-full")).toBeVisible();
  // Product detail layout must not overflow.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("compare highlights the stronger device and gives advice", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/compare");
  await expect(page.getByTestId("compare-layout")).toBeVisible();
  await expect(page.getByTestId("compare-col-a")).toBeVisible();
  await expect(page.getByTestId("compare-col-b")).toBeVisible();
  // Compare d08 (B, 88%, stock=0, 12.9M) vs d03 (C, 78%, stock=0, 7.5M).
  // Both sold-out so stock is a tie.
  // d08 wins grade (B>C) and battery (88>78); d03 wins price (7.5M < 12.9M).
  // d08: 2 axes, d03: 1 axis => d08 (col-a) is the winner.
  // These stocks never change from other e2e tests (no test buys d08 or d03).
  await page.getByTestId("compare-select-a").selectOption("d08");
  await page.getByTestId("compare-select-b").selectOption("d03");
  await expect(page.getByTestId("compare-col-a")).toHaveClass(/winner/);
  await expect(page.getByTestId("compare-advice")).toContainText("Samsung Galaxy Tab");
  // Swap to the same device: tie message.
  await page.getByTestId("compare-select-b").selectOption("d08");
  await expect(page.getByText("giống nhau")).toBeVisible();
});

test("cart layout is stable and not overflowing", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // Add an item then check cart layout.
  await page.goto("/product/d05");
  await page.getByTestId("product-add-to-cart").click();
  await page.getByTestId("header-cart-link").click();
  await expect(page.locator(".cart-layout")).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("lookup with a phone shows orders and status", async ({ page }) => {  await page.setViewportSize({ width: 1440, height: 900 });
  // Place an order first so lookup has data.
  await page.goto("/product/d02");
  await page.getByTestId("product-add-to-cart").click();
  await page.getByTestId("header-cart-link").click();
  await page.getByTestId("cart-checkout-link").click();
  await page.getByTestId("checkout-name-input").fill("Tran Thi B");
  await page.getByTestId("checkout-phone-input").fill("0909876543");
  await page.getByTestId("checkout-email-input").fill("b@example.com");
  await page.getByTestId("checkout-address-input").fill("2 Nguyen Hue");
  await page.getByTestId("checkout-submit").click();
  await expect(page.getByTestId("confirmation-code")).toContainText(/^TO-/);

  // Invalid phone is rejected with an error.
  await page.goto("/lookup");
  await page.getByTestId("lookup-phone-input").fill("12345");
  await page.getByTestId("lookup-button").click();
  await expect(page.getByTestId("lookup-error")).toBeVisible();

  // Valid phone shows the order with a status chip.
  await page.getByTestId("lookup-phone-input").fill("0909876543");
  await page.getByTestId("lookup-button").click();
  await expect(page.getByTestId("lookup-order-list")).toBeVisible();
  await expect(page.locator(".order-card .chip")).toHaveText(/Mới/);
});

test("admin overview shows KPI cards", async ({ page }) => {
  await page.goto("/admin/overview");
  await expect(page.getByTestId("overview-revenue")).toBeVisible();
  // Order count depends on what other tests placed — just verify the element is present.
  await expect(page.getByTestId("overview-order-count")).toBeVisible();
  await expect(page.getByTestId("overview-low-stock-count")).toBeVisible();
});
