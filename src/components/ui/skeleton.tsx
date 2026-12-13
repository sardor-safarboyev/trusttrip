import { cn } from "@/lib/format";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-shimmer rounded-xl bg-paper-deep", className)}
      aria-hidden="true"
    />
  );
}

export function DestinationCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper-soft">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
        <Skeleton className="mt-4 h-10 w-full" />
      </div>
    </div>
  );
}

export function ExploreSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="page-shell py-12">
      <div className="max-w-2xl space-y-4">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-5 w-3/4" />
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <DestinationCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div>
      <Skeleton className="h-[60vh] min-h-[420px] rounded-none" />
      <div className="page-shell -mt-16 pb-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5 rounded-2xl border border-line bg-paper-soft p-6">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
