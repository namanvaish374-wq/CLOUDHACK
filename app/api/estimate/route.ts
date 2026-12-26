import { NextResponse } from "next/server";
import { estimate } from "@/lib/estimate";
import { estimateSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const parsed = estimateSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the workload inputs.", details: parsed.error.flatten() }, { status: 400 });
    return NextResponse.json(estimate(parsed.data));
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
}
