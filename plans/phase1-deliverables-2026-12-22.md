# Phase 1 Deliverables — Owner Approval Package

- Date: 2026-12-22
- Source plan: `plans/quality-rebuild-2026-12-21.md`
- Data basis: `exports/audits/2026-12-21-page-inventory.csv` (regenerated 2026-12-22, live pulls: GSC + Bing 2026-11-26 → 2026-12-23 [28d], D1 beacon last 30d).
- **Status 2026-12-23: OWNER APPROVED all Phase 1 items; EXECUTED + DEPLOYED in commits `baab2c4` + `e8483e8` (see `AGENTS.md` `RESULT (2026-12-23)`).** Approved noindex list = 169 candidates minus 3 exempt high-score reserves (`ext /products/crucial-x10-pro-2tb`, `ext /products/sandisk-extreme-pro-portable-1tb`, `port /products/samsung-t9-portable`) = 166 noindex paths live. Live sitemaps: ext 51 / port 49 URLs; IndexNow 51/51 + 49/49 HTTP 200. Money-20 and differentiation copy approved for Phase 2 / live in tenant config + About.

---

## A. About-page correction (authorship accuracy)

### Why
`src/pages/about.astro` currently claims (line 28):

> "{tenant.name} is operated by Competitive LLC, a team of data engineers and consumer-tech editorial staff based in the United States."

Owner confirmed 2026-12-21 that this claim is **false** and must be corrected before any AdSense re-review. No team/staff, credentials, or testing history may be claimed unless the owner confirms them. Owner confirmed "Mario Savina" **may be published as author/editor**.

### Proposed diff (`src/pages/about.astro`)

Replace lines 27–28:

```astro
      <h2 class="text-xl font-bold text-surface-900 mt-8 mb-3">Our Team</h2>
      <p>{tenant.name} is operated by Competitive LLC, a team of data engineers and consumer-tech editorial staff based in the United States. Check out our <a href="/hubs" class="text-blue-800 hover:text-blue-900">latest SSD rankings</a> or start with our <a href="/compare" class="text-blue-800 hover:text-blue-900">spec comparison tool</a>.</p>
```

with:

```astro
      <h2 class="text-xl font-bold text-surface-900 mt-8 mb-3">Who Runs This Site</h2>
      <p>{tenant.name} is operated by Competitive LLC. Editorial content is edited by Mario Savina. Product assessments are based on manufacturer specifications and corroborated third-party information, as described in our <a href="/editorial-methodology" class="text-blue-800 hover:text-blue-900">editorial methodology</a>. We do not claim independent laboratory testing, and product placement is not sold. Check out our <a href="/hubs" class="text-blue-800 hover:text-blue-900">latest SSD rankings</a> or start with our <a href="/compare" class="text-blue-800 hover:text-blue-900">spec comparison tool</a>.</p>
```

Optional short author block to add below (only if owner confirms every factual claim — **do not publish until confirmed**):

> **Mario Savina — Editor.** Mario Savina is the editor of External SSDs and Portable SSDs, operated by Competitive LLC. _[Owner to supply 1–2 verified bio sentences if desired: e.g. role, how long he has followed/covered storage hardware, any relevant background. If no bio is supplied, the sentence "Mario Savina is the editor of {tenant.name}, operated by Competitive LLC." is sufficient and accurate.]_

### Explicitly NOT claimed
- No "team", staff, engineers, or editorial department.
- No "based in the United States" claim (unverified for a person; keep only "Competitive LLC" as operator — if the owner wants a location stated, owner must confirm it).
- No years of experience, certifications, review counts, or lab testing.

### Related authorship items (also proposed, not applied)
- Byline on rebuilt Money-20 pages: `By Mario Savina, Editor` + real last-updated date + link to `/editorial-methodology`.
- Do **not** add "Reviewed by" a second name unless the owner provides a real person. Single-name byline is fine.
- Add an "Editorial team / authorship" line to `/editorial-methodology` naming Mario Savina as editor (pending approval).

**Owner decision needed:** approve the replacement wording; supply (optional) verified bio facts or confirm the minimal one-sentence bio.

---

## B. Money-20 shortlist (data-justified, for owner sign-off)

Selection logic (per plan §Phase 1/2): measured Bing clicks/impressions (28d), beacon clicks (30d), GSC residual impressions (28d), editorial score, and the approved two-site differentiation. All figures are from the 2026-12-21/22 inventory pull; **GSC is effectively dead (0 clicks across both sites in 28d), so Bing + beacon drive selection.**

### externalssds.com — desktop / PS5 / creative-pro (10 pages)

| # | URL | Bing 28d (c/i, pos) | GSC 28d (i) | Beacon 30d | Score | Why it is Money-20 |
|---|---|---|---|---|---|---|
| 1 | `/compare` | 7 / 218 (7.0) | 0 | 6 | — | Highest-click + highest-beacon page on the site; primary comparison money page |
| 2 | `/products/crucial-x9-pro-1tb` | 3 / 44 (6.0) | 3 | 1 | 9.0 | #1 product page by Bing clicks; has beacon click |
| 3 | `/products/crucial-x9-pro-2tb` | 2 / 32 (6.6) | 2 | 0 | 9.1 | Proven capacity-specific CTR pattern (`x9 pro 2tb`) |
| 4 | `/products/samsung-t7-shield-4tb` | 0 / 71 (7.2) | 0 | 0 | 9.0 | Highest-impression product on ext; zero CTR = clearest snippet/intent upside |
| 5 | `/products/samsung-t7-shield-2tb` | 1 / 16 (7.0) | 0 | 0 | 9.3 | Bing click earner; already keeper-deepened (Batch 1) — complete it to the full Phase 2 bar |
| 6 | `/products/samsung-t7-2tb` | 1 / 15 (8.8) | 0 | 0 | 9.3 | Bing click earner |
| 7 | `/products/samsung-t9-2tb` | 0 / 1 (7.0) | 5 | 1 | 9.6 | Top editorial score; beacon click; GSC residual signal |
| 8 | `/products/samsung-t9` | 0 / 1 (5.0) | 31 | 0 | 9.5 | Highest GSC residual impressions on ext — hedge for Google recovery |
| 9 | `/products/sandisk-extreme-portable-1tb` | 0 / 21 (8.0) | 0 | 0 | 8.5 | 21 Bing impressions, zero clicks — CTR/title-pattern candidate |
| 10 | `/compare/sandisk-extreme-portable-1tb-vs-seagate-one-touch-ssd-1tb` | 0 / 0 | 0 | 0 | — | Historic network #1 beacon converter (3/30d in Nov audit; GSC 2c/11i pos 6.9); only 1 of 2 H2H pages in Money-20; already has keeper-deepening blocks |

**Ext reserves (next in line, currently excluded from noindex):** `/products/crucial-x10-pro-2tb` (score 9.5, GSC 7i), `/products/corsair-ex400u-1tb` (1c/4i, score 9.0), `/products/inland-performance-2tb` (1c/5i), `/products/sandisk-extreme-pro-portable-1tb` (GSC 3i, score 9.1).

### portablessds.com — travel / laptop / phone / everyday-carry (10 pages)

| # | URL | Bing 28d (c/i, pos) | GSC 28d (i) | Beacon 30d | Score | Why it is Money-20 |
|---|---|---|---|---|---|---|
| 1 | `/compare` | 1 / 153 (4.4) | 0 | 0 | — | Highest-impression page on port; main comparison page |
| 2 | `/products/samsung-t7-portable` | 1 / 94 (7.2) | 0 | 0 | 9.3 | #1 product by Bing impressions + click |
| 3 | `/products/crucial-x9-pro` | 1 / 93 (6.2) | 3 | 1 | 8.9 | 93 impressions + click + beacon click |
| 4 | `/products/crucial-x9-pro-portable-2tb` | 1 / 50 (6.9) | 1 | 1 | 9.0 | 50 impressions + click + beacon click |
| 5 | `/products/samsung-t7-portable-500gb` | 1 / 38 (5.2) | 0 | 2 | 8.7 | Click + highest beacon clicks (2) on port |
| 6 | `/products/samsung-t9-portable-4tb` | 0 / 2 (7.0) | 15 | 0 | 9.6 | Top score; highest GSC residual impressions on port |
| 7 | `/products/sandisk-extreme-portable-2tb` | 0 / 12 (6.8) | 0 | 0 | 8.6 | 12 Bing impressions, zero clicks — CTR upside; travel-rugged angle |
| 8 | `/products/crucial-x8-portable-1tb` | 1 / 5 (5.4) | 0 | 1 | 8.3 | Click + beacon click; budget travel option |
| 9 | `/products/wd-black-p50-portable-1tb` | 1 / 2 (7.5) | 0 | 0 | 8.5 | Bing click; everyday-carry/gaming angle |
| 10 | `/compare/sandisk-extreme-portable-2tb-vs-wd-my-passport-ssd-portable-2tb` | 0 / 8 (1.8) | 1 | 0 | — | Top H2H page by Bing impressions (pos 1.8) — travel-durability comparison; 1 of 2 H2H pages in Money-20 |

**Port reserves:** `/products/owc-envoy-pro-fx-portable-1tb` (1c/2i), `/products/transcend-esd310c-portable-2tb` (1 beacon), `/products/samsung-t9-portable-2tb` (1 beacon, score 9.5), `/products/samsung-t9-portable` (score 9.6), `/products/crucial-x9-pro-portable-1tb` if present in catalog.

**Owner decision needed:** approve/adjust the 20 (and the reserves list). Any page the owner wants protected from noindex should be named here.

---

## C. Thin-content triage & noindex proposal (requires explicit owner approval)

### Inventory summary (266 indexable URLs; both tenants)
- externalssds.com: 138 URLs; portablessds.com: 128 URLs.
- All 266 returned HTTP 200 on live metadata fetch; 0 unexpected robots directives (only the 21 approved H2H keepers emit explicit `index, follow`; the rest inherit default indexable).
- Triage suggestions from the script (heuristic, NOT final):
  - `KEEP_STRUCTURAL`: 16 (home, /compare, /hubs, /products, /about, /contact, /editorial-methodology, /privacy, /terms × 2 tenants)
  - `KEEP_MONEY_SIGNAL`: 19 (≥1 beacon click, GSC click, or Bing click in window)
  - `KEEP_SIGNAL`: 5 (≥10 impressions in GSC or Bing, zero clicks)
  - `KEEP_EDITORIAL`: 40 (19 hubs + 21 H2H keeper pages)
  - `REVIEW`: 17 (products with 500–579 prose chars, no click, ≤7 Bing i)
  - `NOINDEX_CANDIDATE (owner approval required)`: **169** (120 products, 37 brands, 6 categories, 6 best pages)
- Full list: `exports/audits/2026-12-22-noindex-candidates.csv` (169 rows, all with 0 Bing clicks, 0 GSC clicks, 0 beacon clicks; max 7 Bing impressions and max 8 GSC impressions in the window).

### Safety rules applied
- **No page with a Bing click, GSC click, or beacon click is in the candidate list.**
- No structural page, hub, or H2H keeper is in the list.
- All 169 candidates have ≤7 Bing impressions / 28d and ≤8 GSC impressions / 28d; none is currently producing traffic.
- Proposal is **noindex via robots meta only** (not 404/delete, no URL removal); internal links to noindexed pages should be pruned in a later approved change. Sitemap automatically drops noindex pages only if the sitemap filters them (verify before deploy — current sitemap likely lists all active products; implementation step requires a small sitemap filter to match).
- **Exception — protect these high-scoring/high-demand models from the candidate list even though they have low current signal:** from the ext reserves (`crucial-x10-pro-2tb`, `corsair-ex400u-1tb`, `inland-performance-2tb`, `sandisk-extreme-pro-portable-1tb`) and port reserves above. If owner agrees, remove these rows from the noindex CSV before deploy. (Do not noindex top-scored models while leaving 9.6–9.0 pages indexed.)

### Owner decision needed
- Approve the noindex list (or provide edits) → then we implement robots noindex + sitemap exclusion in one deploy.
- Until approved, **no robots/sitemap change ships.**

---

## D. Two-site differentiation copy draft (approved direction; wording needs sign-off)

Approved 2026-12-21: keep both domains; **no URL changes, no redirects, no merges**; externalssds.com = desktop / PS5 / creative-pro lens; portablessds.com = travel / laptop / phone / everyday-carry lens.

### externalssds.com — "External SSDs for desktop, PS5, and creative work"
- Home hero/meta framing: external drives for desktop expansion, PS5 game storage, and photo/video workflows; compare USB 3.2/Thunderbolt/USB4 drives by rated speed, endurance, and capacity.
- About intro line (optional, in addition to the authorship correction): "External SSDs focuses on external drives for desktop use, PS5 storage expansion, and creative workloads."
- Editorial voice: performance ceilings, sustained transfers, thermal behavior in large-file work, console requirements. Money pages: /compare, Crucial X9 Pro 1TB/2TB, Samsung T7 Shield 4TB/2TB, Samsung T7 2TB, Samsung T9/T9 2TB, SanDisk Extreme Portable 1TB, ext converter H2H.

### portablessds.com — "Portable SSDs for travel, laptops, and everyday carry"
- Home hero/meta framing: pocket-sized portable drives for laptops, phones/tablets, travel, and everyday carry; compare by size, durability, cable/interface compatibility, and power needs.
- About intro line: "Portable SSDs focuses on portable drives for laptops, travel, and everyday carry."
- Editorial voice: form factor/weight, USB-C compatibility, rugged/travel durability, capacity for travel/backup; Money pages: /compare, Samsung T7 Portable (1TB / 500GB), Crucial X9 Pro (1TB / 2TB portable), Samsung T9 Portable 4TB, SanDisk Extreme Portable 2TB, Crucial X8 Portable 1TB, WD Black P50 Portable 1TB, port travel H2H.

**Owner decision needed:** approve the positioning lines; they will be applied to homepage/about/meta in a separate approved content deploy (not now).

---

## E. Approval checklist (owner)
1. **About-page correction** — approve wording from §A (or edit); optionally supply bio sentences for Mario Savina.
2. **Money-20** — approve/adjust §B list and reserves.
3. **Noindex candidates** — approve §C list (with/without the high-score exceptions).
4. **Differentiation copy** — approve §D lines.
5. **Phase 0 owner inputs still open:** fresh Amazon Associates export (window ending ≥ Dec 17); Newegg application decision; B&H outcome expected ~1–2 weeks after Dec 21 submission.

After approvals, the first content deploy is the About/authorship fix + approved triage; each deploy gets IndexNow for both tenants, build + live page sweep, and a dated RESULT block in `AGENTS.md`.
