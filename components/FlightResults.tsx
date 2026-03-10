import { FlightResult } from "@/lib/types";
import FlightCard from "./FlightCard";

interface FlightResultsProps {
  results: FlightResult[];
  currency: string;
  isLoading: boolean;
  hasSearched: boolean;
}

export default function FlightResults({
  results,
  currency,
  isLoading,
  hasSearched,
}: FlightResultsProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="mt-3 text-gray-500">フライトを検索中...</p>
      </div>
    );
  }

  if (!hasSearched) return null;

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">
          条件に一致するフライトが見つかりませんでした
        </p>
        <p className="text-gray-400 text-sm mt-1">
          日付や除外設定を変更して再検索してみてください
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500">
        {results.length}件のフライトが見つかりました
      </p>
      {results.map((flight) => (
        <FlightCard key={flight.id} flight={flight} currency={currency} />
      ))}
    </div>
  );
}
