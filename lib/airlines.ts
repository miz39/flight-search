import { ExcludedAirline } from "./types";

export const DEFAULT_EXCLUDED_AIRLINES: ExcludedAirline[] = [
  // 中国系航空会社
  { code: "CA", name: "中国国際航空 (Air China)", category: "chinese", enabled: true },
  { code: "MU", name: "中国東方航空 (China Eastern)", category: "chinese", enabled: true },
  { code: "CZ", name: "中国南方航空 (China Southern)", category: "chinese", enabled: true },
  { code: "HU", name: "海南航空 (Hainan Airlines)", category: "chinese", enabled: true },
  { code: "9C", name: "春秋航空 (Spring Airlines)", category: "chinese", enabled: true },
  { code: "ZH", name: "深圳航空 (Shenzhen Airlines)", category: "chinese", enabled: true },
  { code: "3U", name: "四川航空 (Sichuan Airlines)", category: "chinese", enabled: true },
  { code: "MF", name: "厦門航空 (Xiamen Airlines)", category: "chinese", enabled: true },
  { code: "GS", name: "天津航空 (Tianjin Airlines)", category: "chinese", enabled: true },
  { code: "KN", name: "中国聯合航空 (China United)", category: "chinese", enabled: true },

  // LCC（格安航空会社）
  { code: "MM", name: "Peach Aviation", category: "lcc", enabled: true },
  { code: "GK", name: "Jetstar Japan", category: "lcc", enabled: true },
  { code: "IJ", name: "Spring Japan", category: "lcc", enabled: true },
  { code: "TR", name: "Scoot", category: "lcc", enabled: true },
  { code: "AK", name: "AirAsia", category: "lcc", enabled: true },
  { code: "FD", name: "Thai AirAsia", category: "lcc", enabled: true },
  { code: "D7", name: "AirAsia X", category: "lcc", enabled: true },
  { code: "5J", name: "Cebu Pacific", category: "lcc", enabled: true },
  { code: "TW", name: "T'way Air", category: "lcc", enabled: true },
  { code: "LJ", name: "Jin Air", category: "lcc", enabled: true },
  { code: "7C", name: "Jeju Air", category: "lcc", enabled: true },
  { code: "IT", name: "Tigerair Taiwan", category: "lcc", enabled: true },
  { code: "NK", name: "Spirit Airlines", category: "lcc", enabled: true },
  { code: "F9", name: "Frontier Airlines", category: "lcc", enabled: true },
  { code: "W6", name: "Wizz Air", category: "lcc", enabled: true },
  { code: "FR", name: "Ryanair", category: "lcc", enabled: true },
  { code: "U2", name: "easyJet", category: "lcc", enabled: true },
];

const STORAGE_KEY = "flight-search-excluded-airlines";

export function loadExcludedAirlines(): ExcludedAirline[] {
  if (typeof window === "undefined") return DEFAULT_EXCLUDED_AIRLINES;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_EXCLUDED_AIRLINES;
    return JSON.parse(saved) as ExcludedAirline[];
  } catch {
    return DEFAULT_EXCLUDED_AIRLINES;
  }
}

export function saveExcludedAirlines(airlines: ExcludedAirline[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(airlines));
}

export function getExcludedCodes(airlines: ExcludedAirline[]): string[] {
  return airlines.filter((a) => a.enabled).map((a) => a.code);
}
