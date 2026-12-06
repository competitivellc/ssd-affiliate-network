# Truthful Monetization Foundation — Implementation Plan (2026-12-06)

**Status:** RELEASE 1 IMPLEMENTED; RELEASE 2 PENDING. Owner approved the complete plan on 2026-12-06.

## Objective

Remove unsupported pricing, availability, testing, popularity, and ranking claims from both SSD sites while preserving the affiliate funnel. The program protects Amazon Associates eligibility, addresses trust defects relevant to AdSense review, and aligns visible claims with the actual product.

## Hard guardrails

- No intentional changes to affiliate URLs, `href`, `rel`, `target`, `tag`, `linkCode`, `linkId`, `urlSource`, `useCartExtend`, `data-affiliate`, `data-product-slug`, affiliate CTA labels, `GeoAffiliateLink`, `affiliate.ts`, or `affiliate_configs`.
- Amazon disclosure and passive outbound-click attribution remain intact.
- No new/deleted/redirected URLs, slug changes, canonical changes, robots changes, sitemap-set changes, or `h2hQuarantine.ts` changes.
- No D1 changes to `prices`, product ASINs/slugs/active status/`overall_score`, schema, worker, or credentials.
- Do not globally enable freshness filtering: stored rows still supply Special Links.
- No new SEO/content program, Batch 2, broad title optimization, ad activation, Ezoic, or ads.txt changes.

## Release 1 — Code and presentation cleanup

- Remove all rendered `PriceStamp` output while leaving CTA/link inputs unchanged.
- Remove stale `Offer.availability` from product and retailer JSON-LD.
- Remove visible stock assertions and hardcoded shipping/returns/tax/perks claims; preserve affiliate anchors and route behavior.
- Require genuine 24h freshness in the public `/api/prices` endpoint; stale rows now produce `prices: []` without exposing affiliate URLs.
- Remove price-derived `isGoodValue` editorial, unsupported Amazon popularity claims, hands-on/tested claims, fabricated performance percentages, and unsafe generated variants.
- Correct static methodology to describe editorial assessment of manufacturer specifications and corroborated third-party information; no live-price or price-history claims and no unsupported exact scoring formula.
- Preserve existing scores but describe them as editorial scores, not live-price rankings. Legacy `/hubs/cheapest-...` URLs remain; visible wording changes to editorial-value picks ordered by score.
- Update six production value-hub records and matching seed text; keep slugs, filters, and site IDs unchanged.
- Match home selection labels to actual logic: Highest-Rated and Featured H2H.

## Release 2 — Production editorial cleanup (pending)

1. Generate a read-only inventory of `products.description`, `pros`, and `cons` containing numeric prices, price/discount/stock claims, unsupported popularity/testing claims, and similar assertions.
2. Produce exact row-level keep/qualify/replace/remove decisions; owner approval covers the reviewed plan and representative sample.
3. Back up all affected originals outside the repo before any writes.
4. Apply only exact-ID updates with row-count verification; never alter `prices`, affiliate configuration, scores, ASINs, slugs, or active status.
5. Apply corresponding updates to seed files so future reseeding does not restore rejected claims.
6. Verify both tenants and only then have the owner request a fresh externalssds AdSense review; leave portablessds in its current queue.

## Verification

- `npm run build` and `git diff --check` must pass.
- Compare representative routes on both tenants for status, affiliate anchors, disclosures, canonical, robots, AdSense snippet, and expected content changes.
- Required absence: rendered price stamps, stale Offer availability, unsupported stock text, live/daily price-feed claims, Amazon popularity claims, tested-by-us claims, and cheapest-first wording.
- `/api/prices` returns no stale metadata and never exposes `affiliate_url`.
- D1 retains 82 active external products, 78 active portable products, 176 price rows, and 10 affiliate-config rows.
- Run IndexNow for both production sitemaps after each push and verify after edge propagation.

## Rollback

- Code: `git revert <release-commit> --no-edit`, PAT push, fetch, IndexNow both tenants.
- D1: restore only changed rows from the saved originals using exact IDs and verify table counts.
- Immediate triggers: affiliate/CTA regression, disclosure loss, broad HTTP 500s, data loss, or out-of-scope robots/canonical/sitemap changes.

## Measurement

Primary KPI is truthful, policy-safe monetization readiness—not click growth. Check site health immediately, beacon continuity at Day+7, correctly timestamp-filtered Bing/GSC at Day+14, and AdSense/Amazon earnings at Day+30. Raw RUM and the currently cumulative Bing script totals are not valid success metrics.
