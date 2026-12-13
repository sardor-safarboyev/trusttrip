"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, ImageOff } from "lucide-react";
import type { VisualComparison } from "@/lib/types";
import { cn, formatDate } from "@/lib/format";
import { DemoTag } from "@/components/ui/primitives";

export function ComparisonSlider({
  comparison,
  priority = false,
  className,
  showToggle = true,
}: {
  comparison: VisualComparison;
  priority?: boolean;
  className?: string;
  showToggle?: boolean;
}) {
  const [position, setPosition] = useState(52);
  const inputId = useId();

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-paper-soft", className)}>
      <div className="group relative aspect-[4/3] touch-pan-y select-none overflow-hidden bg-ink sm:aspect-[16/10]">
        <Image
          src={comparison.advertised.src}
          alt={comparison.advertised.alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <Image
            src={comparison.reality.src}
            alt={comparison.reality.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/20" />

        <div className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/60 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur-md">
          Advertised
        </div>
        <div
          className="pointer-events-none absolute right-3 top-3 rounded-full bg-paper-soft/95 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-ink transition-opacity"
          style={{ opacity: position < 18 ? 0 : 1 }}
        >
          Recent visitor
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-paper-soft text-ink shadow-lg">
            <ArrowLeftRight className="size-4" aria-hidden="true" />
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="max-w-[75%]">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/65">
                {position > 50 ? "Advertised image" : "Recent visitor image"}
              </p>
              <p className="mt-1 text-[0.76rem] font-semibold leading-4 text-white/90">
                {position > 50
                  ? comparison.advertised.caption ?? comparison.advertised.sourceLabel
                  : comparison.reality.caption ?? comparison.reality.sourceLabel}
              </p>
            </div>
            <DemoTag className="border-white/20 bg-white/10 text-white" label="Demo images" />
          </div>
        </div>

        <label htmlFor={inputId} className="sr-only">
          Drag to compare the advertised photo with a recent visitor photo
        </label>
        <input
          id={inputId}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="hide-native-range absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          aria-label={`Compare advertised and recent visitor photos for ${comparison.title}`}
          aria-valuetext={`${position}% advertised photo, ${100 - position}% recent visitor photo`}
        />
        <div className="pointer-events-none absolute inset-0 z-30 rounded-2xl ring-inset ring-lake/0 transition group-focus-within:ring-2 group-focus-within:ring-lake" />
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[0.64rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
              Source & date
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
          </div>
          {showToggle ? (
            <div className="flex items-center gap-1 rounded-full border border-line bg-paper p-1">
              <button
                type="button"
                onClick={() => setPosition(96)}
                aria-pressed={position > 85}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[0.64rem] font-bold transition",
                  position > 85 ? "bg-ink text-paper-soft" : "text-ink-muted hover:text-ink",
                )}
              >
                Advertised
              </button>
              <button
                type="button"
                onClick={() => setPosition(6)}
                aria-pressed={position < 15}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[0.64rem] font-bold transition",
                  position < 15 ? "bg-ink text-paper-soft" : "text-ink-muted hover:text-ink",
                )}
              >
                Recent
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-line/80 bg-paper px-3 py-2">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
              Advertised
            </p>
            <p className="mt-0.5 text-[0.72rem] font-semibold text-ink-soft">
              {comparison.advertised.sourceLabel} · {formatDate(comparison.advertised.date)}
            </p>
          </div>
          <div className="rounded-lg border border-line/80 bg-paper px-3 py-2">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
              Recent visitor
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink-soft">
              {comparison.reality.src ? null : <ImageOff className="size-3" aria-hidden="true" />}
              {comparison.reality.sourceLabel} · {formatDate(comparison.reality.date)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
