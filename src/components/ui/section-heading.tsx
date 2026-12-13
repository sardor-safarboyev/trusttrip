import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  dark = false,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "text-center")}>
        {eyebrow ? (
          <p className={cn("eyebrow", dark ? "text-sun" : "text-lake")}>{eyebrow}</p>
        ) : null}
        <h2
          className={cn(
            "display-section mt-3 text-balance",
            dark ? "text-paper-soft" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-4 max-w-2xl text-sm leading-6 text-pretty sm:text-[0.95rem] sm:leading-7",
              align === "center" && "mx-auto",
              dark ? "text-paper/65" : "text-ink-muted",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
