import type { NextConfig } from "next";
import { PAUSED_ROUTES } from "./app/lib/commerce";

const nextConfig: NextConfig = {
  // Which kind of build this is ("production" on Vercel's production builds, "preview" on
  // branch previews, "development" locally). The trip planner's one-link Amazon cart test is
  // never shown on a production build (lib/shop/amazonCart.ts).
  env: { PBR_DEPLOY: process.env.VERCEL_ENV ?? "development" },
  // Nov 15 2026 (Nov 14 audit): three low-risk security headers on every page.
  // No Content-Security-Policy yet; that needs a report-only trial first.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  // The stock-up planner is now My Ready Lists. Query strings (?start=, utm_…) pass
  // through, and browsers keep the #plan= share fragment across the redirect.
  async redirects() {
    return [
      { source: "/planner", destination: "/lists", permanent: true },
      // Commerce pause (Dec 5 2026): store pages go to planning pages. Temporary (307) so
      // search engines keep no permanent record, and resuming is a code change.
      ...PAUSED_ROUTES.map((r) => ({ ...r, permanent: false })),
    ];
  },
};

export default nextConfig;
