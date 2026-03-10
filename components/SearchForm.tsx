"use client";

import { useState } from "react";
import AirportInput from "./AirportInput";

interface SearchFormProps {
  onSearch: (params: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo: string;
    returnFrom?: string;
    returnTo?: string;
    flightType: "oneway" | "round";
  }) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [flyFrom, setFlyFrom] = useState("");
  const [flyTo, setFlyTo] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [flightType, setFlightType] = useState<"oneway" | "round">("round");
  const [flyFromDisplay, setFlyFromDisplay] = useState("");
  const [flyToDisplay, setFlyToDisplay] = useState("");

  function formatDate(dateStr: string): string {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!flyFrom || !flyTo || !departDate) return;

    const params: Parameters<typeof onSearch>[0] = {
      flyFrom,
      flyTo,
      dateFrom: formatDate(departDate),
      dateTo: formatDate(departDate),
      flightType,
    };

    if (flightType === "round" && returnDate) {
      params.returnFrom = formatDate(returnDate);
      params.returnTo = formatDate(returnDate);
    }

    onSearch(params);
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-4 items-center">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            value="round"
            checked={flightType === "round"}
            onChange={() => setFlightType("round")}
            className="text-blue-600"
          />
          <span className="text-sm text-gray-700">往復</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            value="oneway"
            checked={flightType === "oneway"}
            onChange={() => setFlightType("oneway")}
            className="text-blue-600"
          />
          <span className="text-sm text-gray-700">片道</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AirportInput
          label="出発地"
          placeholder="例: 東京, NRT"
          value={flyFromDisplay}
          onSelect={(code, name) => {
            setFlyFrom(code);
            setFlyFromDisplay(name);
          }}
        />
        <AirportInput
          label="目的地"
          placeholder="例: London, LHR"
          value={flyToDisplay}
          onSelect={(code, name) => {
            setFlyTo(code);
            setFlyToDisplay(name);
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            出発日
          </label>
          <input
            type="date"
            value={departDate}
            onChange={(e) => setDepartDate(e.target.value)}
            min={today}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
          />
        </div>
        {flightType === "round" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              帰国日
            </label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={departDate || today}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading || !flyFrom || !flyTo || !departDate}
        className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            検索中...
          </span>
        ) : (
          "フライトを検索"
        )}
      </button>
    </form>
  );
}
