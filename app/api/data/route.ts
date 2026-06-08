import { NextResponse } from "next/server";
import { countries, players, squads } from "@/lib/data/demo-data";

export function GET() {
  return NextResponse.json({
    countries,
    squads,
    players,
  });
}
