import Image from "next/image";
import { CalendarDays, ChevronDown, ShieldCheck } from "lucide-react";
import type { Destination, Facility } from "@/lib/types";
import { STATUS_META } from "@/lib/taxonomy";
import { evidenceAge, formatDate } from "@/lib/format";
import { getFacilityEvidence, isEvidenceStale } from "@/lib/evidence";
import { StatusBadge, StatusDot } from "@/components/ui/status-badge";
import { SourceBadge } from "@/components/ui/source-badge";
import { DynamicIcon } from "@/components/ui/icons";

export function FacilityEvidenceList({ destination }: { destination: Destination }) {
  return (
    <div className="space-y-3">
      {destination.facilities.map((facility) => (
        <FacilityRow key={facility.id} destination={destination} facility={facility} />
      ))}
    </div>
  );
}

function FacilityRow({
  destination,
  facility,
}: {
  destination: Destination;
  facility: Facility;
}) {
  const evidence = getFacilityEvidence(destination.evidence, facility.id);
  const latest = evidence[0];

  return (
    <details className="group rounded-xl border border-line bg-paper-soft open:shadow-card">
      <summary className="flex cursor-pointer list-none items-start gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper-deep text-ink-soft">
          <DynamicIcon name={facility.icon} className="size-4.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-ink">{facility.label}</span>
            <StatusBadge status={facility.status} size="sm" />
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {facility.category}
            </span>
          </span>
          <span className="mt-1 block text-[0.8rem] leading-5 text-ink-soft">
            <span className="font-semibold text-ink-muted">Claim:</span> {facility.advertisedClaim}
          </span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.65rem] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-3" aria-hidden="true" />
              {facility.lastCheckedAt
                ? `Checked ${formatDate(facility.lastCheckedAt)} · ${evidenceAge(facility.lastCheckedAt)}`
                : "No usable evidence yet"}
            </span>
            <span>·</span>
            <span>
              {evidence.length} {evidence.length === 1 ? "evidence item" : "evidence items"}
            </span>
          </span>
        </span>
        <ChevronDown
          className="mt-1 size-4 shrink-0 text-ink-muted transition group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-line px-4 pb-4 pt-4">
        <div className="rounded-lg border border-line/80 bg-paper p-3">
          <p className="flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
            <ShieldCheck className="size-3.5 text-lake" aria-hidden="true" />
            What recent visitors found
          </p>
          <p className="mt-1.5 text-[0.8rem] leading-6 text-ink-soft">{facility.visitorNote}</p>
        </div>

        {latest ? (
          <p className="mt-3 text-[0.68rem] leading-5 text-ink-muted">
            <strong className="font-bold text-ink-soft">{STATUS_META[facility.status].label}:</strong>{" "}
            {STATUS_META[facility.status].description}
            {isEvidenceStale(latest) && facility.status !== "outdated"
              ? " This evidence is older than 18 months."
              : ""}
          </p>
        ) : null}

        <ul className="mt-3 space-y-2">
          {evidence.map((item) => (
            <li key={item.id} className="rounded-lg border border-line/70 bg-paper-soft p-3">
              <div className="flex flex-wrap items-center gap-2">
                <SourceBadge source={item.sourceKind} compact />
                <span className="text-[0.68rem] font-semibold text-ink-soft">
                  {item.sourceLabel}
                </span>
                <span className="text-[0.62rem] text-ink-muted">
                  {formatDate(item.date)} · {evidenceAge(item.date)}
                </span>
                <span className="ml-auto inline-flex items-center gap-1 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-ink-muted">
                  <StatusDot status={item.status} />
                  {item.confidence} confidence
                </span>
              </div>
              <p className="mt-1.5 text-[0.78rem] leading-5 text-ink-soft">{item.note}</p>
              <p className="mt-1 text-[0.64rem] text-ink-muted">{item.sourceDetail}</p>
              {item.photo ? (
                <div className="mt-2 flex items-center gap-2.5 rounded-lg border border-line bg-paper p-2">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={item.photo.src}
                      alt={item.photo.alt}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-semibold leading-4 text-ink-soft">
                      {item.photo.caption ?? item.photo.alt}
                    </span>
                    <span className="mt-0.5 block text-[0.6rem] text-ink-muted">
                      {item.photo.credit}
                    </span>
                  </span>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
