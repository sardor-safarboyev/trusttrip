import { Star } from "lucide-react";
import { cn } from "@/lib/format";

export function RatingStars({
  rating,
  size = "sm",
  showValue = false,
  className,
}: {
  rating: number;
  size?: "xs" | "sm" | "md";
  showValue?: boolean;
  className?: string;
}) {
  const dimension = size === "xs" ? "size-3" : size === "md" ? "size-4.5" : "size-3.5";
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((value) => (
          <Star
            key={value}
            className={cn(
              dimension,
              value <= Math.round(rating)
                ? "fill-sun text-sun"
                : "fill-transparent text-line",
            )}
            strokeWidth={1.7}
          />
        ))}
      </span>
      <span className="sr-only">{rating.toFixed(1)} out of 5</span>
      {showValue ? (
        <span className="ml-0.5 text-[0.72rem] font-bold text-ink-soft">
          {rating.toFixed(1)}
        </span>
      ) : null}
    </span>
  );
}
