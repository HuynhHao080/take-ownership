# Submission: Take Ownership web shop

## Team

- GitHub: [HuynhHao080](https://github.com/HuynhHao080) (repo owner and form submitter)

## Repository

- Public repo: https://github.com/HuynhHao080/take-ownership.git

## App URL (local)

Open **http://localhost:5173** after starting the app with `npm run dev` from the repo root. The FastAPI backend runs on http://localhost:8000 and the Vite dev server proxies `/api` and the seed images to it.

## How to run

```powershell
npm install     # installs both sides (postinstall runs `uv sync`)
npm run dev      # starts backend + frontend together
npm run seed     # resets to the 10 sample devices and deletes every order
npm test         # Vitest + pytest + Playwright e2e (uses its own database)
```

## Extra setup step (Windows, workspace path with `&`)

This workspace lives in a folder whose path contains an ampersand (`... Watch & Build Party ...`). npm runs lifecycle scripts through `cmd.exe`, which splits the path at the `&` and breaks `vitest run` and the other workspace scripts. Fix it once, in the repo root (or your user profile):

```powershell
npm config set script-shell "C:\Program Files\PowerShell\7\pwsh.exe"
```

or, without writing `.npmrc`, per session:

```powershell
$env:npm_config_script_shell = 'C:\Program Files\PowerShell\7\pwsh.exe'
```

This is a local environment workaround only; nothing in the committed code depends on it. Clones in ampersand-free paths need no change. Prerequisites: Node.js 22.12+, Python 3.12 with [uv](https://docs.astral.sh/uv/), and Google Chrome for the Playwright test (`channel: 'chrome'`, no `npx playwright install` needed).

## Verification

Final run: **53/53 tests passed** (TypeScript check exit 0, Vitest 13, pytest 38, Playwright 2), `npm test` exit 0. All 8 success criteria in `docs/requirements.md` are met; the evidence per criterion is in `agentworks-docs/deliver/build-and-verify/build-and-verify-summary.md`.

## Extras built

All 8 extras from `docs/requirements.md` are delivered:

1. Sort products by price (up/down) and by battery (down).
2. Cart survives a browser refresh (localStorage).
3. Checkout validates the phone number (exactly 10 digits starting with `0`) and the email address, and refuses the order otherwise.
4. Delete a product in admin, with a confirmation dialog; order lines keep their name/price snapshot so existing orders stay readable.
5. Admin can change an order's status; moving an order to Cancelled puts its items back in stock.
6. Order lookup: customers enter a phone number at `/lookup` and see their orders and status.
7. Admin overview at `/admin/overview`: revenue (non-cancelled orders, shipping included), order count, and low-stock products (stock ≤ 3, sold-out included).
8. Custom feature: **device compare** at `/compare` — pick two refurbished devices and see price, condition grade, battery health and availability side by side, with a plain recommendation based on those four factors.

## Not finished

Nothing. All required features and all listed extras are implemented; no known defects.
