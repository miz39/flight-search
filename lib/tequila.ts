import { SearchParams, SearchResponse, LocationResult } from "./types";

const BASE_URL = "https://api.tequila.kiwi.com";

function getApiKey(): string {
  const key = process.env.TEQUILA_API_KEY;
  if (!key) throw new Error("TEQUILA_API_KEY is not set");
  return key;
}

export async function searchFlights(
  params: SearchParams
): Promise<SearchResponse> {
  const apiKey = getApiKey();

  const query = new URLSearchParams({
    fly_from: params.flyFrom,
    fly_to: params.flyTo,
    date_from: params.dateFrom,
    date_to: params.dateTo,
    flight_type: params.flightType,
    adults: String(params.adults),
    curr: params.curr,
    limit: "30",
    sort: "price",
    asc: "1",
  });

  if (params.flightType === "round" && params.returnFrom && params.returnTo) {
    query.set("return_from", params.returnFrom);
    query.set("return_to", params.returnTo);
  }

  if (params.excludeAirlines.length > 0) {
    query.set("select_airlines", params.excludeAirlines.join(","));
    query.set("select_airlines_exclude", "true");
  }

  const res = await fetch(`${BASE_URL}/v2/search?${query.toString()}`, {
    headers: { apikey: apiKey },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Tequila API error: ${res.status} ${text}`);
  }

  return res.json();
}

export async function searchLocations(
  query: string
): Promise<LocationResult[]> {
  const apiKey = getApiKey();

  const params = new URLSearchParams({
    term: query,
    locale: "ja-JP",
    location_types: "airport",
    limit: "5",
    active_only: "true",
  });

  const res = await fetch(
    `${BASE_URL}/locations/query?${params.toString()}`,
    {
      headers: { apikey: apiKey },
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Tequila locations API error: ${res.status} ${text}`);
  }

  const data = await res.json();
  return data.locations as LocationResult[];
}
