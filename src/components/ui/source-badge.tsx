import type { SourceKind } from "@/lib/types";
import { SOURCE_META } from "@/lib/taxonomy";
import { cn } from "@/lib/format";
import { sourceIconMap } from "@/components/ui/icons";

export function SourceBadge({
  source,
  className,
  compact = false,
}: {
  source: SourceKind;
  className?: string;
  compact?: boolean;
}) {
  const meta = SOURCE_META[source];
  const Icon = sourceIconMap[meta.icon];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-soft/80 px-2.5 py-1 text-[0.65rem] font-bold text-ink-soft",
        className,
      )}
      title={meta.description}
    >
      <Icon className="size-3" aria-hidden="true" />
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
}
