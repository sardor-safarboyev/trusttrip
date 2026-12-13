import type { Contribution, Destination, FacilityStatus } from "@/lib/types";
import { charvak } from "@/lib/data/destinations/charvak";
import { chimgan } from "@/lib/data/destinations/chimgan";
import { beldersay } from "@/lib/data/destinations/beldersay";
import { amirsoy } from "@/lib/data/destinations/amirsoy";
import { yangiabad } from "@/lib/data/destinations/yangiabad";
import { sukok } from "@/lib/data/destinations/sukok";
import { aktash } from "@/lib/data/destinations/aktash";
import { gulkam } from "@/lib/data/destinations/gulkam";
import { FACILITY_CATALOG } from "@/lib/data/shared";

export const destinations: Destination[] = [
  charvak,
  chimgan,
  beldersay,
  gulkam,
  amirsoy,
  yangiabad,
  sukok,
  aktash,
];

export function getDestination(id: string): Destination | undefined {
  return destinations.find((destination) => destination.id === id);
}

export function getFeaturedDestinations(): Destination[] {
  return destinations.filter((destination) => destination.featured);
}

export const siteStats = {
  destinations: destinations.length,
  facilities: destinations.reduce((total, d) => total + d.facilities.length, 0),
  evidence: destinations.reduce((total, d) => total + d.evidence.length, 0),
  reports: destinations.reduce((total, d) => total + d.reports.length, 0),
  confirmed: destinations.reduce(
    (total, d) =>
      total + d.facilities.filter((facility) => facility.status === "confirmed").length,
    0,
  ),
  openIssues: destinations.reduce(
    (total, d) =>
      total +
      d.facilities.filter((facility) =>
        ["contradicted", "conflicted", "outdated"].includes(facility.status),
      ).length,
    0,
  ),
};

export const facilityOptions = Array.from(
  new Set(
    destinations.flatMap((destination) =>
      destination.facilities.map((facility) => facility.id),
    ),
  ),
)
  .map((id) => {
    const definition = FACILITY_CATALOG[id];
    const count = destinations.filter((destination) =>
      destination.facilities.some((facility) => facility.id === id),
    ).length;
    return {
      id,
      label: definition?.label ?? id,
      icon: definition?.icon ?? "check",
      count,
    };
  })
  .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

export const zoneOptions = [
  { id: "charvak-chimgan" as const, count: 3 },
  { id: "beldersay-amirsoy" as const, count: 2 },
  { id: "ugam-sukok" as const, count: 1 },
  { id: "yangiabad-aktash" as const, count: 2 },
];

export type FacilityStatusCount = Record<FacilityStatus, number>;

export const globalStatusCounts: FacilityStatusCount = destinations.reduce(
  (counts, destination) => {
    for (const facility of destination.facilities) {
      counts[facility.status] += 1;
    }
    return counts;
  },
  {
    confirmed: 0,
    contradicted: 0,
    outdated: 0,
    unknown: 0,
    conflicted: 0,
  },
);

export const exampleContributions: Contribution[] = [
  {
    id: "example-contribution-charvak",
    destinationId: "charvak-panorama-lodge",
    visitedAt: "2026-11-08",
    submittedAt: "2026-11-12",
    rating: 4,
    tripType: "lake",
    notes:
      "Example contribution. The lake path and sauna were excellent. The infinity pool in the listing belongs to the beach club next door, not the lodge. Ask before booking if the pool is the reason you are going.",
    photos: [
      {
        src: "/images/stays/reality-pool-hotel.jpg",
        alt: "Example visitor photo of the lodge pool",
      },
    ],
    facilityUpdates: [
      { facilityId: "pool", status: "contradicted", note: "Indoor pool only." },
      { facilityId: "lakeAccess", status: "confirmed" },
    ],
    source: "example",
  },
  {
    id: "example-contribution-beldersay",
    destinationId: "beldersay-cedar-cabins",
    visitedAt: "2026-10-20",
    submittedAt: "2026-10-24",
    rating: 4,
    tripType: "wellness",
    notes:
      "Example contribution. The sauna is shared but excellent, and the valley trail starts at the gate. Our cabin was not the lake-facing one in the lead photo; it was simpler and faced the trees.",
    photos: [
      {
        src: "/images/destinations/beldersay-valley.jpg",
        alt: "Example photo of the Beldersay valley",
      },
    ],
    facilityUpdates: [
      { facilityId: "sauna", status: "confirmed" },
      { facilityId: "breakfast", status: "confirmed" },
    ],
    source: "example",
  },
  {
    id: "example-contribution-yangiabad",
    destinationId: "yangiabad-forest-camp",
    visitedAt: "2026-08-10",
    submittedAt: "2026-08-14",
    rating: 4,
    tripType: "camping",
    notes:
      "Example contribution. Great value and a proper campfire. Our glamping unit was a camper trailer rather than the dome in the photos. There is no Wi-Fi, which was fine for us.",
    photos: [
      {
        src: "/images/stays/reality-camper.jpg",
        alt: "Example photo of the glamping camper",
      },
    ],
    facilityUpdates: [
      { facilityId: "camping", status: "confirmed" },
      { facilityId: "wifi", status: "contradicted", note: "No usable Wi-Fi." },
    ],
    source: "example",
  },
];
