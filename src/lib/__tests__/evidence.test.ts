import { describe, expect, it } from "vitest";
import {
  destinationEvidenceSummary,
  getCheckedCoverage,
  getFacilityEvidence,
  getLatestEvidence,
  getOpenIssues,
  getStatusCounts,
  getStatusScore,
  groupEvidenceByMonth,
  isEvidenceStale,
  recentEvidence,
} from "@/lib/evidence";
import { charvak } from "@/lib/data/destinations/charvak";

describe("evidence helpers", () => {
  it("counts every facility status", () => {
    const counts = getStatusCounts(charvak.facilities);
    const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
    expect(total).toBe(charvak.facilities.length);
    expect(counts.confirmed).toBeGreaterThan(0);
  });

  it("computes checked coverage without counting unknown claims", () => {
    const coverage = getCheckedCoverage(charvak.facilities);
    const unknown = charvak.facilities.filter((facility) => facility.status === "unknown").length;
    expect(coverage.total).toBe(charvak.facilities.length);
    expect(coverage.checked).toBe(charvak.facilities.length - unknown);
    expect(coverage.percent).toBe(
      Math.round(((charvak.facilities.length - unknown) / charvak.facilities.length) * 100),
    );
  });

  it("sorts facility evidence newest first", () => {
    const facilityId = charvak.facilities[0].id;
    const evidence = getFacilityEvidence(charvak.evidence, facilityId);
    for (let index = 1; index < evidence.length; index += 1) {
      expect(evidence[index - 1].date >= evidence[index].date).toBe(true);
    }
  });

  it("returns the latest evidence item", () => {
    const latest = getLatestEvidence(charvak.evidence);
    expect(latest).not.toBeNull();
    expect(charvak.evidence.every((item) => item.date <= latest!.date)).toBe(true);
  });

  it("flags only contradicted, conflicted, and outdated facilities as open", () => {
    const open = getOpenIssues(charvak);
    expect(open.length).toBeGreaterThan(0);
    expect(
      open.every((facility) =>
        ["contradicted", "conflicted", "outdated"].includes(facility.status),
      ),
    ).toBe(true);
  });

  it("treats very old evidence as stale", () => {
    expect(isEvidenceStale({ ...charvak.evidence[0], date: "2020-01-01" })).toBe(true);
    expect(isEvidenceStale({ ...charvak.evidence[0], date: "2026-11-01" })).toBe(false);
  });

  it("groups evidence by month in descending order", () => {
    const groups = groupEvidenceByMonth(charvak.evidence);
    expect(groups.length).toBeGreaterThan(0);
    for (let index = 1; index < groups.length; index += 1) {
      expect(groups[index - 1].month >= groups[index].month).toBe(true);
    }
    expect(groups.flatMap((group) => group.items)).toHaveLength(charvak.evidence.length);
  });

  it("returns recent evidence up to a limit", () => {
    const recent = recentEvidence(charvak, 2);
    expect(recent).toHaveLength(2);
    expect(recent[0].date >= recent[1].date).toBe(true);
  });

  it("summarizes a destination evidence file", () => {
    const summary = destinationEvidenceSummary(charvak);
    expect(summary.total).toBe(charvak.evidence.length);
    expect(summary.latest).toBe(recentEvidence(charvak, 1)[0].date);
    expect(summary.sources).toBeGreaterThan(0);
    expect(summary.open).toBeGreaterThan(0);
    expect(summary.coverage).toBeGreaterThan(0);
  });

  it("keeps the status score inside 0–100", () => {
    const score = getStatusScore(charvak.facilities);
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
  });
});
