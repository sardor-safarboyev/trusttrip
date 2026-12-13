import type {
  Destination,
  ExploreFilters,
  FacilityStatus,
  PriceBand,
  TripType,
  ZoneId,
} from "@/lib/types";
import {
  FACILITY_STATUSES,
  PRICE_BANDS,
  TRIP_TYPES,
  ZONES,
} from "@/lib/types";
import { PRICE_BAND_META } from "@/lib/taxonomy";
import { getCheckedCoverage, getStatusScore } from "@/lib/evidence";

type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function list(value: string | string[] | undefined): string[] {
  const raw = Array.isArray(value) ? value : value ? [value] : [];
  return raw
    .flatMap((part) => part.split(","))
    .map((part) => part.trim())
    .filter(Boolean);
}

function oneOf<T extends string>(
  value: string | undefined,
  allowed: readonly T[],
): T | undefined {
  return value && allowed.includes(value as T) ? (value as T) : undefined;
}

export const DEFAULT_FILTERS: ExploreFilters = {
  q: "",
  zone: "all",
  tripTypes: [],
  facilities: [],
  price: "all",
  status: "all",
  sort: "recommended",
};

export function parseExploreFilters(params: RawSearchParams): ExploreFilters {
  const tripTypes = list(params.trip).filter((value): value is TripType =>
    TRIP_TYPES.includes(value as TripType),
  );
  const facilityList = list(params.facility);
  const price = oneOf<PriceBand>(first(params.price), PRICE_BANDS) ?? "all";
  const status =
    oneOf<FacilityStatus>(first(params.status), FACILITY_STATUSES) ?? "all";
  const zone = oneOf<ZoneId>(first(params.zone), ZONES) ?? "all";
  const sort =
    oneOf<ExploreFilters["sort"]>(
      first(params.sort),
      ["recommended", "price-low", "recent", "confidence"] as const,
    ) ?? "recommended";

  return {
    q: (first(params.q) ?? "").slice(0, 80),
    zone,
    tripTypes: Array.from(new Set(tripTypes)),
    facilities: Array.from(new Set(facilityList)),
    price,
    status,
    sort,
  };
}

export function serializeExploreFilters(filters: ExploreFilters): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.zone !== "all") params.set("zone", filters.zone);
  if (filters.tripTypes.length) params.set("trip", filters.tripTypes.join(","));
  if (filters.facilities.length) params.set("facility", filters.facilities.join(","));
  if (filters.price !== "all") params.set("price", filters.price);
  if (filters.status !== "all") params.set("status", filters.status);
  if (filters.sort !== "recommended") params.set("sort", filters.sort);
  return params.toString();
}

export function matchesQuery(destination: Destination, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const searchable = [
    destination.name,
    destination.localName,
    destination.area,
    destination.venue.name,
    destination.venue.operator,
    destination.tagline,
    destination.summary,
    ...destination.tripTypes,
    ...destination.facilities.map((facility) => facility.label),
    ...destination.highlights.map((highlight) => highlight.title),
  ]
    .join(" ")
    .toLowerCase();

  return normalized
    .split(/\s+/)
    .every((term) => searchable.includes(term));
}

export function filterDestinations(
  destinations: Destination[],
  filters: ExploreFilters,
): Destination[] {
  const results = destinations.filter((destination) => {
    if (!matchesQuery(destination, filters.q)) return false;
    if (filters.zone !== "all" && destination.zone !== filters.zone) return false;
    if (
      filters.tripTypes.length &&
      !filters.tripTypes.some((trip) => destination.tripTypes.includes(trip))
    ) {
      return false;
    }
    if (
      filters.facilities.length &&
      !filters.facilities.every((id) =>
        destination.facilities.some((facility) => facility.id === id),
      )
    ) {
      return false;
    }
    if (filters.price !== "all") {
      const band = PRICE_BAND_META[filters.price];
      if (destination.venue.priceFrom < band.min || destination.venue.priceFrom > band.max) {
        return false;
      }
    }
    if (
      filters.status !== "all" &&
      !destination.facilities.some((facility) => facility.status === filters.status)
    ) {
      return false;
    }
    return true;
  });

  return results.sort((a, b) => {
    switch (filters.sort) {
      case "price-low":
        return a.venue.priceFrom - b.venue.priceFrom;
      case "recent":
        return b.evidenceUpdatedAt.localeCompare(a.evidenceUpdatedAt);
      case "confidence": {
        const coverage =
          getCheckedCoverage(b.facilities).checked -
          getCheckedCoverage(a.facilities).checked;
        if (coverage !== 0) return coverage;
        return b.evidence.length - a.evidence.length;
      }
      default: {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        const score = getStatusScore(b.facilities) - getStatusScore(a.facilities);
        if (score !== 0) return score;
        return b.reports.length - a.reports.length;
      }
    }
  });
}

export function hasActiveFilters(filters: ExploreFilters): boolean {
  return Boolean(
    filters.q.trim() ||
      filters.zone !== "all" ||
      filters.tripTypes.length ||
      filters.facilities.length ||
      filters.price !== "all" ||
      filters.status !== "all",
  );
}

export function activeFilterCount(filters: ExploreFilters): number {
  return (
    (filters.q.trim() ? 1 : 0) +
    (filters.zone !== "all" ? 1 : 0) +
    filters.tripTypes.length +
    filters.facilities.length +
    (filters.price !== "all" ? 1 : 0) +
    (filters.status !== "all" ? 1 : 0)
  );
}

export function toggleInList<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}
