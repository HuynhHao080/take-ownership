# Requirements: Take Ownership Web Shop (Lean)

## Intent Check
- **User request**: Build the Take Ownership web shop (store + admin) per `docs/requirements.md`, with the fixed stack in `docs/TECH_STACK.md` and the brand in `docs/BRAND.md`, inside a 90-minute challenge.
- **Request type**: New Project (greenfield)
- **Scope estimate**: Multiple components (React frontend, FastAPI backend, SQLite database, Playwright e2e)
- **Complexity estimate**: Moderate
- **Detail level**: Lean (requirements are already fully documented in `docs/requirements.md`)

## Scope
- **In scope**: the required part of `docs/requirements.md` — store (home, product, cart, checkout, confirmation), admin (products, orders), order/stock/shipping rules, seed data, tests.
- **Out of scope (unless time remains)**: all items under "Extras, if there's time" in `docs/requirements.md`.

## Functional Requirements
1. **Home page**: product grid with photo, name, price, grade badge, battery percentage; search (case-insensitive, by name); filter by category and grade; sold-out devices show "Sold out".
2. **Product page**: photo, description, price, grade with meaning, battery bar, stock, quantity picker, add to cart.
3. **Cart**: header shows total item count; edit quantities, remove lines; subtotal, shipping and total shown.
4. **Checkout**: name, phone, email, address all required (empty field = error, no order); no online payment; confirmation page with order code and total.
5. **Admin Products**: table with grade and battery; add and edit products (photo optional or from `seed/images/`).
6. **Admin Orders**: table, newest first, with order code, customer, total, status.
7. **Orders**: new order status New; placing an order lowers stock; sold-out or over-stock purchases refused.
8. **Rules**: grades A/B/C/Parts with badge colors; battery 0-100 required for Laptop/Phone/Tablet, none for Accessory; VND integer money; shipping free at subtotal >= 500.000 ₫ else 30.000 ₫; total = subtotal + shipping.

## Non-Functional Requirements
- Fixed stack (see `docs/TECH_STACK.md`): Node 22.12+, TypeScript, React, Vite; Python 3.12 + uv + FastAPI; one SQLite file via SQLAlchemy Core (no raw SQL); auto-seed from `seed/seed-products.json` on fresh database.
- Commands: `npm install`, `npm run dev`, `npm run seed`, `npm test` all working from repo root.
- Tests: Vitest (frontend), pytest (backend, incl. shipping and stock), one Playwright e2e (place an order) in installed Google Chrome. Tests use their own database.
- Data survives refresh and restart; local only (Google Fonts the one network exception).
- Brand: fonts, colors and tone per `docs/BRAND.md`; no browser console errors.

## Constraints
- Do not edit `docs/` or `seed/`.
- Money is integer VND, formatted only in the frontend.
- Backend is the source of truth for prices, stock and totals.
- 90-minute time budget; required part first.

## Success Criteria
See `docs/requirements.md` (8 criteria) — verified in Build and Verify.

## Summary
A local web shop for refurbished devices: customers browse/search/filter, buy with cart and checkout; the owner manages products and orders. Fixed stack, sample data of 10 devices, full test suite, brand-styled. Required part only; extras only if time remains.
