import { expect, test } from "@playwright/test";

test("place an order end to end", async ({ page }) => {
  // 1. Home page shows all 10 sample devices.
  await page.goto("/");
  await expect(page.getByTestId("home-product-grid").locator(".product-panel")).toHaveCount(10);

  // Each card shows a price like "14.900.000 ₫".
  const card = page.getByTestId("product-card-d01");
  await expect(card.getByTestId("money")).toContainText("14.900.000 ₫");
  await expect(card.getByTestId("grade-badge-A")).toBeVisible();
  await expect(card.getByTestId("battery-percent")).toContainText("92%");

  // Sold-out devices show "Sold out" (Dell XPS 13, stock 0).
  await expect(page.getByTestId("product-card-d03").getByTestId("sold-out")).toBeVisible();

  // 2. Search by name, case-insensitive.
  await page.getByTestId("home-search-input").fill("MACBOOK");
  await expect(page.getByTestId("home-product-grid").locator(".product-panel")).toHaveCount(1);

  // Filter by category resets search together.
  await page.getByTestId("home-search-input").fill("");
  await page.getByTestId("home-category-select").selectOption("dien-thoai");
  await expect(page.getByTestId("home-product-grid").locator(".product-panel")).toHaveCount(3);
  await page.getByTestId("home-category-select").selectOption("");

  // Filter by grade.
  await page.getByTestId("home-grade-select").selectOption("Parts");
  await expect(page.getByTestId("home-product-grid").locator(".product-panel")).toHaveCount(1);
  await page.getByTestId("home-grade-select").selectOption("");

  // 3. Product page, quantity, add to cart.
  await page.getByTestId("product-name-d01").click();
  await expect(page.getByRole("heading", { name: "MacBook Air M1" })).toBeVisible();
  await page.getByTestId("product-qty-plus").click();
  await expect(page.getByTestId("product-qty")).toHaveText("2");
  await page.getByTestId("product-add-to-cart").click();

  // Header cart count counts every unit.
  await expect(page.getByTestId("header-cart-count")).toHaveText("2");

  // 4. Cart: quantities, subtotal, shipping (free >= 500.000), total.
  await page.getByTestId("header-cart-link").click();
  await expect(page.getByTestId("cart-name-d01")).toContainText("MacBook");
  await expect(page.getByTestId("cart-qty-d01")).toHaveText("2");
  await expect(page.getByTestId("cart-totals")).toContainText("29.800.000 ₫");
  await expect(page.getByTestId("cart-totals")).toContainText("Miễn phí");

  // 5. Checkout refuses an empty form.
  await page.getByTestId("cart-checkout-link").click();
  await page.getByTestId("checkout-submit").click();
  await expect(page.getByTestId("checkout-errors")).toBeVisible();
  // No order was created: admin orders are empty.
  await page.getByTestId("header-admin-link").click();
  await page.getByRole("link", { name: "Đơn hàng" }).first().click();
  await expect(page.getByTestId("admin-order-table")).toHaveCount(0);

  // 6. Valid customer places the order (cart still holds 2 units).
  await page.getByTestId("header-store-link").click();
  await page.getByTestId("header-cart-link").click();
  await page.getByTestId("cart-checkout-link").click();
  await page.getByTestId("checkout-name-input").fill("Nguyen Van An");
  await page.getByTestId("checkout-phone-input").fill("0901234567");
  await page.getByTestId("checkout-email-input").fill("an@example.com");
  await page.getByTestId("checkout-address-input").fill("1 Le Loi, Quan 1");
  await page.getByTestId("checkout-submit").click();

  // 7. Confirmation shows code and total.
  await expect(page.getByTestId("confirmation-code")).toContainText(/^TO-/);
  await expect(page.getByTestId("confirmation-total")).toContainText("29.800.000 ₫");

  // 8. The order shows in admin, stock went down (4 - 2 = 2).
  await page.getByTestId("header-admin-link").click();
  await page.getByRole("link", { name: "Đơn hàng" }).first().click();
  await expect(page.getByTestId("admin-order-table").locator("tbody tr").first()).toContainText("Nguyen Van An");
  await page.getByRole("link", { name: "Sản phẩm" }).first().click();
  await expect(page.getByTestId("admin-row-d01").locator("td").nth(6)).toHaveText("2");
});
