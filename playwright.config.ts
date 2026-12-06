import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";

// Unique DB paths per test run, one for each isolation group.
const mainDb = resolve(`data/e2e-main-${process.pid}.db`);
const isoDb = resolve(`data/e2e-iso-${process.pid}.db`);

// Shared helper to build a dev-server command on a given port pair.
function devCmd(frontendPort: number, backendPort: number): string {
  return [
    "concurrently -k -n api,web",
    `"uv run uvicorn app.main:app --app-dir backend --port ${backendPort}"`,
    `"npm run dev -w frontend"`,
  ].join(" ");
}

export default defineConfig({
  timeout: 120_000,
  reporter: "list",
  // The two projects run in parallel; each has its own webServer and DB,
  // so they never interfere with each other's orders or stock.
  fullyParallel: true,

  projects: [
    {
      // place-order and responsive: may create orders against mainDb.
      name: "main",
      testMatch: ["**/place-order.spec.ts", "**/responsive.spec.ts"],
      use: {
        channel: "chrome",
        baseURL: "http://localhost:5173",
      },
    },
    {
      // visual-check: needs a clean DB (no prior orders).
      name: "isolated",
      testMatch: ["**/visual-check.spec.ts"],
      use: {
        channel: "chrome",
        baseURL: "http://localhost:5174",
      },
    },
  ],

  webServer: [
    {
      // Server for the "main" project.
      command: devCmd(5173, 8000),
      url: "http://localhost:5173",
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        TO_DB: mainDb,
        FRONTEND_PORT: "5173",
        BACKEND_PORT: "8000",
      },
    },
    {
      // Server for the "isolated" project — separate DB, separate ports.
      command: devCmd(5174, 8001),
      url: "http://localhost:5174",
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        TO_DB: isoDb,
        FRONTEND_PORT: "5174",
        BACKEND_PORT: "8001",
      },
    },
  ],
});
