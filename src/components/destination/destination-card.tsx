import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, MapPin, Sparkles } from "lucide-react";
import type { Destination } from "@/lib/types";
import { ZONE_META } from "@/lib/taxonomy";
import { approxUsd, cn, formatDate, formatUzs } from "@/lib/format";
import { getStatusCounts } from "@/lib/evidence";
import { DynamicIcon } from "@/components/ui/icons";

export function DestinationCard({
  destination,
  priority = false,
  className,
}: {
  destination: Destination;
  priority?: boolean;
  className?: string;
}) {
  const counts = getStatusCounts(destination.facilities);
  const facilities = destination.facilities.slice(0, 3);
  const zone = ZONE_META[destination.zone];

  return (
    <article
      className={cn(
        "card-lift group relative overflow-hidden rounded-2xl border border-line bg-paper-soft",
        className,
      )}
    >
      <Link
        href={`/destinations/${destination.id}`}
        className="absolute inset-0 z-20"
        aria-label={`View ${destination.name}, ${destination.area}`}
      />
      <div className="image-zoom relative aspect-[4/3] overflow-hidden bg-paper-deep">
        <Image
          src={destination.heroImage.src}
          alt={destination.heroImage.alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full border border-white/25 bg-ink/45 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.11em] text-white backdrop-blur-md">
            {zone.shortLabel}
          </span>
          {destination.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-sun/95 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-ink">
              <Sparkles className="size-3" aria-hidden="true" />
              Field pick
            </span>
          ) : null}
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-ink/50 px-2.5 py-1 text-[0.64rem] font-semibold text-white backdrop-blur-md">
          <MapPin className="size-3" aria-hidden="true" />
          {destination.localName}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-paper-soft/90 px-2.5 py-1 text-[0.62rem] font-bold text-ink backdrop-blur-md">
          <Camera className="size-3" aria-hidden="true" />
          {destination.reports.length} reports
        </div>
      </div>

      <div className="relative z-10 p-4 sm:p-5">
        <p className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-lake">
          {destination.area}
        </p>
        <h3 className="display-card mt-1.5 text-ink transition-colors group-hover:text-lake-deep">
          {destination.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.8rem] leading-5 text-ink-muted">
          {destination.tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {facilities.map((facility) => (
            <span
              key={facility.id}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-paper px-2 py-1 text-[0.63rem] font-semibold text-ink-soft"
            >
              <DynamicIcon name={facility.icon} className="size-3 text-lake" />
              {facility.label}
            </span>
          ))}
          {destination.facilities.length > 3 ? (
            <span className="text-[0.63rem] font-semibold text-ink-muted">
              +{destination.facilities.length - 3}
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line/80 pt-3.5">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              From
            </p>
            <p className="text-[0.86rem] font-extrabold tracking-tight text-ink">
              {formatUzs(destination.venue.priceFrom)}
              <span className="ml-1 text-[0.64rem] font-semibold text-ink-muted">
                / {destination.venue.priceUnit}
              </span>
            </p>
            <p className="text-[0.6rem] text-ink-muted">{approxUsd(destination.venue.priceFrom)} approx.</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2 text-[0.62rem] font-bold">
              <span className="inline-flex items-center gap-1 text-positive">
                <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
                {counts.confirmed}
              </span>
              {counts.contradicted > 0 ? (
                <span className="inline-flex items-center gap-1 text-negative">
                  <span className="size-1.5 rounded-full bg-negative" aria-hidden="true" />
                  {counts.contradicted}
                </span>
              ) : null}
              {counts.conflicted > 0 ? (
                <span className="inline-flex items-center gap-1 text-conflict">
                  <span className="size-1.5 rounded-full bg-conflict" aria-hidden="true" />
                  {counts.conflicted}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <span className="size-1.5 rounded-full bg-unknown" aria-hidden="true" />
                {counts.unknown}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-ink transition group-hover:text-lake">
              Check the evidence
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
        <p className="mt-2 text-right text-[0.58rem] uppercase tracking-[0.1em] text-ink-muted/80">
          Evidence updated {formatDate(destination.evidenceUpdatedAt)}
        </p>
      </div>
    </article>
  );
}
