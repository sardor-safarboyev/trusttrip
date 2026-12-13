import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreClient } from "./explore/explore-client";

export const metadata: Metadata = {
  title: "Explore stays",
  description:
    "Search and filter evidence-backed stays around Tashkent by zone, trip type, price, facilities, and evidence state.",
};

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell py-12">
          <div className="h-3 w-24 animate-shimmer rounded-full" />
          <div className="mt-4 h-10 w-72 max-w-full animate-shimmer rounded-full" />
          <div className="mt-7 h-16 w-full animate-shimmer rounded-2xl" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="h-80 animate-shimmer rounded-2xl" />
            ))}
          </div>
        </div>
      }
    >
      <ExploreClient />
    </Suspense>
  );
}
