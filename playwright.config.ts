import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";

// The e2e test uses a database of its own - a fresh file per run.
const e2eDb = resolve(`data/e2e-${process.pid}.db`);

export default defineConfig({
  testDir: "./e2e",
  timeout: 120_000,
  reporter: "list",
  use: {
    channel: "chrome",
    baseURL: "http://localhost:5173",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      TO_DB: e2eDb,
    },
  },
});
