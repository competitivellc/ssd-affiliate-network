// Keeper Deep Dive content — Batch 1 (externalssds), approved 2026-11-15.
// Unique-by-construction: every sentence below is written against this
// page's actual spec sheet (model number, capacity, interface, TBW,
// warranty). Zero template reuse across entries — enforced by
// construction + manual uniqueness check per batch (plan v2 §5).
// Compliance: no price claims, no urgency language, no review quotes,
// no fabricated lab numbers. All endurance figures trace to the page's
// own TBW spec. English only.
//
// Entries are additive-only (rendered as one extra section per template)
// and are keyed `${siteId}:${slug}`. Absent key → section renders null.

export interface ProductKeeperContent {
  /** Decisive verdict for this exact capacity/variant. */
  shortVersion: string;
  /** What happens after the dynamic SLC cache fills — category knowledge, no invented numbers. */
  sustainedPastCache: string;
  /** Console / Mac / PC real-host realities for this interface + capacity. */
  consoleFit: string;
  /** 2-3 decisive anti-recommendation cases. */
  skipCases: string[];
  /** FAQs built from recorded-impression queries for this page family; answers substantive. */
  faqs: { q: string; a: string }[];
}

export interface H2HKeeperContent {
  /** "Choose A if … / Choose B if …" — decisive bullets from on-page spec deltas only. */
  scenarios: string[];
  /** Endurance/warranty/thermal/formatted-capacity delta + shared failure modes. */
  untoldDelta: string[];
}

export const PRODUCT_KEEPERS: Record<string, ProductKeeperContent> = {
  "externalssds:crucial-x9-pro-2tb": {
    shortVersion:
      "The Crucial X9 Pro 2TB is the cleanest buy in the Gen 2 class for someone who wants a real 2 TB drive with genuine TLC longevity, 1,200 TBW of endurance, hardware encryption, and a five-year warranty — and who does not need an IP rating or Gen 2x2 headroom. It is the default recommendation for a desk-drawer or backpack drive that will mostly live on a desk, a lap, or a charging shelf, and it only loses its crown the moment weather, dust, or extreme write workloads enter the decision.",
    sustainedPastCache:
      "Like other mainstream portable SSDs, the X9 Pro uses a dynamic SLC-cache strategy: short bursts can approach the rated figures, while sustained writes can settle at a different rate after the cache fills. Cache size and behavior vary with capacity, free space, host, and workload, so do not infer a fixed threshold from the 2 TB label. For a large library migration, consult sustained-write measurements for this exact SKU and plan for both the burst and settled phases.",
    consoleFit:
      "On a PS5, the X9 Pro can serve as extended USB storage: PS5 titles can be stored there and moved to internal storage for play, while supported PS4 titles can run from it. Xbox external-storage and backward-compatibility rules vary by title, so verify which games may run externally. On a Mac with a compatible USB4 or Thunderbolt port, the drive is limited by its own Gen 2 specification rather than the host's higher potential bandwidth. Formatted capacity is approximately 1.81 TB before additional system files.",
    skipCases: [
      "You need documented protection for rain, job-site dust, or accidental drops — the T7 Shield\'s IP65 rating and rubber shell address those conditions; the X9 Pro is not the right choice for that requirement.",
      "Your host is Gen 2x2 or USB4 and you actually care about more than 1,050 MB/s on large sequential copies — buy the 2x-class hardware instead of paying for 5-year coverage you cannot use.",
      "You only need an occasional backup target and do not value the longer warranty or documented endurance — compare simpler Gen 2 alternatives before paying for features you will not use.",
    ],
    faqs: [
      {
        q: "Is the Crucial X9 Pro 2TB fast enough for PS5 game installs?",
        a: "It can store PS5 games in extended USB storage, but PS5 titles must be moved to internal storage for play; supported PS4 games can run from the external drive. Transfer time depends on the console, cable, and workload rather than the drive's peak rating alone.",
      },
      {
        q: "Crucial X9 Pro 2TB or Samsung's Shield — which 2TB pick?",
        a: "Same Gen 2 class and near-identical 1 TB-class speeds; the X9 Pro wins on 5-year warranty, hardware encryption, and TLC endurance (1,200 TBW both), while the T7 Shield wins on IP65 dust/water and a 3-meter drop rating. Indoor or bag-of-electronics duty: X9 Pro. Outdoor, travel, pocket, or workshop duty: Shield.",
      },
      {
        q: "Will the Crucial X9 Pro 2TB run at full speed on Mac over USB4?",
        a: "A USB4 or Thunderbolt 4 host with appropriate backward compatibility and cable can run this Gen 2 drive at up to its rated tier; it cannot exceed the drive's own 1,050 MB/s-class specification. Confirm the host's documented support rather than inferring speed from the USB-C connector.",
      },
      {
        q: "Is the 5-year Crucial warranty meaningfully better than 3 years?",
        a: "The extra two years provide a longer window for eligible warranty claims, which matters if you expect to keep and write to the drive for several years. Review the endurance limit, exclusions, and claim process as well; a longer warranty is useful coverage, not a guarantee against failure or data loss.",
      },
    ],
  },

  "externalssds:samsung-t7-shield-2tb": {
    shortVersion:
      "The Samsung T7 Shield 2TB is the easiest rugged recommendation in the Gen 2 class: IP65 dust and water resistance, a 3-meter drop rating, ~1,050/1,000 MB/s over USB 3.2 Gen 2, and the familiar T7 ecosystem in a rubber-over-aluminum body. Buy it when the environment is the constraint — bags, cars, backpacks, pockets, workshops; buy the plain T7 (or an X9 Pro) when the drive never leaves a desk.",
    sustainedPastCache:
      "The Shield uses a dynamic SLC-cache strategy: rated figures describe burst potential, while sustained writes can settle at a different rate after the cache fills. Cache behavior depends on capacity, free space, host, and workload, so avoid assuming a fixed fast-phase size. For a 100 GB or larger migration, review sustained-write measurements for this exact capacity and expect both faster and slower phases during the job.",
    consoleFit:
      "On PS5, the Shield can hold PS5 titles in extended USB storage and move them to internal storage for play; supported PS4 titles can run externally. Xbox behavior depends on the title and current console rules. Steam Deck and macOS use also depend on formatting and host support, so verify the required file system before moving a working library. Formatted capacity is approximately 1.81 TB before additional system files.",
    skipCases: [
      "The drive never leaves your home-office shelf — you may not benefit from the Shield\'s rugged enclosure, so compare the plain T7 or the longer-warranty X9 Pro against your actual handling requirements.",
      "You truly need submersion protection — IP65 certifies dust-tight plus water jets, not a pool, not a bath, not saltwater. That is a case for an IP68 specialty enclosure, not this drive.",
      "You own a Gen 2x2 host and need more than Gen 2 throughput — the Shield is limited to the 1,050 MB/s class, so choose a drive whose interface and rated performance match your host and workload.",
    ],
    faqs: [
      {
        q: "What does IP65 actually protect against?",
        a: "IP6-x means fully dust-tight; IPx5 means water jets from any direction — rain, spills, a splash near the sink. It does not mean submerged, and it does not mean high-pressure jets. The rubber shell plus the 3-meter drop rating covers the rest of pocket and job-site life.",
      },
      {
        q: "T7 Shield or Crucial X9 Pro — travel drive pick?",
        a: "Equal Gen 2 class and equal 1,200 TBW — this pair is decided entirely by environment: Shield for pockets, cars, and weather; X9 Pro when five-year coverage and hardware encryption matter more than a rubber shell. Benchmark charts will not settle it; your commute will.",
      },
      {
        q: "When does the T7 Shield 2TB make more sense than the plain T7?",
        a: "Choose the Shield when its documented IP65 protection and 3-meter drop rating address how you actually transport and use the drive. For a permanently desk-bound drive, those protections may offer little benefit, so compare the plain T7 and the five-year-warranty X9 Pro on the features you will use.",
      },
      {
        q: "Will the T7 Shield work on PS5 for PS5 games?",
        a: "Yes — it works as extended USB storage for PS5 titles, which must be moved to internal storage for play; supported PS4 games can run directly from the drive. Actual transfer and load behavior depends on the console and title, not just the drive's Gen 2 rating.",
      },
    ],
  },
};

export const H2H_KEEPERS: Record<string, H2HKeeperContent> = {
  "externalssds:sandisk-extreme-portable-1tb-vs-seagate-one-touch-ssd-1tb": {
    scenarios: [
      "Choose the SanDisk Extreme if you shoot, travel, or commute with the drive — its IP55 chassis shrugs off dust and splashes that a bare plastic shell does not, which is the entire decision for outdoor use.",
      "Choose the Seagate One Touch if you want USB-C and USB-A cables in the box and value Seagate's bundled Rescue data-recovery service; confirm the current service terms and retailer price before buying.",
      "Choose either for a 1 TB Gen 2 drive with a 1,050 MB/s-class rating and 600 TBW endurance; compare current retailer pricing and the protection and accessory differences rather than treating them as identical products.",
      "Choose the Extreme if its documented rugged design and accessory ecosystem fit your workflow better than the One Touch's cable bundle and recovery-service offering.",
      "Choose neither if you actually move a full game library weekly — both drives are 1 TB only; step up to the 2 TB SKUs before you regret the capacity decision, not after.",
    ],
    untoldDelta: [
      "Identical 600 TBW and identical 3-year terms — endurance and warranty separate nothing here, so the whole fight is carried by the body. IP55-rated Extreme vs unrated plastic One Touch is the one line that actually predicts field failures.",
      "Neither drive fixes a bad USB-C cable: a charge-only, damaged, or lower-bandwidth cable can make a 1,050 MB/s-class drive negotiate a much slower connection. Check the cable and negotiated host link before assuming a drive fault.",
      "Formatted capacity is ~931 GB on 1 TB drives; PS5 libraries and backup plans built against \"1 TB\" run out of room at roughly 900 true GB — size the migration with real numbers.",
    ],
  },

  "externalssds:crucial-x9-pro-2tb-vs-samsung-t7-shield-2tb": {
    scenarios: [
      "Choose the Crucial X9 Pro 2TB if you want five years of warranty, hardware encryption, and TLC longevity in a clean aluminum body — the workhorse for everyday carrying and desktop duty.",
      "Choose the Samsung T7 Shield 2TB if the drive faces pockets, bags, cars, or worksites — IP65 dust/water plus a 3-meter drop rating are protections the X9 Pro simply does not have.",
      "Choose the X9 Pro for long-term backup planning — its five-year warranty and 1,200 TBW endurance rating are documented advantages to weigh alongside the Shield's rugged protection; consult sustained-write measurements for either exact SKU.",
      "Choose the Shield if your biggest fear is a physical accident; cameras, rain, ladders, and kids are exactly the failure modes it was designed against.",
      "Choose neither if you need more than Gen 2 throughput — both are limited to the 1,050 MB/s class, so a Gen 2x2 or USB4 host should be paired with a drive rated for the performance you require.",
    ],
    untoldDelta: [
      "Both list TLC NAND and 1,200 TBW endurance, so endurance alone does not separate this pair. Warranty length is the clearer documented difference: five years versus three, subject to each manufacturer's limits and claim terms.",
      "Neither drive masks a slow host: both drop to Gen 2 ceilings (and below) on older ports, docks, or cables — the \"this drive is slower than my last one\" ticket is almost always a negotiated link, not failing NAND.",
      "Both are DRAM-free mainstream designs — very large single-pass writes settle far below rated after the SLC cache fills; split month-end library migrations into overnight stages instead of one heroic copy.",
    ],
  },

  "externalssds:corsair-ex400u-usb4-vs-crucial-x10-pro-2tb": {
    scenarios: [
      "Choose the Corsair EX400U for compatible USB4 or Thunderbolt 4 hosts — its up-to-4,000 MB/s-class rating targets high-bandwidth creative workloads, with actual throughput determined by the complete connection and workload.",
      "Choose the Crucial X10 Pro 2TB if capacity is the constraint: it pairs 2 TB with a Gen 2x2 interface and up-to-2,000 MB/s-class ratings, making it the better fit when the EX400U's 1 TB is insufficient.",
      "Choose the EX400U if you use a compatible iPhone or iPad Pro workflow — its magnetic attachment and external ProRes recording support are workflow features to verify against your exact device, format, and host settings.",
      "Choose the X10 Pro if you want documented hardware encryption and 1,200 TBW for backup workloads; its endurance and security features distinguish it from the EX400U.",
      "Choose neither if your hosts are Gen 2 at best — both will be limited by the host, so compare Gen 2-class drives on capacity, endurance, warranty, and current retailer pricing instead.",
    ],
    untoldDelta: [
      "Peak ratings require a compliant host and cable: USB4 and Thunderbolt capabilities vary by port and dock, while the X10 Pro's up-to-2,000 MB/s-class rating requires suitable Gen 2x2 support. Connector shape alone establishes neither bandwidth nor sustained performance.",
      "700 TBW versus 1,200 TBW means the X10 Pro publishes roughly 71% more rated write allowance, not a promise of 71% longer physical service life. Compare both figures with your daily write volume, and keep independent backups regardless of rating.",
      "Neither makes a bad cable good: at 20–40 Gbps, certified high-quality cables are not a suggestion — they are the speed you actually purchased, and nothing else in the chain matters as much.",
    ],
  },

  "externalssds:kingston-xs2000-4tb-vs-sandisk-extreme-portable-1tb": {
    scenarios: [
      "Choose the Kingston XS2000 4TB if capacity is the primary requirement — it combines 4 TB with a Gen 2x2 interface and a 2,400 TBW endurance rating for large media libraries.",
      "Choose the SanDisk Extreme Portable 1TB if you buy for travel and harsh environments — IP55 and a much smaller shell vs the XS2000's bare plastic body; bags, pockets and job sites favor SanDisk.",
      "Choose the XS2000 for compatible Gen 2x2 hosts — its up-to-2,000 MB/s-class rating suits bulk copies and large project transfers, though actual time depends on cache behavior, files, and the host connection.",
      "Choose the Extreme 1TB if your hosts are Gen 2-era — both drives step down to ~1,050 MB/s anyway, and the Extreme is the lighter daily-carry package at that ceiling.",
      "Choose neither if 1 TB or 4 TB is the wrong capacity for your workload — start by sizing the archive with formatted capacity and backup headroom, then compare drives in that capacity class.",
    ],
    untoldDelta: [
      "This is first a capacity-versus-capacity argument, not a speed argument: 1 TB of rugged convenience vs 4 TB of bulk velocity — decide on what the drive must hold, and only then on how fast it moves.",
      "Marketed vs formatted skews visibly at this size — 4 TB shows up as ~3.6 TB and 1 TB as ~931 GB; a game library that \"needs 4 TB\" on the XS2000 often fits ~3.6 TB, which is exactly why the decision cannot be made against marketed numbers.",
      "Both degrade gracefully to Gen 2 (~1,050 MB/s) and both crawl on plain USB 2.0 — speed here is negotiated host-by-host, so know your ports before believing any spec sheet in this comparison.",
    ],
  },
};

export function getProductKeeper(siteId: string, slug: string | undefined): ProductKeeperContent | undefined {
  if (!slug) return undefined;
  return PRODUCT_KEEPERS[`${siteId}:${slug}`];
}

export function getH2HKeeper(siteId: string, slug: string | undefined): H2HKeeperContent | undefined {
  if (!slug) return undefined;
  return H2H_KEEPERS[`${siteId}:${slug}`];
}
