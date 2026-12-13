"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, ScanEye, Sparkles } from "lucide-react";
import type { VisualComparison } from "@/lib/types";
import type { VisualAnalysisResult } from "@/lib/ai/visual-diff";
import { cn } from "@/lib/format";
import { buttonStyles } from "@/components/ui/button";

const confidenceStyles = {
  low: "border-unknown/20 bg-unknown-soft text-unknown",
  medium: "border-caution/20 bg-caution-soft text-caution",
};

export function VisualSignals({ comparison }: { comparison: VisualComparison }) {
  const [result, setResult] = useState<VisualAnalysisResult | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function runCheck() {
    setState("loading");
    setError(null);
    try {
      const response = await fetch("/api/visual-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          comparingId: comparison.id,
          advertisedSrc: comparison.advertised.src,
          realitySrc: comparison.reality.src,
          context: comparison.title,
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      const data = (await response.json()) as VisualAnalysisResult;
      setResult(data);
      setState("idle");
    } catch {
      setState("error");
      setError(
        "The visual check could not complete. The written evidence below is unaffected.",
      );
    }
  }

  const signals = result?.signals ?? comparison.signals;

  return (
    <div className="rounded-2xl border border-line bg-paper-soft p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="eyebrow text-lake">AI image analysis</p>
            <span className="rounded-full bg-ink px-2 py-0.5 text-[0.55rem] font-extrabold uppercase tracking-[0.14em] text-paper-soft">
              DEMO MODE
            </span>
          </div>
          <h3 className="mt-2 text-xl text-ink">Possible visual differences</h3>
          <p className="mt-2 max-w-xl text-[0.8rem] leading-5 text-ink-muted">
            A rules-based demo workflow labels differences worth asking about. It never
            inspects pixels, identifies fraud, or replaces a human reviewer.
          </p>
        </div>
        <button
          type="button"
          onClick={runCheck}
          disabled={state === "loading"}
          className={cn(buttonStyles({ variant: "outline", size: "sm" }), "shrink-0")}
        >
          {state === "loading" ? (
            <>
              <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
              Running…
            </>
          ) : (
            <>
              <ScanEye className="size-3.5" aria-hidden="true" />
              Run demo check
            </>
          )}
        </button>
      </div>

      <p className="mt-4 inline-flex items-start gap-1.5 rounded-lg border border-caution/25 bg-caution-soft/60 px-2.5 py-1.5 text-[0.68rem] font-medium leading-4 text-caution">
        <CircleAlert className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
        <span>
          AI vision is not configured · DEMO fallback active
        </span>
        <span className="font-bold">Possible differences only. No proof.</span>
      </p>

      {state === "error" && error ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-negative/20 bg-negative-soft p-3 text-xs leading-5 text-negative"
        >
          <CircleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </div>
      ) : null}

      {state === "loading" ? (
        <div className="mt-4 space-y-3" aria-live="polite" aria-busy="true">
          <div className="h-16 animate-shimmer rounded-xl bg-paper-deep" />
          <div className="h-16 animate-shimmer rounded-xl bg-paper-deep" />
          <span className="sr-only">Running the demo visual check</span>
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5" aria-live="polite">
          {signals.map((signal) => (
            <li key={signal.id} className="rounded-xl border border-line/80 bg-paper p-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                  {signal.label}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.1em]",
                    confidenceStyles[signal.confidence],
                  )}
                >
                  {signal.confidence} confidence
                </span>
                <span className="inline-flex items-center gap-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
                  <CircleCheck className="size-3" aria-hidden="true" />
                  {result ? "Demo result" : "Demo sample"}
                </span>
              </div>
              <p className="mt-1.5 text-[0.82rem] leading-5 text-ink">{signal.observation}</p>
              <p className="mt-1 text-[0.7rem] leading-4 text-ink-muted">{signal.caveat}</p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-caution/25 bg-caution-soft/70 p-3.5 text-[0.7rem] leading-5 text-caution">
        <Sparkles className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <p>{comparison.disclaimer}</p>
      </div>
    </div>
  );
}
