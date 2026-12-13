import Link from "next/link";
import { CircleAlert } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="relative z-50 bg-ink text-paper-soft">
      <div className="page-shell flex items-center justify-center gap-2 py-2 text-center text-[0.68rem] leading-4 sm:text-xs">
        <CircleAlert className="size-3.5 shrink-0 text-sun" aria-hidden="true" />
        <p>
          <span className="font-bold tracking-wide">DEMO PREVIEW</span>
          <span className="mx-1.5 text-paper/35">·</span>
          Sample evidence for the Tashkent region. Not live verification.
        </p>
        <Link
          href="/trust"
          className="hidden shrink-0 underline decoration-paper/30 underline-offset-4 transition hover:decoration-paper sm:inline"
        >
          How trust works
        </Link>
      </div>
    </div>
  );
}
