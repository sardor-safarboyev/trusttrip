import type { FacilityStatus } from "@/lib/types";
import { STATUS_META } from "@/lib/taxonomy";
import { cn } from "@/lib/format";
import { statusIconMap } from "@/components/ui/icons";

export function StatusBadge({
  status,
  size = "md",
  className,
  withIcon = true,
}: {
  status: FacilityStatus;
  size?: "sm" | "md";
  className?: string;
  withIcon?: boolean;
}) {
  const meta = STATUS_META[status];
  const Icon = statusIconMap[meta.icon];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-bold leading-none",
        meta.badge,
        size === "sm" ? "px-2 py-1 text-[0.65rem]" : "px-2.5 py-1.5 text-[0.7rem]",
        className,
      )}
    >
      {withIcon ? <Icon className={size === "sm" ? "size-3" : "size-3.5"} aria-hidden="true" /> : null}
      {meta.label}
    </span>
  );
}

export function StatusDot({ status, className }: { status: FacilityStatus; className?: string }) {
  return (
    <span
      className={cn("inline-block size-2 rounded-full", STATUS_META[status].dot, className)}
      aria-hidden="true"
    />
  );
}
