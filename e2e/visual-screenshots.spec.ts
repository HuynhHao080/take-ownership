/**
 * e2e/visual-screenshots.spec.ts
 *
 * Captures full-page screenshots at five viewports for manual visual review.
 * Also records geometry assertions:
 *   – main container is centered (left margin ≈ right margin within 4px)
 *   – header and main share the same horizontal inset
 *   – battery label bounding rect is inside the buy-box
 *   – footer reaches the viewport bottom on a short page
 *   – no horizontal overflow on any page
 *
 * Run in isolation:
 *   npx playwright test e2e/visual-screenshots.spec.ts --project=isolated --reporter=list
 *
 * Screenshots land in test-results/screenshots/.
 */

import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const WIDTHS = [390, 768, 1024, 1440, 1920] as const;

const PAGES: { name: string; path: string; setup?: (p: import("@playwright/test").Page) => Promise<void> }[] = [
  { name: "home", path: "/" },
  { name: "product-d01", path: "/product/d01" },
  {
    name: "cart",
    path: "/cart",
    setup: async (p) => {
      await p.goto("/product/d01");
      await p.getByTestId("product-add-to-cart").click();
      await p.goto("/cart");
    },
  },
  {
    name: "checkout",
    path: "/checkout",
    setup: async (p) => {
      await p.goto("/product/d01");
      await p.getByTestId("product-add-to-cart").click();
      await p.goto("/checkout");
    },
  },
  { name: "compare", path: "/compare" },
  { name: "admin-overview", path: "/admin/overview" },
];

function outDir() {
  const dir = resolve("test-results", "screenshots");
  mkdirSync(dir, { recursive: true });
  return dir;
}

test.describe("visual screenshots", () => {
  for (const width of WIDTHS) {
    for (const pg of PAGES) {
      test(`${pg.name} @ ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        if (pg.setup) {
          await pg.setup(page);
        } else {
          await page.goto(pg.path);
          await page.waitForLoadState("networkidle");
        }

        // ── Geometry assertions ──────────────────────────────────────────────

        // 1. No horizontal overflow.
        const docOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(docOverflow, `${pg.name}@${width} document overflow`).toBeLessThanOrEqual(1);

        // 2. Main container is centered: left margin ≈ right margin (within 4px).
        const centered = await page.evaluate(() => {
          const main = document.querySelector("main");
          const container = main?.querySelector(".container") ?? main;
          if (!container) return null;
          const rect = container.getBoundingClientRect();
          const vw = document.documentElement.clientWidth;
          return { left: Math.round(rect.left), right: Math.round(vw - rect.right) };
        });
        if (centered && width >= 1024) {
          expect(
            Math.abs(centered.left - centered.right),
            `${pg.name}@${width} container not centered (left=${centered.left}, right=${centered.right})`
          ).toBeLessThanOrEqual(4);
        }

        // 3. Header inner container aligns with main container.
        const headerAlign = await page.evaluate(() => {
          const hc = document.querySelector(".site-header .container");
          const mc = document.querySelector("main .container") ?? document.querySelector("main");
          if (!hc || !mc) return null;
          return {
            headerLeft: Math.round(hc.getBoundingClientRect().left),
            mainLeft: Math.round(mc.getBoundingClientRect().left),
          };
        });
        if (headerAlign && width >= 1024) {
          expect(
            Math.abs(headerAlign.headerLeft - headerAlign.mainLeft),
            `${pg.name}@${width} header vs main left misalignment`
          ).toBeLessThanOrEqual(4);
        }

        // 4. Battery label (product page only): inside buy-box.
        if (pg.name === "product-d01") {
          const batteryInside = await page.evaluate(() => {
            const label = document.querySelector(".battery-full > span:last-child");
            const box = document.querySelector(".buy-box");
            if (!label || !box) return null;
            const lr = label.getBoundingClientRect();
            const br = box.getBoundingClientRect();
            return { labelRight: lr.right, boxRight: br.right };
          });
          if (batteryInside) {
            expect(
              batteryInside.labelRight,
              `${pg.name}@${width} battery label overflows buy-box`
            ).toBeLessThanOrEqual(batteryInside.boxRight + 2);
          }
        }

        // 5. Footer reaches viewport bottom on the confirmation page (short page).
        //    We approximate with: footer bottom >= 95% of viewport height.
        //    Only meaningful at desktop widths and pages shorter than the viewport.
        const footerCheck = await page.evaluate(() => {
          const footer = document.querySelector(".site-footer");
          if (!footer) return null;
          const fb = footer.getBoundingClientRect();
          const vh = window.innerHeight;
          const docH = document.documentElement.scrollHeight;
          // Only assert if content fits in viewport (no scroll).
          if (docH <= vh + 10) {
            return { footerBottom: Math.round(fb.bottom), viewportH: vh };
          }
          return null;
        });
        if (footerCheck) {
          expect(
            footerCheck.footerBottom,
            `${pg.name}@${width} footer not at viewport bottom (footerBottom=${footerCheck.footerBottom}, vh=${footerCheck.viewportH})`
          ).toBeGreaterThanOrEqual(footerCheck.viewportH - 2);
        }

        // ── Screenshot ───────────────────────────────────────────────────────
        await page.screenshot({
          path: `${outDir()}/${pg.name}-${width}.png`,
          fullPage: true,
        });
      });
    }
  }
});
