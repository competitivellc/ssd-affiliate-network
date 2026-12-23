#!/usr/bin/env node
// Pull live Bing Webmaster Tools data for both tenants (timestamp-filtered).
//
// IMPORTANT (fixed 2026-12-22): BWMT's GetQueryStats / GetPageStats ignore the
// startDate/endDate query params and return cumulative per-day rows spanning
// the entire history (July 2026 -> today). The previous version of this script
// summed every row and labeled it "14d", overstating every window. This script
// now filters rows client-side on their embedded /Date(ms)/ timestamp (UTC day)
// and aggregates per query/page across the requested window.
//
// Accepted env var names (checked in order, first non-empty wins):
//   1. BING_WMT_API_KEY       (canonical)
//   2. BING_WEBMASTER_API_KEY (legacy)
//
// Usage:
//   node scripts/bing_pull_traffic.js                 # last 14 days (inclusive)
//   node scripts/bing_pull_traffic.js --days=28
//   node scripts/bing_pull_traffic.js --from=2026-11-22 --to=2026-12-04
//   node scripts/bing_pull_traffic.js --from=2026-11-22 --to=2026-12-04 --json
//
// Verified 2026-12-22: --from=2026-11-22 --to=2026-12-04 (GetQueryStats,
// both domains combined) => 26 clicks / 608 impressions; Nov 8-21 => 22c/523i,
// matching the corrected 2026-12-06 audit in AGENTS.md.

const DOMAINS = ["externalssds.com", "portablessds.com"];
const BWMT_BASE = "https://ssl.bing.com/webmaster/api.svc/json";
const DEFAULT_DAYS = 14;

function parseArgs(argv) {
  const opts = { days: DEFAULT_DAYS, from: null, to: null, json: false };
  for (const arg of argv.slice(2)) {
    if (arg === "--json") opts.json = true;
    else if (arg.startsWith("--days=")) opts.days = Math.max(1, parseInt(arg.slice(7), 10) || DEFAULT_DAYS);
    else if (arg.startsWith("--from=")) opts.from = arg.slice(7);
    else if (arg.startsWith("--to=")) opts.to = arg.slice(5);
  }
  return opts;
}

function isoDay(date) {
  return date.toISOString().slice(0, 10);
}

function resolveWindow(opts) {
  let end;
  if (opts.to && /^\d{4}-\d{2}-\d{2}$/.test(opts.to)) {
    end = new Date(`${opts.to}T00:00:00Z`);
  } else {
    const now = new Date();
    end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  }
  let start;
  if (opts.from && /^\d{4}-\d{2}-\d{2}$/.test(opts.from)) {
    start = new Date(`${opts.from}T00:00:00Z`);
  } else {
    start = new Date(end.getTime() - (opts.days - 1) * 86400000);
  }
  return { start: isoDay(start), end: isoDay(end) };
}

// BWMT rows store `Date` as ASP.NET "/Date(1784246400000)/" (UTC midnight).
function rowDay(row) {
  const raw = row && row.Date;
  if (typeof raw !== "string") return null;
  const m = /\/Date\((-?\d+)(?:[+-]\d+)?\)\//.exec(raw);
  if (m) return isoDay(new Date(Number(m[1])));
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  return null;
}

// Same ASP.NET envelope handler as before ({"d":[...]} or bare array).
async function bwmtGet(apiKey, url) {
  const sep = url.includes("?") ? "&" : "?";
  const full = `${url}${sep}apikey=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(full, { headers: { Accept: "application/json" } });
  if (!resp.ok) {
    const body = await resp.text().catch(() => "");
    throw new Error(`BWMT HTTP ${resp.status} ${resp.statusText}${body ? `: ${body.slice(0, 200)}` : ""}`);
  }
  const json = await resp.json();
  return Array.isArray(json) ? json : (json && Array.isArray(json.d) ? json.d : []);
}

async function checkKey() {
  const key = process.env.BING_WMT_API_KEY || process.env.BING_WEBMASTER_API_KEY;
  if (!key) {
    console.log("BING_WMT_API_KEY (or BING_WEBMASTER_API_KEY) not set. Skipping BWMT pull.");
    console.log("To enable: obtain an API key from https://www.bing.com/webmasters (Settings -> API Access) and set BING_WMT_API_KEY before running.");
    return null;
  }
  return key;
}

function inWindow(row, start, end) {
  const day = rowDay(row);
  return !!day && day >= start && day <= end;
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

// Aggregate per-day rows to one row per key across the window.
// Weighted position = impression-weighted average of AvgImpressionPosition.
function aggregateRows(rows, keyField) {
  const map = new Map();
  for (const row of rows) {
    const key = String(row[keyField] ?? row.Query ?? row.Url ?? row.Page ?? "");
    if (!key) continue;
    const imp = num(row.Impressions);
    const clk = num(row.Clicks);
    const pos = num(row.AvgImpressionPosition);
    let acc = map.get(key);
    if (!acc) {
      acc = { key, clicks: 0, impressions: 0, posWeighted: 0, posWeight: 0, days: new Set() };
      map.set(key, acc);
    }
    acc.clicks += clk;
    acc.impressions += imp;
    acc.posWeighted += pos * imp;
    acc.posWeight += imp;
    const d = rowDay(row);
    if (d) acc.days.add(d);
  }
  return [...map.values()].map((a) => ({
    key: a.key,
    clicks: a.clicks,
    impressions: a.impressions,
    ctr: a.impressions > 0 ? a.clicks / a.impressions : 0,
    avgPosition: a.posWeight > 0 ? a.posWeighted / a.posWeight : null,
    days: a.days.size,
  }));
}

function pct(v) {
  return `${(v * 100).toFixed(2)}%`;
}

async function run() {
  const opts = parseArgs(process.argv);
  const apiKey = await checkKey();
  if (!apiKey) return;
  const { start, end } = resolveWindow(opts);
  const days = Math.round((new Date(`${end}T00:00:00Z`) - new Date(`${start}T00:00:00Z`)) / 86400000) + 1;
  const report = { window: { from: start, to: end, days }, tenants: {} };
  let combined = { clicks: 0, impressions: 0 };

  for (const domain of DOMAINS) {
    const siteUrl = `https://${domain}`;
    if (!opts.json) console.log(`\n========== ${domain} (BWMT, ${start} → ${end}, ${days}d) ==========`);
    try {
      const kwRaw = await bwmtGet(apiKey, `${BWMT_BASE}/GetQueryStats?siteUrl=${encodeURIComponent(siteUrl)}&startDate=${start}&endDate=${end}`);
      const kwRows = kwRaw.filter((r) => inWindow(r, start, end));
      const kws = aggregateRows(kwRows, "Query")
        .sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks);
      const totalClicks = kws.reduce((s, r) => s + r.clicks, 0);
      const totalImpressions = kws.reduce((s, r) => s + r.impressions, 0);
      combined.clicks += totalClicks;
      combined.impressions += totalImpressions;

      const pageRaw = await bwmtGet(apiKey, `${BWMT_BASE}/GetPageStats?siteUrl=${encodeURIComponent(siteUrl)}&startDate=${start}&endDate=${end}`);
      const pageRows = pageRaw.filter((r) => inWindow(r, start, end));
      const pages = aggregateRows(pageRows, "Query")
        .sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks);
      const pageClicks = pages.reduce((s, r) => s + r.clicks, 0);
      const pageImpressions = pages.reduce((s, r) => s + r.impressions, 0);

      // Date span actually present in filtered rows (sanity check).
      const allDays = [...new Set([...kwRows, ...pageRows].map(rowDay).filter(Boolean))].sort();

      report.tenants[domain] = {
        totalClicks,
        totalImpressions,
        ctr: totalImpressions > 0 ? totalClicks / totalImpressions : 0,
        topKeywords: kws.slice(0, 20),
        topPages: pages.slice(0, 20),
        pageTotals: { clicks: pageClicks, impressions: pageImpressions },
        dataDays: { min: allDays[0] || null, max: allDays[allDays.length - 1] || null },
      };

      if (!opts.json) {
        console.log(`${days}d TOTAL (GetQueryStats, filtered): clicks=${totalClicks} impressions=${totalImpressions} ctr=${totalImpressions > 0 ? pct(totalClicks / totalImpressions) : "0.00%"}`);
        console.log(`(raw rows: ${kwRaw.length}; in-window rows: ${kwRows.length}; data-day span: ${allDays[0] || "none"} → ${allDays[allDays.length - 1] || "none"})`);
        if (kws.length > 0) {
          console.log(`\nTOP KEYWORDS (${days}d, filtered, aggregated by query):`);
          for (const r of kws.slice(0, 20)) {
            const pos = r.avgPosition == null ? "-" : r.avgPosition.toFixed(1);
            console.log(`  ${r.clicks}c ${r.impressions}i ctr${pct(r.ctr)} pos${pos} | ${r.key.slice(0, 70)}`);
          }
        }
        if (pages.length > 0) {
          console.log(`\nTOP PAGES (${days}d, filtered, aggregated by page; page totals ${pageClicks}c/${pageImpressions}i):`);
          for (const r of pages.slice(0, 20)) {
            const pos = r.avgPosition == null ? "-" : r.avgPosition.toFixed(1);
            console.log(`  ${r.clicks}c ${r.impressions}i ctr${pct(r.ctr)} pos${pos} | ${r.key.slice(0, 110)}`);
          }
        }
      }
    } catch (err) {
      console.log(`  ERR for ${domain}: ${err.message}`);
      report.tenants[domain] = { error: err.message };
    }
  }

  report.combined = {
    clicks: combined.clicks,
    impressions: combined.impressions,
    ctr: combined.impressions > 0 ? combined.clicks / combined.impressions : 0,
  };
  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`\n========== COMBINED (${start} → ${end}, ${days}d) ==========`);
    console.log(`clicks=${combined.clicks} impressions=${combined.impressions} ctr=${combined.impressions > 0 ? pct(combined.clicks / combined.impressions) : "0.00%"}`);
  }
}

run().catch((e) => { console.error("ERR", e.message); process.exit(1); });
