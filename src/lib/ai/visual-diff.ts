import type { VisualComparison, VisualSignal } from "@/lib/types";
import { VISUAL_DISCLAIMER } from "@/lib/taxonomy";

export interface VisualAnalysisRequest {
  comparisonId: string;
  advertisedSrc: string;
  realitySrc: string;
  context?: string;
}

export interface VisualAnalysisResult {
  comparisonId: string;
  provider: "demo-heuristic" | "vision-model";
  mode: "demo" | "live";
  aiAvailable: boolean;
  signals: VisualSignal[];
  disclaimer: string;
  reviewedByHuman: false;
  generatedAt: string;
}

export interface VisualAnalysisProvider {
  id: string;
  label: string;
  analyze(input: VisualAnalysisRequest): Promise<VisualAnalysisResult>;
}

const CERTAINTY_PATTERNS = [
  /\bproves?\b/i,
  /\bdefinitely\b/i,
  /\bguaranteed\b/i,
  /\bscam\b/i,
  /\bfraud(?:ulent)?\b/i,
  /\bcatfish(?:ing)?\b/i,
  /\bfake\b/i,
];

/**
 * Image analysis can surface differences, never misconduct. This guard is used
 * by tests and by any future provider response before it reaches the UI.
 */
export function guardVisualSignal(signal: VisualSignal): VisualSignal {
  const text = `${signal.observation} ${signal.caveat}`;
  if (CERTAINTY_PATTERNS.some((pattern) => pattern.test(text))) {
    throw new Error(
      "Visual observations must use uncertainty language and must not allege fraud or certainty.",
    );
  }
  return signal;
}

export function assertSafeVisualResult(result: VisualAnalysisResult): VisualAnalysisResult {
  result.signals.forEach(guardVisualSignal);
  if (!result.disclaimer.toLowerCase().includes("not evidence of fraud")) {
    throw new Error("Visual analysis must include a non-fraud disclaimer.");
  }
  return result;
}

/**
 * Demo provider. It does not inspect pixels; it returns curated, cautious demo
 * observations so the product can demonstrate the workflow without API keys.
 * A real provider should implement the same interface behind a server action.
 */
export class DemoVisualAnalysisProvider implements VisualAnalysisProvider {
  id = "demo-heuristic";
  label = "Demo visual assistant";

  constructor(private readonly comparisons: VisualComparison[]) {}

  async analyze(input: VisualAnalysisRequest): Promise<VisualAnalysisResult> {
    const comparison = this.comparisons.find(
      (item) => item.id === input.comparisonId,
    );
    const signals = (comparison?.signals ?? []).map(guardVisualSignal);
    return {
      comparisonId: input.comparisonId,
      provider: "demo-heuristic",
      mode: "demo",
      aiAvailable: false,
      signals,
      disclaimer: VISUAL_DISCLAIMER,
      reviewedByHuman: false,
      generatedAt: new Date().toISOString(),
    };
  }
}
