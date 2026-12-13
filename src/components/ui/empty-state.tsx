import type { ReactNode } from "react";
import { SearchX } from "lucide-react";
import { cn } from "@/lib/format";

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-paper-soft/60 px-6 py-14 text-center",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full border border-line bg-paper text-ink-muted">
        {icon ?? <SearchX className="size-5" aria-hidden="true" />}
      </div>
      <h3 className="mt-4 text-xl text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
