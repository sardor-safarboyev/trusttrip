import { STATUS_META, STATUS_ORDER } from "@/lib/taxonomy";
import { cn } from "@/lib/format";
import { statusIconMap } from "@/components/ui/icons";

export function StatusLegend({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div
      className={cn(
        "grid gap-2.5",
        compact ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-5",
        className,
      )}
    >
      {STATUS_ORDER.map((status) => {
        const meta = STATUS_META[status];
        const Icon = statusIconMap[meta.icon];
        return (
          <div
            key={status}
            className="rounded-xl border border-line/80 bg-paper-soft/60 p-3.5"
          >
            <div className="flex items-center gap-2">
              <span className={cn("flex size-6 items-center justify-center rounded-full", meta.badge)}>
                <Icon className="size-3.5" aria-hidden="true" />
              </span>
              <p className="text-[0.78rem] font-bold text-ink">{meta.label}</p>
            </div>
            {!compact ? (
              <p className="mt-2 text-[0.7rem] leading-4 text-ink-muted">{meta.description}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
