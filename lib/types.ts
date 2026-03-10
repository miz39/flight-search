export interface SearchParams {
  flyFrom: string;
  flyTo: string;
  dateFrom: string;
  dateTo: string;
  returnFrom?: string;
  returnTo?: string;
  flightType: "oneway" | "round";
  adults: number;
  curr: string;
  excludeAirlines: string[];
}

export interface LocationResult {
  id: string;
  name: string;
  code: string;
  city: { name: string };
  country: { name: string };
}

export interface Route {
  flyFrom: string;
  flyTo: string;
  cityFrom: string;
  cityTo: string;
  airline: string;
  flight_no: number;
  local_departure: string;
  local_arrival: string;
}

export interface FlightResult {
  id: string;
  flyFrom: string;
  flyTo: string;
  cityFrom: string;
  cityTo: string;
  price: number;
  airlines: string[];
  route: Route[];
  deep_link: string;
  duration: {
    departure: number;
    return: number;
    total: number;
  };
  fly_duration: string;
  return_duration: string;
  nightsInDest: number | null;
  quality: number;
  local_departure: string;
  local_arrival: string;
  utc_departure: string;
  utc_arrival: string;
}

export interface SearchResponse {
  data: FlightResult[];
  currency: string;
  search_id: string;
}

export interface ExcludedAirline {
  code: string;
  name: string;
  category: "chinese" | "lcc";
  enabled: boolean;
}
