import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Camera, MapPin, ShieldCheck } from "lucide-react";
import { destinations, getDestination } from "@/lib/data";
import { getTrustScore } from "@/lib/evidence";
import { TRIP_TYPE_META, ZONE_META } from "@/lib/taxonomy";
import { formatUzs, ratingLabel } from "@/lib/format";
import { DestinationGallery } from "@/components/destinations/gallery";
import { ComparisonViewer } from "@/components/destinations/comparison-viewer";
import { FacilityEvidenceList } from "@/components/destinations/facility-evidence-list";
import { VisitorReports } from "@/components/destinations/visitor-reports";
import { ContactPanel } from "@/components/destinations/contact-panel";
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

  const trust = getTrustScore(destination);
  const avgRating =
    destination.reports.reduce((total, report) => total + report.rating, 0) /
    Math.max(1, destination.reports.length);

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

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-baseline gap-1.5 rounded-full bg-lake px-3 py-1.5 text-paper">
              <span className="text-[1rem] font-extrabold leading-none">{trust.score}</span>
              <span className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-paper/70">
                / 100 · Trust Score
              </span>
            </span>
            <RatingStars rating={avgRating} size="md" showValue />
            <span className="text-[0.72rem] text-ink-muted">
              {ratingLabel(avgRating)} · {destination.reports.length} reports
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-xl border border-line bg-paper-soft p-4">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ink-muted">From</p>
              <p className="mt-0.5 text-xl font-extrabold text-ink">
                {formatUzs(destination.venue.priceFrom)}
                <span className="text-[0.7rem] font-semibold text-ink-muted"> / {destination.venue.priceUnit}</span>
              </p>
            </div>
            <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[0.6rem] font-bold text-ink-muted">
              {destination.venue.type}
            </span>
          </div>

          <Link
            href={`/report?destination=${destination.id}`}
            className={cn(buttonStyles({ variant: "primary", size: "md" }), "mt-3")}
          >
            <Camera className="size-4" aria-hidden="true" />
            Report a visit (+50 TP)
          </Link>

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

      {/* COMPARISONS */}
      {destination.comparisons.length > 0 ? (
        <section aria-labelledby="comparison">
          <h2 id="comparison" className="display-card text-ink">
            Kutilma vs Haqiqat
          </h2>
          <div className="mt-4 space-y-4">
            {destination.comparisons.map((comparison) => (
              <ComparisonViewer key={comparison.id} comparison={comparison} />
            ))}
          </div>
        </section>
      ) : null}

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
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12">
        <div className="min-w-0 space-y-12">
          {/* ABOUT */}
          <section aria-labelledby="about">
            <p className="eyebrow text-lake">The stay</p>
            <h2 id="about" className="mt-2 display-card text-ink">Aslida qanday</h2>
            <p className="mt-2 max-w-2xl text-[0.9rem] leading-6 text-ink-soft">{destination.tagline}</p>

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
            <h2 id="facilities" className="display-card text-ink">Qulayliklar</h2>
            <div className="mt-4">
              <FacilityEvidenceList destination={destination} limit={5} />
            </div>
          </section>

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
                <p className="text-[0.7rem] text-ink-muted">{destination.venue.type}</p>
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
            </dl>

            <div className="mt-4">
              <ContactPanel contact={destination.venue.contact} keys={["phone", "telegram"]} />
            </div>

            <Link
              href={`/report?destination=${destination.id}`}
              className={cn(buttonStyles({ variant: "primary", size: "md" }), "mt-4 w-full")}
            >
              <Camera className="size-4" aria-hidden="true" />
              Report a visit (+50 TP)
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
    </div>
  );
}
