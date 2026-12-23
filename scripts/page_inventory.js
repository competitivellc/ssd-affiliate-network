#!/usr/bin/env node
// page_inventory.js — per-URL audit inventory for both tenants (Phase 0).
//
// Enumerates every indexable URL from the LIVE sitemap of each tenant
// (externalssds.com + portablessds.com), then joins:
//   - sitemap <lastmod>
//   - live page metadata (HTTP status, meta robots, <title>, <h1>)
//   - GSC page-level clicks / impressions / position (last 28 days)
//   - Bing Webmaster Tools page-level clicks / impressions / position
//     (last 28 days, client-side Date-filtered — BWMT ignores date params)
//   - D1 affiliate_clicks beacon clicks (last 30 days, scanner paths excluded)
//   - D1 content-depth metrics for products / hubs
//   - a transparent thin-content flag + tentative triage suggestion
//     (suggestion ONLY — the owner approves any noindex list before it ships)
//
// Output: CSV (default exports/audits/<today>-page-inventory.csv)
//
// Usage:
//   node scripts/page_inventory.js
//   node scripts/page_inventory.js --out=exports/audits/2026-12-21-page-inventory.csv
//   node scripts/page_inventory.js --skip-fetch     # skip live HTML fetch (faster)
//
// Requires:
//   EXTERNALSSDS_GSC_SERVICE_ACCOUNT / PORTABLESSDS_GSC_SERVICE_ACCOUNT
//   BING_WMT_API_KEY (or BING_WEBMASTER_API_KEY)
//   wrangler auth for D1 (affiliate_clicks / products / hubs)

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname } from "node:path";
import { google } from "googleapis";

const DOMAINS = [
  { domain: "externalssds.com", siteId: "externalssds", gscEnv: "EXTERNALSSDS_GSC_SERVICE_ACCOUNT" },
  { domain: "portablessds.com", siteId: "portablessds", gscEnv: "PORTABLESSDS_GSC_SERVICE_ACCOUNT" },
];
const BWMT_BASE = "https://ssl.bing.com/webmaster/api.svc/json";
const DB_NAME = "ssd-affiliate-db";

function parseArgs(argv) {
  const opts = { out: null, skipFetch: false };
  for (const arg of argv.slice(2)) {
    if (arg.startsWith("--out=")) opts.out = arg.slice(6);
    else if (arg === "--skip-fetch") opts.skipFetch = true;
  }
  return opts;
}

function isoDay(date) {
  return date.toISOString().slice(0, 10);
}
function addDays(date, n) {
  return new Date(date.getTime() + n * 86400000);
}
function normPath(input) {
  if (!input) return "/";
  let path = input;
  try {
    if (/^https?:\/\//i.test(path)) path = new URL(path).pathname;
  } catch { /* keep raw */ }
  path = path.split("#")[0].split("?")[0];
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}
function decodeEntities(s) {
  return String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}
function stripTags(html) {
  return decodeEntities(String(html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

// ---------------------------------------------------------------------------
// Sitemap
// ---------------------------------------------------------------------------
async function fetchSitemap(domain) {
  const res = await fetch(`https://${domain}/sitemap.xml`, { headers: { Accept: "application/xml" } });
  if (!res.ok) throw new Error(`sitemap ${domain} HTTP ${res.status}`);
  const xml = await res.text();
  const urls = [];
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  for (const block of blocks) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(block);
    if (!loc) continue;
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(block);
    urls.push({ loc: decodeEntities(loc[1].trim()), lastmod: lastmod ? lastmod[1].trim() : "" });
  }
  return urls;
}

function templateOf(path) {
  if (path === "/") return "home";
  if (path === "/compare") return "compare";
  if (path.startsWith("/compare/")) return "compare_h2h";
  if (path === "/hubs") return "hubs_index";
  if (path.startsWith("/hubs/")) return "hub";
  if (path === "/products") return "products_index";
  if (path.startsWith("/products/")) return "product";
  if (path.startsWith("/category/")) return "category";
  if (path.startsWith("/best/")) return "best";
  if (path.startsWith("/brands/")) return "brand";
  if (path === "/about") return "about";
  if (path === "/contact") return "contact";
  if (path === "/editorial-methodology") return "editorial_methodology";
  if (path === "/privacy") return "privacy";
  if (path === "/terms") return "terms";
  return "other";
}

// ---------------------------------------------------------------------------
// GSC 28d page report
// ---------------------------------------------------------------------------
function loadGscJwt(envVar) {
  const keyPath = process.env[envVar];
  if (!keyPath) return null;
  const key = JSON.parse(readFileSync(keyPath, "utf8"));
  return new google.auth.JWT({
    email: key.client_email,
    key: key.private_key,
    scopes: ["https://www.googleapis.com/auth/webmasters.readonly"],
  });
}

async function fetchGscPages(domain, envVar, startDate, endDate) {
  const jwt = loadGscJwt(envVar);
  if (!jwt) {
    console.log(`  [warn] ${envVar} not set — GSC columns will be blank for ${domain}`);
    return new Map();
  }
  const sc = google.searchconsole({ version: "v1", auth: jwt });
  const res = await sc.searchanalytics.query({
    siteUrl: `sc-domain:${domain}`,
    requestBody: {
      startDate,
      endDate,
      dimensions: ["page"],
      rowLimit: 1000,
    },
  });
  const map = new Map();
  for (const row of res.data.rows || []) {
    const p = normPath(row.keys[0]);
    map.set(p, {
      clicks: Number(row.clicks || 0),
      impressions: Number(row.impressions || 0),
      ctr: Number(row.ctr || 0),
      position: row.position != null ? Number(row.position) : null,
    });
  }
  return map;
}

// ---------------------------------------------------------------------------
// BWMT page report (28d, client-side Date filter)
// ---------------------------------------------------------------------------
function bwmtKey() {
  return process.env.BING_WMT_API_KEY || process.env.BING_WEBMASTER_API_KEY || null;
}

function bwmtRowDay(row) {
  const raw = row && row.Date;
  if (typeof raw !== "string") return null;
  const m = /\/Date\((-?\d+)(?:[+-]\d+)?\)\//.exec(raw);
  if (m) return isoDay(new Date(Number(m[1])));
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  return null;
}

async function fetchBwmtPages(domain, startDate, endDate) {
  const key = bwmtKey();
  if (!key) {
    console.log(`  [warn] BING_WMT_API_KEY not set — Bing columns will be blank for ${domain}`);
    return new Map();
  }
  const url = `${BWMT_BASE}/GetPageStats?siteUrl=${encodeURIComponent(`https://${domain}`)}&startDate=${startDate}&endDate=${endDate}&apikey=${encodeURIComponent(key)}`;
  const resp = await fetch(url, { headers: { Accept: "application/json" } });
  if (!resp.ok) throw new Error(`BWMT HTTP ${resp.status}`);
  const json = await resp.json();
  const rows = Array.isArray(json) ? json : (json && Array.isArray(json.d) ? json.d : []);
  const map = new Map();
  for (const row of rows) {
    const day = bwmtRowDay(row);
    if (!day || day < startDate || day > endDate) continue;
    const p = normPath(row.Query ?? row.Url ?? row.Page ?? "");
    if (!p) continue;
    let acc = map.get(p);
    if (!acc) {
      acc = { clicks: 0, impressions: 0, posWeighted: 0, posWeight: 0 };
      map.set(p, acc);
    }
    const imp = Number(row.Impressions || 0);
    acc.clicks += Number(row.Clicks || 0);
    acc.impressions += imp;
    acc.posWeighted += Number(row.AvgImpressionPosition || 0) * imp;
    acc.posWeight += imp;
  }
  const out = new Map();
  for (const [p, acc] of map) {
    out.set(p, {
      clicks: acc.clicks,
      impressions: acc.impressions,
      position: acc.posWeight > 0 ? acc.posWeighted / acc.posWeight : null,
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// D1 queries
// ---------------------------------------------------------------------------
function d1Query(sql) {
  const flat = sql.replace(/\s+/g, " ").trim();
  const raw = execSync(`npx wrangler d1 execute ${DB_NAME} --remote --json --command="${flat.replace(/"/g, '\\"')}"`, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    shell: "cmd.exe",
    maxBuffer: 64 * 1024 * 1024,
  });
  const start = raw.indexOf("[");
  const end = raw.lastIndexOf("]");
  if (start === -1 || end === -1) throw new Error(`Unexpected wrangler JSON output: ${raw.slice(0, 300)}`);
  const parsed = JSON.parse(raw.slice(start, end + 1));
  return (parsed && parsed[0] && parsed[0].results) || [];
}

// Scanner/attack paths recorded in affiliate_clicks (see AGENTS.md 2026-11-06).
function isNoisePath(path) {
  if (!path) return true;
  const allowed =
    path === "/" ||
    path === "/compare" ||
    path.startsWith("/compare/") ||
    path.startsWith("/products/") ||
    path.startsWith("/hubs/") ||
    path.startsWith("/best/") ||
    path.startsWith("/brands/") ||
    path.startsWith("/category/");
  return !allowed;
}

function loadD1Data() {
  const productRows = d1Query(
    `SELECT site_id, slug, length(COALESCE(description,'')) AS desc_chars,
            length(COALESCE(CAST(capacity_gb AS TEXT),'') ||
                   COALESCE(interface,'') ||
                   COALESCE(CAST(read_speed_mbps AS TEXT),'') ||
                   COALESCE(CAST(write_speed_mbps AS TEXT),'') ||
                   COALESCE(CAST(tbw AS TEXT),'') ||
                   COALESCE(CAST(warranty_years AS TEXT),'')) AS specs_chars,
            length(COALESCE(pros,'')) AS pros_chars,
            length(COALESCE(cons,'')) AS cons_chars,
            overall_score
     FROM products WHERE is_active=1`
  );
  const hubRows = d1Query(
    `SELECT site_id, slug, length(COALESCE(intro_html,'')) AS intro_chars, hub_type
     FROM hubs WHERE is_active=1`
  );
  const beaconRows = d1Query(
    `SELECT site_id, page_path, COUNT(*) AS clicks
     FROM affiliate_clicks
     WHERE created_at >= datetime('now','-30 days')
     GROUP BY site_id, page_path`
  );
  const products = new Map();
  for (const r of productRows) {
    products.set(`${r.site_id}:${r.slug}`, {
      desc_chars: Number(r.desc_chars || 0),
      specs_chars: Number(r.specs_chars || 0),
      pros_chars: Number(r.pros_chars || 0),
      cons_chars: Number(r.cons_chars || 0),
      overall_score: r.overall_score != null ? Number(r.overall_score) : null,
    });
  }
  const hubs = new Map();
  for (const r of hubRows) {
    hubs.set(`${r.site_id}:${r.slug}`, { intro_chars: Number(r.intro_chars || 0), hub_type: r.hub_type });
  }
  const beacon = new Map();
  let noiseRows = 0;
  for (const r of beaconRows) {
    const clicks = Number(r.clicks || 0);
    if (isNoisePath(r.page_path)) {
      noiseRows += clicks;
      continue;
    }
    const p = normPath(r.page_path);
    const k = `${r.site_id}:${p}`;
    beacon.set(k, (beacon.get(k) || 0) + clicks);
  }
  return { products, hubs, beacon, noiseRows };
}

// ---------------------------------------------------------------------------
// Live page metadata fetch (robots / title / h1)
// ---------------------------------------------------------------------------
async function fetchMeta(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; SSD-inventory-audit/1.0)" },
    redirect: "follow",
  });
  const html = await res.text();
  let robots = "";
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if (!/\bname\s*=\s*["']?robots["']?/i.test(tag)) continue;
    const cm = /\bcontent\s*=\s*["']([^"']*)["']/i.exec(tag);
    if (cm) { robots = cm[1].trim(); break; }
  }
  const tm = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  const hm = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html);
  return {
    status: res.status,
    robots: robots || "(default: index,follow)",
    title: tm ? stripTags(tm[1]) : "",
    h1: hm ? stripTags(hm[1]) : "",
  };
}

async function fetchAllMeta(entries, concurrency = 8) {
  const out = new Map();
  let idx = 0;
  async function worker() {
    while (idx < entries.length) {
      const e = entries[idx++];
      try {
        out.set(e.url, await fetchMeta(e.url));
      } catch (err) {
        out.set(e.url, { status: 0, robots: "", title: "", h1: "", error: err.message });
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, entries.length) }, worker));
  return out;
}

// ---------------------------------------------------------------------------
// Thin-content flag + tentative triage suggestion
// ---------------------------------------------------------------------------
function assess(row) {
  const reasons = [];
  const t = row.template;
  let contentChars = "";
  if (t === "product") {
    const p = row._product;
    if (p) {
      row.desc_chars = p.desc_chars;
      row.specs_chars = p.specs_chars;
      row.pros_chars = p.pros_chars;
      row.cons_chars = p.cons_chars;
      row.overall_score = p.overall_score ?? "";
      contentChars = p.desc_chars + p.specs_chars + p.pros_chars + p.cons_chars;
      if (contentChars < 500) reasons.push(`product_low_content(${contentChars}ch)`);
      if (p.specs_chars === 0) reasons.push("no_spec_data");
    }
  } else if (t === "hub") {
    const h = row._hub;
    if (h) {
      contentChars = h.intro_chars;
      if (h.intro_chars < 500) reasons.push(`hub_short_intro(${h.intro_chars}ch)`);
    }
  } else if (t === "brand" || t === "category" || t === "best") {
    reasons.push("templated_programmatic");
  } else if (t === "compare_h2h") {
    reasons.push("templated_h2h");
  }
  row.content_chars = contentChars;
  row.thin_flag = reasons.length > 0 ? "yes" : "no";
  row.thin_reason = reasons.join("; ");

  const signal =
    row.beacon_30d_clicks > 0 ||
    row.gsc_28d_clicks > 0 ||
    row.bing_28d_clicks > 0 ||
    row.gsc_28d_impressions >= 10 ||
    row.bing_28d_impressions >= 10;

  if (row.beacon_30d_clicks > 0 || row.gsc_28d_clicks > 0 || row.bing_28d_clicks > 0) {
    row.triage_suggestion = "KEEP_MONEY_SIGNAL";
  } else if (["home", "compare", "hubs_index", "products_index", "about", "contact", "editorial_methodology", "privacy", "terms"].includes(t)) {
    row.triage_suggestion = "KEEP_STRUCTURAL";
  } else if (t === "hub" || t === "compare_h2h") {
    row.triage_suggestion = "KEEP_EDITORIAL";
  } else if (signal) {
    row.triage_suggestion = "KEEP_SIGNAL";
  } else if (row.thin_flag === "yes") {
    row.triage_suggestion = "NOINDEX_CANDIDATE (owner approval required)";
  } else {
    row.triage_suggestion = "REVIEW";
  }
}

// ---------------------------------------------------------------------------
// CSV helper
// ---------------------------------------------------------------------------
const COLUMNS = [
  "domain", "path", "url", "template", "lastmod", "http_status", "robots_meta",
  "title", "h1",
  "gsc_28d_clicks", "gsc_28d_impressions", "gsc_28d_position",
  "bing_28d_clicks", "bing_28d_impressions", "bing_28d_position",
  "beacon_30d_clicks",
  "desc_chars", "specs_chars", "pros_chars", "cons_chars", "content_chars", "overall_score",
  "thin_flag", "thin_reason", "triage_suggestion", "owner_triage",
];

function csvEscape(v) {
  if (v == null) return "";
  const s = String(v);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

async function main() {
  const opts = parseArgs(process.argv);
  const today = new Date();
  const end = isoDay(today);
  const start28 = isoDay(addDays(today, -27));
  const outPath = opts.out || `exports/audits/${end}-page-inventory.csv`;

  console.log(`Page inventory window: GSC/BWMT ${start28} → ${end} (28d), beacon last 30d`);
  console.log("Loading D1 data (products, hubs, beacon)...");
  let d1;
  try {
    d1 = loadD1Data();
  } catch (err) {
    console.error(`D1 load failed: ${err.message}`);
    process.exit(1);
  }
  console.log(`  products=${d1.products.size} hubs=${d1.hubs.size} beaconKeys=${d1.beacon.size} noiseClicksExcluded=${d1.noiseRows}`);

  const rows = [];
  for (const { domain, siteId, gscEnv } of DOMAINS) {
    console.log(`\n== ${domain} ==`);
    const sitemap = await fetchSitemap(domain);
    console.log(`  sitemap URLs: ${sitemap.length}`);

    const [gscMap, bwmtMap] = await Promise.all([
      fetchGscPages(domain, gscEnv, start28, end).catch((err) => {
        console.log(`  [warn] GSC pull failed for ${domain}: ${err.message}`);
        return new Map();
      }),
      fetchBwmtPages(domain, start28, end).catch((err) => {
        console.log(`  [warn] BWMT pull failed for ${domain}: ${err.message}`);
        return new Map();
      }),
    ]);
    console.log(`  GSC pages=${gscMap.size}  BWMT pages=${bwmtMap.size}`);

    const entries = sitemap.map((s) => {
      const path = normPath(s.loc);
      return { domain, siteId, url: `https://${domain}${path === "/" ? "/" : encodeURI(path)}`, path, lastmod: s.lastmod };
    });

    let metaMap = new Map();
    if (!opts.skipFetch) {
      console.log(`  fetching live metadata for ${entries.length} URLs...`);
      metaMap = await fetchAllMeta(entries, 8);
    }

    for (const e of entries) {
      const template = templateOf(e.path);
      const gsc = gscMap.get(e.path);
      const bing = bwmtMap.get(e.path);
      const slug = e.path.split("/").filter(Boolean).pop() || "";
      const meta = metaMap.get(e.url) || {};
      const row = {
        domain: e.domain,
        path: e.path,
        url: e.url,
        template,
        lastmod: e.lastmod,
        http_status: opts.skipFetch ? "" : (meta.status ?? ""),
        robots_meta: opts.skipFetch ? "" : (meta.robots || ""),
        title: meta.title || "",
        h1: meta.h1 || "",
        gsc_28d_clicks: gsc ? gsc.clicks : 0,
        gsc_28d_impressions: gsc ? gsc.impressions : 0,
        gsc_28d_position: gsc && gsc.position != null ? gsc.position.toFixed(1) : "",
        bing_28d_clicks: bing ? bing.clicks : 0,
        bing_28d_impressions: bing ? bing.impressions : 0,
        bing_28d_position: bing && bing.position != null ? bing.position.toFixed(1) : "",
        beacon_30d_clicks: d1.beacon.get(`${e.siteId}:${e.path}`) || 0,
        _product: d1.products.get(`${e.siteId}:${slug}`) || null,
        _hub: d1.hubs.get(`${e.siteId}:${slug}`) || null,
        owner_triage: "",
      };
      assess(row);
      rows.push(row);
    }
  }

  // CSV write
  const lines = [COLUMNS.join(",")];
  for (const r of rows) {
    lines.push(COLUMNS.map((c) => csvEscape(r[c] === undefined ? "" : r[c])).join(","));
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, "\uFEFF" + lines.join("\r\n") + "\r\n", "utf8");

  // Summary
  console.log(`\n=== SUMMARY (${rows.length} indexable URLs) ===`);
  for (const { domain } of DOMAINS) {
    const list = rows.filter((r) => r.domain === domain);
    const byTpl = {};
    const byTriage = {};
    for (const r of list) {
      byTpl[r.template] = (byTpl[r.template] || 0) + 1;
      byTriage[r.triage_suggestion] = (byTriage[r.triage_suggestion] || 0) + 1;
    }
    console.log(`${domain}: ${list.length} URLs`);
    console.log(`  templates: ${JSON.stringify(byTpl)}`);
    console.log(`  thin=yes: ${list.filter((r) => r.thin_flag === "yes").length}`);
    console.log(`  triage: ${JSON.stringify(byTriage)}`);
    const gscI = list.reduce((s, r) => s + r.gsc_28d_impressions, 0);
    const gscC = list.reduce((s, r) => s + r.gsc_28d_clicks, 0);
    const bingI = list.reduce((s, r) => s + r.bing_28d_impressions, 0);
    const bingC = list.reduce((s, r) => s + r.bing_28d_clicks, 0);
    const beacon = list.reduce((s, r) => s + r.beacon_30d_clicks, 0);
    console.log(`  totals: GSC ${gscC}c/${gscI}i | Bing ${bingC}c/${bingI}i | beacon ${beacon}c`);
    const bad = list.filter((r) => !opts.skipFetch && r.http_status !== 200);
    if (bad.length) console.log(`  non-200 fetches: ${bad.length} (${bad.slice(0, 5).map((r) => r.path + ":" + r.http_status).join(", ")})`);
    const nonDefaultRobots = list.filter((r) => !opts.skipFetch && r.robots_meta && !/^\(default/.test(r.robots_meta));
    if (nonDefaultRobots.length) console.log(`  explicit robots meta: ${nonDefaultRobots.map((r) => r.path + "=" + r.robots_meta).join("; ")}`);
  }
  console.log(`\nWrote ${outPath}`);
}

main().catch((e) => { console.error("ERR", e.stack || e.message); process.exit(1); });
