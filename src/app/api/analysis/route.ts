import { NextRequest, NextResponse } from "next/server";
import { getAnalysisById } from "@/lib/cache";

export async function GET(
  request: NextRequest
): Promise<NextResponse> {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id parameter" }, { status: 400 });
  }

  const data = getAnalysisById(id);
  if (!data) {
    return NextResponse.json(
      { error: "Analysis not found or expired. Please run a new analysis." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data });
}
