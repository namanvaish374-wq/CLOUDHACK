import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, context: Context) {
  try { const { id } = await context.params; const scenario = await prisma.scenario.findUnique({ where: { id } }); if (!scenario) return NextResponse.json({ error: "Scenario not found." }, { status: 404 }); return NextResponse.json({ scenario }); }
  catch { return NextResponse.json({ error: "Could not load scenario." }, { status: 503 }); }
}
export async function DELETE(_request: Request, context: Context) {
  try { const { id } = await context.params; const result = await prisma.scenario.deleteMany({ where: { id } }); if (!result.count) return NextResponse.json({ error: "Scenario not found." }, { status: 404 }); return NextResponse.json({ deleted: true }); }
  catch { return NextResponse.json({ error: "Could not delete scenario." }, { status: 503 }); }
}
