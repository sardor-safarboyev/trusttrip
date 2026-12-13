import Link from "next/link";
import { ArrowRight, Camera, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { buttonStyles } from "@/components/ui/button";
import { DEMO_DISCLAIMER } from "@/lib/taxonomy";

const columns = [
  {
    title: "Discover",
    links: [
      { href: "/", label: "Explore stays" },
      { href: "/?trip=lake", label: "Lake escapes" },
      { href: "/?trip=ski", label: "Ski & snow" },
      { href: "/?trip=wellness", label: "Wellness" },
    ],
  },
  {
    title: "Evidence",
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
      { href: "/contributions", label: "My reports" },
      { href: "/venue", label: "Venue dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-paper-soft">
      <div className="page-shell">
        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(3,0.6fr)]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-[0.78rem] leading-6 text-ink-muted">
              Know the reality before you go. Dated visitor evidence for stays around
              Tashkent.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[0.64rem] font-medium text-ink-muted">
              <ShieldCheck className="size-3.5 text-lake" aria-hidden="true" />
              Demo mode · no account
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                {column.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.78rem] text-ink-soft transition hover:text-lake"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-5 text-[0.66rem] leading-5 text-ink-muted lg:flex-row lg:items-center lg:justify-between">
          <p>{DEMO_DISCLAIMER}</p>
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/report" className={buttonStyles({ variant: "primary", size: "sm" })}>
              <Camera className="size-3.5" aria-hidden="true" />
              Report a visit
            </Link>
            <Link
              href="/trust"
              className="inline-flex items-center gap-1 font-medium text-ink-soft hover:text-lake"
            >
              Method
              <ArrowRight className="size-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
