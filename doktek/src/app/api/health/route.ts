import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "DokTek Full-Stack Next.js API",
    timestamp: new Date().toISOString(),
  });
}
