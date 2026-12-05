// Commerce pause (owner direction, Dec 5 2026).
//
// PleaseBeReady is a household preparedness, planning and education site. Amazon affiliate
// links, product "shop" buttons, the trip cart, price comparison, deals and the store pages
// are paused. Item names, amounts and checklists stay: they are supply recommendations, not
// purchase links.
//
// This is a plain constant on purpose: no environment variable, query string or session flag
// can turn commerce back on. Resuming needs a code change, a review and the owner's yes
// (see docs/COMMERCE-PAUSE.md). The earlier work stays in git history.
export const COMMERCE_PAUSED = true as const;

/** Store routes that redirect to planning pages while commerce is paused (next.config.ts). */
export const PAUSED_ROUTES: { source: string; destination: string }[] = [
  { source: "/shop", destination: "/checklist" },
  { source: "/shop/:lane", destination: "/checklist" },
  { source: "/kits", destination: "/checklist" },
  { source: "/kits/:slug", destination: "/checklist" },
  { source: "/search", destination: "/" },
  { source: "/footwear", destination: "/guides" },
];
