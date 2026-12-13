"use client";

import Image from "next/image";
import Link from "next/link";
import { Camera, CheckCircle2, Clock3, Plus } from "lucide-react";
import type { Destination, TripType, VisitorReport } from "@/lib/types";
import { useDemoContributions } from "@/lib/demo-store";
import { formatDate, initials, cn } from "@/lib/format";
import { TRIP_TYPE_META } from "@/lib/taxonomy";
import { RatingStars } from "@/components/ui/rating";
import { StatusBadge } from "@/components/ui/status-badge";
import { buttonStyles } from "@/components/ui/button";

export function VisitorReports({ destination }: { destination: Destination }) {
  const local = useDemoContributions().filter(
    (contribution) => contribution.destinationId === destination.id,
  );

  const reports: Array<
    VisitorReport & { local?: boolean }
  > = [
    ...local.map((contribution) => ({
      id: contribution.id,
      destinationId: contribution.destinationId,
      author: contribution.author ?? "Your demo report",
      authorInitials: initials(contribution.author ?? "You"),
      visitedAt: contribution.visitedAt,
      submittedAt: contribution.submittedAt,
      rating: contribution.rating,
      tripType: contribution.tripType,
      notes: contribution.notes,
      photos: contribution.photos,
      facilityUpdates: contribution.facilityUpdates,
      source: "local" as const,
      demo: true,
      local: true,
    })),
    ...destination.reports,
  ];

  const average =
    reports.length > 0
      ? reports.reduce((total, report) => total + report.rating, 0) / reports.length
      : 0;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <p className="font-display text-4xl leading-none text-ink">{average.toFixed(1)}</p>
            <div>
              <RatingStars rating={average} size="md" />
              <p className="mt-1 text-[0.68rem] text-ink-muted">
                {reports.length} sample {reports.length === 1 ? "report" : "reports"}
              </p>
            </div>
          </div>
        </div>
        <Link
          href={`/report?destination=${destination.id}`}
          className={buttonStyles({ variant: "primary", size: "md" })}
        >
          <Plus className="size-4" aria-hidden="true" />
          Add your report
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {reports.map((report) => (
          <article
            key={report.id}
            className={cn(
              "rounded-2xl border p-4 sm:p-5",
              report.local ? "border-lake/40 bg-lake-soft/30" : "border-line bg-paper-soft",
            )}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full text-[0.72rem] font-extrabold",
                    report.local ? "bg-lake text-paper-soft" : "bg-paper-deep text-ink-soft",
                  )}
                >
                  {report.authorInitials || initials(report.author)}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{report.author}</p>
                  <p className="mt-0.5 text-[0.66rem] text-ink-muted">
                    Visited {formatDate(report.visitedAt)} · {TRIP_TYPE_META[report.tripType as TripType]?.label ?? report.tripType}
                    {report.local ? " · saved on this device" : " · sample report"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <RatingStars rating={report.rating} showValue />
              </div>
            </div>

            <p className="mt-3.5 text-[0.85rem] leading-7 text-ink-soft">{report.notes}</p>

            {report.photos.length > 0 ? (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {report.photos.map((photo, index) => (
                  <span
                    key={`${photo.src}-${index}`}
                    className="relative size-24 shrink-0 overflow-hidden rounded-lg border border-line"
                  >
                    <Image src={photo.src} alt={photo.alt} fill sizes="96px" className="object-cover" />
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-line/70 pt-3">
              {report.facilityUpdates.map((update) => {
                const facility = destination.facilities.find(
                  (item) => item.id === update.facilityId,
                );
                return (
                  <span
                    key={update.facilityId}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2 py-1 text-[0.62rem] font-semibold text-ink-soft"
                    title={update.note}
                  >
                    <StatusBadge status={update.status === "unknown" ? "unknown" : update.status} size="sm" withIcon={false} className="border-0 bg-transparent px-0 py-0" />
                    {facility?.label ?? update.facilityId}
                  </span>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.62rem] text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <Clock3 className="size-3" aria-hidden="true" />
                Submitted {formatDate(report.submittedAt)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Camera className="size-3" aria-hidden="true" />
                {report.photos.length} {report.photos.length === 1 ? "photo" : "photos"}
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="size-3 text-positive" aria-hidden="true" />
                {report.facilityUpdates.length} facility checks
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-4 text-[0.66rem] leading-5 text-ink-muted">
        Reports are illustrative demo content. Local reports you submit are stored only in
        this browser and are labelled as such.
      </p>
    </div>
  );
}
