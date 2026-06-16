import { NextRequest, NextResponse } from "next/server";
import { runAnalysis } from "@/lib/ai/analyzer";
import {
  getCachedAnalysis,
  setCachedAnalysis,
  getInFlight,
  setInFlight,
  storeAnalysisById,
} from "@/lib/cache";
import { analyzeInputSchema, sanitizeInput } from "@/lib/validation";
import type { AnalyzeResponse } from "@/lib/types";

export const maxDuration = 60;

export async function POST(request: NextRequest): Promise<NextResponse<AnalyzeResponse>> {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    const parsed = analyzeInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join("; "),
        },
        { status: 400 }
      );
    }

    const input = sanitizeInput(parsed.data);
    const hasApiKey = !!process.env.GROQ_API_KEY;

    if (hasApiKey) {
      const cached = getCachedAnalysis(input);
      if (cached) {
        return NextResponse.json({ success: true, data: cached, cached: true });
      }
    }

    const existing = getInFlight(input);
    if (existing) {
      const data = await existing;
      return NextResponse.json({ success: true, data });
    }

    const promise = runAnalysis(input);
    setInFlight(input, promise);

    const data = await promise;
    if (hasApiKey) {
      setCachedAnalysis(input, data);
      storeAnalysisById(data);
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[API /analyze]", error);
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
