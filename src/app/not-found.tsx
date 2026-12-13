import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-lake-soft text-lake">
        <Compass className="size-8" aria-hidden="true" />
      </span>
      <p className="eyebrow mt-5 text-lake">404 · Off the map</p>
      <h1 className="mt-3 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
        This trail doesn’t lead anywhere.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-ink-muted">
        The page may have moved, or the demo link may be incomplete. The destinations are
        a better place to start.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/explore" className={buttonStyles({ variant: "primary", size: "lg" })}>
          <MapPin className="size-4" aria-hidden="true" />
          Explore stays
        </Link>
        <Link href="/" className={buttonStyles({ variant: "outline", size: "lg" })}>
          Back home
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
