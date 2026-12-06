import type { Product } from "./db";

export type ArchetypeId =
  | "elite-pro-creator"
  | "console-gaming"
  | "rugged-portable"
  | "highspeed-usb-pro"
  | "budget-everyday";

export interface ProseBlock {
  type: "prose";
  title?: string;
  content: string;
}

export interface BulletBlock {
  type: "bullets";
  title?: string;
  items: string[];
}

export interface CalloutBlock {
  type: "callout";
  content: string;
}

export type EditorialBlock = ProseBlock | BulletBlock | CalloutBlock;

export interface DriveArchetype {
  id: ArchetypeId;
  label: string;
  tagline: string;
  blocks: EditorialBlock[];
}

function pick<T>(options: T[]): T {
  return options[Math.floor(Math.random() * options.length)];
}

function fmtCap(gb: number): string {
  return gb >= 1000
    ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)}TB`
    : `${gb}GB`;
}

function fmtSpeed(mbps: number): string {
  return mbps >= 1000 ? `${(mbps / 1000).toFixed(1)} GB/s` : `${mbps} MB/s`;
}

function xferTime(mbps: number, fileGb: number): string {
  const s = (fileGb * 1000) / mbps;
  if (s < 1) return "under a second";
  if (s < 60) return `~${Math.round(s)} seconds`;
  return `~${Math.round(s / 60)} minutes`;
}

function shuffleIn(count: number, pool: string[]): string[] {
  return [...pool].sort(() => Math.random() - 0.5).slice(0, count);
}

// ---- Conditional NAND-aware helpers ----

function endurancePhrase(tbw: number): string {
  if (tbw >= 1000)
    return pick([
      `${tbw.toLocaleString()} TBW is the rated write-endurance figure, providing a useful comparison point for frequent large writes rather than a promise that the drive will never degrade or fail.`,
      `With ${tbw.toLocaleString()} TBW of rated write endurance, this drive offers a substantial published write allowance for professional workloads; actual service life also depends on usage, thermals, handling, and other components.`,
      `${tbw.toLocaleString()} TBW gives creators who regularly write large projects a concrete endurance specification for planning, but important data still needs an independent backup.`,
    ]);
  if (tbw < 500)
    return pick([
      `${tbw.toLocaleString()} TBW is the published write-endurance allowance; compare it with the volume of backups and file transfers you expect rather than treating it as a lifespan guarantee.`,
      `Rated at ${tbw.toLocaleString()} TBW, this drive provides a defined write allowance for comparing typical daily-workload requirements.`,
      `For standard home and office use, ${tbw.toLocaleString()} TBW supplies a concrete endurance figure for workload planning; actual service life is not determined by TBW alone.`,
    ]);
  return pick([
    `${tbw.toLocaleString()} TBW is the published write-endurance rating, a useful workload-planning figure rather than a prediction of exactly how long the drive will last.`,
    `${tbw.toLocaleString()} TBW provides a defined write allowance for regular use; actual longevity also depends on operating conditions and the rest of the device.`,
    `Rated at ${tbw.toLocaleString()} TBW, this drive has a concrete endurance specification to compare against your expected daily writes.`,
  ]);
}

function warrantyPhrase(years: number): string {
  if (years >= 5)
    return pick([
      `The listed ${years}-year limited warranty defines the coverage period; review the manufacturer's terms for endurance limits, exclusions, and claim requirements.`,
      `A ${years}-year limited warranty is the published coverage period, not a guarantee of service life. Keep proof of purchase and check the manufacturer's conditions.`,
      `The ${years}-year warranty gives a clear coverage window for eligible claims; it does not replace backups or guarantee recovery of lost data.`,
    ]);
  return pick([
    `The listed ${years}-year limited warranty is the published coverage period; check its endurance limits and exclusions when planning a workload.`,
    `The ${years}-year limited warranty covers eligible claims under the manufacturer's terms rather than guaranteeing freedom from failure or data loss.`,
  ]);
}

function thermalWarning(speed: number): string | null {
  if (speed <= 2000) return null;
  return pick([
    "High sequential ratings describe transfer potential, not guaranteed sustained throughput. During long writes, controller temperature, cache behavior, the host interface, and enclosure design can all reduce speed; allow ventilation and do not treat the peak figure as a continuous-write promise.",
    "At these speeds, sustained performance depends on more than the interface. Cache exhaustion and thermal management can lower throughput during extended transfers, so large projects should be planned around variable rather than fixed write speeds.",
    "Peak sequential speeds are impressive on paper, but sustained performance depends on thermal design and cache behavior. Throughput may taper during large continuous file transfers, particularly without adequate ventilation.",
  ]);
}

function interfaceSpeedNote(iface: string, readSpeedMbps: number): string | null {
  if (iface !== "USB 3.2 Gen 2" || readSpeedMbps >= 1050) return null;
  return pick([
    "This sequential-read rating is above typical external-HDD sequential rates but below the ratings of faster Gen 2x2 and Thunderbolt SSDs. Actual transfers depend on the host, cable, file mix, and sustained-drive behavior.",
    `${fmtSpeed(readSpeedMbps)} over USB 3.2 Gen 2 is a SATA-class sequential rating on paper. Suitability for direct video editing depends on codec bitrate, timeline complexity, and the complete host connection rather than this figure alone.`,
    "The published throughput is relevant to documents, photos, and backups; higher-bitrate video or heavy direct-edit workflows may benefit from a faster interface. Verify that the host and cable support the drive's rated mode.",
  ]);
}

function capacityCallout(capGb: number): ProseBlock | null {
  if (capGb < 2000) return null;
  return {
    type: "prose",
    title: pick(["Room for Media Libraries", "Capacity at Scale", "Capacity Planning"]),
    content: pick([
      `At ${fmtCap(capGb)}, this drive offers substantial room for photo and video libraries. The number of RAW images or hours of 4K footage it holds depends on file size, codec, and formatting overhead.`,
      `${fmtCap(capGb)} provides headroom for creative workflows — a working photo library, active video projects, and a game library can share one drive if their combined formatted-size requirements fit.`,
      `With ${fmtCap(capGb)} of marketed space, this drive can serve as both active project storage and one copy of a backup. Keep a separate backup of important data and plan against formatted capacity rather than the label alone.`,
    ]),
  };
}

function hostPortCallout(iface: string): string {
  if (iface === "USB4" || iface === "Thunderbolt 4" || iface === "Thunderbolt 3") {
    return pick([
      "Rated throughput depends on a compatible host and cable that support the drive's advertised link rate. USB-C describes connector shape, not speed; check the host's actual USB4 or Thunderbolt capabilities.",
      "A USB4 or Thunderbolt connection with the required link support is needed to approach the drive's advertised speeds. A lower-bandwidth host will negotiate a slower rate, so confirm both port and cable specifications.",
      "Do not infer 40 Gbps support from a USB-C connector alone. Check the computer and cable documentation for the drive's required mode; otherwise expect a fallback rate supported by the whole connection.",
    ]);
  }
  if (iface === "USB 3.2 Gen 2x2") {
    return pick([
      "USB 3.2 Gen 2x2 requires a compatible 20 Gbps host port and cable for its rated mode. Many USB-C ports do not support Gen 2x2, so verify the exact specification rather than relying on the connector or a model-year assumption.",
      "A 20 Gbps Gen 2x2 host is required for full interface bandwidth. Other USB hosts may connect at a lower negotiated rate, but a particular fallback speed is not guaranteed by the USB-C connector alone.",
      "Gen 2x2 support is not standard on every USB-C port. Check the host and cable documentation; without compatible 20 Gbps support, the drive cannot deliver its advertised interface throughput.",
    ]);
  }
  return pick([
    `A host that supports ${iface} and a suitable cable are required for rated throughput. USB-C and USB-A describe connectors, not link speed; lower-bandwidth ports can reduce the negotiated rate.`,
    `Check that the host supports ${iface} rather than relying on connector shape. Backward compatibility and fallback speed depend on both devices and the cable, so rated performance is not assured on every USB port.`,
    `For rated speeds, match ${iface} with a compatible port and cable. Other USB ports may connect at a lower negotiated rate, subject to host, device, and cable compatibility.`,
  ]);
}

function consoleSpeedCallout(readSpeedMbps: number): string | null {
  if (readSpeedMbps <= 1500) return null;
  return pick([
    "A read rating above 1,500 MB/s can exceed what a console's USB connection passes through, so the host interface rather than the SSD's peak rating sets the practical ceiling. Storage and playback rules also vary by console and title.",
    "The console's USB controller and software support limit real-world performance. Expect the drive's standalone rating to be capped where the host cannot sustain it, and verify which games may run from external storage.",
    `${fmtSpeed(readSpeedMbps)} is the standalone sequential-read rating, not a console load-time guarantee. Console USB bandwidth, title support, and whether games run externally or must move to internal storage determine the experience.`,
  ]);
}

// ---- Archetype generators ----

function eliteProCreator(p: Product): DriveArchetype {
  const cap = fmtCap(p.capacity_gb);
  const read = fmtSpeed(p.read_speed_mbps);
  const write = fmtSpeed(p.write_speed_mbps);
  const t50 = xferTime(p.write_speed_mbps, 50);
  const t100 = xferTime(p.write_speed_mbps, 100);

  const idealForPool = [
    `8K and 4K video editors moving large project files between compatible workstations; rated writes imply an idealized ${t50} for 50 GB before real-world overhead`,
    `Photographers transferring large catalogs that benefit from ${cap} of external capacity`,
    `Sound engineers transporting large multi-track session files between compatible hosts`,
    `Creative pros who shuttle work between Mac, PC, and iPad hosts after confirming device support and choosing an appropriate file system`,
    `After Effects and motion graphics artists using external storage for projects whose media and cache requirements fit the sustained connection`,
    `Data scientists managing large datasets on the go with a separate backup for important work`,
    `Video editors whose codec, timeline, and host bandwidth are verified to support direct external editing`,
    `DAW users streaming sample libraries whose bandwidth and latency requirements are supported by the complete host connection`,
    `Professionals comparing the published ${p.tbw.toLocaleString()} TBW endurance rating for frequent-transfer workflows`,
    `Users with a compatible ${p.interface} host and cable who can use the drive's rated interface bandwidth`,
  ];

  const variant = Math.floor(Math.random() * 4);
  let speedProse: string;
  if (variant === 0) {
    speedProse = `The published ratings are ${read} sequential reads and ${write} sequential writes over ${p.interface}. At the rated write speed, idealized transfer times are ${t50} for 50 GB and ${t100} for 100 GB; host limits, cache behavior, file mix, and thermal conditions can increase real-world times.`;
  } else if (variant === 1) {
    speedProse = `${read} reads and ${write} writes are the drive's sequential specifications. Dividing 50 GB and 100 GB by the rated write speed gives theoretical minimums of ${t50} and ${t100}, respectively. Direct editing still depends on codec bitrate, timeline demands, and the complete host connection.`;
  } else if (variant === 2) {
    speedProse = `Creative professionals working with large media files can use the ${read} read and ${write} write ratings to estimate transfer potential. A 50 GB project has an idealized write time of ${t50}, and 100 GB has one of ${t100}; whether proxies are needed depends on the media and editing workload, not these ratings alone.`;
  } else {
    speedProse = `This drive lists ${read} reads and ${write} writes over ${p.interface}. Those are peak sequential figures rather than guarantees of internal-SSD-like behavior: a 50 GB copy has a theoretical ${t50} floor at rated writes, while actual transfers and application performance vary with the host and workload.`;
  }

  const enduranceText = endurancePhrase(p.tbw);
  const warrantyText = warrantyPhrase(p.warranty_years);
  const thermal = thermalWarning(p.read_speed_mbps);
  const capacityBlock = capacityCallout(p.capacity_gb);

  const blocks: EditorialBlock[] = [
    {
      type: "prose",
      title: pick(["Professional Transfer Speeds", "Speed That Changes Your Workflow", "Cutting the Wait"]),
      content: speedProse,
    },
    {
      type: "prose",
      title: pick(["Built for Sustained Workloads", "Endurance You Can Rely On", "Day-In, Day-Out Performance"]),
      content: `${enduranceText} ${warrantyText}`,
    },
    {
      type: "bullets",
      title: "Ideal for",
      items: shuffleIn(3 + Math.floor(Math.random() * 2), idealForPool),
    },
  ];

  if (capacityBlock) blocks.splice(1, 0, capacityBlock);
  if (thermal) blocks.push({ type: "callout", content: thermal });

  blocks.push({
    type: "callout",
    content: `${p.interface} can support direct editing when the host, cable, codec bitrate, and timeline requirements stay within the connection's sustained capabilities; the sequential rating alone does not guarantee seamless high-bitrate playback.`,
  });

  return {
    id: "elite-pro-creator",
    label: "Professional Creator",
    tagline: pick([
      `The ${p.brand_name} ${p.name} lists ${read} sequential reads and ${write} sequential writes over ${p.interface}, with ${cap} of marketed capacity for media workflows.`,
      `${read} reads / ${write} writes via ${p.interface}: the ${p.brand_name} ${p.name} offers rated sequential performance for creators moving large files between compatible hosts.`,
      `${p.interface} storage with published ${read} reads and ${write} writes — the ${p.brand_name} ${p.name} provides ${cap} for creative files, with actual throughput determined by the whole connection and workload.`,
      `The ${p.name} from ${p.brand_name} pairs ${cap} with published ${read} reads and ${write} writes over ${p.interface} for compatible professional workflows.`,
    ]),
    blocks,
  };
}

function consoleGaming(p: Product): DriveArchetype {
  const cap = fmtCap(p.capacity_gb);
  const read = fmtSpeed(p.read_speed_mbps);
  const gamesLow = Math.floor(p.capacity_gb / 80);
  const gamesHigh = Math.floor(p.capacity_gb / 40);

  const gameCountVariants = [
    `${cap} of storage holds an estimated ${gamesLow}-${gamesHigh} AAA titles, depending on install size. That's enough for an active rotation of multiplayer titles alongside a deep single-player backlog.`,
    `Roughly ${gamesLow}-${gamesHigh} AAA games fit on ${cap} — enough to keep your current rotation installed without juggling uninstalls every time a new title drops.`,
    `${cap} translates to about ${gamesLow}-${gamesHigh} modern game installs using an estimated 40-80 GB per title; updates, DLC, other files, and formatting change the usable total.`,
  ];

  const bestPairedPool = [
    "Xbox Series X|S and PlayStation 5 for expanded external game storage",
    "Gaming laptops where internal SSD space runs out fast",
    "Steam Deck and ROG Ally for portable game libraries on the go",
    "Rapid game switching without traditional HDD thrash",
    "Nintendo Switch setups after confirming current external-storage support and formatting requirements",
    "PC gamers who want a dedicated game drive separate from the OS",
    "Game capture and streaming setups needing fast external storage",
    "Multi-console households checking each system's formatting and title-support requirements before sharing a drive",
  ];

  const calloutVariants = [
    "Console support depends on the platform and title. PS5 and Xbox Series X|S restrict which games can run from USB storage, and some optimized titles must be moved to internal storage before play.",
    "External USB storage rules differ between PS4, PS5, Xbox One, and Xbox Series X|S. Verify whether a specific title may run externally or must first be moved to the console's internal SSD.",
    "A drive's sequential rating does not determine console compatibility or load time. Check the console manufacturer's current external-storage rules for each title you intend to play.",
  ];

  const speedCallout = consoleSpeedCallout(p.read_speed_mbps);

  const blocks: EditorialBlock[] = [
    {
      type: "prose",
      title: pick(["Game-Ready Performance", "Built for Fast Loading", "Console-Class Speeds"]),
      content: pick([
        `The ${p.name} is rated at ${read} reads and ${fmtSpeed(p.write_speed_mbps)} writes. Console load times depend on the console's USB implementation, the title, and whether that title is allowed to run from external storage.`,
        `Published sequential ratings of ${read} reads and ${fmtSpeed(p.write_speed_mbps)} writes describe the drive on a compatible host, not a guaranteed console load-time improvement. Verify platform support for each game.`,
        `For a supported gaming PC or console workload, ${read} reads and ${fmtSpeed(p.write_speed_mbps)} writes provide the drive's rated transfer potential. Actual game streaming and level transitions vary with the host and title.`,
      ]),
    },
    {
      type: "prose",
      title: pick(["Capacity for the Modern Library", "Room for Your Collection", "Store More, Delete Less"]),
      content: pick(gameCountVariants),
    },
    {
      type: "bullets",
      title: "Best paired with",
      items: shuffleIn(3 + Math.floor(Math.random() * 2), bestPairedPool),
    },
    {
      type: "callout",
      content: pick(calloutVariants),
    },
  ];

  if (speedCallout) blocks.splice(2, 0, { type: "callout", content: speedCallout });

  return {
    id: "console-gaming",
    label: "Console Expansion",
    tagline: pick([
      `Expand your game library with the ${p.name} — ${cap} of external storage with published ${read} reads for compatible hosts.`,
      `The ${p.brand_name} ${p.name} adds ${cap} of external game storage with ${read} rated reads; verify each console's formatting and title-support rules.`,
      `${cap} at ${read} rated reads — the ${p.name} provides external capacity for a growing game library on supported systems.`,
      `Game storage expanded: ${cap}, ${read} rated reads, and an estimated ${gamesLow}-${gamesHigh} AAA-sized installs before formatting and other files.`,
      `${cap} of external storage with published ${read} reads for gaming PCs and consoles whose current external-storage rules support the intended titles.`,
    ]),
    blocks,
  };
}

function ruggedPortable(p: Product): DriveArchetype {
  const cap = fmtCap(p.capacity_gb);
  const read = fmtSpeed(p.read_speed_mbps);
  const write = fmtSpeed(p.write_speed_mbps);

  const builtForProse = [
    `The ${p.name} is positioned as a rugged-class external drive for travel and field work. Review the manufacturer's exact ingress, drop, and handling ratings rather than assuming every rugged-class model has the same protection.`,
    `The ${p.name} is intended for users who need storage outside a desk environment. Check its documented enclosure and durability specifications for the precise dust, water, and drop protection provided.`,
    `For commuting and location work, the ${p.name} offers a rugged-oriented design. Protection limits vary by model, so confirm the manufacturer's published test conditions and exclusions before exposing it to rough conditions.`,
  ];

  const idealForPool = [
    "Outdoor photographers and drone pilots backing up in the field without a laptop",
    "Field service technicians collecting data on site",
    "Students and commuters comparing documented drop and ingress protection for storage carried in a bag",
    "Adventurers and travelers who need storage that survives the journey",
    "Journalists and documentarians working in unpredictable environments",
    "Construction and industrial sites where dust and drops are routine",
    "Videographers shooting on location who need weather-resistant backup",
    "Anyone who wants storage that keeps up with an active, on-the-go lifestyle",
    "Field workers comparing the published endurance and warranty specifications for regular off-site backups",
  ];

  const speedNote = p.read_speed_mbps > 1000
    ? pick([
        `Alongside its rugged-oriented design, the ${p.name} publishes ${read} sequential reads and ${write} sequential writes; actual transfer performance depends on the host and workload.`,
        `The ${p.name} pairs a travel-focused design with rated ${read} reads and ${write} writes. Direct-edit suitability depends on codec bitrate and sustained host performance as well as these figures.`,
        `For field backups, the ${p.name} lists ${read} reads and ${write} writes. Review both the rated transfer figures and the manufacturer's documented durability limits.`,
      ])
    : `The ${p.name} pairs its rugged-oriented design with ${read} rated reads and ${write} rated writes for compatible backup and transfer workloads.`;

  const endurance = endurancePhrase(p.tbw);
  const warranty = warrantyPhrase(p.warranty_years);

  const blocks: EditorialBlock[] = [
    {
      type: "prose",
      title: pick(["Built for Real-World Conditions", "Tough Enough for Anything", "Engineered for the Field", "Adventure-Ready Storage"]),
      content: pick(builtForProse),
    },
    {
      type: "prose",
      title: pick(["No Speed Sacrifice", "Tough Outside, Fast Inside", "Durable and Quick"]),
      content: `${speedNote} ${endurance} ${warranty}`,
    },
    {
      type: "bullets",
      title: "Ideal for",
      items: shuffleIn(3 + Math.floor(Math.random() * 2), idealForPool),
    },
    {
      type: "callout",
      content: pick([
        `${cap} of rugged-oriented external storage for travel; use appropriate protection and keep a separate backup of important data.`,
        `${cap} of portable capacity for off-site work, with the manufacturer's documented durability limits checked before travel.`,
        `Portable, rugged-oriented ${cap} storage for users who compare both capacity and documented protection ratings.`,
      ]),
    },
  ];

  return {
    id: "rugged-portable",
    label: "Rugged & Portable",
    tagline: pick([
      `The ${p.name} brings ${cap} of rugged-oriented storage with published ${read} reads for compatible travel and field workflows.`,
      `${cap} of rugged-oriented storage with ${read} rated reads — check the manufacturer's exact durability and handling specifications.`,
      `Rugged-oriented ${cap} storage with published ${read} reads for users who need external capacity away from a desk.`,
      `Rugged, portable ${cap} storage with ${read} rated reads; actual protection depends on the manufacturer's stated test conditions and proper handling.`,
    ]),
    blocks,
  };
}

function highspeedUsbPro(p: Product): DriveArchetype {
  const cap = fmtCap(p.capacity_gb);
  const read = fmtSpeed(p.read_speed_mbps);
  const write = fmtSpeed(p.write_speed_mbps);
  const t50 = xferTime(p.write_speed_mbps, 50);

  const proseVariants = [
    `USB 3.2 Gen 2×2 provides up to 20 Gbps of interface bandwidth on a compatible host. The ${p.name} publishes ${read} reads and ${write} writes; at rated writes, 50 GB has an idealized transfer floor of ${t50} before real-world overhead.`,
    `The ${p.brand_name} ${p.name} lists ${read} reads and ${write} writes over USB 3.2 Gen 2×2. Direct video editing depends on codec bitrate, sustained cache behavior, and the complete host connection rather than the interface label alone.`,
    `${read} reads and ${write} writes are the ${p.name}'s published sequential figures over USB 3.2 Gen 2×2. Compare those ratings with your host support and workload instead of treating them as sustained-write measurements.`,
  ];

  const whoItServesPool = [
    "Content creators editing 4K video directly from external storage",
    "Professionals who move large files between Mac and PC daily",
    `Users with Gen 2×2-capable hardware wanting maximum USB throughput`,
    `Photographers managing ${cap}+ photo and video libraries on the go`,
    "Video editors comparing rated interface bandwidth and sustained-write requirements for external storage",
    "IT professionals deploying bootable external drives for diagnostics and recovery",
    "Creative teams sharing project files between workstations without a NAS",
    "Power users who want the fastest USB drive their laptop supports",
    `Professionals comparing the published ${p.tbw.toLocaleString()} TBW endurance rating for frequent large transfers`,
    `Users verifying that their host and cable support ${p.interface} before relying on its rated bandwidth`,
  ];

  const hostNote = hostPortCallout(p.interface);

  const blocks: EditorialBlock[] = [
    {
      type: "prose",
      title: pick(["Pro-Grade USB Performance", "Thunderbolt Alternative", "USB Speed Done Right", "Maximum USB Throughput"]),
      content: pick(proseVariants),
    },
    {
      type: "prose",
      title: "Port Compatibility",
      content: `Rated ${p.interface} performance requires a compatible host port and cable. Other USB connections may negotiate a lower rate or have different format support, so verify the computer and cable specifications rather than relying on connector shape alone.`,
    },
    {
      type: "bullets",
      title: "Who it serves",
      items: shuffleIn(3 + Math.floor(Math.random() * 2), whoItServesPool),
    },
    {
      type: "callout",
      content: hostNote,
    },
  ];

  return {
    id: "highspeed-usb-pro",
    label: "High-Speed USB Pro",
    tagline: pick([
      `The ${p.brand_name} ${p.name} publishes ${write} writes and ${cap} capacity for compatible high-bandwidth USB workflows.`,
      `${read} rated reads, ${write} rated writes, and ${cap} capacity over USB 3.2 Gen 2×2 with a compatible host and cable.`,
      `High-bandwidth USB storage: the ${p.name} lists ${read} reads and ${write} writes for supported Gen 2×2 systems.`,
      `The ${p.brand_name} ${p.name} pairs ${cap} with published ${read} reads over USB 3.2 Gen 2×2 for users with compatible hardware.`,
    ]),
    blocks,
  };
}

function budgetEveryday(p: Product): DriveArchetype {
  const cap = fmtCap(p.capacity_gb);
  const read = fmtSpeed(p.read_speed_mbps);
  const write = fmtSpeed(p.write_speed_mbps);

  const proseVariants = [
    `With ${read} reads and ${write} writes over a USB-C connection, the ${p.name} delivers reliable performance for daily computing needs. Backing up documents, transferring photos from a laptop to a desktop, or storing a media library — it handles routine tasks with consistent speed.`,
    `The ${p.brand_name} ${p.name} publishes ${read} reads and ${write} writes for routine backup, file-transport, and media-storage workloads on a compatible host.`,
    `At ${read} rated reads and ${write} rated writes, the ${p.name} is positioned for everyday storage rather than maximum sequential throughput. Actual transfer time depends on the host, file mix, and sustained behavior.`,
    `${read} reads and ${write} writes are the published sequential figures for everyday tasks such as document archives, photo libraries, and backups; verify device and file-system compatibility before use.`,
  ];

  const greatForPool = [
    "Daily system backups (Time Machine, File History, or rsync)",
    "Expanding a laptop or Chromebook's limited internal storage",
    "School and office file transport between devices",
    "Storing and organizing photo and music libraries",
    "A secondary game library for older or indie titles",
    "Bootable recovery or OS installation media",
    "Media server staging — downloading and organizing files before archiving",
    "A shared family drive for documents, photos, and homework files",
    `Users comparing the published ${p.warranty_years}-year warranty and ${p.tbw.toLocaleString()} TBW endurance rating for routine backups`,
  ];

  const speedCompareVariants = [
    `${read} is the published sequential-read rating. It is useful for comparing everyday transfer potential, but actual speed varies with the host, cable, file mix, and sustained-drive behavior.`,
    `The ${p.name} is positioned for routine storage rather than the highest sequential ratings. For documents, photos, and backups, compare its published read/write figures with the age and interface of the drive you are replacing.`,
    `For everyday use, consider the ${p.name}'s rated throughput alongside capacity, endurance, warranty, and host compatibility rather than assuming a fixed real-world multiplier over another drive.`,
  ];

  const endurance = endurancePhrase(p.tbw);
  const warranty = warrantyPhrase(p.warranty_years);
  const ifaceNote = interfaceSpeedNote(p.interface, p.read_speed_mbps);
  const capacityBlock = capacityCallout(p.capacity_gb);

  const blocks: EditorialBlock[] = [
    {
      type: "prose",
      title: pick(["Solid Everyday Performance", "Reliable Daily Driver", "Practical Performance", "All the Speed You Need"]),
      content: pick(proseVariants),
    },
    {
      type: "prose",
      title: pick(["Practical, Capacity-Focused Design", "Built for Everyday Backups", "Simple, Portable Storage"]),
      content: `${cap} of storage provides generous headroom for everyday files. The compact, lightweight design slips into any bag pocket. ${endurance} ${warranty}`,
    },
    {
      type: "bullets",
      title: "Great for",
      items: shuffleIn(3 + Math.floor(Math.random() * 2), greatForPool),
    },
  ];

  if (capacityBlock) blocks.splice(2, 0, capacityBlock);
  if (ifaceNote) blocks.push({ type: "callout", content: ifaceNote });

  blocks.push({
    type: "callout",
    content: pick(speedCompareVariants),
  });

  return {
    id: "budget-everyday",
    label: "Everyday Storage",
    tagline: pick([
      `${cap} of everyday external storage with published ${read} reads for compatible backup and file-transport workloads.`,
      `${cap} of storage with ${read} rated reads — the ${p.brand_name} ${p.name} provides published specifications for routine external storage.`,
      `The ${p.name}: ${cap}, ${read} rated reads, ${write} rated writes, and a ${p.warranty_years}-year published warranty for everyday backup planning.`,
      `Everyday external storage: ${cap} capacity with published ${read} reads and ${write} writes from ${p.brand_name}.`,
    ]),
    blocks,
  };
}

export function classifyDrive(
  product: Product,
  categorySlug?: string
): DriveArchetype {
  const iface = product.interface;
  const readSpeed = product.read_speed_mbps;
  const name = product.name.toLowerCase();
  const cat = categorySlug || product.category_slug || "";

  if (
    iface === "Thunderbolt 4" ||
    iface === "Thunderbolt 3" ||
    iface === "USB4" ||
    iface === "NVMe PCIe 5.0"
  ) {
    return eliteProCreator(product);
  }

  if (
    cat === "gaming" ||
    /\b(gaming|console|xbox|playstation|game)\b/i.test(name)
  ) {
    return consoleGaming(product);
  }

  if (
    cat === "rugged" ||
    /\b(shield|extreme|rugged|armor|tough|armoured|tactical|field)\b/i.test(name)
  ) {
    return ruggedPortable(product);
  }

  if (iface === "USB 3.2 Gen 2x2" && readSpeed >= 1500) {
    return highspeedUsbPro(product);
  }

  return budgetEveryday(product);
}
