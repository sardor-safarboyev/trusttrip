export const FACILITY_STATUSES = [
  "confirmed",
  "contradicted",
  "outdated",
  "unknown",
  "conflicted",
] as const;

export type FacilityStatus = (typeof FACILITY_STATUSES)[number];

export const SOURCE_KINDS = [
  "visitor",
  "venue",
  "inspection",
  "official",
  "partner",
] as const;

export type SourceKind = (typeof SOURCE_KINDS)[number];

export const ZONES = [
  "charvak-chimgan",
  "beldersay-amirsoy",
  "ugam-sukok",
  "yangiabad-aktash",
] as const;

export type ZoneId = (typeof ZONES)[number];

export const TRIP_TYPES = [
  "lake",
  "mountain",
  "ski",
  "family",
  "camping",
  "wellness",
  "detox",
] as const;

export type TripType = (typeof TRIP_TYPES)[number];

export const PRICE_BANDS = [
  "under-500k",
  "500k-1m",
  "1m-2m",
  "2m-plus",
] as const;

export type PriceBand = (typeof PRICE_BANDS)[number];

export const OBSERVED_STATUSES = [
  "confirmed",
  "contradicted",
  "unknown",
] as const;

export type ObservedStatus = (typeof OBSERVED_STATUSES)[number];

export interface Photo {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface EvidenceItem {
  id: string;
  facilityId: string;
  status: FacilityStatus;
  sourceKind: SourceKind;
  sourceLabel: string;
  sourceDetail: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  note: string;
  photo?: Photo;
  confidence: "high" | "medium" | "low";
  demo: true;
}

export interface Facility {
  id: string;
  label: string;
  icon: string;
  category: "Essentials" | "Comfort" | "Food" | "Outdoors" | "Wellness" | "Family";
  advertisedClaim: string;
  status: FacilityStatus;
  lastCheckedAt: string | null;
  visitorNote: string;
  /** Evidence ids are resolved against the destination evidence collection. */
  evidenceIds: string[];
}

export interface VisualSignal {
  id: string;
  label: string;
  observation: string;
  confidence: "low" | "medium";
  caveat: string;
}

export interface VisualComparison {
  id: string;
  title: string;
  summary: string;
  advertised: Photo & {
    sourceLabel: string;
    date: string;
  };
  reality: Photo & {
    sourceLabel: string;
    date: string;
  };
  signals: VisualSignal[];
  method: "demo-heuristic";
  disclaimer: string;
}

export interface FacilityUpdate {
  facilityId: string;
  status: ObservedStatus;
  note?: string;
}

export interface VisitorReport {
  id: string;
  destinationId: string;
  author: string;
  authorInitials: string;
  visitedAt: string;
  submittedAt: string;
  rating: number;
  tripType: TripType;
  notes: string;
  photos: Photo[];
  facilityUpdates: FacilityUpdate[];
  source: "seed" | "local";
  demo: boolean;
}

export interface VenueContact {
  phone: string;
  email: string;
  telegram: string;
  website: string;
}

export interface VenueInfo {
  name: string;
  type: string;
  operator: string;
  description: string;
  priceFrom: number;
  priceUnit: "night" | "person";
  checkIn: string;
  checkOut: string;
  contact: VenueContact;
  policies: string[];
  claimsUpdatedAt: string;
  responseRate: number;
}

export interface Highlight {
  icon: string;
  title: string;
  description: string;
}

export interface PracticalNote {
  icon: string;
  label: string;
  value: string;
}

export interface Destination {
  id: string;
  name: string;
  localName: string;
  area: string;
  zone: ZoneId;
  coordinates: { lat: number; lng: number };
  tagline: string;
  summary: string;
  description: string[];
  heroImage: Photo;
  gallery: Photo[];
  tripTypes: TripType[];
  highlights: Highlight[];
  bestFor: string;
  bestSeason: string;
  driveTime: string;
  venue: VenueInfo;
  facilities: Facility[];
  evidence: EvidenceItem[];
  comparisons: VisualComparison[];
  reports: VisitorReport[];
  practical: PracticalNote[];
  evidenceUpdatedAt: string;
  featured: boolean;
  accent: "lake" | "pine" | "sun" | "clay";
}

export interface Contribution {
  id: string;
  destinationId: string;
  author?: string;
  visitedAt: string;
  submittedAt: string;
  rating: number;
  tripType: TripType;
  notes: string;
  photos: Photo[];
  facilityUpdates: FacilityUpdate[];
  source: "example" | "local";
}

export interface VenueOverride {
  venueId: string;
  description?: string;
  priceFrom?: number;
  contact?: Partial<VenueContact>;
  checkIn?: string;
  checkOut?: string;
  claims?: Record<string, { status: "provided" | "seasonal" | "removed"; note?: string }>;
  responses?: Record<string, { reply: "acknowledged" | "disputed"; note?: string; at: string }>;
  updatedAt: string;
}

export interface ExploreFilters {
  q: string;
  zone: ZoneId | "all";
  tripTypes: TripType[];
  facilities: string[];
  price: PriceBand | "all";
  status: FacilityStatus | "all";
  sort: "recommended" | "price-low" | "recent" | "confidence";
}

export interface StatusCounts {
  confirmed: number;
  contradicted: number;
  outdated: number;
  unknown: number;
  conflicted: number;
}
