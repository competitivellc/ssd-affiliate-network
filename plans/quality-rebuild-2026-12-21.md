# Quality Rebuild & Revenue Recovery — Implementation Plan

**Status: APPROVED (owner approved Phase 1 deliverables 2026-12-22) and IN EXECUTION - Phase 0 complete 2026-12-22; Phase 1 executed + live 2026-12-23 (`baab2c4`, `e8483e8`; see AGENTS.md `RESULT (2026-12-23)`); Phase 2 Money-20 rebuild is next.**

- Date: 2026-12-21
- Repo state at drafting: `main` @ `e2cf09c` (B&H application recorded), clean tree, no open deploys.
- This document is self-contained so a future session can execute from it after compaction.

## 0. Owner decisions locked (2026-12-21)

1. **Plan:** accepted in principle; decisions below locked. Execution begins only after the owner's explicit start signal.
2. **Authorship:** **"Mario Savina" may be published as author/editor.** The About-page claim ("a team of data engineers and consumer-tech editorial staff based in the United States") is **FALSE** and must be corrected before any AdSense re-review. Do not reintroduce it.
3. **Hardware:** owner owns no drives → **Track B (synthesis-only) is the plan**. Buying 1–2 drives for first-hand testing remains a deferred option the owner can trigger later; nothing is purchased under this plan.
4. **Two-site differentiation (AI judgment applied):** keep both domains; externalssds.com = desktop / PS5 / creative-pro lens; portablessds.com = travel / laptop / phone / everyday-carry lens. Differentiated positioning copy, hub framing, editorial voice, AND Money-page priorities. **No URL changes, no redirects, no merge.**
5. **Pruning:** owner approves in principle; the AI must present the concrete noindex list for explicit approval before any robots change is deployed. Pages currently earning Bing clicks are never candidates.

---

## 1. Evidence base (all pulled live 2026-12-20/21)

### Current funnel

| Source | Current reading | Note |
|---|---|---|
| Amazon Associates (latest export: Oct 15 → Nov 13) | **150 clicks → 1 indirect order → $4.00**; SSD category 10 clicks / 0 orders | No direct conversion ever recorded. $4 ≈ 2.5% of a $159.99 halo order, unattributed ASIN |
| B&H / Newegg | B&H application **submitted 2026-12-21** (pending ~1–2 wks); Newegg **not applied** | Beacon shows 2 B&H + 2 Newegg clicks/30d currently earning $0 |
| AdSense | **Rejected ×2 for "Low value content"**: portablessds Dec 10, externalssds Dec 19 ("Authorized" = ownership verified only). Slots empty; ads OFF | The only intent-independent monetization; blocked on site-level quality |
| Google organic (GSC) | 90d: ext 0c/443i/pos 54.5; port 1c/147i/pos 41.3. **7d: 0 clicks, 19 impressions network-wide** | Sitewide algorithmic demotion since ~Aug 21–23. Google is effectively dead |
| Bing (BWMT) | ext 56c/1,610i (3.5%); port 79c/2,670i (2.96%) ≈ **~270 clicks/mo** | Only working search channel; stable-to-up. NOTE: `bing_pull_traffic.js` mislabels cumulative rows as "14d" — must be fixed for honest gates |
| Cloudflare RUM | ~1,060 SSD-network visits/28d (ext 520 / port 540); ~93% no-referer/direct; ~90% non-human or AI-scraper class; **down ~40% vs Nov** | Not a KPI. Use only for referer/path patterns |
| GA4 | 7 sessions / 28d (ext 3, port 4); `affiliate_click` = 0 (consent-mode gap; beacon is authoritative) | Real human volume is single-digit/month |
| D1 beacon (consent-independent) | **28 affiliate clicks/30d** (Amazon 24, Newegg 2, B&H 2); 5 in last 7d | ~10% of Bing clicks convert to an affiliate click |

### Diagnosis

1. **One root cause, two symptoms.** Google search demotion and AdSense rejection are the same judgment: site-level "low value content" (thin/templated/commodity pages, no unique information, weak authorship signals). Compliance cleanup (Releases 1+2, Dec 6) fixed policy risk but not perceived value — AdSense confirmed this on Dec 19.
2. **What has failed:** mass-generated/templated content at scale; title/meta churn; 6-page deepening (Keeper Batch 1) — too small to move a site-level verdict; re-review requests without substantive change (twice rejected).
3. **What has worked:** Bing organic (only channel, slowly growing); exact-match, capacity-specific titles where queries are proven (crucial x9 pro 2tb: 0c → 1c/7.1% CTR); the compliance foundation; the beacon (measurement is now trustworthy).
4. **Structural math:** at ~$4/mo and 0.67% Amazon conversion, no tweak-level change matters. Only two things can lift the ceiling: (a) more qualified traffic (Bing now; Google only if quality improves), (b) AdSense approval (pays for research traffic). Both are gated on the same quality verdict.

### Strategic conclusion

The absolute best available path is a **quality rebuild aimed first at Bing + AI-assistant citation (measurable, working), and second at Google recovery + AdSense re-review (site-level, uncertain, slow)** — executed as few, genuinely deep pages with original information, site-level trust signals, and honest kill criteria. Everything else (retitles, CTA copy, more generated pages) is noise or harmful.

---

## 2. Objectives and success metrics

### Primary objectives (in order)
1. **AdSense approval** on at least one domain → the only intent-independent revenue. Success = "Ready"/approved and ads serving; target: re-review submitted by ~week 10–12.
2. **Grow Bing-qualified clicks** (the only working channel). Success = sustained lift in timestamp-filtered BWMT clicks on rebuilt pages vs the Dec 2026 baseline (~270/mo network).
3. **Monetize existing clicks better**: B&H wired on approval; Newegg applied; Amazon unchanged and compliant.

### Measurable gates (all timestamp-filtered, never raw cumulative totals)

| Gate | Metric | Pass | Fail (kill signal) |
|---|---|---|---|
| Day 30 | BWMT clicks network-wide; beacon clicks/30d; rebuilt pages live | BWMT ≥ baseline; beacon ≥ 28/30d; ≥8 pages rebuilt | BWMT < baseline by >20%; beacon < 20 |
| Day 60 | BWMT clicks on rebuilt pages; GSC impressions on rebuilt pages; AdSense status | Rebuilt pages show ≥1.2× their pre-rebuild impressions; no rank regression >5 on keepers | Rebuilt pages flat/declining; AdSense rejected again with no new signal |
| Day 90 | Full review: Bing clicks, beacon, Amazon export, AdSense | Any two of: BWMT +25%, beacon +25%, AdSense approved, Amazon >$4/mo | None of the four → stop content investment, harvest mode, record verdict |

**Explicit non-goals:** no mass page generation; no title churn; no new URL surface; no paid ads linking to Amazon; no price alerts/tracking; no Amazon link-mechanics changes without Amazon guidance; no AdSense re-review before remediation; Keeper Batch 2 (as previously specified) stays shelved; no international expansion.

---

## 3. Content rules (non-negotiable, for AI and owner)

1. **Original information or no page.** Every rebuilt page must add at least one thing that does not exist elsewhere: a verified/cited spec dataset, a decision framework, real measured data, or synthesis with explicit sourcing. No paraphrase of Amazon/manufacturer copy.
2. **No fabricated testing.** "We tested/measured" only when true. Third-party performance figures must be attributed ("per [source]"). The Dec-6 compliance rules stay in force.
3. **Accuracy and provenance.** Specs verified against manufacturer sources; each page states sources/methodology and a real last-updated date. Author bylines must map to a real, accurate bio.
4. **Compliance guardrails unchanged:** Amazon disclosure on every page with links; no Amazon reviews/ratings scraping; no stock/price claims (prices API stays freshness-gated); no "most popular" or invented social proof; `href/rel/target/tag/linkCode/data-affiliate` untouched unless explicitly scoped and approved.
5. **One batch at a time; measure 14–28 days.** No stacked unmeasured changes.
6. **IndexNow both tenants after every deploy** (repo convention; real sitemaps only).

---

## 4. Phases

### Phase 0 — Baseline, instrumentation, hygiene (week 1)

**Goal:** trustworthy measurement before any content work.

Tasks:
1. Fix `scripts/bing_pull_traffic.js` cumulative-date bug (it labels rows spanning July→today as "14d"). Implement explicit `date_geq/date_leq` filtering (or per-day aggregation) so every BWMT gate is timestamp-correct.
2. Create `scripts/page_inventory.js` (or equivalent): list every indexable URL per tenant with lastmod, robots state, GSC/BWMT impressions+clicks (28d), beacon clicks (30d), and a thin-content flag. Output: `exports/audits/2026-12-21-page-inventory.csv`.
3. Close stale gates in `AGENTS.md` with dated RESULT blocks: cheap-wins Day+14 (Nov 21), keeper Batch 1 Day+7/14/30 (Nov 22/29, Dec 15), and the wd-my-passport-ssd override verdict (22i/0c in both read windows → **failed; revert candidate, owner decision**).
4. Record the Dec 10/19 AdSense double rejection as the new baseline (done in this plan; formalize in AGENTS.md when approved).
5. Owner inputs: fresh Amazon export (window ending ≥ Dec 17); confirm Newegg decision.

**Exit criteria:** corrected BWMT script verified against a known window; page inventory CSV reviewed by owner; gates closed; baseline table recorded.

### Phase 1 — Editorial identity, trust signals, content triage (weeks 1–2)

**Goal:** fix site-level trust signals and decide the page portfolio before writing.

Tasks:
1. **Authorship & About accuracy.** Decide who the published author/editor is (real person; owner-provided bio). Verify the current About claim ("a team of data engineers and consumer-tech editorial staff based in the United States") is accurate — if not, correct it to match reality. Add author bylines + "Reviewed by" to rebuilt pages. (E-E-A-T and AdSense reviewers both look at who is behind the content.)
2. **Two-site differentiation decision** (owner approves): externalssds.com = desktop/PS5/creative-pro angle; portablessds.com = travel/laptop/phone angle. Differentiate positioning copy, hub framing, and editorial voice. **No URL changes, no redirects, no merges.**
3. **Thin-content triage.** Classify every indexable page: DEEPEN / KEEP / MERGE / NOINDEX.
   - KEEP if: ≥1 Bing click or ≥10 Bing impressions in 28d, OR it's a top-20-demand product, OR it's a hub/guide with real editorial.
   - NOINDEX only genuinely duplicative/zero-signal pages (never pages currently earning Bing clicks). Owner approves the noindex list before any robots change.
   - Do not delete URLs (no 404s); noindex + internal-link removal only, where approved.
4. **Money-page shortlist ("the Money 20").** Data-justified list, e.g.: ext `/compare`, ext `crucial-x9-pro-2tb`, ext `samsung-t7-shield-4tb`, ext `samsung-t7-shield-2tb`, ext `wd-my-passport-ssd`, ext `sandisk-extreme-portable-1tb`; port `/compare`, port `samsung-t7-portable`, port `crucial-x9-pro`, port `samsung-t9-portable`, port `lacie-rugged-ssd-portable-2tb`, port `owc-envoy-pro-fx-portable-1tb`; top H2H keepers by beacon clicks. Final list = data + owner sign-off.

**Exit criteria:** author identity approved; differentiation copy drafted; triage CSV approved; Money 20 finalized.

### Phase 2 — The Money 20 rebuild (weeks 2–8)

**Goal:** make the pages that matter genuinely the best answer on the web for their query.

Per page, minimum bar:
- Verified spec table with manufacturer-source citations (interface, rated speeds, TBW/endurance, warranty, encryption, dimensions/weight, IP rating only if real).
- Performance context: attributed third-party figures + explanation of real-world ceilings (USB 3.2 Gen 2 vs Gen 2x2 vs TB3/4), never fabricated first-party testing.
- Capacity/price-tier guidance without live-price claims (compliance): which capacity is the sweet spot and why, framed editorially.
- Use-case verdicts (PS5, Mac, travel, video editing, budget) tied to evidence.
- FAQ built from real GSC/BWMT queries for that page (e.g., "is the T7 Shield 2TB USB 3.2 Gen 2?" — answer factually).
- Author byline + last-updated + methodology link; internal links to related Money pages and catalog.
- JSON-LD: keep existing types; add FAQ entries only from real queries.

Cadence & process:
- 2–3 pages per week. One deploy per week max. IndexNow after each deploy.
- After each batch: 14-day BWMT timestamped check on the batch's pages; log in AGENTS.md (dated RESULT).
- **Bing CTR track (proven pattern, one page at a time):** after a page is deepened, if a specific query has ≥10 impressions and 0 clicks at pos ≤10, apply a capacity-specific exact-match title (the `crucial x9 pro 2tb` pattern). One retitle per measurement window; 14-day read.

**Exit criteria:** 20 pages meet the bar; two consecutive 14-day BWMT reads show no regression on keepers; beacon clicks/30d ≥ baseline.

### Phase 3 — Original information assets (weeks 3–10, parallel)

**Goal:** give the site something only it has — the strongest known lever against "low value content."

- **Track B (zero cost, default): synthesis datasets.** Build 2–4 evergreen data pages with real utility, e.g.:
  1. "Current portable SSD lineup database" — every active model: interface, rated seq. read/write, TBW, warranty, encryption, capacity range, sourced to manufacturer pages, last-verified date.
  2. "USB-C / USB 3.2 / Thunderbolt real-world speed ceilings" explainer with cited benchmarks.
  3. "SSD endurance (TBW) and warranty comparison" table across the catalog.
  These are genuinely useful, citable by AI assistants, and hard to replicate — and they double as internal-link hubs.
- **Track A (DEFERRED — not approved): first-hand testing.** Owner owns no drives (2026-12-21), so no first-hand testing in this plan. If the owner later chooses to buy 1–2 popular drives, run real transfer benchmarks (e.g., CrystalDiskMark + a large-file copy test), publish methodology + raw results — the single strongest quality signal available. Requires a new explicit owner decision and budget; do not start it unilaterally.
- **Optional bounded experiment (owner approval):** an interactive "Which SSD fits my device?" picker (static JS, no backend) to earn citations/links. Strictly timeboxed; abandon if no referral signal in 60 days.

**Exit criteria:** ≥2 data assets live, linked from Money pages and hubs; AI-assistant referers monitored (RUM/GA4) for citations.

### Phase 4 — AdSense remediation & re-review (weeks 8–12)

**Gate to start:** Money 20 live ≥4 weeks; triage executed; authorship accurate; no compliance regressions.

Tasks:
1. Self-audit against AdSense content policies: thin pages addressed, navigation clean, About/contact/methodology accurate, no policy-risk claims.
2. Request re-review **portablessds.com first** (closest to prior approval: it reached "Getting ready" Oct 8). externalssds.com only after port outcome.
3. Expect 2–6 weeks. If approved → owner creates 3 responsive units → slot IDs into `src/config/tenants.ts` → verify (`data-ad-slot` present, EEA gate intact, fill gating per Consent Mode v2).
4. If rejected again: **no third request before Day 120**, and only with materially more depth. Record verdict.

### Phase 5 — Monetization wiring (continuous, event-driven)

- **B&H on approval** (owner provides affiliate ID + program link format): add B&H as a retailer in the existing affiliate/retailer system, mirroring the Amazon path; confirm FTC disclosure covers it; verify no Amazon-policy conflict; owner approves before code. **Update 2026-12-22: B&H declined the application (low page ranking / incomplete site class of reasons); defer any re-application until after the rebuild changes are live and the site has materially changed.**
- **Newegg:** owner applies (recommended; 2 clicks/mo already leaking).
- **Amazon:** ask Associates support whether `linkCode=ll1` (cart-extend) links explain the 107/150 "None"-category click bucket. **No link-mechanics changes** until an authoritative answer.
- **PAAPI/Creators API:** revisit only if direct sales approach the 10-sale bar. Not now.

### Phase 6 — Measurement & reporting (continuous)

- Weekly: fixed BWMT pull + `affiliate_clicks_report.js` (beacon).
- Biweekly: GSC page report for the Money 20 + rebuilt pages.
- Monthly: GA4, RUM (referers only), Amazon export, AdSense status.
- Every measurement → dated RESULT block in `AGENTS.md`. No gate closes without a recorded result.

---

## 5. Roles & cadence

| Who | Does |
|---|---|
| Owner | Approvals (plan, triage list, Money 20, authorships); Amazon export; B&H/Newegg; hardware decision; AdSense re-request clicks; final editorial sign-off on Money pages |
| AI | Audits, data pulls, drafts (with sources), code, deploys, IndexNow, measurement, AGENTS.md records |

Cadence: one 30-min owner review per week; one deploy per week max; measurement reads at 14 days per batch.

---

## 6. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Google never recovers (sitewide demotion can be sticky for months/years) | Bing + AI-citation is the primary measurable channel; kill criteria at Day 90; no promises of recovery |
| Rebuild degenerates into generated content again | Original-information rule; human sign-off; sourcing requirements; bounded scope (20 pages, not 270) |
| Cross-domain duplication (two near-identical sites) | Differentiation decision in Phase 1; no URL churn; monitor per-site impressions |
| Compliance regression while editing content | Diff greps for href/rel/tag/linkCode/data-affiliate; disclosure checks; `/api/prices` freshness behavior verified each deploy |
| Effort sink | Timeboxed phases; Day 30/60/90 gates; explicit kill signal |
| AdSense rejection again | No re-request before Day 120 after a third rejection; verdict recorded |

---

## 7. Out of scope (do not do, even if tempting)

- Mass generation of new product/H2H pages; new URL surface.
- Title/meta churn outside the one-at-a-time proven-query pattern.
- AdSense re-review before Phase 4 gate.
- Any change to Amazon link mechanics, tags, `linkCode`, `rel`, `target`, disclosure text.
- Price display/alerting; stock claims; "tested" claims without tests.
- International expansion; paid traffic to Amazon; keeper Batch 2 as previously specified.

---

## 8. Decisions required from the owner before execution

1. **Approve this plan** (or amend).
2. **Authorship:** what real name/bio may be published as author/editor? Is the About-page "team of data engineers…" claim accurate?
3. **Hardware appetite (Track A):** own drives to test? Willing to buy 1–2 (≈$100–200)? Or Track B (synthesis-only) for now?
4. **Two-site differentiation:** approve the external = desktop/creative, portable = travel/mobile positioning split.
5. **Triage appetite:** approve noindexing of genuinely thin pages (list will be provided; nothing currently earning Bing clicks will be touched).

---

## 9. First five tasks immediately after approval

1. Fix `bing_pull_traffic.js` date handling; verify against a known window.
2. Generate the page inventory + triage CSV (all ~270 indexable URLs).
3. Draft the authorship/About correction proposal.
4. Deliver the data-justified Money 20 list for sign-off.
5. Owner: Amazon export, Newegg decision, hardware decision.

---

## 10. Honest expected outcomes

- **Realistic:** Bing clicks grow modestly (target +25% by Day 90); beacon clicks track up; B&H (if approved) converts some existing clicks from $0 to small commissions; AdSense approval is possible but not guaranteed; Google organic recovery is uncertain and slow (months), and may never fully return.
- **Upside case:** AdSense approved + Bing growth + B&H + Amazon conversion improves → the network moves from ~$4/mo toward ~$20–50/mo within 6–12 months.
- **Downside case:** quality work done, Google/AdSense still reject → the site is a better, compliant asset with modest Bing income; kill criteria stop further content investment at Day 90.
- **This plan cannot promise revenue.** It maximizes the odds on the only levers that exist, and it stops spending when the data says stop.
