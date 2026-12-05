import type { MetadataRoute } from "next";
import { guides } from "./lib/shop/guides";

const BASE = "https://pleasebeready.com";

// The public pages only. Search results and ?start=/#plan= links are views of
// other pages, so they are not listed. Store pages are paused (lib/commerce.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/food-water", "/ready", "/household-plan", "/guides", "/lists", "/checklist", "/today", "/books", "/about"];
  return [
    ...pages.map((path) => ({ url: `${BASE}${path}` })),
    ...guides.map((g) => ({ url: `${BASE}/guides/${g.slug}` })),
  ];
}
