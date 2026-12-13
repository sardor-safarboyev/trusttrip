import { describe, expect, it } from "vitest";
import {
  DemoVisualAnalysisProvider,
  assertSafeVisualResult,
  guardVisualSignal,
} from "@/lib/ai/visual-diff";
import type { VisualAnalysisResult } from "@/lib/ai/visual-diff";
import type { VisualSignal } from "@/lib/types";
import { charvak } from "@/lib/data/destinations/charvak";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";

const safeSignal: VisualSignal = {
  id: "safe",
  label: "Interior",
  observation: "The recent photo shows a smaller room than the advertised wide-angle shot.",
  confidence: "medium",
  caveat: "Lens choice and cropping can explain much of the difference.",
};

describe("visual analysis safety guard", () => {
  it("accepts cautious uncertainty language", () => {
    expect(guardVisualSignal(safeSignal)).toEqual(safeSignal);
  });

  it.each(["This proves the listing is fake.", "This is definitely a scam.", "Fraudulent image."])(
    "rejects certainty or misconduct language: %s",
    (observation) => {
      expect(() =>
        guardVisualSignal({ ...safeSignal, observation }),
      ).toThrow(/uncertainty language/);
    },
  );

  it("rejects certainty language in the caveat too", () => {
    expect(() =>
      guardVisualSignal({ ...safeSignal, caveat: "Guaranteed to be a catfish listing." }),
    ).toThrow();
  });

  it("requires the non-fraud disclaimer on a result", () => {
    const result: VisualAnalysisResult = {
      comparisonId: "demo",
      provider: "demo-heuristic",
      mode: "demo",
      aiAvailable: false,
      signals: [safeSignal],
      disclaimer: "A demo result.",
      reviewedByHuman: false,
      generatedAt: "2026-12-01T00:00:00.000Z",
    };
    expect(() => assertSafeVisualResult(result)).toThrow(/non-fraud disclaimer/);
    expect(() =>
      assertSafeVisualResult({ ...result, disclaimer: VISUAL_DISCLAIMER }),
    ).not.toThrow();
  });
});

describe("demo visual provider", () => {
  it("returns curated signals and a visible disclaimer without an API key", async () => {
    const comparison = charvak.comparisons[0];
    const provider = new DemoVisualAnalysisProvider(charvak.comparisons);
    const result = await provider.analyze({
      comparisonId: comparison.id,
      advertisedSrc: comparison.advertised.src,
      realitySrc: comparison.reality.src,
    });

    expect(result.provider).toBe("demo-heuristic");
    expect(result.signals.length).toBe(comparison.signals.length);
    expect(result.disclaimer).toBe(VISUAL_DISCLAIMER);
    expect(result.reviewedByHuman).toBe(false);
    expect(result.signals.every((signal) => signal.confidence === "low" || signal.confidence === "medium")).toBe(true);
  });

  it("returns no signals for an unknown comparison instead of inventing evidence", async () => {
    const provider = new DemoVisualAnalysisProvider(charvak.comparisons);
    const result = await provider.analyze({
      comparisonId: "not-a-comparison",
      advertisedSrc: "/a.jpg",
      realitySrc: "/b.jpg",
    });
    expect(result.signals).toEqual([]);
  });
});
