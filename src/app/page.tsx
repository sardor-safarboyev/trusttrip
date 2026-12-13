import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  CircleCheck,
  Compass,
  MapPin,
  Quote,
  ScanEye,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { destinations, getFeaturedDestinations, siteStats } from "@/lib/data";
import { charvak } from "@/lib/data/destinations/charvak";
import { STATUS_META, ZONE_META } from "@/lib/taxonomy";
import { formatDate, cn } from "@/lib/format";
import { getStatusCounts, recentEvidence } from "@/lib/evidence";
import { HeroSearch } from "@/components/home/hero-search";
import { DestinationCard } from "@/components/destination/destination-card";
import { ComparisonSlider } from "@/components/destination/comparison-slider";
import { StatusLegend } from "@/components/ui/status-legend";
import { StatusBadge } from "@/components/ui/status-badge";
import { SourceBadge } from "@/components/ui/source-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { DynamicIcon } from "@/components/ui/icons";
import { RegionMap } from "@/components/destination/region-map";
import { buttonStyles } from "@/components/ui/button";

export default function HomePage() {
  const featured = getFeaturedDestinations();
  const comparison = charvak.comparisons[0];
  const counts = getStatusCounts(charvak.facilities);
  const evidence = recentEvidence(charvak, 3);
  const mapDestinations = destinations;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper-soft">
        <Image
          src="/images/destinations/charvak-lake.jpg"
          alt="Turquoise water and green slopes at the Charvak reservoir"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,29,24,0.94)_0%,rgba(11,29,24,0.73)_46%,rgba(11,29,24,0.25)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/30" />
        <div className="grain absolute inset-0" aria-hidden="true" />

        <div className="page-shell relative flex flex-col justify-between pb-8 pt-14 sm:pt-20 lg:min-h-[calc(100svh-7.2rem)] lg:pb-10 lg:pt-24">
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1fr_21rem] lg:gap-12">
            <div className="max-w-4xl">
              <div className="animate-rise flex flex-wrap items-center gap-2.5 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-paper/65">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-paper/10 px-2.5 py-1 backdrop-blur-sm">
                  <Compass className="size-3 text-sun" aria-hidden="true" />
                  Uzbekistan · Tashkent region
                </span>
                <span className="hidden h-3 w-px bg-paper/25 sm:block" />
                <span>Demo field atlas · 2026</span>
              </div>

              <h1 className="display-hero animate-rise mt-7 max-w-4xl text-paper-soft" style={{ "--delay": "80ms" } as React.CSSProperties}>
                Know the <em className="font-light italic text-sun">reality</em>
                <br />
                before you go.
              </h1>
              <p className="animate-rise mt-6 max-w-xl text-pretty text-[0.95rem] leading-7 text-paper/75 sm:text-base" style={{ "--delay": "160ms" } as React.CSSProperties}>
                Tashkent-region stays, compared against dated visitor evidence. See
                which facilities are confirmed, contradicted, or simply unknown — before
                you pack the car.
              </p>

              <div className="animate-rise mt-8 max-w-4xl" style={{ "--delay": "240ms" } as React.CSSProperties}>
                <HeroSearch destinations={destinations} />
              </div>
            </div>

            <aside className="animate-rise hidden lg:block" style={{ "--delay": "340ms" } as React.CSSProperties}>
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-[#0c1d17]/72 shadow-float backdrop-blur-xl">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/stays/reality-pool-hotel.jpg"
                    alt="Demo visitor photo of the lodge pool at Charvak"
                    fill
                    sizes="336px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/60 px-2 py-1 text-[0.56rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    Recent visitor photo · demo
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[0.56rem] font-bold uppercase tracking-[0.14em] text-white/60">
                        Latest field note
                      </p>
                      <p className="mt-0.5 text-[0.8rem] font-bold text-white">
                        Charvak Panorama Lodge
                      </p>
                    </div>
                    <StatusBadge status="contradicted" size="sm" />
                  </div>
                </div>
                <div className="p-4">
                  <Quote className="size-4 text-sun" aria-hidden="true" />
                  <p className="mt-2 font-display text-[1.18rem] leading-[1.25] text-paper-soft">
                    “The infinity pool is at the beach club next door — not at the lodge.”
                  </p>
                  <p className="mt-2 text-[0.66rem] leading-4 text-paper/55">
                    Pool · visitor report · 12 Nov 2026
                  </p>
                  <Link
                    href="/destinations/charvak-panorama-lodge?tab=reality"
                    className="mt-4 flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[0.68rem] font-bold text-paper transition hover:bg-white/10"
                  >
                    Read the evidence
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-paper/15 pt-5 sm:grid-cols-4 lg:mt-14">
            {[
              { value: siteStats.destinations, label: "demo stays", suffix: "across the region" },
              { value: siteStats.facilities, label: "facility claims", suffix: "each with a status" },
              { value: siteStats.evidence, label: "evidence records", suffix: "sourced & dated" },
              { value: siteStats.reports, label: "visitor reports", suffix: "recent field notes" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] text-paper-soft">
                  {item.value}
                  <span className="ml-1 text-sun">+</span>
                </p>
                <p className="mt-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-paper/75">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[0.6rem] text-paper/40">{item.suffix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div>
            <p className="eyebrow text-lake">The gap we work in</p>
            <h2 className="display-section mt-4 max-w-2xl text-balance">
              A beautiful photo can be true and still not tell you what you need.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-ink-muted lg:justify-self-end">
            We keep the listing claim visible next to the recent visitor record, then
            label what we actually know. No invented stars, no “verified” badge without a
            source, and no fraud claims from an image.
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {[
            {
              icon: CalendarDays,
              title: "Evidence has a date",
              body: "A claim confirmed in 2024 is not the same as one seen last week. Old evidence is marked as old, not quietly recycled.",
            },
            {
              icon: CircleCheck,
              title: "Facilities, not vibes",
              body: "Pool, Wi-Fi, sauna, shuttle: each claim gets its own status, source, and observation date.",
            },
            {
              icon: ScanEye,
              title: "Differences, not verdicts",
              body: "Photo signals are shown with confidence and caveats. Angles, seasons, and renovations can explain a lot.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-paper-soft p-5">
              <span className="flex size-9 items-center justify-center rounded-xl border border-line bg-paper text-lake">
                <item.icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.8rem] leading-5 text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-20">
        <SectionHeading
          eyebrow="Field-tested stays · sample data"
          title={
            <>
              Start with a place. <span className="italic text-lake">Read the fine print.</span>
            </>
          }
          description="Each stay is a compact evidence file: what the venue promises, what recent visitors found, and what remains unknown."
          action={
            <Link href="/explore" className={buttonStyles({ variant: "outline", size: "md" })}>
              Explore all {siteStats.destinations} stays
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              priority={index < 2}
            />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper-soft px-4 py-3 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="size-4 text-lake" aria-hidden="true" />
            All evidence on this page is clearly labelled demo data.
          </span>
          <Link href="/trust" className="font-bold text-ink underline underline-offset-4">
            Read the evidence method
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-16 text-paper-soft sm:py-24">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="page-shell relative">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow text-sun">Advertised vs reality</p>
              <h2 className="display-section mt-4 text-balance text-paper-soft">
                The pool was real. It just was not at the lodge.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-paper/65">
                This is the experience we built TRUSTTRIP around: a claim, a recent
                visitor photo, the dates, and a careful reading of the gap. We show the
                uncertainty, not a fraud verdict.
              </p>

              <ul className="mt-6 space-y-3">
                {comparison.signals.slice(0, 2).map((signal) => (
                  <li key={signal.id} className="flex gap-3">
                    <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-sun/30 bg-sun/10 text-sun">
                      <ScanEye className="size-3" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.64rem] font-bold uppercase tracking-[0.12em] text-paper/55">
                        {signal.label} · {signal.confidence} confidence
                      </p>
                      <p className="mt-1 text-[0.8rem] leading-5 text-paper/80">
                        {signal.observation}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/destinations/charvak-panorama-lodge?tab=reality"
                  className={buttonStyles({ variant: "sun", size: "md" })}
                >
                  Open the reality check
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/trust#reality" className={buttonStyles({ variant: "outlineLight", size: "md" })}>
                  How comparison works
                </Link>
              </div>
            </div>

            <div>
              <ComparisonSlider comparison={comparison} showToggle={false} />
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-paper/10 bg-paper/[0.04] px-3 py-2.5 text-[0.64rem] leading-4 text-paper/50">
                <Sparkles className="mt-0.5 size-3 shrink-0 text-sun" aria-hidden="true" />
                {comparison.disclaimer}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="The evidence layer"
              title="Five statuses. No mystery badge."
              description="Every facility claim sits somewhere between confirmed and unknown — and we say which. A status is a description of the evidence, not a judgment about the venue."
            />
            <div className="mt-7">
              <StatusLegend compact />
            </div>
            <Link href="/trust#statuses" className={cn(buttonStyles({ variant: "outline", size: "md" }), "mt-6")}>
              The full status method
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-paper-soft">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
                  Evidence snapshot
                </p>
                <p className="mt-0.5 text-sm font-bold text-ink">Charvak Panorama Lodge</p>
              </div>
              <StatusBadge status="contradicted" size="sm" />
            </div>
            <div className="divide-y divide-line/80">
              {charvak.facilities.slice(0, 4).map((facility) => (
                <div key={facility.id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="flex size-8 items-center justify-center rounded-lg border border-line bg-paper text-lake">
                    <DynamicIcon name={facility.icon} className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.8rem] font-bold text-ink">{facility.label}</p>
                    <p className="truncate text-[0.66rem] text-ink-muted">{facility.advertisedClaim}</p>
                  </div>
                  <StatusBadge status={facility.status} size="sm" />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line bg-paper/60 px-5 py-3">
              <p className="text-[0.65rem] text-ink-muted">
                {counts.confirmed} confirmed · {counts.contradicted} contradicted ·{" "}
                {counts.unknown} unknown
              </p>
              <Link
                href="/destinations/charvak-panorama-lodge?tab=facilities"
                className="text-[0.68rem] font-bold text-lake underline underline-offset-4"
              >
                All facilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/45 py-16 sm:py-24">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="eyebrow text-lake">Follow the trail</p>
            <h2 className="display-section mt-4 text-balance">
              The story is in the <span className="italic text-lake">dates.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ink-muted">
              A field note is useful when you can see who observed it, when, and what
              they actually documented. This is a live excerpt from the Charvak evidence
              timeline.
            </p>
            <Link
              href="/destinations/charvak-panorama-lodge?tab=evidence"
              className={cn(buttonStyles({ variant: "primary", size: "md" }), "mt-6")}
            >
              Open the full timeline
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="relative space-y-3">
            <div className="absolute bottom-4 left-[1.1rem] top-4 w-px bg-line" aria-hidden="true" />
            {evidence.map((item) => (
              <li key={item.id} className="relative flex gap-4 rounded-2xl border border-line bg-paper-soft p-4 sm:p-5">
                <span className={cn("relative z-10 mt-1 size-2.5 shrink-0 rounded-full ring-4 ring-paper-soft", STATUS_META[item.status].dot)} aria-hidden="true" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <SourceBadge source={item.sourceKind} compact />
                    <StatusBadge status={item.status} size="sm" />
                    <span className="ml-auto text-[0.66rem] font-bold text-ink-muted">
                      {formatDate(item.date)}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.82rem] leading-5 text-ink-soft">{item.note}</p>
                  <p className="mt-1 text-[0.62rem] text-ink-muted">{item.sourceDetail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-lake">The demo atlas</p>
            <h2 className="display-section mt-4 max-w-xl text-balance">
              Eight bases. One honest region.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-ink-muted">
              We are starting with the Tashkent region because it is close, varied, and
              full of the gap between a listing and a lived stay. More regions would need
              the same evidence discipline, not just more pins.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {Object.entries(ZONE_META).map(([id, zone]) => {
                const zoneDestinations = mapDestinations.filter((d) => d.zone === id);
                return (
                  <Link
                    key={id}
                    href={`/explore?zone=${id}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-paper-soft px-4 py-3 transition hover:border-ink/25 hover:bg-white"
                  >
                    <span>
                      <span className="block text-[0.8rem] font-bold text-ink">{zone.label}</span>
                      <span className="mt-0.5 block text-[0.62rem] text-ink-muted">
                        {zoneDestinations.length} demo stay{zoneDestinations.length === 1 ? "" : "s"}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-ink-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lake" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
          <RegionMap destinations={mapDestinations} className="aspect-[4/3] shadow-card" />
        </div>
      </section>

      <section className="page-shell pb-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl bg-lake p-6 text-paper-soft sm:p-8">
            <div className="hero-glow absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative">
              <span className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10">
                <Camera className="size-4.5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 max-w-md text-3xl text-paper-soft">
                You were there. Add what the listing missed.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-paper/75">
                Report facility conditions, add photos, and leave a dated field note for
                the next traveller. Demo submissions stay on this device.
              </p>
              <Link href="/report" className={cn(buttonStyles({ variant: "sun", size: "md" }), "mt-6")}>
                Report a visit
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-paper-soft p-6 sm:p-8">
            <div className="absolute right-0 top-0 size-32 translate-x-1/3 -translate-y-1/3 rounded-full bg-sun-soft" aria-hidden="true" />
            <div className="relative">
              <span className="flex size-10 items-center justify-center rounded-full border border-line bg-paper text-ink">
                <MapPin className="size-4.5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 max-w-md text-3xl text-ink">
                Run a venue? Keep your claims current.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-ink-muted">
                Preview the venue desk: edit your profile, respond to evidence, and
                manage facility claims. Demo mode saves changes locally.
              </p>
              <Link href="/venue" className={cn(buttonStyles({ variant: "outline", size: "md" }), "mt-6")}>
                Open the venue desk
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
