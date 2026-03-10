import { NextRequest, NextResponse } from "next/server";
import { searchLocations } from "@/lib/tequila";

const useMock = !process.env.TEQUILA_API_KEY || process.env.TEQUILA_API_KEY === "your_api_key_here";

const MOCK_AIRPORTS = [
  { id: "NRT", name: "成田国際空港", code: "NRT", city: { name: "東京" }, country: { name: "日本" } },
  { id: "HND", name: "羽田空港", code: "HND", city: { name: "東京" }, country: { name: "日本" } },
  { id: "KIX", name: "関西国際空港", code: "KIX", city: { name: "大阪" }, country: { name: "日本" } },
  { id: "NGO", name: "中部国際空港", code: "NGO", city: { name: "名古屋" }, country: { name: "日本" } },
  { id: "FUK", name: "福岡空港", code: "FUK", city: { name: "福岡" }, country: { name: "日本" } },
  { id: "CTS", name: "新千歳空港", code: "CTS", city: { name: "札幌" }, country: { name: "日本" } },
  { id: "LHR", name: "Heathrow", code: "LHR", city: { name: "London" }, country: { name: "United Kingdom" } },
  { id: "CDG", name: "Charles de Gaulle", code: "CDG", city: { name: "Paris" }, country: { name: "France" } },
  { id: "JFK", name: "John F. Kennedy", code: "JFK", city: { name: "New York" }, country: { name: "United States" } },
  { id: "LAX", name: "Los Angeles Intl", code: "LAX", city: { name: "Los Angeles" }, country: { name: "United States" } },
  { id: "SIN", name: "Changi", code: "SIN", city: { name: "Singapore" }, country: { name: "Singapore" } },
  { id: "BKK", name: "Suvarnabhumi", code: "BKK", city: { name: "Bangkok" }, country: { name: "Thailand" } },
  { id: "ICN", name: "仁川国際空港", code: "ICN", city: { name: "Seoul" }, country: { name: "South Korea" } },
  { id: "TPE", name: "桃園国際空港", code: "TPE", city: { name: "Taipei" }, country: { name: "Taiwan" } },
  { id: "SFO", name: "San Francisco Intl", code: "SFO", city: { name: "San Francisco" }, country: { name: "United States" } },
];

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query");

  if (!query || query.length < 2) {
    return NextResponse.json({ locations: [] });
  }

  if (useMock) {
    const q = query.toLowerCase();
    const filtered = MOCK_AIRPORTS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.city.name.toLowerCase().includes(q)
    ).slice(0, 5);
    return NextResponse.json({ locations: filtered });
  }

  try {
    const locations = await searchLocations(query);
    return NextResponse.json({ locations });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
