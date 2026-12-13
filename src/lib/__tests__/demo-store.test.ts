import { beforeEach, describe, expect, it } from "vitest";
import {
  clearVenueOverride,
  getContributionsSnapshot,
  getServerContributionsSnapshot,
  getServerVenueOverridesSnapshot,
  getVenueOverridesSnapshot,
  resetDemoStore,
  saveContribution,
  saveVenueOverride,
} from "@/lib/demo-store";
import type { VenueOverride } from "@/lib/types";

beforeEach(() => {
  resetDemoStore();
});

const contributionInput = {
  destinationId: "charvak-panorama-lodge",
  author: "Dilnoza R.",
  visitedAt: "2026-11-22",
  rating: 4,
  tripType: "lake" as const,
  notes: "The lake path was excellent. The pool is indoors only.",
  photos: [],
  facilityUpdates: [
    { facilityId: "pool", status: "contradicted" as const, note: "Indoor pool only." },
  ],
};

describe("demo contribution store", () => {
  it("starts empty and exposes an empty server snapshot", () => {
    expect(getContributionsSnapshot()).toEqual([]);
    expect(getServerContributionsSnapshot()).toEqual([]);
  });

  it("saves a contribution with a local source and reads it back", () => {
    const result = saveContribution(contributionInput);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.contribution.id).toMatch(/^local-/);
    expect(result.contribution.source).toBe("local");
    expect(result.contribution.author).toBe("Dilnoza R.");

    const stored = getContributionsSnapshot();
    expect(stored).toHaveLength(1);
    expect(stored[0].destinationId).toBe("charvak-panorama-lodge");
    expect(stored[0].facilityUpdates[0].status).toBe("contradicted");
  });

  it("keeps only the 20 newest contributions", () => {
    for (let index = 0; index < 24; index += 1) {
      saveContribution({
        ...contributionInput,
        notes: `Report number ${index} with enough detail to be useful.`,
      });
    }
    expect(getContributionsSnapshot()).toHaveLength(20);
  });

  it("resets local contributions", () => {
    saveContribution(contributionInput);
    expect(getContributionsSnapshot()).toHaveLength(1);
    resetDemoStore();
    expect(getContributionsSnapshot()).toEqual([]);
  });
});

describe("demo venue store", () => {
  const override: VenueOverride = {
    venueId: "charvak-panorama-lodge",
    description: "Updated demo description for the venue profile.",
    priceFrom: 950_000,
    claims: { pool: { status: "seasonal", note: "Closed in winter." } },
    responses: {},
    updatedAt: "2026-12-01T10:00:00.000Z",
  };

  it("starts empty and exposes an empty server snapshot", () => {
    expect(getVenueOverridesSnapshot()).toEqual({});
    expect(getServerVenueOverridesSnapshot()).toEqual({});
  });

  it("saves and merges venue overrides", () => {
    expect(saveVenueOverride(override).ok).toBe(true);
    expect(saveVenueOverride({ ...override, priceFrom: 1_100_000 }).ok).toBe(true);

    const stored = getVenueOverridesSnapshot();
    expect(stored["charvak-panorama-lodge"].priceFrom).toBe(1_100_000);
    expect(stored["charvak-panorama-lodge"].claims?.pool.status).toBe("seasonal");
  });

  it("clears one venue without touching others", () => {
    saveVenueOverride(override);
    saveVenueOverride({ ...override, venueId: "beldersay-cedar-cabins" });
    clearVenueOverride("charvak-panorama-lodge");
    const stored = getVenueOverridesSnapshot();
    expect(stored["charvak-panorama-lodge"]).toBeUndefined();
    expect(stored["beldersay-cedar-cabins"]).toBeDefined();
  });
});
