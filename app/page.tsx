"use client";

import { useState, useEffect } from "react";
import SearchForm from "@/components/SearchForm";
import FlightResults from "@/components/FlightResults";
import ExclusionSettings from "@/components/ExclusionSettings";
import {
  loadExcludedAirlines,
  saveExcludedAirlines,
  getExcludedCodes,
} from "@/lib/airlines";
import { ExcludedAirline, FlightResult } from "@/lib/types";

export default function Home() {
  const [excludedAirlines, setExcludedAirlines] = useState<ExcludedAirline[]>(
    []
  );
  const [results, setResults] = useState<FlightResult[]>([]);
  const [currency, setCurrency] = useState("JPY");
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setExcludedAirlines(loadExcludedAirlines());
  }, []);

  function handleAirlinesChange(airlines: ExcludedAirline[]) {
    setExcludedAirlines(airlines);
    saveExcludedAirlines(airlines);
  }

  async function handleSearch(params: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo: string;
    returnFrom?: string;
    returnTo?: string;
    flightType: "oneway" | "round";
  }) {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    const excludeCodes = getExcludedCodes(excludedAirlines);

    const query = new URLSearchParams({
      flyFrom: params.flyFrom,
      flyTo: params.flyTo,
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
      flightType: params.flightType,
      curr: "JPY",
    });

    if (excludeCodes.length > 0) {
      query.set("exclude", excludeCodes.join(","));
    }

    if (params.returnFrom) query.set("returnFrom", params.returnFrom);
    if (params.returnTo) query.set("returnTo", params.returnTo);

    try {
      const res = await fetch(`/api/search?${query.toString()}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setResults([]);
      } else {
        setResults(data.data || []);
        setCurrency(data.currency || "JPY");
      }
    } catch {
      setError("検索中にエラーが発生しました。もう一度お試しください。");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  const enabledCount = excludedAirlines.filter((a) => a.enabled).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Flight Search Filter
          </h1>
          <p className="text-gray-500 mt-2">
            中国系航空会社・LCCを自動除外してフライトを検索
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Exclusion Settings Toggle */}
        <div className="mb-6">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg
              className={`w-4 h-4 transition-transform ${
                showSettings ? "rotate-90" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            除外設定（{enabledCount}社を除外中）
          </button>

          {showSettings && (
            <div className="mt-3 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <ExclusionSettings
                airlines={excludedAirlines}
                onChange={handleAirlinesChange}
              />
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Results */}
        <FlightResults
          results={results}
          currency={currency}
          isLoading={isLoading}
          hasSearched={hasSearched}
        />
      </div>
    </div>
  );
}
