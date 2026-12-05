// Regression guard for the commerce pause (Dec 5 2026). Every file that renders a store
// link must check COMMERCE_PAUSED, the store routes must redirect, and no flag can turn
// the cart back on.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { COMMERCE_PAUSED, PAUSED_ROUTES } from "./commerce";
import { cartAllowed } from "./shop/amazonCart";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : /\.tsx$/.test(n) && !/\.test\./.test(n) ? [p] : [];
  });

const STORE_ROUTE = /app\/(shop|kits|search|footwear)\//;

describe("commerce pause", () => {
  it("is on, as a constant", () => {
    expect(COMMERCE_PAUSED).toBe(true);
    expect(readFileSync("app/lib/commerce.ts", "utf8")).not.toMatch(/process\.env/);
  });

  it("gates every rendered store link", () => {
    const linkers = walk("app").filter((f) => !STORE_ROUTE.test(f))
      .filter((f) => /href=\{(amazonUrl|amazonSearchUrl|amazonBookUrl|audibleSearchUrl|link\.url|b\.url|l\.url|backup\.url|url)\b/.test(readFileSync(f, "utf8")));
    expect(linkers.length).toBeGreaterThan(5);
    for (const f of linkers) expect([f, readFileSync(f, "utf8").includes("COMMERCE_PAUSED")]).toEqual([f, true]);
  });

  it("keeps the home page free of products and shopping words", () => {
    const home = readFileSync("app/page.tsx", "utf8").split("\n").filter((l) => !l.startsWith("import ") && !l.startsWith("//")).join("\n");
    expect(home).not.toMatch(/amazon|asin|TripPlanner|FindsTabs|\/shop|\/kits|Associate/i);
  });

  it("redirects the store routes temporarily", async () => {
    const redirects = await nextConfig.redirects!();
    for (const r of PAUSED_ROUTES) expect(redirects).toContainEqual({ ...r, permanent: false });
  });

  it("never allows the cart, whatever the flag or host", () => {
    for (const deploy of ["production", "preview", "development"])
      for (const host of ["pleasebeready.com", "localhost", "x.vercel.app"])
        expect(cartAllowed({ deploy, host, flag: true })).toBe(false);
  });
});

describe("analytics on share links", () => {
  it("loads no analytics when a #plan= share link is opened", () => {
    const layout = readFileSync("app/layout.tsx", "utf8");
    expect(layout).toContain("if (window.__pbrShareVisit || /^#plan=/.test(location.hash)) return;");
    expect(layout).toContain('<Script id="share-visit" strategy="beforeInteractive">');
    expect(layout.indexOf("#plan=")).toBeLessThan(layout.indexOf("googletagmanager.com"));
    expect(layout).not.toMatch(/<Script\s+src="https:\/\/www\.googletagmanager/);
  });
});

describe("no brand recommendations or shopping titles", () => {
  it("shows generic names for every example product", async () => {
    const { picks, brandNameOf } = await import("./shop/picks");
    const { itemById } = await import("./stockup/catalog");
    for (const p of picks) {
      expect(p.name.startsWith(itemById(p.item)?.name ?? p.item.replace(/-/g, " ")), brandNameOf.get(p)).toBe(true);
    }
  });
  it("guide titles are about preparing, not buying", async () => {
    const { guides } = await import("./shop/guides");
    for (const g of guides) expect(g.title).not.toMatch(/\b(buy|shop|stock up|deals?)\b/i);
  });
});
