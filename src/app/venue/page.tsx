import type { Metadata } from "next";
import { Suspense } from "react";
import { VenueDashboard } from "./venue-dashboard";

export const metadata: Metadata = {
  title: "Venue dashboard",
  description:
    "Preview the TRUSTTRIP venue desk: update your profile, manage facility claims, and respond to evidence. Demo changes are saved locally.",
};

export default function VenuePage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell py-16">
          <div className="h-4 w-32 animate-shimmer rounded-full" />
          <div className="mt-5 h-14 w-2/3 animate-shimmer rounded-2xl" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_20rem]">
            <div className="h-96 animate-shimmer rounded-2xl" />
            <div className="h-64 animate-shimmer rounded-2xl" />
          </div>
        </div>
      }
    >
      <VenueDashboard />
    </Suspense>
  );
}
