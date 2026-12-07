import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";

// Unique DB paths per run, one for each isolation group.
const mainDb = resolve(`data/e2e-main-${process.pid}.db`);
const isoDb = resolve(`data/e2e-iso-${process.pid}.db`);

// e2e/serve.mjs starts backend + frontend via spawn (no shell string parsing),
// so workspace paths with spaces or & in them work on Windows.
// Arguments: node e2e/serve.mjs <frontendPort> <backendPort>
// — no special characters, safe for CMD.
const serveScript = "node e2e/serve.mjs";

export default defineConfig({
  timeout: 120_000,
  reporter: "list",
  fullyParallel: true,

  projects: [
    {
      // place-order and responsive: may create orders against mainDb.
      name: "main",
      testMatch: ["**/place-order.spec.ts", "**/responsive.spec.ts"],
      use: { channel: "chrome", baseURL: "http://localhost:5173" },
    },
    {
      // visual-check and screenshots: need a clean DB (no prior orders).
      name: "isolated",
      testMatch: ["**/visual-check.spec.ts", "**/visual-screenshots.spec.ts"],
      use: { channel: "chrome", baseURL: "http://localhost:5174" },
    },
  ],

  webServer: [
    {
      command: `${serveScript} 5173 8000`,
      url: "http://localhost:5173",
      reuseExistingServer: false,
      timeout: 120_000,
      env: { TO_DB: mainDb, FRONTEND_PORT: "5173", BACKEND_PORT: "8000" },
    },
    {
      command: `${serveScript} 5174 8001`,
      url: "http://localhost:5174",
      reuseExistingServer: false,
      timeout: 120_000,
      env: { TO_DB: isoDb, FRONTEND_PORT: "5174", BACKEND_PORT: "8001" },
    },
  ],
});
