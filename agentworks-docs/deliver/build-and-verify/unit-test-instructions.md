# Unit Test Instructions

## Vitest (frontend)
```bash
npm run test -w frontend
```
- Tests in `frontend/tests/`: format.test.ts (3), shop.test.ts (10)
- Expected: 13 passed, 0 failed
- Covers: VND formatting, search/filter/sort, cart helpers, phone/email validation

## pytest (backend)
```bash
uv run pytest backend/tests -q
```
- Tests in `backend/tests/`: test_rules.py (19), test_orders.py (9)
- Expected: 28 passed, 0 failed
- Covers: shipping fee rule, stock rule, customer validation, product validation, order placement, stock lowering, sold-out/over-stock refusal, admin CRUD, status change with restock

## Run both at once
```bash
npm test
```
(also runs the Playwright e2e after the two unit suites)
