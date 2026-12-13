import type {
  Destination,
  EvidenceItem,
  Facility,
  FacilityStatus,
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
  if (facilities.length === 0) return 0;
  const score = facilities.reduce((total, facility) => {
    switch (facility.status) {
      case "confirmed":
        return total + 1;
      case "outdated":
        return total + 0.55;
      case "unknown":
        return total + 0.2;
      case "conflicted":
        return total + 0.15;
      case "contradicted":
        return total;
      default:
        return total;
    }
  }, 0);
  return Math.round((score / facilities.length) * 100);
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
