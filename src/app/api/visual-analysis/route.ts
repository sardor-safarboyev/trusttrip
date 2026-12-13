import { NextResponse } from "next/server";
import { visualAnalysisRequestSchema } from "@/lib/validation";
import { DemoVisualAnalysisProvider } from "@/lib/ai/visual-diff";
import { destinations } from "@/lib/data";

export function GET() {
  return NextResponse.json({
    aiAvailable: false,
    mode: "demo",
    provider: "demo-heuristic",
    message:
      "No vision-model credentials are configured. Requests use the labelled DEMO rules-based fallback, which returns curated observations and does not inspect pixels.",
  });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = visualAnalysisRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "The comparison request is missing required fields." },
      { status: 422 },
    );
  }

  const allComparisons = destinations.flatMap((destination) => destination.comparisons);
  const provider = new DemoVisualAnalysisProvider(allComparisons);

  try {
    const result = await provider.analyze({
      comparisonId: parsed.data.comparingId,
      advertisedSrc: parsed.data.advertisedSrc,
      realitySrc: parsed.data.realitySrc,
      context: parsed.data.context,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        error:
          "The demo visual check could not complete. This does not affect the written evidence.",
      },
      { status: 500 },
    );
  }
}
