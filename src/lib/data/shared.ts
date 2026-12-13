import type {
  EvidenceItem,
  Facility,
  FacilityStatus,
  Photo,
  SourceKind,
  VisitorReport,
} from "@/lib/types";

export interface FacilityDefinition {
  label: string;
  icon: string;
  category: Facility["category"];
}

export const FACILITY_CATALOG: Record<string, FacilityDefinition> = {
  wifi: { label: "Wi-Fi", icon: "wifi", category: "Essentials" },
  parking: { label: "Parking", icon: "parking", category: "Essentials" },
  heating: { label: "Heating", icon: "heating", category: "Essentials" },
  hotWater: { label: "Hot water", icon: "hotWater", category: "Essentials" },
  towels: { label: "Towels & linen", icon: "towels", category: "Essentials" },
  kitchen: { label: "Kitchen", icon: "kitchen", category: "Comfort" },
  fireplace: { label: "Fireplace", icon: "fireplace", category: "Comfort" },
  washer: { label: "Washing machine", icon: "washer", category: "Comfort" },
  aircon: { label: "Air conditioning", icon: "aircon", category: "Comfort" },
  workspace: { label: "Workspace", icon: "workspace", category: "Comfort" },
  restaurant: { label: "Restaurant", icon: "restaurant", category: "Food" },
  breakfast: { label: "Breakfast", icon: "breakfast", category: "Food" },
  cafe: { label: "Café", icon: "cafe", category: "Food" },
  pool: { label: "Swimming pool", icon: "pool", category: "Wellness" },
  sauna: { label: "Sauna", icon: "sauna", category: "Wellness" },
  springWater: { label: "Spring water", icon: "springWater", category: "Wellness" },
  yogaDeck: { label: "Yoga deck", icon: "yoga", category: "Wellness" },
  spa: { label: "Spa treatments", icon: "spa", category: "Wellness" },
  lakeAccess: { label: "Lake access", icon: "lake", category: "Outdoors" },
  trailAccess: { label: "Trail access", icon: "trail", category: "Outdoors" },
  camping: { label: "Tent pitches", icon: "tent", category: "Outdoors" },
  skiStorage: { label: "Ski storage", icon: "ski", category: "Outdoors" },
  bbq: { label: "BBQ area", icon: "bbq", category: "Outdoors" },
  firepit: { label: "Firepit", icon: "firepit", category: "Outdoors" },
  kayaks: { label: "Kayaks", icon: "kayak", category: "Outdoors" },
  fishing: { label: "Fishing", icon: "fish", category: "Outdoors" },
  garden: { label: "Garden", icon: "garden", category: "Outdoors" },
  picnic: { label: "Picnic area", icon: "picnic", category: "Outdoors" },
  familyRooms: { label: "Family rooms", icon: "family", category: "Family" },
  playground: { label: "Playground", icon: "playground", category: "Family" },
  pets: { label: "Pets allowed", icon: "pets", category: "Family" },
  accessible: { label: "Step-free access", icon: "accessible", category: "Family" },
  shuttle: { label: "Airport transfer", icon: "shuttle", category: "Essentials" },
  shower: { label: "Hot showers", icon: "shower", category: "Essentials" },
  mountainView: { label: "Mountain view", icon: "mountain", category: "Outdoors" },
  lakeView: { label: "Lake view", icon: "lake", category: "Outdoors" },
};

export function makeFacility(
  id: string,
  advertisedClaim: string,
  status: FacilityStatus,
  lastCheckedAt: string | null,
  visitorNote: string,
  evidenceIds: string[] = [],
): Facility {
  const definition = FACILITY_CATALOG[id];
  if (!definition) {
    throw new Error(`Unknown facility definition: ${id}`);
  }
  return {
    id,
    label: definition.label,
    icon: definition.icon,
    category: definition.category,
    advertisedClaim,
    status,
    lastCheckedAt,
    visitorNote,
    evidenceIds,
  };
}

export function makeEvidence({
  id,
  facilityId,
  status,
  sourceKind,
  sourceLabel,
  sourceDetail,
  date,
  note,
  photo,
  confidence = "high",
}: {
  id: string;
  facilityId: string;
  status: FacilityStatus;
  sourceKind: SourceKind;
  sourceLabel: string;
  sourceDetail: string;
  date: string;
  note: string;
  photo?: Photo;
  confidence?: EvidenceItem["confidence"];
}): EvidenceItem {
  return {
    id,
    facilityId,
    status,
    sourceKind,
    sourceLabel,
    sourceDetail,
    date,
    note,
    photo,
    confidence,
    demo: true,
  };
}

export function makeReport({
  id,
  destinationId,
  author,
  authorInitials,
  visitedAt,
  submittedAt,
  rating,
  tripType,
  notes,
  photos,
  facilityUpdates,
}: Omit<VisitorReport, "source" | "demo">): VisitorReport {
  return {
    id,
    destinationId,
    author,
    authorInitials,
    visitedAt,
    submittedAt,
    rating,
    tripType,
    notes,
    photos,
    facilityUpdates,
    source: "seed",
    demo: true,
  };
}

export function destinationPhoto(
  src: string,
  alt: string,
  credit: string,
  caption?: string,
): Photo {
  return { src, alt, credit, caption };
}
