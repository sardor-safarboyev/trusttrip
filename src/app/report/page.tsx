import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Camera, CheckCircle2, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import { ReportForm } from "./report-form";

export const metadata: Metadata = {
  title: "Submit a report",
  description:
    "Share a dated, first-hand account of a stay around Tashkent. Demo reports are saved locally in your browser.",
};

export default function ReportPage() {
  return (
    <div className="page-shell pb-4 pt-8 sm:pt-10">
      <Link
        href="/explore"
        className="inline-flex items-center gap-2 text-[0.72rem] font-bold text-ink-muted transition hover:text-ink"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to explore
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
        <div>
          <p className="eyebrow text-lake">Contribute</p>
          <h1 className="display-section mt-3 max-w-2xl">
            You were there. <em className="text-lake">Tell us what was real.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-muted">
            A useful report is specific, dated, and fair. Confirm what matched, flag what
            did not, and leave the brochure language at home.
          </p>

          <div className="mt-8">
            <Suspense
              fallback={
                <div className="space-y-4">
                  <div className="h-64 animate-shimmer rounded-2xl" />
                  <div className="h-80 animate-shimmer rounded-2xl" />
                </div>
              }
            >
              <ReportForm />
            </Suspense>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-paper-soft p-5 shadow-card">
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <Sparkles className="size-4 text-sun" aria-hidden="true" />
              What makes a report useful
            </p>
            <ul className="mt-3 space-y-3">
              {[
                {
                  icon: Clock3,
                  title: "A real date",
                  text: "A report from last month beats a review from three years ago.",
                },
                {
                  icon: CheckCircle2,
                  title: "The specific claim",
                  text: "Name the facility you used, not just the overall mood.",
                },
                {
                  icon: Camera,
                  title: "One honest photo",
                  text: "A plain photo of the actual room is worth more than a styled one.",
                },
                {
                  icon: ShieldCheck,
                  title: "Room for uncertainty",
                  text: "If you could not check something, say so. “Couldn’t tell” is a valid answer.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-2.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-lake-soft text-lake">
                    <item.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.76rem] font-bold text-ink">{item.title}</span>
                    <span className="block text-[0.7rem] leading-5 text-ink-muted">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink-muted">Where your report goes</p>
            <p className="mt-2 text-[0.74rem] leading-6 text-ink-soft">
              This demo has no backend. Saving a report writes it to this browser’s local
              storage, adds it to the destination’s visitor reports, and lists it under{" "}
              <Link href="/contributions" className="font-bold text-lake underline underline-offset-4">
                My reports
              </Link>
              . Clearing site data removes it.
            </p>
            <p className="mt-2 text-[0.66rem] leading-5 text-ink-muted">
              Nothing is sent to a venue or published to other devices.
            </p>
          </div>

          <div className="rounded-2xl border border-sun/30 bg-sun-soft/40 p-5">
            <p className="text-[0.76rem] font-bold text-ink">Rather see the venue side?</p>
            <p className="mt-1 text-[0.7rem] leading-5 text-ink-muted">
              The demo dashboard shows how a venue could read its evidence and respond.
            </p>
            <Link
              href="/venue"
              className="mt-2 inline-flex items-center gap-1 text-[0.7rem] font-bold text-lake underline underline-offset-4"
            >
              Open the venue dashboard
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
