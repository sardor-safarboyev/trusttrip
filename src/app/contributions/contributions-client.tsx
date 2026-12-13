"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  CircleHelp,
  FileText,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import type { Contribution } from "@/lib/types";
import { exampleContributions, getDestination } from "@/lib/data";
import { useDemoContributions, resetDemoStore } from "@/lib/demo-store";
import { formatDate, initials } from "@/lib/format";
import { TRIP_TYPE_META } from "@/lib/taxonomy";
import { StatusBadge } from "@/components/ui/status-badge";
import { RatingStars } from "@/components/ui/rating";
import { DemoTag } from "@/components/ui/primitives";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonStyles } from "@/components/ui/button";

export function ContributionsClient() {
  const local = useDemoContributions();
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => {
    const destinations = new Set(local.map((item) => item.destinationId));
    return {
      reports: local.length,
      destinations: destinations.size,
      checks: local.reduce((total, item) => total + item.facilityUpdates.length, 0),
      photos: local.reduce((total, item) => total + item.photos.length, 0),
    };
  }, [local]);

  return (
    <div className="page-shell pb-6 pt-10 sm:pt-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-12">
        <div>
          <p className="eyebrow text-lake">Your field notes</p>
          <h1 className="display-section mt-3 max-w-2xl">
            The record you leave <em className="text-lake">behind.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-muted">
            Reports submitted in this demo are stored only in this browser. They appear
            immediately on the destination page and in this history — no account, no
            server, no sharing.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-paper-soft p-5">
          <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-lake">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Local demo storage
          </p>
          <p className="mt-2 text-[0.72rem] leading-5 text-ink-muted">
            Clearing your browser data removes these reports. Nothing is sent to
            TRUSTTRIP or to a venue.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/report" className={buttonStyles({ variant: "primary", size: "sm" })}>
              Add a report
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            {local.length ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className={buttonStyles({ variant: "outline", size: "sm" })}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset demo
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {confirmReset ? (
        <div
          role="alertdialog"
          aria-labelledby="reset-title"
          aria-describedby="reset-copy"
          className="mt-6 flex flex-col gap-3 rounded-2xl border border-negative/25 bg-negative-soft p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p id="reset-title" className="text-sm font-bold text-negative">
              Remove all locally saved reports and venue edits?
            </p>
            <p id="reset-copy" className="mt-1 text-[0.72rem] leading-5 text-negative/85">
              This cannot be undone. The sample reports in the catalogue are not affected.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => {
                resetDemoStore();
                setConfirmReset(false);
              }}
              className={buttonStyles({ variant: "primary", size: "sm" })}
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Yes, reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className={buttonStyles({ variant: "white", size: "sm" })}
            >
              Keep my reports
            </button>
          </div>
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { value: stats.reports, label: "your reports", icon: FileText },
          { value: stats.destinations, label: "stays visited", icon: MapPin },
          { value: stats.checks, label: "facility checks", icon: CheckCircle2 },
          { value: stats.photos, label: "photos attached", icon: Camera },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-line bg-paper-soft p-4">
            <item.icon className="size-4 text-lake" aria-hidden="true" />
            <p className="mt-2 font-display text-3xl leading-none text-ink">{item.value}</p>
            <p className="mt-1 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <section aria-labelledby="local-reports" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="eyebrow text-lake">Saved on this device</p>
            <h2 id="local-reports" className="mt-2 font-display text-2xl text-ink">
              Your reports
            </h2>
          </div>
          <span className="text-[0.68rem] font-semibold text-ink-muted">
            {local.length} {local.length === 1 ? "report" : "reports"}
          </span>
        </div>

        {local.length ? (
          <div className="mt-5 space-y-4">
            {local.map((contribution) => (
              <ContributionCard key={contribution.id} contribution={contribution} local />
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-5"
            title="No reports on this device yet"
            description="Visit a stay, then document what matched and what did not. A short, specific report is more useful than a perfect rating."
            icon={<CircleHelp className="size-5" aria-hidden="true" />}
            action={
              <Link href="/report" className={buttonStyles({ variant: "primary", size: "md" })}>
                Write your first report
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        )}
      </section>

      <section aria-labelledby="example-reports" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="eyebrow text-ink-muted">For illustration</p>
            <h2 id="example-reports" className="mt-2 font-display text-2xl text-ink">
              Example contributions
            </h2>
          </div>
          <DemoTag label="Sample data" />
        </div>
        <p className="mt-3 max-w-2xl text-[0.78rem] leading-6 text-ink-muted">
          These example reports show what a useful contribution looks like. They are
          curated demo content, not reports from real travellers.
        </p>
        <div className="mt-5 space-y-4">
          {exampleContributions.map((contribution) => (
            <ContributionCard key={contribution.id} contribution={contribution} />
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-lake/25 bg-lake-soft/40 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-ink">Keep the evidence current.</p>
          <p className="mt-1 max-w-xl text-[0.74rem] leading-5 text-ink-soft">
            A dated report from this season is worth more than a five-year-old review.
            Even a small update helps.
          </p>
        </div>
        <Link href="/explore" className={buttonStyles({ variant: "outline", size: "md" })}>
          Find a stay to review
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ContributionCard({
  contribution,
  local = false,
}: {
  contribution: Contribution;
  local?: boolean;
}) {
  const destination = getDestination(contribution.destinationId);
  const trip = TRIP_TYPE_META[contribution.tripType];
  const author = local ? contribution.author ?? "You" : "Example traveller";

  return (
    <article className="rounded-2xl border border-line bg-paper-soft p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`flex size-10 items-center justify-center rounded-full text-[0.72rem] font-extrabold ${
              local ? "bg-lake text-paper-soft" : "bg-paper-deep text-ink-soft"
            }`}
          >
            {initials(author)}
          </span>
          <div>
            <p className="text-sm font-bold text-ink">{author}</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.66rem] text-ink-muted">
              <Link
                href={`/destinations/${contribution.destinationId}`}
                className="font-semibold text-ink-soft underline-offset-4 hover:underline"
              >
                {destination?.name ?? contribution.destinationId}
              </Link>
              <span aria-hidden="true">·</span>
              <span>Visited {formatDate(contribution.visitedAt)}</span>
              <span aria-hidden="true">·</span>
              <span>{trip.label}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <RatingStars rating={contribution.rating} showValue />
          <span className="text-[0.6rem] font-semibold text-ink-muted">
            {local ? "Saved locally" : "Example contribution"}
          </span>
        </div>
      </div>

      <p className="mt-3.5 text-[0.84rem] leading-6 text-ink-soft">{contribution.notes}</p>

      {contribution.photos.length ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {contribution.photos.map((photo, index) => (
            <span
              key={`${photo.src}-${index}`}
              className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-line bg-paper-deep"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </span>
          ))}
        </div>
      ) : null}

      {contribution.facilityUpdates.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line/70 pt-3">
          {contribution.facilityUpdates.map((update) => {
            const facility = destination?.facilities.find(
              (item) => item.id === update.facilityId,
            );
            return (
              <span
                key={update.facilityId}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2 py-1 text-[0.62rem] font-semibold text-ink-soft"
                title={update.note}
              >
                <StatusBadge
                  status={update.status}
                  size="sm"
                  withIcon={false}
                  className="border-0 bg-transparent px-0 py-0"
                />
                {facility?.label ?? update.facilityId}
              </span>
            );
          })}
        </div>
      ) : null}

      <p className="mt-3 text-[0.6rem] text-ink-muted">
        Submitted {formatDate(contribution.submittedAt)} ·{" "}
        {local ? "stored only on this device" : "illustrative demo content"}
      </p>
    </article>
  );
}
