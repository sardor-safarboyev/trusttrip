import type {
  FacilityStatus,
  PriceBand,
  SourceKind,
  TripType,
  ZoneId,
} from "@/lib/types";

export interface StatusMeta {
  label: string;
  shortLabel: string;
  description: string;
  badge: string;
  dot: string;
  icon: "check" | "x" | "clock" | "help" | "split";
}

export const STATUS_META: Record<FacilityStatus, StatusMeta> = {
  confirmed: {
    label: "Confirmed",
    shortLabel: "Confirmed",
    description:
      "A recent visitor or inspection observed this facility matching the venue's claim.",
    badge: "border-positive/20 bg-positive-soft text-positive",
    dot: "bg-positive",
    icon: "check",
  },
  contradicted: {
    label: "Contradicted",
    shortLabel: "Contradicted",
    description:
      "Recent evidence disagrees with the claim. This is not a finding of fraud.",
    badge: "border-negative/20 bg-negative-soft text-negative",
    dot: "bg-negative",
    icon: "x",
  },
  outdated: {
    label: "Outdated",
    shortLabel: "Outdated",
    description:
      "The last useful evidence is more than 18 months old. It may still be true, but it needs a fresh check.",
    badge: "border-caution/20 bg-caution-soft text-caution",
    dot: "bg-caution",
    icon: "clock",
  },
  unknown: {
    label: "Unknown",
    shortLabel: "Unknown",
    description:
      "There is not enough recent evidence to support or challenge this claim.",
    badge: "border-unknown/20 bg-unknown-soft text-unknown",
    dot: "bg-unknown",
    icon: "help",
  },
  conflicted: {
    label: "Conflicted",
    shortLabel: "Conflicted",
    description:
      "Recent sources disagree. Read the evidence before relying on this facility.",
    badge: "border-conflict/20 bg-conflict-soft text-conflict",
    dot: "bg-conflict",
    icon: "split",
  },
};

export const STATUS_ORDER: FacilityStatus[] = [
  "confirmed",
  "contradicted",
  "outdated",
  "unknown",
  "conflicted",
];

export const SOURCE_META: Record<
  SourceKind,
  { label: string; shortLabel: string; description: string; icon: string }
> = {
  visitor: {
    label: "Visitor report",
    shortLabel: "Visitor",
    description: "First-hand account submitted after a stay.",
    icon: "camera",
  },
  venue: {
    label: "Venue information",
    shortLabel: "Venue",
    description: "Provided by the venue or taken from its own listing.",
    icon: "building",
  },
  inspection: {
    label: "Field inspection",
    shortLabel: "Inspection",
    description: "A structured check by a TrustTrip field partner.",
    icon: "clipboard",
  },
  official: {
    label: "Official source",
    shortLabel: "Official",
    description: "A public register, park authority, or licensed operator.",
    icon: "landmark",
  },
  partner: {
    label: "Partner note",
    shortLabel: "Partner",
    description: "A note supplied by a local tourism partner.",
    icon: "handshake",
  },
};

export const ZONE_META: Record<
  ZoneId,
  { label: string; shortLabel: string; description: string }
> = {
  "charvak-chimgan": {
    label: "Charvak & Chimgan",
    shortLabel: "Charvak",
    description: "Lake shore, mountain ridges, and the Chimgan road.",
  },
  "beldersay-amirsoy": {
    label: "Beldersay & Amirsoy",
    shortLabel: "Beldersay",
    description: "High valleys, cedar slopes, and ski country.",
  },
  "ugam-sukok": {
    label: "Ugam & Sukok",
    shortLabel: "Ugam",
    description: "Spring water, quiet villages, and forest trails.",
  },
  "yangiabad-aktash": {
    label: "Yangiabad & Aktash",
    shortLabel: "Yangiabad",
    description: "Soviet-era mountain town and the Aktash river valley.",
  },
};

export const TRIP_TYPE_META: Record<
  TripType,
  { label: string; shortLabel: string; description: string; icon: string }
> = {
  lake: {
    label: "Lake & water",
    shortLabel: "Lake",
    description: "Swimming, shoreline walks, and boat afternoons.",
    icon: "waves",
  },
  mountain: {
    label: "Mountain air",
    shortLabel: "Mountain",
    description: "Ridge views, cool nights, and trail access.",
    icon: "mountain",
  },
  ski: {
    label: "Ski & snow",
    shortLabel: "Ski",
    description: "Winter slopes, gear storage, and cosy evenings.",
    icon: "snow",
  },
  family: {
    label: "Family friendly",
    shortLabel: "Family",
    description: "Simple layouts and things for younger travellers.",
    icon: "family",
  },
  camping: {
    label: "Camp & hike",
    shortLabel: "Camping",
    description: "Tents, firepits, and days on foot.",
    icon: "tent",
  },
  wellness: {
    label: "Wellness",
    shortLabel: "Wellness",
    description: "Saunas, spring water, and slower mornings.",
    icon: "leaf",
  },
  detox: {
    label: "Digital detox",
    shortLabel: "Detox",
    description: "Patchy signal treated as a feature, not a failure.",
    icon: "moon",
  },
};

export const PRICE_BAND_META: Record<
  PriceBand,
  { label: string; min: number; max: number }
> = {
  "under-500k": { label: "Under 500,000 UZS", min: 0, max: 499_999 },
  "500k-1m": { label: "500,000 – 1,000,000 UZS", min: 500_000, max: 1_000_000 },
  "1m-2m": { label: "1,000,000 – 2,000,000 UZS", min: 1_000_000, max: 2_000_000 },
  "2m-plus": { label: "2,000,000 UZS and up", min: 2_000_000, max: Number.MAX_SAFE_INTEGER },
};

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Lowest price" },
  { value: "recent", label: "Recently checked" },
  { value: "confidence", label: "Most evidence" },
] as const;

export const DEMO_TODAY = new Date("2026-12-01T12:00:00.000Z");
export const DEMO_DISCLAIMER =
  "Demo preview: all evidence, photos, reports, and venue profiles on this site are illustrative sample data, not live verification.";
export const VISUAL_DISCLAIMER =
  "Visual signals are possible differences suggested by a demo image-analysis workflow. Angles, seasons, editing, and renovations can explain them. They are not evidence of fraud and must be checked by a person.";
