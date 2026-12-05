# Build Instructions

## Prerequisites
- Node.js 22.12 or later
- uv (Python 3.12 package manager) on PATH
- Google Chrome (installed, for the Playwright e2e test)

## Build Steps

### 1. Install dependencies
```bash
npm install
```
This installs frontend packages and runs `uv sync` via the postinstall hook.

### 2. Start the app
```bash
npm run dev
```
Starts the FastAPI backend (`http://localhost:8000`) and the Vite frontend (`http://localhost:5173`) together.
On first start the database is auto-seeded from `seed/seed-products.json`.

### 3. Reset to sample data
```bash
npm run seed
```
Drops and recreates the database from `seed/seed-products.json`; deletes every order.

### 4. Run all tests
```bash
npm test
```
Runs Vitest (frontend) → pytest (backend) → Playwright e2e, in that order. Exits non-zero if any fails.

## Build Artifacts
- `frontend/dist/` (Vite build; not needed for `npm run dev`)
- `data/app.db` (SQLite database, gitignored)

## Notes
- Database files (`data/*.db`) are gitignored; they are created on first run.
- The e2e test creates its own database (`data/e2e-<pid>.db`), separate from the dev database.
- The repo path on this machine contains `&`; set `npm config set script-shell "C:\Program Files\PowerShell\7\pwsh.exe"` once if scripts fail on Windows cmd.
