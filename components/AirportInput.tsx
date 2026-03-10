"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { LocationResult } from "@/lib/types";

interface AirportInputProps {
  label: string;
  placeholder: string;
  value: string;
  onSelect: (code: string, name: string) => void;
}

export default function AirportInput({
  label,
  placeholder,
  value,
  onSelect,
}: AirportInputProps) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<LocationResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchLocations = useCallback(async (term: string) => {
    if (term.length < 2) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/locations?query=${encodeURIComponent(term)}`
      );
      const data = await res.json();
      setResults(data.locations || []);
      setIsOpen(true);
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => fetchLocations(val), 300);
  }

  function handleSelect(loc: LocationResult) {
    const display = `${loc.city.name} (${loc.code})`;
    setQuery(display);
    onSelect(loc.code, display);
    setIsOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        onFocus={() => results.length > 0 && setIsOpen(true)}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
      />
      {isLoading && (
        <div className="absolute right-3 top-9">
          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {isOpen && results.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-auto">
          {results.map((loc) => (
            <li
              key={loc.id}
              onClick={() => handleSelect(loc)}
              className="px-3 py-2 hover:bg-blue-50 cursor-pointer text-sm text-gray-800"
            >
              <span className="font-medium">{loc.city.name}</span>{" "}
              <span className="text-gray-500">
                ({loc.code}) — {loc.country.name}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
