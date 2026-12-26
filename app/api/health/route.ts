import { NextResponse } from "next/server";
export function GET() { return NextResponse.json({ problem: 2, status: "ok" }); }
