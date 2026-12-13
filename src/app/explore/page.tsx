import { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreClient } from "./explore-client";

export const metadata: Metadata = {
  title: "Discover stays",
  description:
    "Search and filter sample stays around Tashkent by zone, trip type, price, facilities, and evidence state.",
};

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell py-16">
          <div className="h-8 w-52 animate-shimmer rounded-full" />
          <div className="mt-6 h-16 w-full animate-shimmer rounded-2xl" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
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
