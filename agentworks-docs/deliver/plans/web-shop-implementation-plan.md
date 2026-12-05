# Implementation Plan - web-shop (single unit)

This plan is the single source of truth for Implementation. Steps run in order.

## Unit Context
- **Delivers**: the required part of `agentworks-docs/define/requirements/requirements.md` (no user stories - lean)
- **Dependencies**: none (greenfield, one unit)
- **Interfaces**: FastAPI JSON API on `localhost`, consumed by the React frontend
- **Entities owned**: Product, Order, OrderLine (SQLite, SQLAlchemy Core)
- **Structure**: fixed by the `structure` steering file (backend/, frontend/, e2e/, root package.json)

## Steps

- [x] Step 1 - Project skeleton: root `package.json` (workspaces, scripts dev/seed/test, postinstall `uv sync`), `pyproject.toml` + `uv.lock`, `frontend/` Vite + React + TS scaffold, `.gitignore` additions; all four npm commands work
- [x] Step 2 - Backend data layer: `backend/app/db.py` (engine, tables via SQLAlchemy Core), models for products/orders/order_lines, auto-seed from `seed/seed-products.json` on fresh DB, `backend/seed.py` + `npm run seed`
- [x] Step 3 - Backend rules + tests: `backend/app/rules.py` (shipping, stock, validation), pytest tests for shipping and stock (own test DB)
- [x] Step 4 - Backend API: routes for products (list/search/filter, detail, admin create/update), orders (create with totals + stock lowering, list newest first), image serving from `seed/`; CORS for Vite
- [x] Step 5 - Frontend base: API client `src/api.ts`, router, shared components (Header with cart count, GradeBadge, BatteryBar, Money), cart context with localStorage, global styles per `docs/BRAND.md`
- [x] Step 6 - Store pages: Home (grid, search, category/grade filters, Sold out), Product (detail, quantity picker, add to cart), Cart (lines, subtotal/shipping/total), Checkout (required fields, place order), Confirmation (code, total)
- [x] Step 7 - Admin pages: AdminProducts (table + add/edit form), AdminOrders (table newest first, code/customer/total/status)
- [x] Step 8 - Tests + e2e: Vitest unit tests (money format, cart, filters), Playwright e2e placing an order (own DB, Chrome channel); `npm test` wires Vitest + pytest + Playwright
- [x] Step 9 - Code summary: `agentworks-docs/deliver/web-shop/code/summary.md`

## Approach
Backend first (data + rules + API, tested), then frontend store, then admin, then tests/e2e. `data-testid` attributes on all interactive elements for the e2e.
