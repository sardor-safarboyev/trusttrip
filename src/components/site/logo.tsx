import Link from "next/link";
import { cn } from "@/lib/format";

export function Logo({
  inverted = false,
  className,
}: {
  inverted?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="TRUSTTRIP home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "relative flex size-9 items-center justify-center overflow-hidden rounded-[0.7rem] transition-transform duration-300 group-hover:-rotate-3",
          inverted ? "bg-paper text-lake-deep" : "bg-lake text-paper-soft",
        )}
      >
        <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true">
          <circle cx="23.5" cy="8.5" r="2.2" fill="currentColor" opacity="0.45" />
          <path
            d="M4.5 23.5 11 13l4.1 6.1L18.7 13l8.8 10.5H4.5Z"
            fill="currentColor"
            opacity="0.93"
          />
          <path
            d="M4 27h23"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[0.98rem] font-extrabold tracking-[-0.045em]",
            inverted ? "text-paper-soft" : "text-ink",
          )}
        >
          TRUSTTRIP
        </span>
        <span
          className={cn(
            "mt-1 text-[0.52rem] font-bold uppercase tracking-[0.22em]",
            inverted ? "text-paper/50" : "text-ink-muted",
          )}
        >
          Know before you go
        </span>
      </span>
    </Link>
  );
}
