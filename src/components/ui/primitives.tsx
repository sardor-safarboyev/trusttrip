import { cn } from "@/lib/format";

export function DemoTag({ className, label = "Demo data" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-sun/35 bg-sun-soft/90 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[#7d5312]",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" />
      {label}
    </span>
  );
}

export function PriceBlock({
  price,
  unit = "night",
  usd,
  className,
  dark = false,
}: {
  price: string;
  unit?: string;
  usd?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={className}>
      <p className={cn("text-[0.95rem] font-extrabold tracking-tight", dark ? "text-paper-soft" : "text-ink")}>
        {price}
      </p>
      <p className={cn("text-[0.68rem]", dark ? "text-paper/50" : "text-ink-muted")}>
        per {unit}
        {usd ? ` · ${usd}` : ""}
      </p>
    </div>
  );
}
