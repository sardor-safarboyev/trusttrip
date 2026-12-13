import { describe, expect, it } from "vitest";
import {
  reportFormSchema,
  venueProfileSchema,
  visualAnalysisRequestSchema,
} from "@/lib/validation";

const validReport = {
  destinationId: "charvak-panorama-lodge",
  authorName: "Dilnoza R.",
  visitedAt: new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10),
  tripType: "lake" as const,
  rating: 4,
  notes: "The lake path was excellent and the sauna was hot. The pool is indoors only.",
  consent: true,
  facilityUpdates: [
    { facilityId: "pool", status: "contradicted" as const, note: "Indoor pool only." },
    { facilityId: "lakeAccess", status: "confirmed" as const },
  ],
};

describe("reportFormSchema", () => {
  it("accepts a complete, recent report", () => {
    const result = reportFormSchema.safeParse(validReport);
    expect(result.success).toBe(true);
  });

  it("requires at least one facility update", () => {
    const result = reportFormSchema.safeParse({ ...validReport, facilityUpdates: [] });
    expect(result.success).toBe(false);
  });

  it("rejects a future visit date", () => {
    const future = new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 10);
    const result = reportFormSchema.safeParse({ ...validReport, visitedAt: future });
    expect(result.success).toBe(false);
  });

  it("rejects malformed dates", () => {
    const result = reportFormSchema.safeParse({ ...validReport, visitedAt: "22/11/2026" });
    expect(result.success).toBe(false);
  });

  it("requires a rating from 1 to 5", () => {
    expect(reportFormSchema.safeParse({ ...validReport, rating: 0 }).success).toBe(false);
    expect(reportFormSchema.safeParse({ ...validReport, rating: 6 }).success).toBe(false);
  });

  it("requires a useful note and consent", () => {
    expect(reportFormSchema.safeParse({ ...validReport, notes: "Fine." }).success).toBe(false);
    expect(reportFormSchema.safeParse({ ...validReport, consent: false }).success).toBe(false);
  });

  it("rejects an unknown observed status", () => {
    const result = reportFormSchema.safeParse({
      ...validReport,
      facilityUpdates: [{ facilityId: "pool", status: "definitely-not-real" }],
    });
    expect(result.success).toBe(false);
  });
});

describe("venueProfileSchema", () => {
  const validProfile = {
    description:
      "A small lakeside lodge with simple rooms, a shared sauna, and a short path to the water. Prices are illustrative demo data.",
    priceFrom: "850000",
    checkIn: "14:00",
    checkOut: "11:00",
    phone: "+998 90 000 00 01",
    email: "stay@example.com",
    telegram: "@demo_stay",
    website: "https://example.com/stay",
  };

  it("coerces the price and accepts a valid profile", () => {
    const result = venueProfileSchema.safeParse(validProfile);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.priceFrom).toBe(850_000);
      expect(result.data.checkOut).toBe("11:00");
    }
  });

  it("rejects a short description and bad contact data", () => {
    const result = venueProfileSchema.safeParse({
      ...validProfile,
      description: "Too short",
      email: "not-an-email",
      priceFrom: "10",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid times", () => {
    expect(venueProfileSchema.safeParse({ ...validProfile, checkIn: "25:99" }).success).toBe(false);
    expect(venueProfileSchema.safeParse({ ...validProfile, checkOut: "9am" }).success).toBe(false);
  });
});

describe("visualAnalysisRequestSchema", () => {
  it("requires a comparison id and both images", () => {
    expect(
      visualAnalysisRequestSchema.safeParse({
        comparingId: "charvak-pool",
        advertisedSrc: "/images/a.jpg",
        realitySrc: "/images/b.jpg",
      }).success,
    ).toBe(true);

    expect(visualAnalysisRequestSchema.safeParse({ comparingId: "x" }).success).toBe(false);
  });
});
