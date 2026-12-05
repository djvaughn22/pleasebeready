# Commerce pause (December 5, 2026)

Owner direction: PleaseBeReady is a personal and household preparedness, education and
everyday planning site. It is not a store, reseller, marketplace or price-comparison service.

## What is paused (in production, everywhere)

- Amazon affiliate links and the associate tag on every rendered page.
- "Shop on Amazon" and "Search Amazon" buttons, other-choice product links, gear links,
  book purchase links (Amazon and Audible).
- The trip planner's Amazon list and one-link cart, including the `?amazon-cart=test` flag
  (`cartAllowed` always returns false).
- Store pages: `/shop`, `/shop/*`, `/kits`, `/kits/*`, `/search`, `/footwear` redirect (307)
  to planning pages and are out of the sitemap.
- Home page product shelves, deals, departments and the trip planner.

## What stays

Household plan, food and water amounts, Get Ready, checklists, My Ready Lists (amounts and
got-it marks), the Daily Readiness Check, guides, and the bookshelf with library links. Item
names stay as examples of the right size and type; any store works.

## How it is enforced

`app/lib/commerce.ts` holds `COMMERCE_PAUSED = true` as a constant. No environment variable,
query string or session value can change it. `app/lib/commerce.test.ts` fails if a component
that renders a store link stops checking the constant, if the home page shows products, if a
store route stops redirecting, or if the cart can be allowed.

## Resuming

Needs a code change, a review and the owner's explicit approval. The earlier store is in git
history (rollback tag `live-before-commerce-pause-20261205`).
