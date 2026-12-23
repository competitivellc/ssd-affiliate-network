// Regenerates src/lib/noindex.ts from the approved triage CSV
// (exports/audits/2026-12-22-noindex-candidates.csv) minus the approved
// high-score reserve exemptions. Run: node scripts/generate_noindex_list.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = path.join(root, "exports/audits/2026-12-22-noindex-candidates.csv");
const outPath = path.join(root, "src/lib/noindex.ts");

// Owner-approved exemptions: high-scoring / high-demand reserve models.
const EXEMPT = new Set([
  "externalssds.com|/products/crucial-x10-pro-2tb",
  "externalssds.com|/products/sandisk-extreme-pro-portable-1tb",
  "portablessds.com|/products/samsung-t9-portable",
]);

const rows = fs.readFileSync(csvPath, "utf8").trim().split(/\r?\n/).slice(1);
const sets = { externalssds: new Set(), portablessds: new Set() };
let skipped = 0;
for (const row of rows) {
  const cols = row.split(",");
  const domain = cols[0];
  const p = cols[1];
  if (EXEMPT.has(`${domain}|${p}`)) {
    skipped++;
    continue;
  }
  const tenant = domain === "externalssds.com" ? "externalssds" : "portablessds";
  sets[tenant].add(p);
}

const fmt = (set) =>
  [...set].sort().map((p) => `    ${JSON.stringify(p)},`).join("\n");

const content = `// Approved noindex list (Phase 1, owner-approved 2026-12-22).
// Source: exports/audits/2026-12-22-noindex-candidates.csv minus approved
// high-score reserve exemptions. Indexation only: no URL removal, no
// href/rel/target/tag/linkCode/data-affiliate/disclosure change.
// Regenerate with: node scripts/generate_noindex_list.js

const NOINDEX_PATHS: Record<string, Set<string>> = {
  externalssds: new Set([
${fmt(sets.externalssds)}
  ]),
  portablessds: new Set([
${fmt(sets.portablessds)}
  ]),
};

function normalize(p: string): string {
  const clean = p.split("?")[0].split("#")[0];
  return clean.replace(/\\/+$/, "") || "/";
}

function resolveSet(tenantId: string): Set<string> | undefined {
  if (NOINDEX_PATHS[tenantId]) return NOINDEX_PATHS[tenantId];
  for (const id of Object.keys(NOINDEX_PATHS)) {
    if (tenantId.startsWith(id)) return NOINDEX_PATHS[id];
  }
  return undefined;
}

export function isNoindexedPath(tenantId: string, p: string): boolean {
  const set = resolveSet(tenantId);
  return set ? set.has(normalize(p)) : false;
}

export function hasNoindexPath(tenantId: string, slug: string, prefix: string): boolean {
  return isNoindexedPath(tenantId, \`/\${prefix}/\${slug}\`);
}
`;

fs.writeFileSync(outPath, content);
console.log(
  `Wrote ${outPath}: externalssds=${sets.externalssds.size}, portablessds=${sets.portablessds.size}, exempted=${skipped}`,
);
