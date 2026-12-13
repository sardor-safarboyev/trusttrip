import Link from "next/link";
import { ArrowRight, Camera, MapPin, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { buttonStyles } from "@/components/ui/button";
import { DEMO_DISCLAIMER } from "@/lib/taxonomy";

const columns = [
  {
    title: "Discover",
    links: [
      { href: "/explore", label: "Explore stays" },
      { href: "/explore?trip=lake", label: "Lake escapes" },
      { href: "/explore?trip=ski", label: "Ski & snow" },
      { href: "/explore?trip=detox", label: "Digital detox" },
    ],
  },
  {
    title: "The evidence",
    links: [
      { href: "/trust", label: "How trust works" },
      { href: "/trust#statuses", label: "Facility statuses" },
      { href: "/trust#reality", label: "Advertised vs reality" },
      { href: "/credits", label: "Photo credits" },
    ],
  },
  {
    title: "Contribute",
    links: [
      { href: "/report", label: "Report a visit" },
      { href: "/contributions", label: "My contribution history" },
      { href: "/venue", label: "Venue dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-paper-soft">
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="page-shell relative">
        <div className="grid gap-10 border-b border-paper/10 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:py-20">
          <div>
            <p className="eyebrow text-sun">The reality layer for travel</p>
            <h2 className="display-section mt-4 max-w-2xl text-paper-soft">
              Brochures are a starting point. <em className="text-sun">Evidence</em> is the destination.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-6 text-paper/65">
              TRUSTTRIP is a demo product exploring how recent visitor evidence can make
              Tashkent-region escapes easier to choose — without pretending certainty.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/explore" className={buttonStyles({ variant: "sun", size: "md" })}>
              <MapPin className="size-4" aria-hidden="true" />
              Find an escape
            </Link>
            <Link href="/report" className={buttonStyles({ variant: "outlineLight", size: "md" })}>
              <Camera className="size-4" aria-hidden="true" />
              Add a field note
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,0.7fr)]">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-6 text-paper/60">
              Know the reality before you go. Built around evidence dates, sources, and
              uncertainty — not star ratings alone.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5 text-[0.68rem] font-semibold text-paper/65">
              <ShieldCheck className="size-3.5 text-sun" aria-hidden="true" />
              Demo mode · no account required
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-paper/40">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-paper/65 transition hover:text-paper"
                    >
                      {link.label}
                      <ArrowRight className="size-3 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 text-xs leading-5 text-paper/55">
          <p>
            <strong className="font-bold text-paper/80">Demo disclosure.</strong>{" "}
            {DEMO_DISCLAIMER} Venue names and operators are fictional; destination
            photography comes from Wikimedia Commons and Unsplash. Nothing here should be
            used to make a real booking decision. Read the{" "}
            <Link href="/trust" className="underline decoration-paper/30 underline-offset-4 hover:text-paper">
              trust method
            </Link>{" "}
            for the full limits of this prototype.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden border-t border-paper/10 pt-5">
          <div className="flex flex-col gap-3 pb-8 text-[0.7rem] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 TRUSTTRIP. A demo product for Tashkent-region travel.</p>
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" />
              Sample data · curated December 2026
            </p>
          </div>
          <div
            aria-hidden="true"
            className="select-none overflow-hidden text-center font-display text-[clamp(4rem,14vw,12rem)] leading-[0.7] tracking-[-0.06em] text-paper/[0.045]"
          >
            TRUSTTRIP
          </div>
        </div>
      </div>
    </footer>
  );
}
