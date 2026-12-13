import type {
  Destination,
  EvidenceItem,
  Facility,
  FacilityStatus,
  SourceKind,
  StatusCounts,
} from "@/lib/types";
import { FACILITY_STATUSES } from "@/lib/types";
import { daysSince } from "@/lib/format";

export function getStatusCounts(facilities: Facility[]): StatusCounts {
  const counts: StatusCounts = {
    confirmed: 0,
    contradicted: 0,
    outdated: 0,
    unknown: 0,
    conflicted: 0,
  };
  for (const facility of facilities) {
    counts[facility.status] += 1;
  }
  return counts;
}

export function getCheckedCoverage(facilities: Facility[]): {
  checked: number;
  total: number;
  percent: number;
} {
  const total = facilities.length;
  const checked = facilities.filter(
    (facility) => facility.status !== "unknown",
  ).length;
  return {
    checked,
    total,
    percent: total === 0 ? 0 : Math.round((checked / total) * 100),
  };
}

export function getFacilityEvidence(
  evidence: EvidenceItem[],
  facilityId: string,
): EvidenceItem[] {
  return evidence
    .filter((item) => item.facilityId === facilityId)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestEvidence(evidence: EvidenceItem[]): EvidenceItem | null {
  if (evidence.length === 0) return null;
  return [...evidence].sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function getStatusScore(facilities: Facility[]): number {
  // Unknown is neutral: it is left out of the average, never penalised.
  const considered = facilities.filter((facility) => facility.status !== "unknown");
  if (considered.length === 0) return 50;
  const score = considered.reduce((total, facility) => {
    switch (facility.status) {
      case "confirmed":
        return total + 1;
      case "outdated":
        return total + 0.55;
      case "conflicted":
        return total + 0.15;
      case "contradicted":
        return total;
      default:
        return total;
    }
  }, 0);
  return Math.round((score / considered.length) * 100);
}

export type TrustFactorKey = "freshness" | "source" | "photo" | "visitor";

export interface TrustFactor {
  key: TrustFactorKey;
  label: string;
  weight: number;
  value: number;
  detail: string;
}

export interface TrustScore {
  score: number;
  factors: TrustFactor[];
}

const SOURCE_RELIABILITY: Record<SourceKind, number> = {
  official: 1,
  inspection: 0.95,
  visitor: 0.8,
  partner: 0.7,
  venue: 0.5,
};

function clampScore(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

/**
 * Explainable Trust Score: four visible factors, each scored 0–100.
 * Unknown facilities stay neutral. Money never enters the formula.
 */
export function getTrustScore(destination: Destination): TrustScore {
  const latest = getLatestEvidence(destination.evidence);
  const age = latest ? daysSince(latest.date) : 900;
  const freshness = clampScore(latest ? 100 - age * 0.2 : 20, 15, 100);

  const source =
    destination.evidence.length === 0
      ? 40
      : clampScore(
          (destination.evidence.reduce(
            (total, item) => total + SOURCE_RELIABILITY[item.sourceKind],
            0,
          ) /
            destination.evidence.length) *
            100,
        );

  const signalsPerPair =
    destination.comparisons.length === 0
      ? null
      : destination.comparisons.reduce(
          (total, comparison) => total + comparison.signals.length,
          0,
        ) / destination.comparisons.length;
  const photo =
    signalsPerPair === null ? 60 : clampScore(100 - signalsPerPair * 12, 40, 100);

  const visitor = clampScore(40 + destination.reports.length * 10, 40, 100);

  const factors: TrustFactor[] = [
    {
      key: "freshness",
      label: "Freshness",
      weight: 0.3,
      value: freshness,
      detail: latest
        ? `Newest evidence is ${latest.date}`
        : "No dated evidence yet",
    },
    {
      key: "source",
      label: "Source reliability",
      weight: 0.25,
      value: source,
      detail: `${destination.evidence.length} evidence items from ${
        new Set(destination.evidence.map((item) => item.sourceKind)).size
      } source types`,
    },
    {
      key: "photo",
      label: "Photo consistency",
      weight: 0.2,
      value: photo,
      detail:
        destination.comparisons.length === 0
          ? "No photo pairs to compare"
          : `${destination.comparisons.length} advertised and visitor photo pairs`,
    },
    {
      key: "visitor",
      label: "Visitor corroboration",
      weight: 0.25,
      value: visitor,
      detail: `${destination.reports.length} visitor reports on file`,
    },
  ];

  const weightTotal = factors.reduce((total, factor) => total + factor.weight, 0);
  const score = Math.round(
    factors.reduce((total, factor) => total + factor.value * factor.weight, 0) /
      weightTotal,
  );
  return { score, factors };
}

export function getOpenIssues(destination: Destination): Facility[] {
  return destination.facilities.filter((facility) =>
    ["contradicted", "conflicted", "outdated"].includes(facility.status),
  );
}

export function isEvidenceStale(item: EvidenceItem, thresholdDays = 548): boolean {
  return daysSince(item.date) > thresholdDays;
}

export function groupEvidenceByMonth(
  evidence: EvidenceItem[],
): Array<{ month: string; items: EvidenceItem[] }> {
  const sorted = [...evidence].sort((a, b) => b.date.localeCompare(a.date));
  const groups = new Map<string, EvidenceItem[]>();
  for (const item of sorted) {
    const key = item.date.slice(0, 7);
    const bucket = groups.get(key) ?? [];
    bucket.push(item);
    groups.set(key, bucket);
  }
  return Array.from(groups.entries()).map(([month, items]) => ({ month, items }));
}

export function destinationEvidenceSummary(destination: Destination): {
  latest: string;
  total: number;
  sources: number;
  confirmed: number;
  open: number;
  coverage: number;
} {
  const sorted = [...destination.evidence].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const counts = getStatusCounts(destination.facilities);
  return {
    latest: sorted[0]?.date ?? destination.evidenceUpdatedAt,
    total: destination.evidence.length,
    sources: new Set(destination.evidence.map((item) => item.sourceLabel)).size,
    confirmed: counts.confirmed,
    open: counts.contradicted + counts.conflicted + counts.outdated,
    coverage: getCheckedCoverage(destination.facilities).percent,
  };
}

export function evidenceStatusWeight(status: FacilityStatus): number {
  return FACILITY_STATUSES.indexOf(status);
}

export function facilityById(
  destination: Destination,
  facilityId: string,
): Facility | undefined {
  return destination.facilities.find((facility) => facility.id === facilityId);
}

export function recentEvidence(
  destination: Destination,
  limit = 4,
): EvidenceItem[] {
  return [...destination.evidence]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}
