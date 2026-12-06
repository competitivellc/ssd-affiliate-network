import type { Hub, Product } from "./db";

export interface EditorialBlock {
  type: "prose" | "bullets" | "callout" | "comparison";
  title?: string;
  content?: string;
  items?: string[];
  rows?: { label: string; values: string[] }[];
}

export interface HubEditorial {
  summary: string;
  blocks: EditorialBlock[];
}

const VALUE_HUB_DESCRIPTION =
  "Editorial-value picks ranked by overall editorial score, not current price. Compare specifications, endurance, warranty, and features.";

export function getHubDisplayName(hub: Pick<Hub, "hub_type" | "name">): string {
  if (hub.hub_type !== "value") return hub.name;
  return hub.name
    .replace(/^Cheapest\b/i, "Best-Value")
    .replace(/\bmost affordable\b/gi, "best-value");
}

export function getHubDisplayDescription(
  hub: Pick<Hub, "hub_type" | "description">
): string {
  return hub.hub_type === "value" ? VALUE_HUB_DESCRIPTION : hub.description || "";
}

export function getHubIntroHtml(hub: Pick<Hub, "hub_type" | "intro_html">): string {
  if (hub.hub_type !== "value") return hub.intro_html || "";
  return "<p>This editorial-value guide is ordered by overall editorial score, not current price. Compare manufacturer specifications, endurance, warranty, and features to decide which drive best fits your workload.</p>";
}

function pick<T>(options: T[]): T {
  return options[Math.floor(Math.random() * options.length)];
}

function fmtSpeed(mbps: number): string {
  return mbps >= 1000 ? `${(mbps / 1000).toFixed(1)} GB/s` : `${mbps} MB/s`;
}

function fmtCap(gb: number): string {
  return gb >= 1000
    ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)}TB`
    : `${gb}GB`;
}

function linkProduct(p: Product | undefined | null): string {
  if (!p?.slug) return "the top pick";
  return `<a href="/products/${p.slug}" class="text-blue-800 hover:text-blue-900 no-underline font-medium">${p.name}</a>`;
}

function linkProductName(name: string, slug: string): string {
  return `<a href="/products/${slug}" class="text-blue-800 hover:text-blue-900 no-underline font-medium">${name}</a>`;
}

function hostPortWarning(iface: string): string {
  if (iface === "USB4" || iface === "Thunderbolt 4" || iface === "Thunderbolt 3") {
    return pick([
      "These peak speeds demand a 40 Gbps host port. Plugged into a standard USB-C port, the drive negotiates down to the highest common speed — typically 10 Gbps on older hardware.",
      "Full throughput requires a Thunderbolt 4 or USB4 port capable of 40 Gbps. On USB 3.2 Gen 2 hosts, expect Gen 2 speeds — roughly 10 Gbps.",
      "Without a 40 Gbps host port you will not hit rated speeds. Check your laptop or desktop specs before buying — many USB-C ports top out at 10 or 20 Gbps.",
      "A USB-C connector alone does not guarantee 40 Gbps support. Check the host port's published specification and use a cable rated for the required bandwidth.",
    ]);
  }
  if (iface === "USB 3.2 Gen 2x2") {
    return pick([
      'USB 3.2 Gen 2x2 requires a 20 Gbps host port, often labeled "SSP+" or "20 Gbps". Most laptops before 2023 lack this — verify compatibility before purchase.',
      "A 20 Gbps port is mandatory for Gen 2x2 speeds. On standard USB-C (10 Gbps) the drive still works but tops out at roughly half the rated throughput.",
      "Few ultrabooks include true Gen 2x2 ports. If your laptop does not have one, this drive behaves like a fast 10 Gbps USB 3.2 Gen 2 drive.",
    ]);
  }
  return pick([
    "A host and cable that support the drive's advertised mode are required for rated throughput. USB-C and USB-A describe connectors, not link speed; check the actual port specification.",
    "Backward compatibility and fallback rates depend on the host, drive, and cable. Confirm the negotiated interface and file-system support rather than assuming full speed on every USB port.",
    "For rated performance, match the drive with a compatible port and cable. Lower-bandwidth hosts can reduce throughput even when the connector fits.",
  ]);
}

function interfaceBandwidthNote(iface: string): string {
  if (iface === "USB4" || iface === "Thunderbolt 4") {
    return pick([
      "USB4 and Thunderbolt 4 share the same 40 Gbps pipe. Either interface delivers the full bandwidth this drive needs.",
      "The 40 Gbps ceiling of USB4 and Thunderbolt 4 means this drive is not bandwidth-constrained — the NAND and controller set the real-world ceiling.",
      "Unlike USB 3.2 drives, USB4 and Thunderbolt 4 provide headroom beyond what current external SSDs can saturate. Future-proof interface choice.",
      "NVMe drives over Thunderbolt 4 or USB4 unlock the full potential of the NAND — unlike SATA-based externals that bottleneck at 550 MB/s regardless of the host port.",
    ]);
  }
  if (iface === "USB 3.2 Gen 2x2") {
    return pick([
      "At 20 Gbps, USB 3.2 Gen 2x2 doubles standard USB-C bandwidth. This is the interface ceiling — the drive's controller determines how much of it is usable.",
      "USB 3.2 Gen 2x2 sits between standard USB and Thunderbolt in bandwidth. It is fast enough for direct 4K editing but not as widely supported.",
      "The 20 Gbps Gen 2x2 interface gives this drive room to breathe. In practice, real-world throughput lands between 1.5 and 2 GB/s depending on the workload.",
      "Gen 2x2 is a true NVMe pipe — unlike SATA-based USB drives that top out around 550 MB/s, this interface lets the drive's controller stretch its legs.",
    ]);
  }
  return pick([
    "USB 3.2 Gen 2 (10 Gbps) is the most widely supported high-speed USB standard. Nearly every modern laptop and desktop has a port capable of this bandwidth.",
    "Standard USB 3.2 Gen 2 provides 10 Gbps — sufficient for drives in this speed tier. No exotic port requirements.",
    "The 10 Gbps USB 3.2 Gen 2 interface is mature and universal. You will hit this drive's maximum speed on virtually any USB-C port from the last five years.",
    "Over 10 Gbps USB, an NVMe-based external still outperforms a SATA-based one — expect 800-1000 MB/s real-world reads vs. 550 MB/s for SATA, especially with mixed workloads.",
  ]);
}

function enduranceNotice(tbw: number): string {
  if (tbw >= 1000) {
    return pick([
      `With ${tbw.toLocaleString()} TBW endurance, this drive handles years of daily rewrite cycles without issue.`,
      `${tbw.toLocaleString()} TBW rated — well above typical consumer external drives, making it suitable for write-heavy workloads.`,
      `The endurance rating of ${tbw.toLocaleString()} TBW suggests this drive is built for sustained professional use, not occasional backups.`,
      `${tbw.toLocaleString()} TBW lifespan durability means it survives years of rewrites — think daily 4K video transfers, database backups, or OS installations without wearing out.`,
    ]);
  }
  if (tbw >= 500) {
    return pick([
      `${tbw.toLocaleString()} TBW endurance covers moderate daily use. Realistically, most users will replace the drive before wearing it out.`,
      `Rated for ${tbw.toLocaleString()} TBW — sufficient for regular backups and file transfers over a multi-year lifespan.`,
      `With ${tbw.toLocaleString()} TBW, this drive handles a solid mix of daily reads and writes without wearing prematurely.`,
      `${tbw.toLocaleString()} TBW lifespan durability is a solid mid-range rating — enough for regular use with room to spare, and likely to outlast your laptop.`,
    ]);
  }
  return pick([
    `${tbw.toLocaleString()} TBW endurance is on the lower side. For occasional backups and file transport it is fine, but heavy video editors may want a higher-rated drive.`,
    `The ${tbw.toLocaleString()} TBW rating is typical for budget-oriented external SSDs. Fine for light use, but not designed for constant rewrite cycles.`,
    `At ${tbw.toLocaleString()} TBW, this drive prioritizes affordability over endurance. It works well for typical consumer use but is not ideal for CCTV recording or continuous writes.`,
    `${tbw.toLocaleString()} TBW is the published endurance allowance; compare it with your expected daily writes and consider a higher-rated model for continuous-write workloads.`,
  ]);
}

export function generateUseCaseEditorial(
  products: Product[],
  hubName: string
): HubEditorial {
  const top = products[0];
  const count = products.length;
  const speedRange =
    products.length > 1
      ? `${fmtSpeed(products[products.length - 1].read_speed_mbps)} to ${fmtSpeed(products[0].read_speed_mbps)}`
      : fmtSpeed(top?.read_speed_mbps ?? 0);

  const avgSpeed = products.reduce((s, p) => s + p.read_speed_mbps, 0) / products.length;
  const highSpeed = avgSpeed > 2000;
  const hasThunderbolt = products.some(p =>
    p.interface?.includes("Thunderbolt") || p.interface === "USB4"
  );
  const isSlow = products.every(p => p.read_speed_mbps < 1050);
  const hasLargeCapacity = products.some(p => p.capacity_gb >= 2000);

  const conditionalBlocks: EditorialBlock[] = [];

  if (highSpeed) {
    conditionalBlocks.push({
      type: "callout",
      content: pick([
        "These speeds push into Thunderbolt and USB4 territory — verify your host port supports at least 20 Gbps before expecting full performance.",
        "Speeds in this range typically require a Thunderbolt or USB4 host port. Standard USB 3.2 Gen 2 caps out around 10 Gbps, leaving performance on the table.",
        "Hit these speeds only with a compatible high-bandwidth host port. On a standard USB-C port, expect throughput to settle at the port's own limit.",
      ]),
    });
  }

  if (hasThunderbolt) {
    const tbDrive = products.find(p => p.interface?.includes("Thunderbolt") || p.interface === "USB4");
    conditionalBlocks.push({
      type: "callout",
      content: pick([
        tbDrive
          ? `The ${linkProduct(tbDrive)} uses ${tbDrive.interface}, which requires a host port that supports 40 Gbps — verify your laptop or motherboard specifications before purchase.`
          : `One or more drives use ${tbDrive?.interface || "Thunderbolt/USB4"}. These require a host port that supports 40 Gbps — verify your laptop or motherboard specifications before purchase.`,
        `${tbDrive?.interface || "Thunderbolt/USB4"} drives demand a 40 Gbps host port. Without one, the drive negotiates down to your port's maximum speed, leaving most of its performance untapped.`,
        `Before buying a ${tbDrive?.interface || "Thunderbolt/USB4"} drive, confirm your computer's port supports 40 Gbps. Many USB-C ports on older hardware top out at 10 Gbps, which defeats the purpose of a high-speed external SSD.`,
      ]),
    });
  }

  if (isSlow) {
    conditionalBlocks.push({
      type: "callout",
      content: pick([
        "These speeds are comparable to SATA SSDs. Fine for everyday use and external backups, but not suited for video editing or large file transfers where NVMe-class performance matters.",
        "In this speed range, the interface bottleneck is rarely the issue — these drives deliver SATA-equivalent bandwidth, adequate for documents and media libraries.",
        "Sub-1 GB/s performance mirrors the best SATA SSDs. Adequate for boot drives and general storage, but video editors and power users will want an NVMe upgrade.",
        "The SATA ceiling of ~550 MB/s means these drives top out well below what NVMe-based externals deliver — fine for documents and backups, but expect longer waits on large media files.",
        "Most drives in this tier use SATA-based controllers rather than NVMe, which caps real-world throughput around 550 MB/s. If you frequently transfer 4K footage or large datasets, an NVMe external will save significant time.",
      ]),
    });
  }

  if (hasLargeCapacity) {
    conditionalBlocks.push({
      type: "prose",
      title: pick(["Cost Considerations", "Capacity Value", "Storage Economics"]),
      content: pick([
        "At multi-terabyte capacities, plan against formatted space rather than the label on the box. Leave headroom for the file system, scratch files, and future library growth.",
        "Large SSDs can consolidate active projects and backups, but important data still needs an independent second copy. Capacity alone is not a redundancy strategy.",
        "For archival use, compare current total cost, interface, endurance, and warranty with other storage types. The right choice depends on access frequency and workload, not capacity alone.",
      ]),
    });
  }

  const possibleBullets = [
    `${top?.overall_score?.toFixed(1) || "N/A"}/10 overall score from our scoring rubric`,
    `${fmtSpeed(top?.read_speed_mbps ?? 0)} reads, ${fmtSpeed(top?.write_speed_mbps ?? 0)} writes via ${top?.interface || "USB"}`,
    `${fmtCap(top?.capacity_gb ?? 0)} capacity with ${top?.tbw?.toLocaleString() || "N/A"} TBW endurance`,
    `${top?.warranty_years || 0}-year warranty for long-term reliability`,
    `${top?.interface || "USB"} interface with ${
      top?.interface === "USB4" || top?.interface === "Thunderbolt 4" || top?.interface === "Thunderbolt 3"
        ? "40 Gbps"
        : top?.interface?.includes("2x2")
          ? "20 Gbps"
          : "10 Gbps"
    } bandwidth`,
    `${top?.tbw?.toLocaleString() || "N/A"} TBW lifespan durability rating for long-term reliability`,
    `Published ${top?.tbw?.toLocaleString() || "N/A"} TBW endurance for comparing expected write workloads`,
    `Compatibility planning for a ${top?.interface || "USB"} host and cable that support the rated interface mode`,
  ];

  const bulletCount = 2 + Math.floor(Math.random() * 3);
  const shuffledBullets = [...possibleBullets].sort(() => Math.random() - 0.5);
  const selectedBullets = shuffledBullets.slice(0, bulletCount);

  const proseBlock: EditorialBlock = {
    type: "prose",
    title: pick(["What to Look For", "Key Considerations", "Shopping Guide", "What Matters Most"]),
    content: pick([
      `When choosing an external SSD for ${hubName.toLowerCase()}, pay close attention to the interface. Drives here range from ${speedRange}. ${top ? `Our top pick, the ${linkProduct(top)}, exemplifies what to look for in this category.` : ""} USB 3.2 Gen 2 is sufficient for most users, but Thunderbolt and USB4 models unlock higher throughput for demanding workflows.`,
      `Capacity is a primary consideration for ${hubName.toLowerCase()}. These drives span ${speedRange} in rated read performance. ${top ? `The ${linkProduct(top)} illustrates how capacity and interface affect workflow fit.` : ""} Match marketed capacity with the formatted space and backup headroom your workload requires.`,
      `Form factor matters for ${hubName.toLowerCase()}. The drives in this category offer ${speedRange} read speeds. ${top ? `A drive like the ${linkProduct(top)} demonstrates the form factor trade-offs.` : ""} Pocket-sized NVMe enclosures suit on-the-go professionals, while larger desktop-class drives often include additional cooling or sustained performance features.`,
      `A balance of rated speed, capacity, endurance, and warranty defines the best ${hubName.toLowerCase()} options. With read ratings spanning ${speedRange}, ${top ? `the ${linkProduct(top)} is a strong contender,` : "the right choice"} depending on whether your priority is throughput, storage volume, or portability.`,
    ]),
  };

  const bulletsBlock: EditorialBlock = {
    type: "bullets",
    title: pick([
      top?.name ? `Why ${linkProduct(top!)} Stands Out` : "Why Our Top Pick Stands Out",
      top?.name ? `${linkProduct(top!)} at a Glance` : "The Top Pick at a Glance",
      top?.name ? `What Sets ${linkProduct(top!)} Apart` : "What Sets This Drive Apart",
      `Key Highlights`,
    ]),
    items: selectedBullets,
  };

  const calloutBlock: EditorialBlock = {
    type: "callout",
    content: pick([
      "Drives are ordered by editorial assessment of manufacturer specifications and corroborated third-party information, not live retailer price. Check retailers for current purchase terms.",
      "Published sequential figures are not guaranteed sustained measurements. Host interface, cable, cache behavior, file mix, and thermals can all affect transfers.",
      "Editorial scores help compare specification profiles and workflow fit; they are not laboratory benchmark results or current-price rankings.",
    ]),
  };

  const summary = pick([
    `We have evaluated ${count} drives to find the best ${hubName.toLowerCase()}. ${top ? `The ${linkProduct(top)} leads our ranking with ${top.overall_score.toFixed(1)}/10 and ${fmtSpeed(top.read_speed_mbps)} sequential reads.` : "The top pick leads our ranking."}`,
    `${hubName} — after evaluating ${count} models side by side, ${top ? `the ${linkProduct(top)} earned our recommendation with a ${top.overall_score.toFixed(1)}/10 rating.` : "our top pick earned the recommendation."}`,
    `Our scoring rubric rates ${count} drives for ${hubName.toLowerCase()}. ${top ? `The ${linkProduct(top)} scored ${top.overall_score.toFixed(1)}/10, delivering ${fmtSpeed(top.read_speed_mbps)} sequential reads.` : "The top pick led the pack."}`,
  ]);

  const blocks: EditorialBlock[] = Math.random() > 0.5
    ? [proseBlock, ...conditionalBlocks, bulletsBlock, calloutBlock]
    : [bulletsBlock, proseBlock, ...conditionalBlocks, calloutBlock];

  return { summary, blocks };
}

export function generatePerformanceEditorial(
  products: Product[],
  hubName: string
): HubEditorial {
  const top = products[0];
  const speeds = products.map(p => p.read_speed_mbps);
  const avgSpeed = speeds.reduce((a, b) => a + b, 0) / speeds.length;
  const fastest = products.filter(
    (p) => p.read_speed_mbps >= (products[0]?.read_speed_mbps ?? 0) * 0.95
  );
  const highestInterface = top?.interface || "USB 3.2 Gen 2";
  const hasThunderbolt = products.some(p =>
    p.interface?.includes("Thunderbolt") || p.interface === "USB4"
  );
  const highSpeed = avgSpeed > 2000;
  const isSlow = speeds.every(s => s < 1050);
  const hasLargeCapacity = products.some(p => p.capacity_gb >= 2000);

  const conditionalBlocks: EditorialBlock[] = [];

  if (highSpeed) {
    conditionalBlocks.push({
      type: "callout",
      content: pick([
        "High sequential ratings describe transfer potential, not guaranteed sustained throughput. Long writes can be limited by cache behavior and thermal management, so allow ventilation and avoid treating peak figures as continuous-write promises.",
        "Sustained performance depends on the controller, NAND, cache, enclosure, host, and workload. A rated peak should not be interpreted as the speed of an hours-long copy without supporting evidence.",
        "For large continuous transfers, compare documented thermal and sustained-write information where available. Rated sequential speed alone does not establish performance after cache exhaustion.",
      ]),
    });
  }

  if (hasThunderbolt) {
    const tbDrive = products.find(p => p.interface?.includes("Thunderbolt") || p.interface === "USB4");
    conditionalBlocks.push({
      type: "callout",
      content: pick([
        `Thunderbolt and USB4 drives require a 40 Gbps host port. Standard USB-C ports max out at 10 Gbps, so check your machine's port specs before buying.`,
        `To hit the advertised speeds of ${tbDrive?.interface || "these drives"}, your host must support 40 Gbps over USB-C. Many 2021-2023 laptops ship with 10 Gbps or 20 Gbps ports only${tbDrive ? ` — the ${linkProduct(tbDrive)} is a good example of the performance at stake` : ""}.`,
        `A 40 Gbps host port is non-negotiable for Thunderbolt/USB4 drives. Without it, you are paying for bandwidth you cannot use.`,
      ]),
    });
  }

  if (isSlow) {
    conditionalBlocks.push({
      type: "callout",
      content: pick([
        "These speeds align with SATA SSD performance. The interface is likely USB 3.2 Gen 1 (5 Gbps) or SATA-based NVMe — sufficient for everyday use but not for creative production workflows.",
        "In this performance tier, the bottleneck is the drive's internal controller rather than the USB interface. Budget-friendly, but plan for longer transfer times with large media files.",
        "Sub-1 GB/s drives occupy the value segment. They handle documents, photos, and system backups capably, but 4K video editors should budget for a faster NVMe model.",
        "Sub-1 GB/s sequential ratings are relevant to routine backups and file transport. Higher-bitrate video or heavy direct-edit workflows may benefit from a faster interface and documented sustained performance.",
        "Unlike NVMe drives that pipe through multiple PCIe lanes, these SATA-based externals are limited by the AHCI protocol. Fine for everyday use, but a bottleneck for creative pros.",
      ]),
    });
  }

  if (hasLargeCapacity) {
    conditionalBlocks.push({
      type: "prose",
      title: pick(["Capacity vs. Cost", "Storage Economics", "Value at Scale"]),
      content: pick([
        "At multi-terabyte capacities, plan against formatted space and leave headroom for scratch files, future projects, and a separate backup. Capacity alone does not provide redundancy.",
        "Large SSDs can consolidate active projects and backup copies, but important data still belongs on at least one additional independent device or service.",
        "For archival and active-project use, compare current total cost, interface, endurance, and warranty with the alternatives. Capacity and rated speed alone do not establish the best long-term value.",
      ]),
    });
  }

  const summary = pick([
    `${hubName} ranked by sequential read speed. ${top ? `The ${linkProduct(top)} leads at ${fmtSpeed(top.read_speed_mbps)},` : "The leader tops the charts at"} with ${fastest.length} drives within 5% of the top speed.`,
    `We compared manufacturer-rated specifications for ${products.length} drives to find the highest-rated options for ${hubName.toLowerCase()}. ${top ? `The ${linkProduct(top)} lists ${fmtSpeed(top.read_speed_mbps)} sequential reads.` : "The top-rated option leads the list."}`,
    `Speed comparison for ${hubName.toLowerCase()}. ${top ? `${linkProduct(top)} achieves ${fmtSpeed(top.read_speed_mbps)} sequential reads,` : "The leader achieves top speeds,"} with ${fastest.length - 1} other drives within striking distance.`,
  ]);

  const breakdownContent = pick([
    `Interface bandwidth sets a theoretical ceiling, while actual speed depends on the controller, NAND, cache, thermals, host, and workload. ${top ? `The ${linkProduct(top)} publishes ${fmtSpeed(top.read_speed_mbps)} reads and ${fmtSpeed(top.write_speed_mbps)} writes over ${highestInterface}` : "The top drive lists the highest figures"}. Direct-editing suitability also depends on codec bitrate and timeline requirements.`,
    `Sequential ratings do not prove sustained throughput. ${top ? `The ${linkProduct(top)} lists ${fmtSpeed(top.read_speed_mbps)} reads over ${highestInterface}` : "The top drive lists the highest read rating"}; long transfers can settle at a different rate after cache exhaustion or thermal limits are reached.`,
    `The comparison uses published specifications rather than independent lab measurements. ${top ? `The ${linkProduct(top)} lists ${fmtSpeed(top.read_speed_mbps)} reads and ${fmtSpeed(top.write_speed_mbps)} writes` : "The top drive leads on published figures"}. ${highestInterface} supplies potential bandwidth, but the complete host and drive determine usable throughput.`,
  ]);

  const blocks: EditorialBlock[] = [
    {
      type: "prose",
      title: pick(["Performance Breakdown", "Speed Analysis", "Benchmark Results", "What the Numbers Mean"]),
      content: breakdownContent,
    },
    ...conditionalBlocks,
    {
      type: "comparison",
      title: pick(["Speed Leaderboard", "Performance Comparison", "Read/Write Benchmarks", "Sequential Speeds"]),
      rows: products.slice(0, 5).map((p) => ({
        label: p.name,
        values: [
          `${fmtSpeed(p.read_speed_mbps)} read`,
          `${fmtSpeed(p.write_speed_mbps)} write`,
          p.interface,
        ],
      })),
    },
    {
      type: "callout",
      content: hostPortWarning(highestInterface),
    },
  ];

  return { summary, blocks };
}

export function generateValueEditorial(
  products: Product[],
  hubName: string
): HubEditorial {
  const top = products[0];
  const tipsPool = [
    "Check the manufacturer's warranty period, endurance limit, exclusions, and claim requirements",
    "Match the drive's interface to the host port and cable; a USB-C connector alone does not establish link speed",
    "Compare marketed capacity with the formatted space required for your library, backups, and future growth",
    "Review the TBW endurance rating against the amount you expect to write rather than treating it as a lifespan guarantee",
    "Check which cables and adapters are documented in the box before budgeting for accessories",
    "For travel, compare the manufacturer's exact drop, dust, and water-resistance ratings instead of assuming rugged-class models are equivalent",
    "Use the retailer links to compare current total cost, availability, shipping, and return terms before purchasing",
    "Keep a separate backup of important data; a portable SSD is not a complete backup strategy by itself",
  ];

  const tipCount = 3 + Math.floor(Math.random() * 3);
  const shuffledTips = [...tipsPool].sort(() => Math.random() - 0.5);
  const selectedTips = shuffledTips.slice(0, tipCount);

  const summary = pick([
    top
      ? `${hubName}: ${products.length} editorial-value picks led by ${linkProduct(top)} and ordered by overall editorial score, not current retailer price.`
      : `${hubName}: ${products.length} editorial-value picks ordered by overall editorial score, not current retailer price.`,
    `We compared ${products.length} drives for ${hubName.toLowerCase()} across specifications, capacity, endurance, warranty, and workflow fit. The order uses editorial score, not live pricing.`,
    `${hubName}: budget-focused recommendations ranked by editorial assessment. Check the retailer links for current pricing and availability before choosing.`,
  ]);

  return {
    summary,
    blocks: [
      {
        type: "prose",
        title: pick(["How These Value Picks Work", "Value Beyond the Price Tag", "What the Ranking Means"]),
        content: (() => {
          const pool = [
            top
              ? `The ${linkProduct(top)} leads this list because of its overall editorial score. That assessment considers documented capabilities and workflow fit; it does not mean this drive is currently the cheapest. Compare the specification trade-offs below, then check retailers for current pricing.`
              : `This list is ordered by overall editorial score, not current price. Compare the specification trade-offs below, then check retailers for current pricing.`,
            `For ${fmtCap(top?.capacity_gb ?? 0)} drives, useful value comes from the combination of capacity, interface, endurance, warranty, and documented features. No single specification proves that a drive is the best deal for every buyer.`,
            `These ${products.length} drives are ranked by editorial assessment rather than a live cost-per-gigabyte calculation. Use the comparison to narrow your options and the retailer links to evaluate current purchase terms.`,
          ];
          return pick(pool);
        })(),
      },
      {
        type: "bullets",
        title: pick(["Smart Buying Tips", "Money-Saving Advice", "Value Checklist", "How to Maximize Your Budget"]),
        items: selectedTips,
      },
      {
        type: "callout",
        content: pick([
          "This guide is ordered by editorial score, not live price. Check each retailer for current pricing, availability, shipping, and return terms.",
          "Editorial scores help narrow the options; they do not identify the lowest current offer. Confirm purchase terms with the retailer before buying.",
          "Affiliate links may earn us a commission at no extra cost to you. Current prices and availability are supplied by the retailer, not presented here as a live feed.",
        ]),
      },
    ],
  };
}

// Surgical hub CTR overrides (2026-08-21): GSC 90d shows 2 hub intents
// ranking with high impressions but 0% CTR — the SERP snippet doesn't
// match the exact query phrase the user typed. Override ONLY these
// tenant+slug pairs; every other hub keeps its generic recipe.
// Titles ≤58 chars so Google (~60) and Bing (~65) don't truncate.
// No href/rel/tag change; Amazon Pol §2(b) unaffected.
export const HUB_TITLE_OVERRIDES: Record<string, { title: string; h1: string; meta: string }> = {
  "externalssds-best-ssd-for-xbox": {
    title: "Best External SSD for Xbox (2026) — Specs & Compatibility",
    h1: "Best External SSD for Xbox — Specs & Compatibility (2026)",
    meta: "Best external SSD for Xbox (2026): compare 18 models by rated speed, capacity, endurance, warranty, and console compatibility. Ranked by editorial score, with retailer links.",
  },
  "externalssds-best-ssd-for-mac": {
    title: "Best External SSD for MacBook (2026) — Specs & Compatibility",
    h1: "Best External SSD for MacBook — Specs & Compatibility (2026)",
    meta: "Best external SSD for MacBook (2026): compare APFS, Thunderbolt/USB4 interfaces, rated speed, endurance, and warranty. Ranked by editorial score, with retailer links.",
  },
  "portablessds-cheapest-1tb-portable-ssd": {
    title: "1TB Portable SSD Value Picks (2026) — Specs & Warranty",
    h1: "1TB Portable SSD Value Picks — Ranked by Editorial Score",
    meta: "1TB portable SSD value picks (2026): compare 17 models by rated speed, endurance, warranty, and features. Ordered by editorial score, not current price; retailer links included.",
  },
};

export function getHubEditorial(
  hubType: string,
  products: Product[],
  hubName: string
): HubEditorial | null {
  if (products.length === 0) return null;
  switch (hubType) {
    case "use-case":
      return generateUseCaseEditorial(products, hubName);
    case "performance":
      return generatePerformanceEditorial(products, hubName);
    case "value":
      return generateValueEditorial(products, hubName);
    default:
      return null;
  }
}
