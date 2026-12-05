# Integration Test Instructions

Integration is covered by two automated suites.

## Playwright e2e (place-order.spec.ts)
```bash
npx playwright test e2e/place-order.spec.ts
```
Exercises the full frontend→backend→database chain:
- Home page shows all 10 sample devices with correct photo, price, grade, battery.
- Search (case-insensitive), category filter, grade filter.
- Product page, quantity picker, add to cart.
- Cart shows correct subtotal, shipping, total.
- Checkout with empty form is refused (error messages shown).
- Valid checkout places the order; confirmation shows code and total.
- Admin order list shows the new order.
- Product stock is lowered.

## Playwright visual/console (visual-check.spec.ts)
```bash
npx playwright test e2e/visual-check.spec.ts
```
- Brand color (Sea Green #06D6A0) on grade badges.
- Google Fonts link present, Instrument Sans applied to body.
- Photos served by the backend (non-zero naturalWidth).
- Sold-out product shows "Sold out" and no add-to-cart.
- Cart survives a browser refresh (localStorage).
- Admin products table shows 10 rows; no browser console errors.

## Run both
```bash
npx playwright test
```
Expected: 2 passed.
