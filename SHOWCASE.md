# Take Ownership — Refurbished Electronics, Transparently

**Tiếng Việt:** [SHOWCASE.vi.md](SHOWCASE.vi.md)

> Built in 90 minutes at AWS re:Invent 2026 Watch & Build Party — Ho Chi Minh City  
> AWS First Cloud Journey · Kiro + AgentWorks · December 5, 2026

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](frontend/tsconfig.json)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](frontend/package.json)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi&logoColor=white)](backend/)
[![Tests](https://img.shields.io/badge/tests-109%2F109-06D6A0?style=flat-square)](#quality-assurance)

---

![Take Ownership homepage at 1440px](showcase-assets/home.png)

Take Ownership is a web shop for verified refurbished laptops, phones and tablets. Every device shows its **condition grade** (A / B / C / Parts) and **battery health** (0–100%) so customers know exactly what they buy — no guesswork, no surprises.

This repository is the team's submission for the AWS re:Invent 2026 Watch & Build Party, built from scratch using **Kiro** and the **AgentWorks** structured workflow.

**→ [Challenge instructions](README.md) · [Submission details](SUBMISSION.md) · [AgentWorks audit](agentworks-docs/audit.md)**

---

## The problem

Take Ownership previously sold through chat. Device condition and battery data lived in a spreadsheet. Customers could not see stock levels, understand wear grades, or verify battery health before buying. The owner had no dashboard for orders or inventory.

## The solution

A full-stack web shop: a **customer store** for browsing, filtering and buying, and an **admin area** for managing products and orders.

| Customer | Owner |
|---|---|
| Search and filter by name, category and grade | Add, edit and delete products |
| Condition grade badge and battery bar on every product | View all orders, newest first |
| Out-of-stock warning, quantity limits | Change order status (restores stock on cancel) |
| Cart with localStorage persistence across refreshes | Revenue, order count and low-stock dashboard |
| Checkout with phone and email validation | — |
| Order confirmation with lookup code | — |
| Order lookup by phone number | — |
| Side-by-side device comparison | — |

---

## Screenshots

<table>
<tr>
<td width="50%">

**Homepage — 1440px**

![Homepage](showcase-assets/home.png)

Hero section, filter toolbar, premium product grid with grade badges and battery bars.

</td>
<td width="50%">

**Homepage — mobile 390px**

![Homepage mobile](showcase-assets/home-mobile.png)

Responsive single-column layout. Same grade and battery information at every size.

</td>
</tr>
<tr>
<td>

**Product detail**

![Product detail](showcase-assets/product-detail.png)

Two-column layout: photography and sticky buy-box. Condition grade meaning, battery bar, stock count and quantity controls.

</td>
<td>

**Shopping cart**

![Cart](showcase-assets/cart.png)

Sticky order summary, quantity controls capped at stock, free shipping threshold shown clearly.

</td>
</tr>
<tr>
<td>

**Device comparison**

![Device comparison](showcase-assets/compare.png)

Score four axes — price, condition grade, battery health, availability. Winner column highlighted. Plain Vietnamese recommendation.

</td>
<td>

**Admin overview**

![Admin overview](showcase-assets/admin-overview.png)

Revenue (non-cancelled orders), total order count, low-stock table (≤ 3 units, sold-out included).

</td>
</tr>
<tr>
<td>

**Checkout**

![Checkout](showcase-assets/checkout.png)

Per-field inline validation. Phone (10 digits, starts with 0) and email format enforced before submission.

</td>
<td>

**Tablet — 768px**

![Homepage tablet](showcase-assets/home-tablet.png)

Two-column product grid, full navigation, responsive toolbar.

</td>
</tr>
</table>

---

## Competition highlights

### Original submission — 90 minutes · `main` / [`5d7ebfe`](https://github.com/HuynhHao080/take-ownership/commit/5d7ebfe)

| # | Success criterion | Result |
|---|---|---|
| 1 | `npm run dev` starts the app; home page shows all 10 devices with correct photo, price, grade and battery | ✅ |
| 2 | Search by name (case-insensitive), filter by category, filter by grade give correct results | ✅ |
| 3 | Customer can buy end to end: add to cart → change quantity → place order → see order code; stock decreases; order appears in admin | ✅ |
| 4 | Shipping and total follow the rules (free ≥ 500,000 ₫); sold-out and above-stock quantities are refused | ✅ |
| 5 | Owner can add and edit products; the store reflects the change immediately | ✅ |
| 6 | Every change survives a restart; `npm run seed` restores the sample data | ✅ |
| 7 | `npm test` passes, with tests for shipping and stock; no browser console errors | ✅ |
| 8 | Interface follows the brand in `docs/BRAND.md` | ✅ |

**All 8/8 mandatory criteria passed. 53/53 tests in the competition edition.**

> *The criteria results above are self-assessed against the rubric in `docs/requirements.md`. Official scores are determined by the event organisers.*

### Official extras delivered

| Extra | Points | Status |
|---|---|---|
| Sort by price or battery | +2 | ✅ Price ↑↓, battery ↓ |
| Cart survives a browser refresh | +2 | ✅ localStorage |
| Checkout validates phone (10 digits, starts with 0) and email | +2 | ✅ Per-field inline errors |
| Delete a product in admin, with confirmation | +2 | ✅ `window.confirm`; order history preserved |
| Change an order's status in admin | +2 | ✅ Dropdown on each row |
| Cancelled order restores stock | +2 | ✅ Transactional, idempotent |
| Order lookup by phone number | +3 | ✅ `/lookup` page, newest first |
| Admin overview: revenue, order count, low-stock devices | +3 | ✅ KPI cards + low-stock table |
| Custom feature: device comparison | +2 | ✅ 4-axis scoring, winner highlight |

**All 9/9 bonus items delivered. Maximum 20 bonus points available.**

> *The bonus results above are self-assessed against the rubric in `docs/requirements.md`. Official scores are determined by the event organisers.*

### Post-competition premium UI — `enhancement/premium-ui`

After the competition closed, a premium UI redesign was applied on a separate branch. It is documented here for transparency but does **not** count toward the competition score.

Changes: full CSS design-token system, Instrument Sans for all Vietnamese headings, sticky header and footer shell, responsive breakpoints at 390/768/1024/1440/1920px, skeleton loading, per-field checkout validation, admin KPI cards, device comparison with winner highlighting, E2E database isolation across two independent test servers.

**109/109 tests in the premium edition** (Vitest 29 + pytest 38 + Playwright 42).

---

## Feature matrix

| Area | Feature | Competition | Evidence |
|---|---|---|---|
| Store | Home page, 10 devices, photo/grade/battery | ✅ | Playwright: `product-card-d01` |
| Store | Search (case-insensitive) | ✅ | Vitest: `filterProducts` |
| Store | Filter by category and grade | ✅ | Playwright: 3 phone / 1 Parts |
| Store | Sort by price, sort by battery | ✅ | Vitest: `sortProducts` |
| Store | Sold-out indicator | ✅ | Playwright: `sold-out` testid |
| Product | Grade badge, grade meaning, battery bar | ✅ | Playwright: `grade-badge-A` |
| Product | Quantity picker capped at stock | ✅ | pytest: `can_buy` |
| Cart | Add, change quantity, remove, subtotal | ✅ | Playwright: full cart flow |
| Cart | Free shipping ≥ 500,000 ₫; 30,000 ₫ below | ✅ | pytest: `test_shipping_fee_*` |
| Cart | Survives browser refresh | ✅ | Playwright: `page.reload()` |
| Checkout | Name, phone, email, address required | ✅ | pytest: `validate_customer` |
| Checkout | Phone format: 10 digits, starts with 0 | ✅ | pytest + Playwright |
| Checkout | Email format validation | ✅ | Vitest: `isValidEmail` |
| Checkout | Stock decremented on order | ✅ | Playwright: d01 stock 4 → 2 |
| Order | Confirmation page with order code | ✅ | Playwright: `TO-` prefix |
| Order | Lookup by phone number | ✅ | pytest: `TestOrderLookup` |
| Admin | Product table, add, edit | ✅ | pytest: `test_admin_create_and_edit` |
| Admin | Delete product, confirmation, history preserved | ✅ | pytest: `TestDeleteProduct` |
| Admin | Orders table, newest first | ✅ | pytest: `test_orders_listed_newest_first` |
| Admin | Change order status | ✅ | pytest: status transitions |
| Admin | Cancel restores stock | ✅ | pytest: `test_cancelled_order_returns_stock` |
| Admin | Revenue, order count, low-stock dashboard | ✅ | pytest: `TestAdminOverview` |
| Compare | 4-axis score, winner, advice | ✅ | Vitest: `compare.test.ts` (18 cases) |
| Persistence | SQLite survives restart | ✅ | `data/app.db` |
| Seed | `npm run seed` resets to sample data | ✅ | manual + pytest fixtures |

---

## Architecture

### System overview

```mermaid
graph TB
    Browser["Browser<br/>React 19 · TypeScript · Vite"]
    
    subgraph Frontend["frontend/"]
        Pages["Pages<br/>Home · Product · Cart<br/>Checkout · Admin · Compare · Lookup"]
        Cart_State["Cart state<br/>localStorage"]
        API_TS["api.ts<br/>fetch wrapper"]
    end

    subgraph Backend["backend/app/"]
        FastAPI["FastAPI<br/>REST API"]
        Rules["rules.py<br/>shipping · stock · validation"]
        Routes["routes.py<br/>products · orders · admin"]
        DB_layer["db.py<br/>SQLAlchemy Core"]
    end

    SQLite[("SQLite<br/>data/app.db")]
    Images["seed/images/<br/>served by FastAPI StaticFiles"]

    subgraph Tests["Automated tests"]
        Vitest["Vitest 29<br/>lib · components · compare"]
        Pytest["pytest 38<br/>rules · orders · admin · extras"]
        PW["Playwright 42<br/>place-order · visual-check<br/>responsive · screenshots"]
    end

    Browser -->|"HTTP /api"| FastAPI
    Browser -->|"HTTP /images"| Images
    Pages --> API_TS
    API_TS -->|fetch| FastAPI
    Cart_State --> Pages
    FastAPI --> Rules
    FastAPI --> Routes
    Routes --> DB_layer
    DB_layer --> SQLite
    Vitest -.->|unit| Pages
    Pytest -.->|unit| Rules
    PW -.->|e2e| Browser
```

### Checkout transaction flow

```mermaid
sequenceDiagram
    participant C as Customer browser
    participant API as FastAPI /api/orders
    participant Rules as rules.py
    participant DB as SQLite

    C->>API: POST /api/orders {customer, lines}
    API->>Rules: validate_customer(name, phone, email, address)
    Rules-->>API: errors[] or OK
    API->>DB: SELECT products WHERE id IN (line ids)
    loop each line
        API->>Rules: can_buy(stock, quantity)
        Rules-->>API: True / raise 422
        Note over API: subtotal += price × quantity
    end
    API->>Rules: shipping_fee(subtotal)
    Rules-->>API: 0 or 30000
    API->>DB: INSERT orders (snapshot: code, customer, total)
    API->>DB: INSERT order_lines (product_id, name snapshot, unit_price, qty)
    API->>DB: UPDATE products SET stock = stock - qty (per line)
    API-->>C: {code, subtotal, shipping_fee, total}
```

---

## Engineering highlights

**Backend-authoritative pricing.** The frontend never computes order totals for saving. `POST /api/quote` and `POST /api/orders` both re-read live prices from the database, so a client cannot manipulate amounts.

**Shipping threshold.** `rules.py::shipping_fee` applies a single rule: free if subtotal ≥ 500,000 ₫, otherwise 30,000 ₫. Five pytest boundary tests cover the edges including 499,999 ₫ and 500,000 ₫ exactly.

**Transactional inventory.** Stock is decremented inside the same SQLAlchemy transaction as the order insert. If any line fails the `can_buy` check the whole request is rejected with HTTP 422 before any write occurs.

**Order price and name snapshots.** `order_lines` stores `product_name` and `unit_price` at the time of purchase. Editing or deleting a product later does not corrupt historical orders.

**Cancellation restores stock idempotently.** `PUT /api/orders/{id}/status` checks the previous status before restoring stock. Moving Cancelled → Cancelled a second time does not add stock. If the product has been deleted, the restock is a no-op.

**Safe product deletion.** `DELETE /api/products/{id}` removes the product row. Order lines keep their snapshot data and remain readable. The admin orders table still shows the order total and product name.

**Device comparison scoring.** `frontend/src/lib/compare.ts` exports `scorePair`, `axisWinners` and `compareAdvice` as pure functions tested by 18 Vitest unit cases. Four axes: price (lower is better, inverted), condition grade, battery health, stock. The UI highlights the winning column and renders a plain Vietnamese recommendation.

**Persistent cart.** `cart.tsx` serialises the cart to `localStorage` on every change and rehydrates on mount. The Playwright visual-check spec verifies persistence across `page.reload()`.

**Responsive design system.** `styles.css` uses a 4-point spacing scale, two shadow levels, logical properties (`margin-inline: auto`) and `min-height: 100dvh` flex shell to prevent centering collisions and ensure the footer stays at the viewport bottom on short pages.

**Isolated E2E databases.** `playwright.config.ts` defines two Playwright projects on separate ports (5173/8000 and 5174/8001) with separate `data/e2e-{main|iso}-{pid}.db` files. `visual-check.spec.ts` asserts zero orders; it always gets a fresh seeded database regardless of what `place-order` or `responsive` tests have done.

**Cross-platform server launcher.** `e2e/serve.mjs` replaces inline `concurrently` command strings in the Playwright config. It uses `child_process.spawn` with `shell: false` and resolves all paths from `import.meta.url`, bypassing Windows CMD's `&` parsing that would otherwise split the workspace path.

---

## Getting started

**Prerequisites:** Node.js 22.12+, Python 3.12, [uv](https://docs.astral.sh/uv/), Google Chrome (for Playwright).

```bash
npm install       # installs both sides; postinstall runs `uv sync`
npm run dev       # starts FastAPI on :8000 and Vite on :5173
npm run seed      # resets the database to the 10 sample devices
npm test          # Vitest + pytest + Playwright (uses its own database)
```

Open **http://localhost:5173** after `npm run dev`.

**Windows — workspace path with `&`:** if `npm test` fails with `'Build' is not recognized`, set the script shell once:

```powershell
npm config set script-shell "C:\Program Files\PowerShell\7\pwsh.exe"
```

**Database:** the application database is `data/app.db`. It is created automatically on first run and seeded with 10 devices. `npm run seed` resets it without deleting other files. Tests use `data/e2e-*.db` files that are cleaned up after each run.

---

## 90-second demo guide

| Step | Action | What to observe |
|---|---|---|
| 1 | Open http://localhost:5173 | Hero section, 10 product cards, grade badges (A green / B yellow / C orange / Parts red), battery bars |
| 2 | Search "macbook" | 1 result; case-insensitive |
| 3 | Filter → Điện thoại | 3 phones; clear filter |
| 4 | Click MacBook Air M1 | Product page: photo, grade A meaning, 92% battery bar, price, quantity controls |
| 5 | Add 2 to cart | Cart count in header shows 2 |
| 6 | Open cart | Subtotal 29.800.000 ₫, free shipping (≥ 500.000 ₫) |
| 7 | Checkout → submit empty | Inline per-field errors, no order created |
| 8 | Fill form → place order | Confirmation page with TO-XXXXXX code |
| 9 | Admin → Tổng quan | Revenue, order count, low-stock table (d01 stock dropped) |
| 10 | Admin → Đơn hàng → Shipping | Status change; stock not affected |
| 11 | Tra cứu → 0901234567 | Order lookup by phone, status chip |
| 12 | So sánh → d01 vs d04 | d01 wins battery + stock, winner column highlighted, advice in Vietnamese |

---

## Quality assurance

| Suite | Count | Scope |
|---|---|---|
| Vitest | 29 | `formatVnd`, filters, sort, cart math, phone/email validation, compare scoring (18 cases) |
| pytest | 38 | Shipping rules, stock rules, order placement, status changes, cancel restock, admin overview, delete, lookup |
| Playwright | 42 | End-to-end order flow, visual/brand check, responsive overflow (4 widths), hero/product/cart/compare/lookup/overview assertions, geometry (centering, footer, battery) |
| **Total** | **109** | — |

**Screenshot verification:** 30 full-page screenshots across 6 pages and 5 viewport widths (390, 768, 1024, 1440, 1920px), each with geometry assertions for container centering (±4px), battery label containment, footer position and horizontal overflow.

**Stability:** three independent runs of the full Playwright suite (42 tests × 3 = 126 executions) produced zero failures. E2E durations: 15.4–15.8 s per run.

Test count measures coverage of defined behaviours, not code lines.

---

## AI-assisted engineering

This project was built using **Kiro** (the IDE) with the **AgentWorks** workflow. AgentWorks structures development into Define, Deliver and Operate phases with explicit approval gates and an append-only audit trail.

**During the 90-minute competition:**

- Kiro read the official requirements, brand guide and tech stack, then proposed a Lean execution plan covering Requirements Analysis → Delivery Planning → Functional Design → Implementation → Build and Verify
- Each stage produced a document (requirements.md, execution-plan.md, functional design artifacts) before writing any code
- Implementation followed a 9-step ordered plan: skeleton → data layer → business rules + pytest → FastAPI routes → React base → store pages → admin pages → Vitest + Playwright → verification
- Commits were created after each working milestone; the audit log in [`agentworks-docs/audit.md`](agentworks-docs/audit.md) records every decision and approval

**After the competition:**

- A second AgentWorks cycle on `enhancement/premium-ui` added the premium UI redesign, compare module, test isolation architecture and screenshot verification
- Kiro's sandbox tool constraints (no network, restricted node_modules access) were systematically worked around by providing external PowerShell verification commands rather than retrying failing sandbox commands

**AgentWorks artifacts:**

| Document | Path |
|---|---|
| Requirements | [agentworks-docs/define/requirements/requirements.md](agentworks-docs/define/requirements/requirements.md) |
| Execution plan | [agentworks-docs/define/plans/execution-plan.md](agentworks-docs/define/plans/execution-plan.md) |
| Functional design | [agentworks-docs/deliver/web-shop/functional-design/](agentworks-docs/deliver/web-shop/functional-design/) |
| Audit trail | [agentworks-docs/audit.md](agentworks-docs/audit.md) |
| Verification summary | [agentworks-docs/deliver/build-and-verify/build-and-verify-summary.md](agentworks-docs/deliver/build-and-verify/build-and-verify-summary.md) |

---

## Competition timeline

> All timestamps are UTC+7 (Ho Chi Minh City). The competition session ran on **December 5, 2026**.

| Commit | Time | Message |
|---|---|---|
| `5ddc46a` | 10:18 | Define: complete functional design |
| `dcd3260` | 10:26 | Build: FastAPI backend with rules, API and pytest tests |
| `fa50573` | 10:37 | Build: React store and admin with Vitest, pytest and Playwright e2e |
| `437e05f` | 10:59 | Test: complete build and verification |
| `4366246` | 11:11 | Deploy: finalize AgentWorks and submission |
| **`5d7ebfe`** | **11:24** | **Enhance: admin overview, product delete, order lookup, device compare (all extras, 53/53 tests)** |

**Competition submission:** `main` at [`5d7ebfe`](https://github.com/HuynhHao080/take-ownership/commit/5d7ebfe) — 53/53 tests, 8/8 criteria, all 9 bonus features, committed 11:24 ICT.

**Post-competition:** `enhancement/premium-ui` — premium UI redesign, 109/109 tests, visual verification. Not part of the competition score.

---

## Author

**HuynhHao080** — [github.com/HuynhHao080](https://github.com/HuynhHao080) · [linkedin.com/in/huynhnhuthao](https://www.linkedin.com/in/huynhnhuthao/)

Submission repository: [github.com/HuynhHao080/take-ownership](https://github.com/HuynhHao080/take-ownership)

---

## Acknowledgements

Thank you to **AWS Vietnam**, **AWS First Cloud Journey** and the organising team at the AWS re:Invent 2026 Watch & Build Party in Ho Chi Minh City for designing a genuinely challenging and well-structured hackathon brief.

The challenge requirements, scoring rubric and starter repository were prepared by the event organisers. Device photos are from Wikimedia Commons; individual credits are in [`seed/images/CREDITS.md`](seed/images/CREDITS.md). Cover image is AI-generated. AgentWorks is by its authors at [github.com/the-khiem7/AgentWorks](https://github.com/the-khiem7/AgentWorks).

---

*[Challenge instructions → README.md](README.md) · [Tiếng Việt → SHOWCASE.vi.md](SHOWCASE.vi.md)*
