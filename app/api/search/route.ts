import { NextRequest, NextResponse } from "next/server";
import { searchFlights } from "@/lib/tequila";
import { SearchParams } from "@/lib/types";
import { MOCK_FLIGHTS } from "@/lib/mock-data";

const useMock = !process.env.TEQUILA_API_KEY || process.env.TEQUILA_API_KEY === "your_api_key_here";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;

  const flyFrom = sp.get("flyFrom");
  const flyTo = sp.get("flyTo");
  const dateFrom = sp.get("dateFrom");
  const dateTo = sp.get("dateTo");
  const flightType = sp.get("flightType") as "oneway" | "round";
  const excludeRaw = sp.get("exclude") || "";

  if (!flyFrom || !flyTo || !dateFrom || !dateTo || !flightType) {
    return NextResponse.json(
      { error: "Missing required parameters" },
      { status: 400 }
    );
  }

  if (useMock) {
    const excludeCodes = excludeRaw ? excludeRaw.split(",") : [];
    const filtered = MOCK_FLIGHTS.filter(
      (f) => !f.airlines.some((a) => excludeCodes.includes(a))
    );
    return NextResponse.json({
      data: filtered,
      currency: "JPY",
      search_id: "mock",
    });
  }

  const params: SearchParams = {
    flyFrom,
    flyTo,
    dateFrom,
    dateTo,
    flightType,
    adults: Number(sp.get("adults")) || 1,
    curr: sp.get("curr") || "JPY",
    excludeAirlines: excludeRaw ? excludeRaw.split(",") : [],
  };

  if (flightType === "round") {
    params.returnFrom = sp.get("returnFrom") || undefined;
    params.returnTo = sp.get("returnTo") || undefined;
  }

  try {
    const data = await searchFlights(params);
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
