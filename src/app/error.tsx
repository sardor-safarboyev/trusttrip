"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="page-shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex size-14 items-center justify-center rounded-full border border-negative/20 bg-negative-soft text-negative">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </span>
      <p className="eyebrow mt-6 text-negative">Something went sideways</p>
      <h1 className="display-section mt-3 max-w-2xl">This page hit a rough patch.</h1>
      <p className="mt-4 max-w-lg text-sm leading-6 text-ink-muted">
        The demo encountered an unexpected error. Nothing was booked or sent. Try the page
        again, or head back to discovery.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonStyles({ variant: "primary", size: "md" })}>
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </button>
        <Link href="/explore" className={buttonStyles({ variant: "outline", size: "md" })}>
          Explore stays
        </Link>
      </div>
    </div>
  );
}
