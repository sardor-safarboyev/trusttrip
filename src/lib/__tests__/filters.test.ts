import { describe, expect, it } from "vitest";
import {
  DEFAULT_FILTERS,
  activeFilterCount,
  filterDestinations,
  hasActiveFilters,
  matchesQuery,
  parseExploreFilters,
  serializeExploreFilters,
  toggleInList,
} from "@/lib/filters";
import type { ExploreFilters } from "@/lib/types";
import { destinations } from "@/lib/data";

describe("parseExploreFilters", () => {
  it("returns defaults for empty params", () => {
    expect(parseExploreFilters({})).toEqual(DEFAULT_FILTERS);
  });

  it("normalizes valid values and ignores invalid ones", () => {
    const filters = parseExploreFilters({
      q: "  chimgan  ",
      zone: "beldersay-amirsoy",
      trip: "ski,wellness,not-a-trip",
      facility: "sauna,wifi",
      price: "500k-1m",
      status: "contradicted",
      sort: "price-low",
    });

    expect(filters.q).toBe("  chimgan  ");
    expect(filters.zone).toBe("beldersay-amirsoy");
    expect(filters.tripTypes).toEqual(["ski", "wellness"]);
    expect(filters.facilities).toEqual(["sauna", "wifi"]);
    expect(filters.price).toBe("500k-1m");
    expect(filters.status).toBe("contradicted");
    expect(filters.sort).toBe("price-low");
  });

  it("falls back when enum values are invalid", () => {
    const filters = parseExploreFilters({
      zone: "moon",
      price: "free",
      status: "maybe",
      sort: "random",
    });
    expect(filters.zone).toBe("all");
    expect(filters.price).toBe("all");
    expect(filters.status).toBe("all");
    expect(filters.sort).toBe("recommended");
  });

  it("truncates long search queries", () => {
    const filters = parseExploreFilters({ q: "x".repeat(200) });
    expect(filters.q).toHaveLength(80);
  });
});

describe("serializeExploreFilters", () => {
  it("round-trips a populated filter set", () => {
    const filters = {
      ...DEFAULT_FILTERS,
      q: "lake view",
      zone: "charvak-chimgan",
      tripTypes: ["lake", "family"],
      facilities: ["pool", "wifi"],
      price: "1m-2m",
      status: "confirmed",
      sort: "recent",
    } satisfies ExploreFilters;

    const params = new URLSearchParams(serializeExploreFilters(filters));
    const parsed = parseExploreFilters(Object.fromEntries(params.entries()));

    expect(parsed.q).toBe("lake view");
    expect(parsed.zone).toBe(filters.zone);
    expect(parsed.tripTypes).toEqual(["lake", "family"]);
    expect(parsed.facilities).toEqual(["pool", "wifi"]);
    expect(parsed.price).toBe(filters.price);
    expect(parsed.status).toBe(filters.status);
    expect(parsed.sort).toBe(filters.sort);
  });

  it("omits defaults from the URL", () => {
    expect(serializeExploreFilters(DEFAULT_FILTERS)).toBe("");
  });
});

describe("filterDestinations", () => {
  it("filters by zone", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      zone: "beldersay-amirsoy",
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((destination) => destination.zone === "beldersay-amirsoy")).toBe(true);
  });

  it("filters by trip type (any selected trip matches)", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      tripTypes: ["ski", "wellness"],
    });
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((destination) =>
        destination.tripTypes.some((trip) => trip === "ski" || trip === "wellness"),
      ),
    ).toBe(true);
  });

  it("requires every selected facility", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      facilities: ["sauna", "wifi"],
    });
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every(
        (destination) =>
          destination.facilities.some((facility) => facility.id === "sauna") &&
          destination.facilities.some((facility) => facility.id === "wifi"),
      ),
    ).toBe(true);
  });

  it("filters by price band", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      price: "under-500k",
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((destination) => destination.venue.priceFrom < 500_000)).toBe(true);
  });

  it("filters by evidence status", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      status: "contradicted",
    });
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((destination) =>
        destination.facilities.some((facility) => facility.status === "contradicted"),
      ),
    ).toBe(true);
  });

  it("matches a search across name, area, and facilities", () => {
    expect(matchesQuery(destinations[0], destinations[0].name.split(" ")[0])).toBe(true);
    expect(matchesQuery(destinations[0], "sauna")).toBe(true);
    expect(matchesQuery(destinations[0], "zzzz")).toBe(false);
  });

  it("sorts by lowest price", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      sort: "price-low",
    });
    for (let index = 1; index < results.length; index += 1) {
      expect(results[index - 1].venue.priceFrom).toBeLessThanOrEqual(results[index].venue.priceFrom);
    }
  });

  it("returns an empty list for an impossible combination", () => {
    const results = filterDestinations(destinations, {
      ...DEFAULT_FILTERS,
      q: "zzzz-not-a-place",
    });
    expect(results).toEqual([]);
  });
});

describe("filter helpers", () => {
  it("toggles list membership", () => {
    expect(toggleInList(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleInList(["a", "b"], "a")).toEqual(["b"]);
  });

  it("counts active filters and detects activity", () => {
    expect(hasActiveFilters(DEFAULT_FILTERS)).toBe(false);
    expect(activeFilterCount(DEFAULT_FILTERS)).toBe(0);
    expect(
      activeFilterCount({
        ...DEFAULT_FILTERS,
        zone: "ugam-sukok",
        facilities: ["wifi", "sauna"],
        q: "spring",
      }),
    ).toBe(4);
  });
});
