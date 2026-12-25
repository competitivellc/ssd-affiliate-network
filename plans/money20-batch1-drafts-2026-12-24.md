# Money-20 Rebuild — Batch 1 Page Drafts (owner editorial sign-off)

- Draft date: 2026-12-24
- Status: **AWAITING OWNER EDITORIAL SIGN-OFF. No site code changes, no D1 writes.**
- Deploy window: target week of 2026-12-28 (one content deploy per week; Phase 1 deployed 2026-12-23).
- Brief: `plans/money20-batch1-2026-12-23.md` · Plan: `plans/quality-rebuild-2026-12-21.md` (Phase 2)
- Selected pages (3):
  1. `externalssds.com/products/samsung-t7-shield-4tb`
  2. `externalssds.com/products/crucial-x9-pro-1tb`
  3. `portablessds.com/products/samsung-t7-portable`

This document contains the full proposed page copy for the three rebuilt pages, the verified-spec sourcing, the template blocks that must be suppressed/replaced on those three pages, and the exact open decisions needed from the owner before implementation.

---

## 0. Source verification log (checked 2026-12-23/24)

| Drive | Official sources checked |
|---|---|
| Samsung T7 Shield 4TB | Samsung Portable SSD T7 Shield datasheet Rev 2.0 (`https://download.semiconductor.samsung.com/resources/data-sheet/Samsung%5FPortable_SSD_T7_Shield_Datasheet_Rev.2.0.pdf`); Samsung regional product pages; PCWorld review (Jon L. Jacobi, Jan 31, 2023); TweakTown review (Jon Coulter, Jan 31, 2023); Tencent News quick test (Mar 7, 2023) |
| Samsung T7 Portable 1TB | Samsung Portable SSD T7 datasheet Rev 2.0 (`https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_Portable_SSD_T7_Datasheet_Rev.2.0.pdf`); Samsung T7 user manual (`.../Samsung_Portable_SSD_T7_User_Manual_English_1.1.pdf`); Samsung UK T7 1TB listing (`https://www.samsung.com/uk/business/memory-storage/portable-ssd/portable-ssdt7-mu-pc1t0r-ww`); PCMag T7 review; TechRadar T7 review; Tom's Hardware T7 review |
| Crucial X9 Pro 1TB | Crucial EU X9 Pro 1TB page (`https://eu.crucial.com/ssd/x9-pro/ct1000x9prossd9`); Crucial X9 Pro flyer PDF (`https://www.crucial.com/content/dam/crucial/ssd-products/x9-pro/flyer/crucial-X9-productflyer.pdf`); Crucial EU article on external SSD encryption (password protection + 256-bit AES hardware encryption, BitLocker To Go / FileVault); ssd-tester.com 1TB benchmark; PCWorld X9 Pro review; PCMag X9 Pro review |

### 0.1 What official sources do NOT confirm (drafted around, never published as verified)

1. **No published TBW for any of the three drives.**
   - Samsung T7 Shield datasheet Rev 2.0: no TBW figure.
   - Samsung T7 datasheet Rev 2.0: no TBW figure.
   - Crucial X9 Pro: product page and flyer publish no TBW value (the flyer has a footnote referencing a "product datasheet", but no TBW number was found in the materials checked; PCMag's X9 Pro coverage and a Crucial support answer also indicate no published TBW rating).
   - **Decision applied in drafts:** every verified spec table says "Not published by [manufacturer] (checked 2026-12-24)" and a FAQ explicitly addresses it. D1 values (`1200` T7 Shield 4TB, `600` X9 Pro 1TB, `580` T7 Portable) are NOT used anywhere in the proposed copy and are NOT presented as manufacturer data.
2. **T7 Portable 1TB weight conflict.** Samsung UK's 1TB listing and the T7 user manual list **58 g**, while the T7 datasheet Rev 2.0 lists **72 g** (with a footnote that weight varies by capacity). Drafts show `58 g (Samsung UK 1TB listing / user manual; T7 datasheet Rev 2.0 lists 72 g and notes weight varies by capacity)` — both sources disclosed.
3. **Crucial X9 Pro write rating nuance.** Crucial's EU product listing states up to **1,050 MB/s** read/write; the X9 Pro flyer states sustained performance "of up to 1,050MB/s reads and 975MB/s writes throughout the drive's capacity". D1's `write_speed_mbps = 950` matches neither. Drafts show both manufacturer figures with the exact wording and do not use 950.
4. **T7 Shield IP65 is not submersion protection.** Drafts state dust-tight + water jets, not immersion (also noted by PCWorld).
5. **PS5 external-drive rule (corrects current generic template claim).** External USB drives on PS5 can store PS5 games and run supported PS4 games, but **PS5 titles must be moved to internal storage to play**. The current generic FAQ ("can store and play games directly from the drive") is FALSE and is suppressed on all three pages.
6. **T7 Portable 1TB is decimal 1,000 GB** (Samsung T7 datasheet: rated 1 TB = 1,000,000,000,000 bytes), not 1,024 GB (current D1 value). Drafts explain the binary-conversion/formatting difference rather than claiming "1,000 GB usable".

---

## 1. Template treatment for the three rebuilt pages (implementation spec)

All three pages share one rebuild mechanism: a new slug-keyed content module `src/lib/moneyContent.ts` keyed `${tenantId}:${slug}` (mirrors `src/lib/keeperContent.ts`), plus a small `<Byline>` component. No template-wide rewrite for non-batch pages; no URL changes; no affiliate-markup, disclosure, price-display, or JSON-LD-type changes.

**Rendered on each rebuilt page (in order):**
1. `<Byline>` directly under the H1: `By Mario Savina, Editor · Last updated: <actual deploy date> · How we evaluate drives` (links to `/editorial-methodology`). Last-updated date is set at implementation to the real deploy date; never pre-dated.
2. **Verified Specifications** table (with inline source names/links and the "checked 2026-12-24" note).
3. **Performance and Real-World Limits** section (Gen 2 ceiling explanation + attributed third-party results; explicit "third-party measurements, not our testing" framing).
4. **Capacity Guidance** section (capacity-tier economics without any static/live price claims).
5. **Use-Case Verdicts** (3 tenant-lens scenarios for this page + a short "Who should skip this drive" list).
6. **Questions Real Searchers Asked** — verified page FAQs only (rendered visibly and used as the FAQPage JSON-LD set).

**Suppressed on the three rebuilt pages when money content exists (existing generic blocks NOT rendered):**
- `{archetype.label} Analysis` block (`src/pages/products/[slug].astro` ~lines 502–542) — generic archetype prose.
- `Who Should Buy the {product.name}` generic block (~lines 544–577) — generic marketing copy (incl. inflated game-count and "elite territory" claims).
- `Real-World Performance` generic block (~lines 579–611) — computed 50GB/100GB transfer times presented as measured ("In practice … transfers in …") and TBW-based endurance math built on unverified D1 TBW values.
- Generic FAQ entries (`faqEntries`, lines 264–307) — replaced by the verified FAQ set for these pages (both visible FAQ section and FAQPage JSON-LD). This removes: the false "play games directly" claim, the "1,000 GB usable" claim, the 2TB+ "ideal for media libraries" boilerplate, the unverified TBW answers, and the generic durability answer.
- No keeper section overlap exists for these three slugs (keeper entries cover `ext samsung-t7-shield-2tb` and `ext crucial-x9-pro-2tb` only).

**Overview / pros / cons source for the three pages:** the current D1 `description`/`pros`/`cons` rows for these three products contain inaccuracies (detailed per page below: wrong "No IP rating" for X9 Pro, unverified TBW in X9 Pro copy, thin T7 copy, unverified "Dynamic Thermal Guard" / "Rubber exterior collects lint" claims). To avoid any D1 write without owner approval, the rebuild renders page-specific `overview`, `pros`, and `cons` from `moneyContent.ts` for these three pages; D1 rows remain untouched until/unless the owner approves the D1 corrections in §5.

**Unchanged:** title tags (kept stable for the measurement window — see per-page note), product JSON-LD (no Offer availability/price), Breadcrumb JSON-LD, buy CTAs (`Check Price on Amazon →`), affiliate `href/rel/target/tag/linkCode/data-affiliate`, disclosure text, noindex/indexable status, sitemap, sidebar Quick Specs (with one flagged issue: D1 write speed for X9 Pro 1TB = 950 vs manufacturer 1,050/975 — see §5).

**Wait — sidebar Quick Specs:** the sidebar renders `product.read_speed_mbps` / `product.write_speed_mbps` from D1. On ext `crucial-x9-pro-1tb` this currently displays **950 MB/s write**, which contradicts the verified table (1,050 listed / 975 sustained). Proposed resolution (owner decision D4): (a) approve a one-row D1 correction to `write_speed_mbps = 1050` (matches Crucial's listing) at implementation, or (b) have the template suppress the sidebar write bar for money-content pages whose `writeOverride` is set. Recommendation: (a) if owner approves the D1 correction; otherwise (b) — never let 950 stand next to the verified table. The other two rows' sidebar speeds (1,050/1,000) match manufacturer ratings.

---

## 2. PAGE 1 — externalssds.com/products/samsung-t7-shield-4tb

- Live data (29d BWMT, 2026-11-25 → 2026-12-23 window; data through 2026-12-18): **0 clicks / 71 impressions, avg pos 7.2** (highest-impression ext product page).
- Recorded queries for this page family (29d BWMT): `samsung t7 shield 4tb` (0c/9i, pos 8.6); `t7 shield 4tb` (0c/4i, pos 9.0); `samsung t7 shield` (0c/4i, pos 8.5); `samsung t7 shield or crucial x9 pro` (0c/4i, pos 7.0).
- Tenant lens: desktop expansion / PS5 storage / creative work.

### 2.1 Metadata

| Field | Current live | Proposed |
|---|---|---|
| Title | `Samsung T7 Shield 4TB External SSD Specs, Price & Review (2026)` | **Keep unchanged** (stable for measurement window; exact-match to recorded queries) |
| H1 | `Samsung T7 Shield 4TB External SSD — IP65 Rugged, Specs & Review (2026)` | **Keep unchanged** |
| Meta description | `Samsung T7 Shield 4TB external SSD review (2026): 1,050 MB/s reads, IP65-rated dust/water resistance, 3-meter drop protection, AES 256-bit hardware encryption, full specifications, and where to buy.` | `Samsung T7 Shield 4TB external SSD (MU-PE4T0S): USB 3.2 Gen 2, up to 1,050/1,000 MB/s, IP65, 3 m drop rating, AES 256-bit hardware encryption, 3-year limited warranty, and reviewer-measured speed context.` |

### 2.2 Byline block

> By Mario Savina, Editor · Last updated: [deploy date — week of 2026-12-28] · [How we evaluate drives](/editorial-methodology)

### 2.3 Overview (replaces current D1 description)

> The Samsung T7 Shield 4TB (MU-PE4T0S) is a USB 3.2 Gen 2 portable SSD built for work that leaves the desk. Samsung rates it at up to 1,050 MB/s sequential reads and 1,000 MB/s sequential writes, wraps it in a rubberized enclosure rated IP65 against dust and water jets with a 3-meter drop rating, and backs it with a three-year limited warranty. The 4TB capacity makes it a credible desktop-expansion, project-archive, and creative-work drive, and a large extended-storage drive for PS5 titles — though, as with every external USB drive on PS5, PS5 games can be stored on it but must be moved to internal storage to play, while supported PS4 titles can run from the drive. Samsung does not publish a TBW endurance rating in the T7 Shield datasheet; treat any specific TBW figure you see elsewhere as unverified.

### 2.4 Verified Specifications (with sources)

| Spec | Verified value | Source |
|---|---|---|
| Model | MU-PE4T0S (datasheet lists MU-PE4T0S/WW, /AM, /EU) | Samsung T7 Shield datasheet Rev 2.0 |
| Capacity | 4TB (family: 1TB / 2TB / 4TB) | Samsung T7 Shield datasheet Rev 2.0 |
| Interface | USB 3.2 Gen 2 (10 Gbps) | Samsung T7 Shield datasheet Rev 2.0 |
| Sequential read | Up to 1,050 MB/s | Samsung T7 Shield datasheet Rev 2.0 |
| Sequential write | Up to 1,000 MB/s | Samsung T7 Shield datasheet Rev 2.0 |
| Dimensions | 59 × 88 × 13 mm | Samsung T7 Shield datasheet Rev 2.0 |
| Weight | 98 g | Samsung T7 Shield datasheet Rev 2.0 |
| Dust / water | IP65 — dust-tight; protected against water jets (not submersible) | Samsung T7 Shield datasheet Rev 2.0; PCWorld (Jan 31, 2023) notes IP65 does not cover immersion |
| Drop rating | Up to 3 m | Samsung T7 Shield datasheet Rev 2.0 |
| Encryption | AES 256-bit hardware encryption | Samsung T7 Shield datasheet Rev 2.0 |
| Software | Samsung Portable SSD 1.0, Samsung Magician | Samsung T7 Shield datasheet Rev 2.0 |
| Warranty | 3-year limited warranty | Samsung T7 Shield datasheet Rev 2.0 |
| In the box | T7 Shield drive; USB Type-C to C cable; USB Type-C to A cable; Quick User Manual & Warranty Statement | Samsung T7 Shield datasheet Rev 2.0 |
| TBW endurance | **Not published by Samsung** in the T7 Shield datasheet (checked 2026-12-24) | Samsung T7 Shield datasheet Rev 2.0 |
| Capacity convention | Samsung defines 1 TB as 1,000,000,000,000 bytes (T7 datasheet); the OS-reported capacity is lower after binary conversion and file-system overhead | Samsung T7 datasheet Rev 2.0 |

Footnote under table: *Specifications verified against Samsung's T7 Shield datasheet Rev 2.0 on 2026-12-24. Where Samsung does not publish a figure, we say so rather than filling it in from third-party databases.*

### 2.5 Performance and Real-World Limits

> **What the 10 Gbps interface can actually carry.** The T7 Shield's USB 3.2 Gen 2 link has a theoretical signaling ceiling of roughly 1,250 MB/s after accounting for 8b/10b encoding overhead, and current controllers and NAND leave real sequential transfers a little below that. A 1,050 MB/s read rating therefore sits at the practical ceiling for this class — you are not leaving an obvious amount of interface performance unused. Host ports matter just as much as the drive: on a USB 3.2 Gen 1 / USB 3.0 port (5 Gbps), expect roughly half the link rate or less; on USB 2.0, the drive will crawl. The USB-C connector shape tells you nothing about speed; check the port specification, and use the supplied cables.
>
> **Independent measurements (third-party — not our testing).** PCWorld's Jon L. Jacobi (Jan 31, 2023) tested the 4TB T7 Shield and described it as the fastest 10 Gbps SSD the outlet had tested at that point, finishing behind only 20 Gbps drives overall; it was the fastest 10 Gbps external SSD in PCWorld's 450 GB sustained write test, second overall only to the WD Black P50 (a 20 Gbps drive). PCWorld also noted a minor anomaly in CrystalDiskMark 8 4K random-write results. TweakTown's Jon Coulter (Jan 31, 2023, 96% rating) reported Samsung's claim that the T7 Shield sustains more than 900 MB/s sequential write across its full capacity at 25°C ambient, and noted it as the first USB 3.2 Gen 2 portable SSD validated for the Blackmagic URSA Mini Pro 12K. A Tencent News quick test of the 4TB model (Mar 7, 2023) recorded CrystalDiskMark 8.0.4 results of 1,074.08 MB/s read and 1,031.29 MB/s write; in an HD Tune Pro 250 GB write run it held around 1 GB/s initially, dipped after roughly 100 GB, and stayed near 900 MB/s; a 63 GB game folder copied in 1 minute 37 seconds (about 630 MB/s average).
>
> **The sustained-write caveat.** Like other consumer portables, the T7 Shield uses a dynamic SLC cache: short bursts can approach the rated figures, while long continuous writes can settle to a different rate depending on capacity, free space, host, cable, and workload. Samsung publishes no TBW figure for this drive, so any endurance projection you see based on a specific TBW number is built on unverified data. What Samsung does document is the three-year limited warranty; keep backups regardless of warranty length.

### 2.6 Capacity Guidance (no live-price claims)

> **Why 4TB.** The 4TB T7 Shield is for people who already fill a 2TB drive: long-form video projects and proxies, RAW photo archives, a large extended game library, or multi-machine backups that need to travel. If your current portable drive sits below roughly 80% full and your archive lives on a desktop or NAS, the 1TB or 2TB T7 Shield variants cover the same workload for less outlay; if you routinely move 100 GB or more in a single job, the 4TB tier avoids juggling two drives. Samsung sells the T7 Shield in 1TB, 2TB, and 4TB capacities with the same interface and durability ratings — the capacity decision is about your working set, not a performance step-up. Check the current retailer price with the button on this page; we do not publish static prices because they change too often to keep accurate.
>
> **Capacity math.** Samsung rates the 4TB model in decimal bytes (4,000,000,000,000 bytes on the same convention as its 1 TB = 1,000,000,000,000 bytes datasheet note). After binary conversion and file-system overhead, Windows typically reports roughly 3.6 TB, and the exact figure varies by file system and OS. Plan backups against that real number, not the label.

### 2.7 Use-Case Verdicts (externalssds.com lens)

**Desktop expansion.** Strong pick if your PC or dock exposes a 10 Gbps USB-C or USB-A port — at 4TB it can hold a working project archive and still leave room to grow, and the dual-cable bundle covers older USB-A-only desktops. If you need more than 1,050 MB/s on large sequential copies and your motherboard supports USB 3.2 Gen 2x2 (20 Gbps), look at the Crucial X10 Pro 2TB instead; the T7 Shield cannot exceed its own Gen 2 ceiling.

**PS5 storage.** The 4TB T7 Shield works on PS5 as extended USB storage: PS5 games can be installed or moved onto it and moved back to internal storage to play, and supported PS4 titles can run directly from the drive. It does **not** let you play PS5 games straight from the external drive — no USB external drive does. The 4TB size suits a large library of installed-but-not-currently-played PS5 titles; keep in mind the PS5 reserves space on the drive, so effective capacity is lower than the formatted figure.

**Creative work.** The 4TB capacity plus IP65 shell and 3-meter drop rating make this the most field-tolerant Gen 2 choice in our catalog, and PCWorld's 450 GB write result and TweakTown's sustained-write note are good evidence that it holds up in long transfers better than typical budget Gen 2 drives. If you work directly off the drive with large timelines, connect it to a 10 Gbps port with the supplied cable; if you need faster than the 1,050 MB/s class, step up to a USB 3.2 Gen 2x2 or USB4 drive.

**Who should skip the T7 Shield 4TB**
- You need submersion protection (IP65 covers dust and water jets, not pools or baths).
- You need more than 1,050 MB/s and own a 20 Gbps or USB4 host.
- You want the longest warranty: Samsung offers 3 years here, while the Crucial X9 Pro carries 5 years.
- The drive never leaves a desk: the rugged shell adds size (13 mm thick, 98 g) you may not need; the plain T7 is slimmer.

### 2.8 Questions Real Searchers Asked (FAQs — visible + FAQPage JSON-LD)

1. **Is the Samsung T7 Shield 4TB fast enough for large video files?**
   *Basis: recorded query `samsung t7 shield 4tb` (0c/9i/29d).*
   Samsung rates the T7 Shield 4TB at up to 1,050 MB/s sequential read and 1,000 MB/s write over USB 3.2 Gen 2 (10 Gbps). Independent testing supports its standing in that class: PCWorld (Jan 31, 2023) measured it as the fastest 10 Gbps external SSD in its 450 GB sustained-write test, behind only a 20 Gbps drive overall, and TweakTown (Jan 31, 2023) reported Samsung's claim that it keeps more than 900 MB/s sequential write across its full capacity at 25°C ambient. A Tencent News test of the 4TB model (Mar 7, 2023) recorded 1,074 MB/s read and 1,031 MB/s write in CrystalDiskMark 8.0.4 and around 900 MB/s through most of a 250 GB continuous write. Those are third-party results on their own systems; your transfer speed depends on the host port (a 5 Gbps USB 3.0 port halves the ceiling), cable, file sizes, and free space. If you routinely need more than the 1,050 MB/s class, no Gen 2 drive — including this one — will get you there.

2. **How much of the 4TB T7 Shield capacity is actually usable?**
   *Basis: recorded query `t7 shield 4tb` (0c/4i/29d).*
   Samsung rates the drive in decimal bytes (the T7 datasheet defines 1 TB as 1,000,000,000,000 bytes). After Windows/macOS binary conversion and file-system overhead, the 4TB model typically shows up as roughly 3.6 TB — the same reason every "4TB" drive shows less than 4 TB in your OS. The exact figure varies slightly with the file system and operating system. Samsung also includes a Quick User Manual and Warranty Statement in the box along with USB-C to C and USB-C to A cables.

3. **What does the T7 Shield's IP65 rating actually protect against?**
   *Basis: recorded query `samsung t7 shield` (0c/4i/29d).*
   IP65 means dust-tight (the 6) and protected against water jets from any direction (the 5). It is designed for rain, splashes, dusty bags, and job-site conditions — it is **not** rated for submersion in water, and PCWorld's review specifically notes that IP65 does not cover immersion. Samsung also rates the drive for drops up to 3 meters. The rubberized enclosure adds size and weight (59 × 88 × 13 mm, 98 g) compared with the plain T7, which is the trade for that protection.

4. **Samsung T7 Shield or Crucial X9 Pro — which should I buy?**
   *Basis: recorded query `samsung t7 shield or crucial x9 pro` (0c/4i/29d).*
   They are both USB 3.2 Gen 2 drives rated at up to 1,050 MB/s reads, and neither manufacturer publishes a TBW rating for them, so the decision is about protection, capacity, and coverage rather than headline speed. The T7 Shield 4TB wins on capacity and environment: IP65 dust/water-jet protection, a 3-meter drop rating, both USB-C to C and USB-C to A cables in the box, and 4TB on one drive — but it carries a 3-year limited warranty and measures 59 × 88 × 13 mm (98 g). The Crucial X9 Pro 1TB (see our [Crucial X9 Pro 1TB page](/products/crucial-x9-pro-1tb)) is smaller (65 × 50 mm) with an anodized aluminum body, carries a 5-year limited warranty, and is rated IP55 with a 2 m drop rating — but its cable bundle is USB-C to C only (a USB-A adapter is sold separately). Outdoors and in bags: Shield. Compact, long warranty, mostly indoor: X9 Pro. For the 2TB versions head-to-head, see [Crucial X9 Pro 2TB vs Samsung T7 Shield 2TB](/compare/crucial-x9-pro-2tb-vs-samsung-t7-shield-2tb).

5. **Can I play PS5 games directly from the T7 Shield 4TB?**
   *Basis: platform-use question — not a recorded query for this page; included because the current generic page made an incorrect claim and owners ask it. Owner may cut.*
   No — PS5 titles cannot be played from an external USB drive. The T7 Shield works as extended storage on PS5: you can store PS5 games on it and move them to internal storage to play; supported PS4 games can run from the drive. This limit applies to every external drive, not just the T7 Shield.

6. **Does the Samsung T7 Shield 4TB have a TBW rating?**
   *Basis: factual gap in manufacturer documentation (not a recorded query); included to replace the unverified figures currently rendered on this page. Owner may cut.*
   No. Samsung's T7 Shield datasheet Rev 2.0 does not publish a terabytes-written (TBW) rating for any capacity, and the 1,200 TBW figure that appears in some catalogs is not sourced from Samsung. What Samsung does document is a 3-year limited warranty. Keep backups regardless of any drive's endurance claims.

### 2.9 Internal links to include

- `/products/crucial-x9-pro-1tb` (batch sibling)
- `/products/crucial-x10-pro-2tb` (20 Gbps alternative)
- `/compare/crucial-x9-pro-2tb-vs-samsung-t7-shield-2tb` (approved keeper comparison)
- `/products/samsung-t7-shield-2tb`, `/products/samsung-t7-2tb`, `/products/samsung-t9-2tb`
- `/compare`
- `/editorial-methodology` (via byline)

---

## 3. PAGE 2 — externalssds.com/products/crucial-x9-pro-1tb

- Live data (29d BWMT, 2026-11-25 → 2026-12-23; data through 2026-12-18): **3 clicks / 44 impressions, avg pos 6.0** (#1 ext product page by Bing clicks; also has 1 beacon click in the 30d measurement window).
- Recorded queries for this page family (29d BWMT): `crucial x9 pro 1tb` (1c/10i, pos 5.5); `ssd crucial x9 pro 1tb` (0c/8i, pos 8.3); `site.crucial.com x9 x9 pro 1tb ct1000` (0c/7i, pos 4.9); `crucial x9 pro (1 to ou 2 to) :` (2c/3i, pos 3.0); `crucial x9 pro 2tb` (0c/7i, pos 7.3, sibling page); `samsung t7 shield or crucial x9 pro` (0c/4i, pos 7.0).
- Tenant lens: desktop expansion / PS5 storage / creative work.

### 3.1 Metadata

| Field | Current live | Proposed |
|---|---|---|
| Title | `Crucial X9 Pro 1TB External SSD Review (2026) — 1,050 MB/s Reads \| External SSDs` | **Keep unchanged** (accurate; stable for measurement window) |
| H1 | `Crucial X9 Pro 1TB External SSD` | `Crucial X9 Pro 1TB External SSD — Specs, Speed & Review (2026)` |
| Meta description | `Crucial X9 Pro 1TB external SSD review (2026): 1,050 MB/s reads, 950 MB/s writes, USB 3.2 Gen 2 interface, real-world benchmarks, full specs, and where to buy.` | `Crucial X9 Pro 1TB external SSD (CT1000X9PROSSD9): rated up to 1,050 MB/s over USB 3.2 Gen 2, IP55 dust/water resistance, 2 m drop rating, 5-year limited warranty, and reviewer-measured transfer results.` |

**Why the meta description must change:** the current one states "950 MB/s writes" (not a Crucial-published figure; official listing says up to 1,050 MB/s, flyer says up to 975 MB/s sustained) and "real-world benchmarks" (implies first-party testing we do not do).

### 3.2 Byline block

> By Mario Savina, Editor · Last updated: [deploy date — week of 2026-12-28] · [How we evaluate drives](/editorial-methodology)

### 3.3 Overview (replaces current D1 description)

> The Crucial X9 Pro 1TB (CT1000X9PROSSD9) is a USB 3.2 Gen 2 portable SSD for people who want a compact metal-bodied drive with a longer warranty than the usual three-year term. Crucial rates it at up to 1,050 MB/s sequential reads and 1,050 MB/s sequential writes, and its product flyer describes sustained performance of up to 1,050 MB/s reads and 975 MB/s writes across the drive's capacity. The 65 × 50 mm anodized aluminum body has a rubberized soft-touch base, a lanyard hole, IP55 dust and water-spray resistance, a 2-meter (7.5 ft) drop rating, 256-bit AES hardware encryption, and a five-year limited warranty. Like the Samsung T7 family, Crucial does not publish a TBW endurance figure for the X9 Pro — treat any specific TBW number you see elsewhere as unverified. The cable in the box is USB-C to USB-C; a USB-C to USB-A adapter is sold separately.

### 3.4 Verified Specifications (with sources)

| Spec | Verified value | Source |
|---|---|---|
| Model | CT1000X9PROSSD9 | Crucial EU X9 Pro 1TB product page |
| Capacity | 1TB (X9 Pro family spans 1TB to 4TB) | Crucial EU product page / Crucial portable SSD catalog |
| Interface | USB 3.2 Gen 2 (10 Gbps) | Crucial EU product page |
| Sequential read | Up to 1,050 MB/s | Crucial EU product page; X9 Pro flyer |
| Sequential write | Up to 1,050 MB/s (Crucial product listing); flyer cites sustained up to 975 MB/s writes across capacity | Crucial EU product page; X9 Pro flyer |
| Dimensions | 65 × 50 mm, with lanyard hole | Crucial EU product page |
| Materials | Anodized aluminum with rubberized soft-touch base | Crucial EU product page |
| Dust / water | IP55 — dust-protected; protected against water spray/jets (not submersible) | Crucial EU product page |
| Drop rating | Up to 7.5 ft / 2 m | Crucial EU product page; PCMag X9 Pro review |
| Encryption | 256-bit AES hardware-based encryption; works with BitLocker To Go and FileVault | Crucial EU article on external SSD encryption; PCMag X9 Pro review |
| Compatibility | Windows, Mac, Android, iPad, Linux | Crucial EU product page |
| In the box | X9 Pro drive; USB-C to USB-C cable (USB-C to USB-A adapter sold separately) | Crucial EU product page |
| Warranty | 5-year limited warranty | Crucial EU product page; X9 Pro flyer |
| TBW endurance | **Not published by Crucial** (checked 2026-12-24; flyer footnote references a datasheet but no TBW value was found) | Crucial EU product page; X9 Pro flyer |
| Capacity convention | 1 TB = decimal 1,000 GB; the OS-reported capacity is lower after binary conversion and file-system overhead | Standard capacity convention (Crucial listing) |

Footnote under table: *Specifications verified against Crucial's X9 Pro product page and product flyer on 2026-12-24. We do not list manufacturer-unpublished endurance figures; where a source lists no value, the table says so.*

### 3.5 Performance and Real-World Limits

> **What the 10 Gbps interface can actually carry.** USB 3.2 Gen 2 has a roughly 1,250 MB/s theoretical ceiling after encoding overhead, and practical sequential transfers for current controllers and NAND sit a little under that — a 1,050 MB/s read rating is essentially at the class ceiling. USB 3.2 Gen 2x2 (20 Gbps) drives such as Crucial's own X10 Pro and USB4/Thunderbolt drives require a matching host port and are the only way to exceed this class; on a standard 10 Gbps port they negotiate down to this same ceiling. On older USB 3.2 Gen 1 / USB 3.0 ports (5 Gbps), expect roughly half the link rate or less; the USB-C connector shape alone says nothing about speed.
>
> **Independent measurements (third-party — not our testing).** ssd-tester.com's 1TB test recorded CrystalDiskMark sequential results of 1,088.42 MB/s read and 935.39 MB/s write (SEQ1M Q8T1), with 960.44/838.86 MB/s at Q1T1, and averaged 1,042 MB/s read and 981 MB/s write over a 300 GB sustained test. PCWorld's X9 Pro review found its CrystalDiskMark and AS SSD synthetic scores merely average for the 10 Gbps class, but the drive led its 10 Gbps competitors in PCWorld's real-world 48 GB and 450 GB transfer tests, finishing behind only the 20 Gbps X10 Pro. PCMag's X9 Pro review placed synthetic throughput within the typical Gen 2 range and rated PCMark 10 Storage above average for Gen 2 drives. These are outlet results on their own hardware; your speeds depend on host port, cable, file mix, and free space.
>
> **The sustained-write caveat.** Like other consumer portables, the X9 Pro uses a dynamic SLC cache: burst transfers can approach the rated figures, while long continuous writes may settle lower depending on capacity, free space, host, and workload. Crucial does not publish a TBW figure for the X9 Pro, so any endurance projection based on a specific TBW number is unverified. Crucial's documented coverage is the five-year limited warranty — the longest standard warranty among the drives we cover in this class.

### 3.6 Capacity Guidance (no live-price claims)

> **Is 1TB enough?** The 1TB X9 Pro is a working-set drive: it comfortably holds a current video project with proxies, a season of RAW photo shoots, or a travel backup of a laptop. After decimal-to-binary conversion and file-system overhead, Windows reports roughly 931 GB, so size your plan against that real number. If you keep a full multi-year media archive, a Steam library, or console games on one portable drive, the 2TB X9 Pro is the better fit (see our [Crucial X9 Pro 2TB page](/products/crucial-x9-pro-2tb)); the 1TB and 2TB share the same interface, warranty, encryption, and durability ratings, so the choice is capacity and outlay, not performance. Crucial sells the X9 Pro from 1TB to 4TB; check current retailer prices with the button on this page — we do not publish static prices because they change too often to keep accurate.

### 3.7 Use-Case Verdicts (externalssds.com lens)

**Desktop expansion.** A compact, desk-friendly pick: 65 × 50 mm anodized aluminum with a rubberized base that will not slide around, hardware encryption for sensitive files, and a five-year limited warranty. Its 1TB capacity suits a working folder or travel backup, not a permanent archive. If you own a 20 Gbps (USB 3.2 Gen 2x2) port and move very large files, the Crucial X10 Pro 2TB from our catalog is the faster step-up; for a rugged 4TB alternative, see the Samsung T7 Shield 4TB.

**PS5 storage.** The X9 Pro 1TB works on PS5 as extended USB storage: PS5 games can be stored on it and moved to internal storage to play, while supported PS4 games can run from the drive. PS5 titles cannot be played directly from the external drive. At 1TB, the usable capacity after formatting and the PS5's reserved space is modest for a modern game library — if the drive is mainly for console games, the 2TB X9 Pro or a 4TB drive is a more sensible size.

**Creative work.** PCWorld's result is the relevant evidence here: the X9 Pro trailed rivals in some synthetic tests but led its 10 Gbps peers in real-world 48 GB and 450 GB transfers. That makes the 1TB model a sound project-transfer and shuttle drive for photo and video work, with the five-year warranty and hardware encryption adding coverage that most Gen 2 drives do not match. If your jobs regularly exceed 1TB or you edit directly from the drive all day, step up to the 2TB capacity and connect to a 10 Gbps port with the supplied USB-C cable.

**Who should skip the Crucial X9 Pro 1TB**
- You need dust/water-jet-rated ruggedness and maximum drop protection: the Samsung T7 Shield 4TB is IP65 with a 3-meter drop rating.
- You need more than 1TB on one drive for a game library or media archive.
- You need a USB-C to USB-A adapter in the box (sold separately).
- Your host is 20 Gbps/USB4 and you actually transfer files large enough to benefit.

### 3.8 Questions Real Searchers Asked (FAQs — visible + FAQPage JSON-LD)

1. **How fast is the Crucial X9 Pro 1TB in real-world transfers?**
   *Basis: recorded queries `crucial x9 pro 1tb` (1c/10i/29d) and `ssd crucial x9 pro 1tb` (0c/8i/29d).*
   Crucial rates the X9 Pro 1TB at up to 1,050 MB/s read and up to 1,050 MB/s write over USB 3.2 Gen 2; its product flyer describes sustained performance of up to 1,050 MB/s reads and 975 MB/s writes across the drive's capacity. Independent results: ssd-tester.com recorded 1,088.42 MB/s read and 935.39 MB/s write in CrystalDiskMark (SEQ1M Q8T1) and averaged 1,042 MB/s read and 981 MB/s write over a 300 GB run; PCWorld found its synthetic scores average for the 10 Gbps class but ranked it first among 10 Gbps drives in its real-world 48 GB and 450 GB transfer tests, behind only the 20 Gbps Crucial X10 Pro. Your own numbers depend on host port (5 Gbps ports cap much lower), cable, file sizes, and free space.

2. **What is the Crucial X9 Pro model CT1000X9PROSSD9?**
   *Basis: recorded query `site.crucial.com x9 x9 pro 1tb ct1000` (0c/7i/29d).*
   CT1000X9PROSSD9 is Crucial's part number for the 1TB X9 Pro — the exact drive covered on this page: USB 3.2 Gen 2, 65 × 50 mm anodized aluminum body with a rubberized soft-touch base, IP55 dust and water-spray resistance, 2 m (7.5 ft) drop rating, 256-bit AES hardware encryption, and a five-year limited warranty. Crucial sells other capacities under matching CT…X9PROSSD9 part numbers.

3. **Should I buy the Crucial X9 Pro 1TB or the 2TB version?**
   *Basis: recorded query `crucial x9 pro (1 to ou 2 to)` (2c/3i/29d).*
   Both capacities share the same USB 3.2 Gen 2 interface, IP55 rating, 2 m drop rating, hardware encryption, and five-year warranty, and Crucial does not publish different TBW ratings for them — so the decision is capacity against outlay. A 1TB drive shows as roughly 931 GB in Windows after formatting; if your archive, game library, or video projects already fill most of that, the 2TB X9 Pro doubles the room — compare current retailer prices for both capacities before deciding. Our [Crucial X9 Pro 2TB page](/products/crucial-x9-pro-2tb) covers the larger capacity.

4. **Crucial X9 Pro 1TB vs Samsung T7 Shield — which should I buy?**
   *Basis: recorded query `samsung t7 shield or crucial x9 pro` (0c/4i/29d).*
   Both are USB 3.2 Gen 2 drives rated at up to 1,050 MB/s reads, and neither Crucial nor Samsung publishes a TBW rating for these models. The X9 Pro 1TB is the more compact drive (65 × 50 mm) with anodized aluminum construction, 256-bit AES hardware encryption, IP55 dust/water-spray resistance, a 2 m drop rating, and a five-year limited warranty, but its box has a USB-C to C cable only. The Samsung T7 Shield (see our [Samsung T7 Shield 4TB page](/products/samsung-t7-shield-4tb)) is larger (59 × 88 × 13 mm, 98 g) with IP65 dust/water-jet protection, a 3 m drop rating, a three-year limited warranty, and both USB-C to C and USB-C to A cables — and the Shield is the one to get in 4TB. Indoor desk and travel-bag service with a five-year warranty: X9 Pro. Rain, dust, and job-site duty: T7 Shield. For the 2TB versions, see [Crucial X9 Pro 2TB vs Samsung T7 Shield 2TB](/compare/crucial-x9-pro-2tb-vs-samsung-t7-shield-2tb).

5. **Is the Crucial X9 Pro 1TB waterproof and shock-resistant?**
   *Basis: durability question tied to the page family; not a recorded query. Owner may cut.*
   Crucial rates the X9 Pro IP55 (dust-protected and resistant to low-pressure water sprays — not submersible) and drop-proof to 7.5 ft / 2 m. It is designed for weather and knocks on shoots and commutes, not for immersion or high-pressure washing.

6. **Does the Crucial X9 Pro 1TB have a TBW endurance rating?**
   *Basis: factual gap in manufacturer documentation (not a recorded query); replaces unverified figures previously rendered on this page. Owner may cut.*
   No. Crucial does not publish a TBW figure for the X9 Pro on its product page or flyer, and the different TBW numbers you will find in catalogs (600, 440, etc.) are not manufacturer-published. The documented coverage is Crucial's five-year limited warranty. Back up important data regardless of the drive you choose.

### 3.9 Internal links to include

- `/products/crucial-x9-pro-2tb`
- `/products/samsung-t7-shield-4tb` (batch sibling)
- `/compare/crucial-x9-pro-2tb-vs-samsung-t7-shield-2tb` (approved keeper comparison)
- `/products/crucial-x10-pro-2tb` (USB 3.2 Gen 2x2 alternative)
- `/products/samsung-t9-2tb`
- `/compare`
- `/editorial-methodology` (via byline)

---

## 4. PAGE 3 — portablessds.com/products/samsung-t7-portable

- Live data (29d BWMT, 2026-11-25 → 2026-12-23; data through 2026-12-18): **1 click / 94 impressions, avg pos 7.2** (#1 port product page by impressions + click).
- Recorded queries for this page family (29d BWMT): `samsung t7 portable ssd 1tb` (0c/8i, pos 7.8); `samsung 1tb ssd t7` (0c/4i, pos 9.0); `samsung t7 portable ssd comparison` (0c/25i, pos 4.0 — lands on /compare, used as FAQ basis for the T7 vs T7 Shield question).
- Tenant lens: travel / laptop / phone / everyday carry.

### 4.1 Metadata

| Field | Current live | Proposed |
|---|---|---|
| Title | `Samsung T7 Portable 1TB SSD Specs, Price & Review (2026)` | **Keep unchanged** (matches recorded query tokens; stable for measurement window) |
| H1 | `Samsung T7 Portable 1TB SSD — Specs, Speed, Price & Review (2026)` | **Keep unchanged** |
| Meta description | `Samsung T7 Portable 1TB portable SSD review (2026): 1,050 MB/s reads over USB 3.2 Gen 2, AES 256-bit hardware encryption, 580 TBW endurance, 3-year warranty, and where to buy.` | `Samsung T7 Portable SSD 1TB (MU-PC1T0K): USB 3.2 Gen 2, rated up to 1,050/1,000 MB/s, 85 × 57 × 8 mm slim body, AES 256-bit hardware encryption, 3-year limited warranty, and reviewer-measured speed context.` |

**Why the meta description must change:** it publishes **"580 TBW endurance"**, which is not in Samsung's T7 datasheet (unverified D1 value).

### 4.2 Byline block

> By Mario Savina, Editor · Last updated: [deploy date — week of 2026-12-28] · [How we evaluate drives](/editorial-methodology)

### 4.3 Overview (replaces current D1 description)

> The Samsung T7 Portable SSD 1TB (MU-PC1T0K) is the thin, pocket-first member of Samsung's T7 family: 85 × 57 × 8 mm and 58 g according to Samsung's UK 1TB listing (Samsung's Rev 2.0 T7 datasheet lists 72 g and notes that weight varies by capacity), USB 3.2 Gen 2 with rated sequential speeds up to 1,050 MB/s read and 1,000 MB/s write, AES 256-bit hardware encryption, and a three-year limited warranty. Unlike the T7 Shield, the T7 carries no IP dust or water rating; Samsung rates it for drops of up to 2 meters. It is built for laptops, travel, and everyday carry rather than job-site abuse, and it ships with both USB-C to C and USB-C to A cables. Samsung does not publish a TBW endurance figure for the T7 in its datasheet, so treat any specific TBW number you see elsewhere as unverified. The same external-drive rules apply here as everywhere: on PS5 it works as extended storage, PS5 games must be moved to internal storage to play, and supported PS4 titles can run from the drive.

### 4.4 Verified Specifications (with sources)

| Spec | Verified value | Source |
|---|---|---|
| Model | MU-PC1T0K (T7 datasheet lists MU-PC1T0H/K/T and region variants) | Samsung T7 datasheet Rev 2.0 |
| Capacity | 1TB (family: 1TB / 2TB / 4TB) | Samsung T7 datasheet Rev 2.0 |
| Interface | USB 3.2 Gen 2 (10 Gbps) | Samsung T7 datasheet Rev 2.0 |
| Sequential read | Up to 1,050 MB/s | Samsung T7 datasheet Rev 2.0 |
| Sequential write | Up to 1,000 MB/s | Samsung T7 datasheet Rev 2.0 |
| Dimensions | 85 × 57 × 8 mm | Samsung T7 datasheet Rev 2.0 |
| Weight | 58 g per Samsung UK 1TB listing and T7 user manual; T7 datasheet Rev 2.0 lists 72 g and notes weight varies by capacity | Samsung UK T7 1TB page; Samsung T7 user manual; Samsung T7 datasheet Rev 2.0 |
| Dust / water | No IP rating published by Samsung | Samsung T7 datasheet Rev 2.0 |
| Drop rating | Up to 2 m | Samsung T7 datasheet Rev 2.0 |
| Encryption | AES 256-bit hardware encryption | Samsung T7 datasheet Rev 2.0 |
| Software | Samsung Portable SSD 1.0, Samsung Magician | Samsung T7 datasheet Rev 2.0 |
| Warranty | 3-year limited warranty | Samsung T7 datasheet Rev 2.0 |
| In the box | T7 drive; USB Type-C to A cable; USB Type-C to C cable; Quick User Manual & Warranty Statement | Samsung T7 datasheet Rev 2.0 |
| TBW endurance | **Not published by Samsung** in the T7 datasheet (checked 2026-12-24) | Samsung T7 datasheet Rev 2.0 |
| Rated capacity | 1TB = 1,000,000,000,000 bytes (decimal); OS-reported capacity is lower after binary conversion and file-system overhead | Samsung T7 datasheet Rev 2.0 |

Footnote under table: *Specifications verified against Samsung's T7 datasheet Rev 2.0, T7 user manual, and Samsung UK 1TB listing on 2026-12-24. Samsung's own documentation lists two weights (58 g and 72 g) depending on document and capacity; we show both rather than pick one silently.*

### 4.5 Performance and Real-World Limits

> **What the 10 Gbps interface can actually carry — and what your laptop gives you.** The T7's USB 3.2 Gen 2 interface has a roughly 1,250 MB/s theoretical ceiling after encoding overhead, and a 1,050 MB/s read rating sits at the practical top of this class. In travel use the host is usually the bottleneck: many thin laptops pair USB-C with 5 Gbps or USB 2.0 links, older laptops use USB-A 5 Gbps ports, and phones/tablets often negotiate far less — so check your device's port spec before expecting Gen 2 numbers. That is one reason the T7's USB-C to A cable in the box is genuinely useful on the road. USB 3.2 Gen 2x2 (20 Gbps) and USB4/Thunderbolt drives only exceed this class on matching host ports.
>
> **Independent measurements (third-party — not our testing).** PCMag's review of the Samsung Portable SSD T7 recorded CrystalDiskMark 6.0 scores of 958 MB/s read and 921 MB/s write and noted the drive never became uncomfortably warm during a 300 GB transfer. TechRadar's Samsung T7 review reported CrystalDiskMark results of 1,079 MB/s read and 994 MB/s write, with ATTO sequential results of 1,000 MB/s read and 904 MB/s write. Tom's Hardware's T7 review found the DRAMless design trails DRAM-equipped rivals in random and transfer-heavy tests, while remaining a solid mainstream portable SSD for its role. These are outlet results on their own test hardware, and the tested capacity may differ from the 1TB SKU here; your transfer speeds depend on host port, cable, workload, and free space.
>
> **The sustained-write caveat.** As with other consumer portables, the T7 uses a dynamic SLC cache: burst writes can approach rated figures, and long continuous writes can settle lower depending on capacity, free space, host, and workload. Samsung publishes no TBW rating for this drive; its documented coverage is the 3-year limited warranty.

### 4.6 Capacity Guidance (no live-price claims)

> **Is 1TB right for a travel drive?** Samsung rates the 1TB T7 in decimal bytes (1,000,000,000,000), so Windows typically reports about 931 GB after formatting — plan your phone photo library, laptop backup, and trip media against that real number. For a travel and everyday-carry drive that carries a working set rather than a full archive, 1TB is the comfortable middle: the 500 GB variant fills fast once you shoot video or back up a laptop, while 2TB and 4TB variants exist for people who want the whole media library on one drive. The T7 family shares the same interface and 3-year warranty across capacities, so capacity is the only decision. Check current retailer prices with the button on this page; we do not publish static prices because they change too often to keep accurate.

### 4.7 Use-Case Verdicts (portablessds.com lens)

**Travel.** The T7 is the lightest, thinnest shape in Samsung's current T7 line: 8 mm thick, 85 × 57 mm, 58 g per Samsung's UK 1TB listing, with both USB-C to C and USB-C to A cables in the box — the latter matters in hotels and on older laptops. Samsung rates it for 2-meter drops, but there is no IP rating: if your trips involve beaches, dusty trails, or rain, the [Samsung T7 Shield Portable 2TB](/products/samsung-t7-shield-portable-2tb) is the IP65/3-meter alternative at the cost of a thicker, heavier body.

**Laptop and phone everyday carry.** A 1TB T7 is a sensible laptop sidecar for backups, photo offloads, and moving files between machines, and it works across Windows, macOS, and other devices once formatted appropriately. On phones and tablets, expect the device's USB port — not the drive — to set the speed; a 5 Gbps or USB 2.0 link will be far slower than the T7's rating. Hardware encryption is a useful feature for a drive that rides in a bag.

**Everyday carry / creative sidekick.** For photo and short-video shooters who need a pocket drive for offloads and project hand-offs, the T7's combination of thin body, rated 1,050/1,000 MB/s Gen 2 speeds, and three-year warranty hits the basic brief. If you shoot in weather or need a 4TB archive, look at the T7 Shield or Samsung T9 lines instead; if you need more than the 1,050 MB/s class, the [Crucial X10 Pro Portable 2TB](/products/crucial-x10-pro-portable-2tb) (USB 3.2 Gen 2x2) or [OWC Envoy Pro FX Portable 1TB](/products/owc-envoy-pro-fx-portable-1tb) (USB4) require matching host ports.

**Who should skip the Samsung T7 Portable 1TB**
- You need dust or water resistance: the T7 has no IP rating; the T7 Shield is IP65.
- You expect more than 1,050 MB/s from a USB4/Thunderbolt laptop — this drive's Gen 2 interface caps it.
- You need 2TB or more on one drive today (see the 2TB and 4TB variants) or 500GB for a smaller budget.

### 4.8 Questions Real Searchers Asked (FAQs — visible + FAQPage JSON-LD)

1. **Is the Samsung T7 Portable SSD 1TB good for travel and everyday carry?**
   *Basis: recorded query `samsung t7 portable ssd 1tb` (0c/8i/29d).*
   It is built for exactly that. Samsung lists the 1TB T7 at 85 × 57 × 8 mm and 58 g (Samsung UK 1TB listing; the Rev 2.0 datasheet lists 72 g and notes weight varies by capacity), rated for up to 1,050 MB/s read and 1,000 MB/s write over USB 3.2 Gen 2, with a 2-meter drop rating and both USB-C to C and USB-C to A cables included. There is no IP dust/water rating, so it suits bags, commutes, and hotel rooms rather than rain or dusty trails. Independent reviews put it comfortably in its class: PCMag recorded 958/921 MB/s in CrystalDiskMark 6.0 and noted it stayed cool through a 300 GB transfer; TechRadar recorded 1,079/994 MB/s in CrystalDiskMark and 1,000/904 MB/s in ATTO. Remember that a slow laptop port, not the drive, is often the limiting factor on the road.

2. **How much space do you actually get on the 1TB Samsung T7?**
   *Basis: recorded query `samsung 1tb ssd t7` (0c/4i/29d).*
   Samsung rates the 1TB model at 1,000,000,000,000 bytes (decimal, per its T7 datasheet), so after binary conversion and file-system overhead Windows typically shows about 931 GB. That is normal for every 1TB drive, not a defect. If your photo library and laptop backup already fill that, the 2TB or 4TB T7 variants — or the compact [Samsung T9 Portable 4TB](/products/samsung-t9-portable-4tb) — give you headroom.

3. **Samsung T7 vs T7 Shield — which should I buy?**
   *Basis: recorded query `samsung t7 portable ssd comparison` (0c/25i/29d; lands on /compare).*
   Both use USB 3.2 Gen 2 with the same rated 1,050/1,000 MB/s speeds and three-year limited warranty. The T7 is the slim everyday-carry pick: 8 mm thick, 85 × 57 mm, 58 g (Samsung UK listing), both cable types in the box, 2-meter drop rating, no IP rating. The T7 Shield is the outdoor and bag pick: 13 mm thick, 59 × 88 mm, 98 g, IP65 dust and water-jet protection plus a 3-meter drop rating, again with both cables. Neither has a manufacturer-published TBW rating. Choose the Shield if dust, rain, or rough handling are realistic; choose the T7 if a thinner, lighter drive matters more. Our [Samsung T7 Shield Portable 2TB](/products/samsung-t7-shield-portable-2tb) page covers the Shield, and the [Samsung T7 Portable 500GB variant](/products/samsung-t7-portable-500gb) exists if you want a smaller everyday drive.

4. **Is the Samsung T7 Portable SSD waterproof or drop-proof?**
   *Basis: durability question tied to the page family; not a recorded query. Owner may cut.*
   Samsung rates the T7 for drops up to 2 meters and does not publish an IP rating for it, so treat it as splash- and dust-sensitive: not a beach, boat, or rain drive. The T7 Shield's IP65 rating (dust-tight, water jets — still not submersible) and 3-meter drop rating are the rugged options in the family.

5. **Does the Samsung T7 Portable SSD 1TB have a TBW endurance rating?**
   *Basis: factual gap in manufacturer documentation (not a recorded query); replaces the unverified 580 TBW figure previously in this page's meta description and the unverified 580 TBW value in our catalog. Owner may cut.*
   No. Samsung's T7 datasheet Rev 2.0 does not publish a terabytes-written (TBW) rating for the T7 family. Any specific TBW number you see on retail listings or comparison sites is not manufacturer-sourced. Samsung's documented coverage is the three-year limited warranty; keep backups regardless of any endurance claim.

6. **Can I use the Samsung T7 on a PS5 or phone?**
   *Basis: platform-use question tied to the page family; not a recorded query. Owner may cut.*
   On a PS5 it works as extended USB storage: PS5 games can be stored on it and moved to internal storage to play, supported PS4 games can run directly from the drive, and PS5 titles cannot be played from it. On Android phones and tablets, a USB-C connection works for file transfer when the device supports USB mass storage, but many phone ports are USB 2.0 or 5 Gbps and will be much slower than the drive's rating.

### 4.9 Internal links to include

- `/products/samsung-t7-shield-portable-2tb` (rugged alternative)
- `/products/samsung-t7-portable-500gb` (smaller variant)
- `/products/crucial-x9-pro` (1TB compact alternative; note: its own page still carries a 440 TBW / 3-yr D1 claim that needs a later compliance pass)
- `/products/samsung-t9-portable-4tb`
- `/products/crucial-x10-pro-portable-2tb`, `/products/owc-envoy-pro-fx-portable-1tb` (faster USB classes)
- `/hubs/cheapest-1tb-portable-ssd`
- `/compare`
- `/editorial-methodology` (via byline)

---

## 5. Open owner decisions (sign-off checklist)

**D1 — Approve the three drafted pages.** Full copy above; implementation will encode them in `src/lib/moneyContent.ts` and render on these three pages only. No other pages change this week.

**D2 — TBW handling (recommended: as drafted).** No manufacturer-published TBW for any of the three drives. Drafts (a) omit TBW from specs with an explicit "Not published by [manufacturer]" row, (b) add a short TBW FAQ that tells readers third-party figures are unverified, and (c) suppress the template's TBW-based endurance block on these pages. No D1 TBW edits proposed in this batch (see D5).

**D3 — Weight conflict on Samsung T7 1TB.** Drafts disclose both Samsung figures (58 g Samsung UK listing / user manual; 72 g T7 datasheet Rev 2.0). Alternative: show only 58 g. Recommendation: show both, as drafted.

**D4 — Crucial X9 Pro 1TB write-speed display.** Official listing: up to 1,050 MB/s; flyer: up to 975 MB/s sustained; current D1: 950 (wrong). Drafted table shows both manufacturer figures. The sidebar Quick Specs still reads D1 950 unless we do one of: (a) approve a one-row D1 update `write_speed_mbps 950 → 1050` (recommended; matches Crucial's product listing), or (b) suppress the sidebar write bar for this page in code only. Which do you prefer?

**D5 — Proposed (separate, optional, requires explicit approval) D1 catalog corrections.** The rebuild does not read these fields on the three pages once moneyContent overrides render, but the same inaccurate D1 rows feed `/compare`, hubs, brand/category/best pages, and the current live copy. Proposed single-batch cleanup after batch 1 ships (not in this deploy):
- ext `samsung-t7-shield-4tb`: `capacity_gb 4096 → 4000`; `tbw 1200 → NULL`; `description`, `pros`, `cons` replaced with verified copy (removes unverified "Dynamic Thermal Guard" / "Rubber exterior collects lint").
- ext `crucial-x9-pro-1tb`: `write_speed_mbps 950 → 1050`; `tbw 600 → NULL`; `description`/`pros`/`cons` replaced (current copy wrongly says "No IP rating" and cites 600 TBW / 950 MB/s; "unibody" corrected to anodized aluminum with rubberized base).
- port `samsung-t7-portable`: `capacity_gb 1024 → 1000`; `tbw 580 → NULL`; `description`/`pros`/`cons` replaced (current copy is thin: "go-to choice for everyday portability").
- port `crucial-x9-pro` (and check `crucial-x9-pro-portable-2tb`; not in batch 1): the port `crucial-x9-pro` D1 row carries 440 TBW / 3-yr warranty, but Crucial's official listing states 5-year warranty and no published TBW — flagged for batch 2, not changed now.
Approve in principle for a later D1 pass, or defer.

**D6 — Non-recorded FAQs.** Each page includes factual FAQs marked "not a recorded query" (PS5 handling on T7 Shield; durability/TBW/console questions). They correct current template inaccuracies and answer obvious buyer questions, but they are not from BWMT/GSC queries. Recommend keep; you may cut any of them.

**D7 — Metadata changes.** Batch 1 keeps all three titles and H1s unchanged (stable measurement window, existing titles match recorded queries) and changes only the two inaccurate meta descriptions (X9 Pro 1TB: removes "950 MB/s writes" + "real-world benchmarks" claim; T7 Portable: removes unverified "580 TBW endurance"). One proposed H1 polish on X9 Pro 1TB (`…— Specs, Speed & Review (2026)`), matching sibling pages. Approve?

**D8 — Pre-existing issue noticed outside batch 1 (for awareness, not changed in this deploy):** `src/lib/keeperContent.ts` entry for ext `crucial-x9-pro-2tb` (keeper Batch 1 from 2026-11-15) states "1,200 TBW of endurance" and "TLC longevity (1,200 TBW both)" in two places, and the ext X9 Pro 2TB page/description likely carries the same unverified 600 TBW value in D1. Since Crucial publishes no TBW for X9 Pro, that keeper copy is unverified. Recommend correcting it in the same later compliance pass (batch 2), not in this batch 1 deploy, to keep batch 1 surgical and measurable.

---

## 6. Implementation + verification checklist (for the next weekly window)

1. Add `src/lib/moneyContent.ts` with the three entries (`externalssds:samsung-t7-shield-4tb`, `externalssds:crucial-x9-pro-1tb`, `portablessds:samsung-t7-portable`) and a `<Byline>` component; wire `src/pages/products/[slug].astro` to render money-content sections, suppress the generic archetype / Who Should Buy / Real-World Performance / generic FAQ blocks **only when money content exists**, and use the verified FAQ set for visible FAQ + FAQPage JSON-LD. Add internal links per §2.9/§3.9/§4.9. Set `lastUpdated` to the real deploy date.
2. Handle D4 per owner choice. No other site code changes; `npm run build` PASS; `git diff` shows zero changes to `href`/`rel`/`target`/`linkCode`/`tag`/`data-affiliate`, disclosure, JSON-LD types, robots/noindex, sitemap.
3. Push via PAT injection (`LegacyGeneric:target=ssd-affliate-network_GitHub_AI_Token`), then `git fetch origin`.
4. Live sweep both tenants: 3 rebuilt pages HTTP 200 with byline + verified tables + proper FAQ count; all 20 Money-20 URLs 200; unmapped control product pages unchanged (generic blocks still present); CTA counts match baselines (ext `/compare` 171, port `/compare` 163); disclosure intact; `/editorial-methodology` link resolves.
5. IndexNow BOTH tenants with real sitemaps (`externalssds.com`, `portablessds.com`; expected ext 51/51, port 49/49 HTTP 200); delete `.env.indexnow`.
6. Record dated `RESULT` in `AGENTS.md` with commit hashes, verification, and baselines.
7. Schedule the post-deploy gate: Day +14 timestamp-filtered BWMT (`node scripts/bing_pull_traffic.js --from=… --to=…`) comparing each rebuilt page against the 29d pre-deploy baselines — ext T7 Shield 4TB 0c/71i pos 7.2; ext X9 Pro 1TB 3c/44i pos 6.0; port T7 Portable 1c/94i pos 7.2 — plus D1 beacon clicks/30d and no keeper rank regression >5 positions. No retitles during the window.
