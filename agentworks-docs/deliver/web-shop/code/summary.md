# Code Summary - web-shop

## Commands (all verified working)
- `npm install` - installs both sides (postinstall runs `uv sync`)
- `npm run dev` - backend (uvicorn :8000) + frontend (vite :5173, proxies /api and /images)
- `npm run seed` - resets the database to the sample data, deletes every order
- `npm test` - Vitest (13) + pytest (28) + Playwright e2e (1), all green

## Backend (`backend/`)
- `app/db.py` - SQLAlchemy Core engine + tables (products, orders, order_lines), auto-seed on fresh DB, `TO_DB` env selects the database file (tests/e2e use their own)
- `app/rules.py` - the one place for shipping (free >= 500.000 ₫, else 30.000 ₫), stock, grade, battery, customer and product validation
- `app/routes.py` - JSON API: products (list/detail/create/update), quote (cart totals), orders (create with atomic stock lowering, list newest first, status change; Cancelled returns stock), available image list
- `app/main.py` - FastAPI app, CORS, static `/images` from `seed/images`
- `tests/` - pytest: shipping rules, stock rules, validation; API tests for order placement, totals, stock effects, admin CRUD (own temp DB)

## Frontend (`frontend/src/`)
- `api.ts` - typed calls to the backend JSON API
- `cart.tsx` - cart context, persisted in localStorage (survives refresh)
- `lib/shop.ts` - pure search/filter/sort/cart helpers; `lib/format.ts` - VND formatting, grade meanings
- Pages: Home (grid + search + category/grade filters + price/battery sort), Product, Cart, Checkout, Confirmation, AdminProducts, AdminOrders
- Shared: Header (cart count), GradeBadge, Battery bar + percent, Money
- Brand: Instrument Sans/Serif, JetBrains Mono, colors per `docs/BRAND.md`

## E2E (`e2e/`)
- `place-order.spec.ts` - full flow: 10 devices, search/filters, add to cart, cart totals, refused empty checkout, valid order, confirmation code, admin order list, stock lowered. Uses its own database and installed Chrome.

## Notes
- `data/` holds SQLite files (gitignored); dev uses `data/app.db`
- Extras built: cart survives refresh, phone/email validation, sort by price/battery, order status change with Cancelled restock
