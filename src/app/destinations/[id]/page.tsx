import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Clock3,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { destinations, getDestination } from "@/lib/data";
import { getStatusCounts, getCheckedCoverage, destinationEvidenceSummary, getOpenIssues, getTrustScore } from "@/lib/evidence";
import { STATUS_META, TRIP_TYPE_META, ZONE_META, DEMO_DISCLAIMER, VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { formatDate, evidenceAge, formatUzs, approxUsd, ratingLabel } from "@/lib/format";
import { DestinationGallery } from "@/components/destinations/gallery";
import { ComparisonViewer } from "@/components/destinations/comparison-viewer";
import { FacilityEvidenceList } from "@/components/destinations/facility-evidence-list";
import { VisitorReports } from "@/components/destinations/visitor-reports";
import { ContactPanel } from "@/components/destinations/contact-panel";
import { StatusBadge, StatusDot } from "@/components/ui/status-badge";
import { RatingStars } from "@/components/ui/rating";
import { DynamicIcon } from "@/components/ui/icons";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/format";

export function generateStaticParams() {
  return destinations.map((destination) => ({ id: destination.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const destination = getDestination(id);
  if (!destination) return { title: "Destination not found" };
  return {
    title: destination.name,
    description: destination.summary,
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destination = getDestination(id);
  if (!destination) notFound();

  const counts = getStatusCounts(destination.facilities);
  const coverage = getCheckedCoverage(destination.facilities);
  const summary = destinationEvidenceSummary(destination);
  const openIssues = getOpenIssues(destination);
  const trust = getTrustScore(destination);
  const avgRating =
    destination.reports.reduce((total, report) => total + report.rating, 0) /
    Math.max(1, destination.reports.length);
  const primaryIssue = openIssues[0];

  return (
    <div className="page-shell pb-8 pt-6 sm:pt-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[0.7rem] text-ink-muted">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/" className="hover:text-ink">Explore</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/?zone=${destination.zone}`} className="hover:text-ink">
          {ZONE_META[destination.zone].label}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-ink-soft">{destination.name}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <DestinationGallery photos={[destination.heroImage, ...destination.gallery]} name={destination.name} />

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-lake-soft px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-lake-deep">
              {ZONE_META[destination.zone].shortLabel}
            </span>
            {destination.tripTypes.map((trip) => (
              <span key={trip} className="inline-flex items-center gap-1 text-[0.66rem] font-semibold text-ink-muted">
                <DynamicIcon name={TRIP_TYPE_META[trip].icon} className="size-3" />
                {TRIP_TYPE_META[trip].shortLabel}
              </span>
            ))}
          </div>

          <h1 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight text-ink sm:text-[2.6rem]">
            {destination.name}
          </h1>
          <p className="mt-2 flex items-center gap-1.5 text-[0.8rem] font-semibold text-ink-muted">
            <MapPin className="size-3.5 text-lake" aria-hidden="true" />
            {destination.area} · {destination.localName}
          </p>

          <p className="mt-4 font-display text-xl italic leading-snug text-lake-deep">
            “{destination.tagline}”
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <RatingStars rating={avgRating} size="md" showValue />
            <span className="text-[0.72rem] text-ink-muted">
              {ratingLabel(avgRating)} · {destination.reports.length} sample reports
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-line bg-paper-soft p-3">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Evidence coverage</p>
              <p className="mt-0.5 font-display text-2xl text-ink">{coverage.percent}%</p>
              <p className="text-[0.62rem] text-ink-muted">{coverage.checked} of {coverage.total} facilities checked</p>
            </div>
            <div className="border-l border-line pl-3">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Latest evidence</p>
              <p className="mt-0.5 font-display text-2xl text-ink">{evidenceAge(summary.latest).replace(" old", "")}</p>
              <p className="text-[0.62rem] text-ink-muted">Checked {formatDate(summary.latest)}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-3 rounded-xl border border-line bg-ink p-4 text-paper-soft">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-paper/50">From</p>
              <p className="mt-0.5 text-xl font-extrabold">
                {formatUzs(destination.venue.priceFrom)}
                <span className="text-[0.7rem] font-semibold text-paper/55"> / {destination.venue.priceUnit}</span>
              </p>
              <p className="text-[0.62rem] text-paper/50">{approxUsd(destination.venue.priceFrom)} · illustrative demo price</p>
            </div>
            <span className="rounded-full border border-paper/20 px-2.5 py-1 text-[0.6rem] font-bold text-paper/65">
              {destination.venue.type}
            </span>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Link href={`/report?destination=${destination.id}`} className={buttonStyles({ variant: "primary", size: "md" })}>
              <Camera className="size-4" aria-hidden="true" />
              Report a visit
            </Link>
            <Link href={`/venue?destination=${destination.id}`} className={buttonStyles({ variant: "outline", size: "md" })}>
              Venue dashboard
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 grid gap-2.5 text-[0.72rem] leading-5 sm:grid-cols-3">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Best for</p>
              <p className="mt-0.5 text-ink-soft">{destination.bestFor}</p>
            </div>
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Drive</p>
              <p className="mt-0.5 text-ink-soft">{destination.driveTime}</p>
            </div>
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Season</p>
              <p className="mt-0.5 text-ink-soft">{destination.bestSeason}</p>
            </div>
          </div>
        </div>
      </div>

      {/* EVIDENCE SUMMARY */}
      <section aria-labelledby="evidence-summary" className="mt-10 rounded-2xl border border-line bg-paper-soft p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-lake">Evidence snapshot</p>
            <h2 id="evidence-summary" className="mt-2 font-display text-2xl text-ink">
              {openIssues.length > 0
                ? `${openIssues.length} ${openIssues.length === 1 ? "claim needs" : "claims need"} a closer look`
                : "Every checked claim currently matches recent evidence"}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[0.8rem] leading-6 text-ink-muted">
              {summary.total} evidence items from {summary.sources} source types. Last update{" "}
              {formatDate(summary.latest)} ({evidenceAge(summary.latest)}).
            </p>
          </div>
          <Link href="/trust#statuses" className={buttonStyles({ variant: "ghost", size: "sm" })}>
            What the statuses mean
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="flex h-3 overflow-hidden rounded-full border border-line bg-paper" role="img" aria-label="Distribution of facility evidence states">
              {(["confirmed", "contradicted", "outdated", "conflicted", "unknown"] as const).map((status) => {
                if (counts[status] === 0) return null;
                const width = (counts[status] / destination.facilities.length) * 100;
                return (
                  <span
                    key={status}
                    className={cn("h-full", STATUS_META[status].dot)}
                    style={{ width: `${width}%` }}
                    title={`${counts[status]} ${status}`}
                  />
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {(["confirmed", "contradicted", "outdated", "conflicted", "unknown"] as const).map((status) => (
                <div key={status} className="rounded-lg border border-line/70 bg-paper px-2.5 py-2">
                  <span className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-ink-muted">
                    <StatusDot status={status} />
                    {STATUS_META[status].shortLabel}
                  </span>
                  <p className="mt-0.5 font-display text-xl text-ink">{counts[status]}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-line bg-paper p-3">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Most useful next step</p>
            {primaryIssue ? (
              <>
                <div className="mt-1.5 flex items-center gap-2">
                  <StatusBadge status={primaryIssue.status} size="sm" />
                  <p className="text-[0.78rem] font-bold text-ink">{primaryIssue.label}</p>
                </div>
                <p className="mt-1.5 text-[0.72rem] leading-5 text-ink-soft">{primaryIssue.visitorNote}</p>
                <Link
                  href={`/report?destination=${destination.id}&facility=${primaryIssue.id}`}
                  className="mt-2 inline-block text-[0.68rem] font-bold text-lake underline underline-offset-4"
                >
                  Add a fresh check
                </Link>
              </>
            ) : (
              <p className="mt-1.5 text-[0.72rem] leading-5 text-ink-soft">
                All checked facilities currently match. A fresh report still helps keep
                the evidence current.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* TRUST SCORE BREAKDOWN */}
      <section aria-labelledby="trust-score" className="mt-8 rounded-2xl border border-line bg-paper-soft p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow text-lake">Trust Score</p>
            <h2 id="trust-score" className="mt-2 font-display text-2xl text-ink">
              Why this score
            </h2>
          </div>
          <div className="rounded-xl bg-ink px-4 py-2.5 text-center text-paper-soft">
            <p className="text-2xl font-extrabold leading-none">{trust.score}</p>
            <p className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-paper/60">
              / 100
            </p>
          </div>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trust.factors.map((factor) => (
            <li key={factor.key} className="rounded-xl border border-line bg-paper p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[0.74rem] font-bold text-ink">{factor.label}</p>
                <p className="text-[0.78rem] font-extrabold text-ink">{factor.value}</p>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-deep">
                <span className="block h-full rounded-full bg-lake" style={{ width: `${factor.value}%` }} />
              </div>
              <p className="mt-2 text-[0.64rem] leading-4 text-ink-muted">{factor.detail}</p>
              <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Weight {Math.round(factor.weight * 100)}%
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.66rem] text-ink-muted">
          <span>Paid venue plans cannot influence scores.</span>
          <span>Unknown is neutral and never penalised.</span>
        </div>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12">
        <div className="min-w-0 space-y-12">
          {/* ABOUT */}
          <section aria-labelledby="about">
            <p className="eyebrow text-lake">The stay</p>
            <h2 id="about" className="mt-2 display-card text-ink">What it is actually like</h2>
            <div className="mt-4 space-y-4">
              {destination.description.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[0.9rem] leading-7 text-ink-soft">{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {destination.highlights.map((highlight) => (
                <div key={highlight.title} className="rounded-xl border border-line bg-paper-soft p-4">
                  <DynamicIcon name={highlight.icon} className="size-5 text-lake" />
                  <p className="mt-2.5 text-[0.82rem] font-bold text-ink">{highlight.title}</p>
                  <p className="mt-1 text-[0.72rem] leading-5 text-ink-muted">{highlight.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FACILITIES */}
          <section aria-labelledby="facilities">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow text-lake">Claim by claim</p>
                <h2 id="facilities" className="mt-2 display-card text-ink">Facilities & evidence</h2>
                <p className="mt-2 max-w-xl text-[0.82rem] leading-6 text-ink-muted">
                  Open any row to see the dated source. A status reflects the evidence,
                  not a judgement about the venue.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-soft px-2.5 py-1.5 text-[0.66rem] font-bold text-ink-muted">
                <ShieldCheck className="size-3.5 text-lake" aria-hidden="true" />
                {destination.facilities.length} claims tracked
              </span>
            </div>
            <div className="mt-5">
              <FacilityEvidenceList destination={destination} />
            </div>
          </section>

          {/* COMPARISONS */}
          {destination.comparisons.length > 0 ? (
            <section aria-labelledby="comparison">
              <p className="eyebrow text-clay">Expectation vs reality</p>
              <h2 id="comparison" className="mt-2 display-card text-ink">
                The photos deserve context
              </h2>
              <p className="mt-2 max-w-2xl text-[0.82rem] leading-6 text-ink-muted">
                Drag the divider. These are sample images chosen to illustrate a
                difference, not proof of misrepresentation. Season, angle, and renovation
                can explain a lot.
              </p>
              <div className="mt-5 space-y-5">
                {destination.comparisons.map((comparison) => (
                  <ComparisonViewer key={comparison.id} comparison={comparison} />
                ))}
              </div>
              <p className="mt-3 rounded-lg border border-caution/25 bg-caution-soft/50 p-3 text-[0.7rem] leading-5 text-caution">
                {VISUAL_DISCLAIMER}
              </p>
            </section>
          ) : null}

          {/* REPORTS */}
          <section aria-labelledby="reports">
            <p className="eyebrow text-lake">From people who went</p>
            <h2 id="reports" className="mt-2 display-card text-ink">Visitor reports</h2>
            <p className="mt-2 max-w-2xl text-[0.82rem] leading-6 text-ink-muted">
              Sample first-hand accounts with the facilities each visitor actually checked.
            </p>
            <div className="mt-5">
              <VisitorReports destination={destination} />
            </div>
          </section>
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-paper-soft p-5 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Venue</p>
                <h2 className="mt-1 font-display text-xl leading-tight text-ink">{destination.venue.name}</h2>
                <p className="text-[0.7rem] text-ink-muted">{destination.venue.type} · demo listing</p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-full bg-lake-soft text-lake">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-2 border-y border-line py-3 text-[0.72rem]">
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Check-in</dt>
                <dd className="mt-0.5 font-semibold text-ink">{destination.venue.checkIn}</dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Check-out</dt>
                <dd className="mt-0.5 font-semibold text-ink">{destination.venue.checkOut}</dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Operator</dt>
                <dd className="mt-0.5 font-semibold text-ink">{destination.venue.operator}</dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">Reply rate</dt>
                <dd className="mt-0.5 font-semibold text-ink">{destination.venue.responseRate}%</dd>
              </div>
            </dl>

            <p className="mt-3 text-[0.75rem] leading-6 text-ink-muted">{destination.venue.description}</p>

            <div className="mt-4">
              <p className="mb-2 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Contact (demo)</p>
              <ContactPanel contact={destination.venue.contact} />
            </div>

            <div className="mt-4 rounded-lg border border-line bg-paper p-3">
              <p className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
                <Clock3 className="size-3.5" aria-hidden="true" />
                Policies
              </p>
              <ul className="mt-1.5 space-y-1">
                {destination.venue.policies.map((policy) => (
                  <li key={policy} className="flex gap-1.5 text-[0.7rem] leading-5 text-ink-soft">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" />
                    {policy}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-3 text-[0.6rem] leading-4 text-ink-muted">
              Demo contact details. Not for real bookings. Claims last updated{" "}
              {formatDate(destination.venue.claimsUpdatedAt)}.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Location</p>
            <div className="relative mt-2 overflow-hidden rounded-xl border border-line bg-lake-soft/50 p-4">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(13,107,98,0.25), transparent 42%), radial-gradient(circle at 75% 65%, rgba(209,138,44,0.28), transparent 38%), linear-gradient(rgba(23,37,31,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23,37,31,0.06) 1px, transparent 1px)",
                  backgroundSize: "auto, auto, 22px 22px, 22px 22px",
                }}
              />
              <div className="relative flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-ink text-paper-soft shadow-lg">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.78rem] font-bold text-ink">{destination.area}</p>
                  <p className="text-[0.64rem] text-ink-muted">
                    {destination.coordinates.lat.toFixed(4)}° N, {destination.coordinates.lng.toFixed(4)}° E
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-2 text-[0.68rem] leading-5 text-ink-muted">
              Illustrative location card. The demo does not include turn-by-turn maps.
            </p>
            <Link
              href={`/?zone=${destination.zone}`}
              className="mt-2 inline-flex items-center gap-1 text-[0.7rem] font-bold text-lake underline underline-offset-4"
            >
              More in {ZONE_META[destination.zone].shortLabel}
              <ArrowRight className="size-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Practical notes</p>
            <ul className="mt-3 space-y-2.5">
              {destination.practical.map((note) => (
                <li key={note.label} className="flex gap-2.5">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-paper-deep text-ink-muted">
                    <DynamicIcon name={note.icon} className="size-3.5" />
                  </span>
                  <span>
                    <span className="block text-[0.7rem] font-bold text-ink">{note.label}</span>
                    <span className="block text-[0.68rem] leading-5 text-ink-muted">{note.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-lake/25 bg-lake-soft/50 p-5">
            <p className="flex items-center gap-2 text-[0.7rem] font-bold text-lake-deep">
              <Users className="size-4" aria-hidden="true" />
              Been here recently?
            </p>
            <p className="mt-1.5 text-[0.72rem] leading-5 text-ink-soft">
              Three minutes of detail helps the next traveller more than a star rating.
            </p>
            <Link
              href={`/report?destination=${destination.id}`}
              className={cn(buttonStyles({ variant: "primary", size: "sm" }), "mt-3 w-full")}
            >
              Submit a report
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Link href="/" className="inline-flex items-center gap-2 text-[0.78rem] font-bold text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to all destinations
        </Link>
        <div className="flex flex-wrap gap-3">
          <Link href={`/report?destination=${destination.id}`} className={buttonStyles({ variant: "primary", size: "md" })}>
            <Camera className="size-4" aria-hidden="true" />
            Report a visit
          </Link>
          <Link href={`/venue?destination=${destination.id}`} className={buttonStyles({ variant: "outline", size: "md" })}>
            Open venue dashboard
          </Link>
        </div>
      </div>

      <p className="mt-6 rounded-xl border border-line bg-paper-deep/40 p-4 text-[0.68rem] leading-5 text-ink-muted">
        <strong className="font-bold text-ink-soft">Demo disclosure.</strong> {DEMO_DISCLAIMER}
      </p>
    </div>
  );
}
