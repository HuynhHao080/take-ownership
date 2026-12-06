#!/usr/bin/env node
/**
 * e2e/serve.mjs — portable dev-server launcher for Playwright webServer.
 *
 * Usage:
 *   node e2e/serve.mjs [frontendPort] [backendPort]
 *
 * Starts the FastAPI backend (uvicorn) and the Vite frontend as separate
 * child processes using spawn() with shell:false, so no shell interprets
 * the workspace path. Playwright's webServer.env entries (TO_DB, etc.)
 * are automatically inherited.
 *
 * Designed for workspace paths containing spaces and ampersands on Windows.
 */

import { spawn } from "node:child_process";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";

const root = resolve(fileURLToPath(import.meta.url), "../..");
const [, , frontendPort = "5173", backendPort = "8000"] = process.argv;

const env = { ...process.env, FRONTEND_PORT: frontendPort, BACKEND_PORT: backendPort };

// --- locate uv ---
function findUv() {
  // Prefer the venv-local uv so it uses the right Python.
  const venvUv = join(root, ".venv", "Scripts", "uv.exe");
  if (existsSync(venvUv)) return venvUv;
  // Fall back: search common uv install locations.
  const candidates = [
    join(process.env.USERPROFILE ?? "", ".local", "bin", "uv.exe"),
    join(process.env.USERPROFILE ?? "", ".cargo", "bin", "uv.exe"),
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  // Last resort: rely on shell resolution via shell:true for the backend only.
  return null;
}

// --- spawn helpers ---
function spawnProc(file, args, extraEnv = {}) {
  const needsShell = !file; // null means fall back to shell
  const child = spawn(file ?? "uv", args, {
    cwd: root,
    env: { ...env, ...extraEnv },
    stdio: "inherit",
    shell: needsShell,
    windowsHide: true,
  });
  child.on("error", (err) => {
    console.error(`[serve.mjs] failed to start ${file ?? "uv"}:`, err.message);
  });
  return child;
}

// --- start backend ---
const backendProc = spawnProc(findUv(), [
  "run", "uvicorn", "app.main:app",
  "--app-dir", join(root, "backend"),
  "--port", backendPort,
]);
// --- start frontend ---
// npm is a .cmd shim on Windows; use process.env.npm_execpath when available,
// otherwise fall back to "npm" (npm adds itself to PATH in child processes).
const npmBin = process.env.npm_execpath ?? "npm";
const nodeBin = process.execPath;

// If npm_execpath is set it's a JS file; run it through node.
// Otherwise just invoke "npm" via shell:true so Windows finds npm.cmd.
let frontendProc;
if (process.env.npm_execpath && existsSync(process.env.npm_execpath)) {
  frontendProc = spawn(nodeBin, [npmBin, "run", "dev", "-w", "frontend"], {
    cwd: root,
    env,
    stdio: "inherit",
    shell: false,
    windowsHide: true,
  });
} else {
  // npm is on PATH; use shell:true only for the npm invocation (safe: no user
  // data in the command string, path is in cwd not in the command).
  frontendProc = spawn("npm", ["run", "dev", "-w", "frontend"], {
    cwd: root,
    env,
    stdio: "inherit",
    shell: true,
    windowsHide: true,
  });
}
frontendProc.on("error", (err) =>
  console.error("[serve.mjs] frontend error:", err.message)
);

// --- clean shutdown ---
function kill() {
  for (const p of [backendProc, frontendProc]) {
    try { p.kill(); } catch (_) {}
  }
}

process.on("exit", kill);
process.on("SIGINT", () => { kill(); process.exit(0); });
process.on("SIGTERM", () => { kill(); process.exit(0); });

// Keep the launcher alive until both children exit.
let done = 0;
function onExit() { if (++done >= 2) process.exit(0); }
backendProc.on("exit", onExit);
frontendProc.on("exit", onExit);
