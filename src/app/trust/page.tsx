import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CircleCheck,
  CircleX,
  FileSearch,
  Fingerprint,
  Gauge,
  Layers,
  ScanEye,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { STATUS_META, STATUS_ORDER, SOURCE_META, VISUAL_DISCLAIMER } from "@/lib/taxonomy";
import { SOURCE_KINDS } from "@/lib/types";
import { charvak } from "@/lib/data/destinations/charvak";
import { ComparisonSlider } from "@/components/destination/comparison-slider";
import { StatusLegend } from "@/components/ui/status-legend";
import { SourceBadge } from "@/components/ui/source-badge";
import { DemoTag } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/button";
import { statusIconMap } from "@/components/ui/icons";
import { cn } from "@/lib/format";

export const metadata: Metadata = {
  title: "How trust works",
  description:
    "The evidence method behind TRUSTTRIP: facility statuses, dated sources, cautious visual comparison, and the limits of a demo product.",
};

const processSteps = [
  {
    title: "A claim is recorded",
    body: "The venue listing, a visitor report, or a partner note gives us a specific, checkable statement — not a mood.",
    icon: FileSearch,
  },
  {
    title: "A source is attached",
    body: "Every observation carries a source type, a date, a person or field partner label, and a confidence level.",
    icon: Fingerprint,
  },
  {
    title: "The evidence is compared",
    body: "Does the observation match the claim, contradict it, disagree with another source, or leave it unresolved?",
    icon: Layers,
  },
  {
    title: "Uncertainty is published",
    body: "A status describes the evidence, not the venue's character. Outdated and unknown claims stay visible.",
    icon: Gauge,
  },
];

export default function TrustPage() {
  const comparison = charvak.comparisons[0];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line bg-paper-deep/40">
        <div className="hero-glow absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="page-shell relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow text-lake">The method</p>
            <h1 className="display-section mt-4 max-w-3xl text-balance">
              Trust is a workflow, <em className="text-lake">not a badge.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-ink-muted">
              TRUSTTRIP is built around one idea: a traveller should be able to see what
              is known, who observed it, when, and what is still uncertain. This page
              explains the rules we use — and the limits of this demo.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { href: "#statuses", label: "Five statuses" },
                { href: "#sources", label: "Source types" },
                { href: "#reality", label: "Advertised vs reality" },
                { href: "#ai", label: "Visual comparison" },
                { href: "#limits", label: "Limits" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="chip"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-paper-soft p-5 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
                The core promise
              </p>
              <DemoTag label="Demo method" />
            </div>
            <p className="mt-3 font-display text-2xl leading-tight text-ink">
              “Here is what we know. Here is how we know it. Here is what we do not know.”
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">No certainty</dt>
                <dd className="mt-1 text-[0.72rem] leading-5 text-ink-soft">
                  A photo can suggest a difference. It cannot prove intent.
                </dd>
              </div>
              <div>
                <dt className="text-[0.58rem] font-bold uppercase tracking-[0.1em] text-ink-muted">No silent expiry</dt>
                <dd className="mt-1 text-[0.72rem] leading-5 text-ink-soft">
                  Stale evidence is labelled stale, not treated as current.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="statuses" className="page-shell scroll-mt-24 py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow text-lake">Facility statuses</p>
            <h2 className="display-section mt-3 max-w-2xl">Five honest states.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-ink-muted">
            A status is not a star rating. It is a statement about the evidence attached
            to one specific claim at one point in time. A venue can be excellent and still
            have an unknown sauna or an outdated parking claim.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STATUS_ORDER.map((status) => {
            const meta = STATUS_META[status];
            const Icon = statusIconMap[meta.icon];
            return (
              <div key={status} className="rounded-2xl border border-line bg-paper-soft p-4">
                <span className={cn("flex size-9 items-center justify-center rounded-full", meta.badge)}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-xl text-ink">{meta.label}</h3>
                <p className="mt-1.5 text-[0.74rem] leading-5 text-ink-muted">{meta.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-paper-soft p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
              The same scale used on every stay
            </p>
            <Link href="/explore?status=contradicted" className="text-[0.72rem] font-bold text-lake underline underline-offset-4">
              See stays with contradicted claims
            </Link>
          </div>
          <div className="mt-4">
            <StatusLegend compact />
          </div>
        </div>
      </section>

      <section id="sources" className="border-y border-line bg-paper-deep/40 py-16 sm:py-20">
        <div className="page-shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="eyebrow text-lake">Provenance</p>
              <h2 className="display-section mt-3">Every record has a source.</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-ink-muted">
                A claim without a source is a brochure. We keep five source types visible
                so you can weigh a first-hand report against a venue statement or a field
                inspection.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {SOURCE_KINDS.map((kind) => (
                  <SourceBadge key={kind} source={kind} />
                ))}
              </div>
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-caution/25 bg-caution-soft/60 p-3 text-[0.72rem] leading-5 text-caution">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p>
                  A visitor report is evidence of one stay, not proof about every room,
                  season, or future weekend. We show the date and context so it is not
                  over-read.
                </p>
              </div>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {SOURCE_KINDS.map((kind) => {
                const meta = SOURCE_META[kind];
                return (
                  <li key={kind} className="rounded-xl border border-line bg-paper-soft p-4">
                    <SourceBadge source={kind} />
                    <p className="mt-2.5 text-[0.74rem] leading-5 text-ink-muted">
                      {meta.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section id="reality" className="page-shell scroll-mt-24 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow text-clay">Advertised vs reality</p>
            <h2 className="display-section mt-3 text-balance">
              Show the difference. <em className="text-clay">Name the uncertainty.</em>
            </h2>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              A listing photo and a visitor photo are rarely a controlled experiment.
              Season, lens, cropping, housekeeping, and renovations all matter. We present
              them side by side with their dates and a cautious observation — not a
              verdict.
            </p>
            <ul className="mt-5 space-y-3">
              {comparison.signals.map((signal) => (
                <li key={signal.id} className="flex gap-3 rounded-xl border border-line bg-paper-soft p-3.5">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-paper-deep text-ink-muted">
                    <ScanEye className="size-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.64rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
                      {signal.label} · {signal.confidence} confidence
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-5 text-ink-soft">
                      {signal.observation}
                    </p>
                    <p className="mt-1 text-[0.68rem] leading-4 text-ink-muted">{signal.caveat}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl border border-caution/25 bg-caution-soft/60 p-3 text-[0.7rem] leading-5 text-caution">
              {VISUAL_DISCLAIMER}
            </p>
          </div>

          <div>
            <ComparisonSlider comparison={comparison} />
          </div>
        </div>
      </section>

      <section id="ai" className="border-y border-line bg-ink py-16 text-paper-soft sm:py-20">
        <div className="page-shell">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow text-sun">AI-ready, human-reviewable</p>
              <h2 className="display-section mt-3 text-balance text-paper-soft">
                A visual assistant that knows its limits.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-paper/65">
                The demo visual workflow compares two images and surfaces possible
                differences such as framing, furnishing, or building type. It runs without
                an API key against curated signals — and every result is forced through a
                safety guard before it reaches the page.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { title: "No fraud language", body: "The guard rejects words like fraud, scam, fake, and certainty claims." },
                  { title: "Confidence is visible", body: "Signals are labelled low or medium confidence — never presented as fact." },
                  { title: "Caveats travel with it", body: "Angles, seasons, editing, and renovations are named next to each signal." },
                  { title: "Human review remains", body: "A live provider would need a person to confirm before publishing." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-paper/12 bg-paper/[0.05] p-3.5">
                    <p className="flex items-center gap-1.5 text-[0.7rem] font-bold text-paper/85">
                      <ShieldCheck className="size-3.5 text-sun" aria-hidden="true" />
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[0.7rem] leading-5 text-paper/55">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-paper/15 bg-[#0c1d17]/70 p-5">
              <div className="flex items-center justify-between gap-3 border-b border-paper/10 pb-3">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-paper/50">
                  Demo pipeline
                </p>
                <span className="rounded-full border border-sun/30 bg-sun/10 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-sun">
                  No API key
                </span>
              </div>
              <ol className="mt-4 space-y-3">
                {[
                  "A comparison pair is selected from the curated catalogue.",
                  "The provider returns cautious, pre-written signals — not pixel inspection.",
                  "The safety guard rejects certainty or misconduct language.",
                  "The UI shows confidence, caveats, and a visible disclaimer.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-paper/20 text-[0.62rem] font-bold text-paper/70">
                      {index + 1}
                    </span>
                    <p className="text-[0.76rem] leading-5 text-paper/65">{step}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-5 rounded-xl border border-paper/10 bg-paper/[0.04] p-3 text-[0.66rem] leading-5 text-paper/45">
                In a production system, the same interface could call a vision model behind
                a server action, with human review, audit logs, and a clear appeal path.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="eyebrow text-lake">The workflow</p>
            <h2 className="display-section mt-3">How a note becomes evidence.</h2>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              In this demo, reports save instantly to your browser. A live version would
              add review, duplicate detection, identity checks, and a correction path.
            </p>
            <Link href="/report" className={cn(buttonStyles({ variant: "primary", size: "md" }), "mt-5")}>
              Try the report flow
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line bg-paper-soft p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-paper-deep text-lake">
                    <step.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-[0.62rem] font-bold text-ink-muted">0{index + 1}</span>
                </div>
                <h3 className="mt-3 text-lg text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[0.74rem] leading-5 text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="limits" className="page-shell scroll-mt-24 pb-20">
        <div className="grid gap-8 rounded-2xl border border-line bg-paper-soft p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-clay">Limits & honesty</p>
            <h2 className="display-section mt-3">What this demo is not.</h2>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              The demo is designed to show a product direction, not to accuse a venue or
              guide a real booking. The limits are part of the design.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {[
              { icon: CircleX, text: "Not live verification. All evidence and venues are sample data." },
              { icon: CircleX, text: "Not a fraud finding. A contradiction is a mismatch in the evidence, not intent." },
              { icon: CircleX, text: "Not a booking platform. Prices, contacts, and availability are fictional." },
              { icon: CircleCheck, text: "A real correction path would need review, appeals, and audit history." },
            ].map((item) => (
              <li key={item.text} className="flex gap-2.5 rounded-xl border border-line bg-paper p-3">
                <item.icon
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    item.icon === CircleCheck ? "text-positive" : "text-clay",
                  )}
                  aria-hidden="true"
                />
                <p className="text-[0.74rem] leading-5 text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-lake/25 bg-lake-soft/40 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <CalendarDays className="size-4 text-lake" aria-hidden="true" />
              Evidence has a shelf life.
            </p>
            <p className="mt-1 max-w-xl text-[0.74rem] leading-5 text-ink-soft">
              We mark evidence older than 18 months as outdated and never present it as a
              current confirmation. A fresh report is the best correction.
            </p>
          </div>
          <Link href="/explore" className={buttonStyles({ variant: "primary", size: "md" })}>
            Explore the evidence
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
