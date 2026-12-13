import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import type { Destination, FacilityStatus } from "@/lib/types";
import { ZONE_META } from "@/lib/taxonomy";
import { cn, formatDate, formatUzs } from "@/lib/format";
import {
  getLatestEvidence,
  getStatusCounts,
  getTrustScore,
} from "@/lib/evidence";
import { StatusBadge } from "@/components/ui/status-badge";

/** The status a traveller should see first on a card. */
const LEAD_STATUS_ORDER: FacilityStatus[] = [
  "contradicted",
  "conflicted",
  "outdated",
  "confirmed",
  "unknown",
];

export function DestinationCard({
  destination,
  priority = false,
  highlight = false,
  className,
}: {
  destination: Destination;
  priority?: boolean;
  highlight?: boolean;
  className?: string;
}) {
  const counts = getStatusCounts(destination.facilities);
  const trust = getTrustScore(destination);
  const latest = getLatestEvidence(destination.evidence);
  const leadStatus =
    LEAD_STATUS_ORDER.find((status) => counts[status] > 0) ?? "unknown";

  return (
    <article
      className={cn(
        "card-lift group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper-soft",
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
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full border border-white/25 bg-ink/45 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md">
            {ZONE_META[destination.zone].shortLabel}
          </span>
          {destination.featured && highlight ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-sun/95 px-2.5 py-1 text-[0.57rem] font-bold uppercase tracking-[0.08em] text-ink">
              <Sparkles className="size-2.5" aria-hidden="true" />
              Field pick
            </span>
          ) : null}
        </div>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/50 px-2.5 py-1 text-[0.62rem] font-medium text-white backdrop-blur-md">
          <MapPin className="size-3" aria-hidden="true" />
          {destination.localName}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-4">
        <p className="text-[0.61rem] font-medium uppercase tracking-[0.1em] text-ink-muted">
          {destination.area}
        </p>
        <h3 className="mt-1 font-display text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-lake-deep">
          {destination.name}
        </h3>
        <p className="mt-1.5 line-clamp-1 text-[0.79rem] leading-5 text-ink-muted">
          {destination.tagline}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-baseline gap-1.5 rounded-full bg-ink px-2.5 py-1 text-paper-soft">
            <span className="text-[0.78rem] font-extrabold leading-none">{trust.score}</span>
            <span className="text-[0.56rem] font-bold uppercase tracking-[0.08em] text-paper/60">
              Trust Score
            </span>
          </span>
          <StatusBadge status={leadStatus} size="sm" />
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line/70 pt-3.5">
          <div>
            <p className="text-[0.59rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
              From
            </p>
            <p className="text-[0.86rem] font-semibold tracking-tight text-ink">
              {formatUzs(destination.venue.priceFrom)}
              <span className="ml-1 text-[0.62rem] font-normal text-ink-muted">
                / {destination.venue.priceUnit}
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="whitespace-nowrap text-[0.62rem] font-medium text-ink-muted">
              Latest verification
            </p>
            <p className="whitespace-nowrap text-[0.64rem] font-semibold text-ink-soft">
              {latest ? formatDate(latest.date) : "Not checked yet"}
            </p>
          </div>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink transition group-hover:border-lake group-hover:bg-lake group-hover:text-paper-soft">
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
