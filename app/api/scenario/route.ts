import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { estimateSchema } from "@/lib/validation";

export async function GET() {
  try { const scenarios = await prisma.scenario.findMany({ orderBy: { createdAt: "desc" }, take: 100 }); return NextResponse.json({ scenarios }); }
  catch { return NextResponse.json({ error: "Could not load scenarios. Check DATABASE_URL and database connectivity." }, { status: 503 }); }
}
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    const candidate = body as Record<string, unknown>;
    const parsed = estimateSchema.safeParse(candidate);
    if (!parsed.success) return NextResponse.json({ error: "Please check the workload inputs.", details: parsed.error.flatten() }, { status: 400 });
    if (!candidate.recommendation || typeof candidate.recommendation !== "object") return NextResponse.json({ error: "A calculated recommendation is required." }, { status: 400 });
    const scenario = await prisma.scenario.create({ data: { ...parsed.data, trafficCurve: parsed.data.trafficCurve as Prisma.InputJsonValue, recommendation: candidate.recommendation as Prisma.InputJsonValue } });
    return NextResponse.json({ scenario }, { status: 201 });
  } catch { return NextResponse.json({ error: "Could not save scenario. Check DATABASE_URL and database connectivity." }, { status: 503 }); }
}
