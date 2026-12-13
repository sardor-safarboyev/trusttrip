"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, ImageIcon, MoveHorizontal } from "lucide-react";
import type { StatusCounts, VisualComparison } from "@/lib/types";
import { FACILITY_STATUSES } from "@/lib/types";
import { STATUS_META } from "@/lib/taxonomy";
import { formatDate } from "@/lib/format";
import { VisualSignals } from "@/components/destination/visual-signals";
import { StatusDot } from "@/components/ui/status-badge";

export function ComparisonViewer({
  comparison,
  statusCounts,
}: {
  comparison: VisualComparison;
  statusCounts?: StatusCounts;
}) {
  const [position, setPosition] = useState(52);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper-soft">
      <div className="relative aspect-[4/3] w-full select-none sm:aspect-[16/9]">
        <Image
          src={comparison.reality.src}
          alt={comparison.reality.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
        <Image
          src={comparison.advertised.src}
          alt={comparison.advertised.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-paper-soft/90 shadow"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper-soft text-ink shadow-lg">
            <MoveHorizontal className="size-4" aria-hidden="true" />
          </span>
        </div>

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper-soft/95 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink shadow">
          <ImageIcon className="size-3" aria-hidden="true" />
          Advertised photo
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-negative px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white shadow">
          <Camera className="size-3" aria-hidden="true" />
          Live photo
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 to-transparent px-3 pb-3 pt-10 text-[0.65rem] text-paper/80">
          <span>{formatDate(comparison.advertised.date)} · {comparison.advertised.sourceLabel}</span>
          <span>{formatDate(comparison.reality.date)} · {comparison.reality.sourceLabel}</span>
        </div>

        <label className="absolute inset-0 z-20 cursor-ew-resize">
          <span className="sr-only">Drag to compare the advertised photo with the visitor photo</span>
          <input
            type="range"
            min={6}
            max={94}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="size-full cursor-ew-resize opacity-0"
            aria-label="Comparison position"
          />
        </label>
      </div>

      <div className="border-t border-line p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow text-clay">Expectation vs reality</p>
            <h3 className="mt-1 font-display text-xl text-ink">{comparison.title}</h3>
            <p className="mt-1.5 max-w-2xl text-[0.82rem] leading-6 text-ink-muted">
              {comparison.summary}
            </p>
          </div>
          <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
            Demo visual aid
          </span>
        </div>

        {statusCounts ? (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {FACILITY_STATUSES.map((status) => (
              <span
                key={status}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2 py-1 text-[0.62rem] font-semibold text-ink-soft"
              >
                <StatusDot status={status} />
                {STATUS_META[status].label}
                <span className="font-bold text-ink">{statusCounts[status]}</span>
              </span>
            ))}
            <span className="text-[0.62rem] text-ink-muted">
              Unknown is neutral and never penalised.
            </span>
          </div>
        ) : null}

        <div className="mt-4">
          <VisualSignals comparison={comparison} />
        </div>
      </div>
    </div>
  );
}
