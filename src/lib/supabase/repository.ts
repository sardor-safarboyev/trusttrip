import type { Contribution, FacilityUpdate, TripType } from "@/lib/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface LiveReportInput {
  destinationId: string;
  authorName: string;
  visitedAt: string;
  tripType: TripType;
  rating: number;
  notes: string;
  photoPaths: string[];
  facilityUpdates: FacilityUpdate[];
}

/**
 * Example repository boundary for live mode. Demo mode uses src/lib/demo-store.ts;
 * these functions are not called unless Supabase is configured and wired in.
 */
export async function submitLiveReport(
  input: LiveReportInput,
): Promise<{ ok: true; contribution: Contribution } | { ok: false; error: string }> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, error: "Supabase is not configured. The demo store is active." };
  }

  const { data, error } = await supabase
    .from("visit_reports")
    .insert({
      destination_id: input.destinationId,
      author_name: input.authorName,
      visited_at: input.visitedAt,
      trip_type: input.tripType,
      rating: input.rating,
      notes: input.notes,
      photo_paths: input.photoPaths,
      status: "pending_review",
    })
    .select("id, created_at")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Report could not be saved." };
  }

  if (input.facilityUpdates.length) {
    await supabase.from("report_facility_updates").insert(
      input.facilityUpdates.map((update) => ({
        report_id: data.id,
        facility_id: update.facilityId,
        observed_status: update.status,
        note: update.note ?? null,
      })),
    );
  }

  return {
    ok: true,
    contribution: {
      id: data.id,
      destinationId: input.destinationId,
      visitedAt: input.visitedAt,
      submittedAt: data.created_at.slice(0, 10),
      rating: input.rating,
      tripType: input.tripType,
      notes: input.notes,
      photos: [],
      facilityUpdates: input.facilityUpdates,
      source: "local",
    },
  };
}
