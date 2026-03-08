import { NextResponse } from "next/server";
import { PARANA_CITIES } from "@/lib/airQualityUtils";

export async function GET() {
  return NextResponse.json(PARANA_CITIES);
}
