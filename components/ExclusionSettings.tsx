"use client";

import { ExcludedAirline } from "@/lib/types";

interface ExclusionSettingsProps {
  airlines: ExcludedAirline[];
  onChange: (airlines: ExcludedAirline[]) => void;
}

export default function ExclusionSettings({
  airlines,
  onChange,
}: ExclusionSettingsProps) {
  const chinese = airlines.filter((a) => a.category === "chinese");
  const lcc = airlines.filter((a) => a.category === "lcc");

  function toggleAirline(code: string) {
    onChange(
      airlines.map((a) =>
        a.code === code ? { ...a, enabled: !a.enabled } : a
      )
    );
  }

  function toggleCategory(category: "chinese" | "lcc", enabled: boolean) {
    onChange(
      airlines.map((a) =>
        a.category === category ? { ...a, enabled } : a
      )
    );
  }

  const chineseAllEnabled = chinese.every((a) => a.enabled);
  const lccAllEnabled = lcc.every((a) => a.enabled);

  return (
    <div className="space-y-4">
      {/* Chinese airlines */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">
            中国系航空会社
          </h3>
          <button
            onClick={() => toggleCategory("chinese", !chineseAllEnabled)}
            className="text-xs text-blue-600 hover:underline"
          >
            {chineseAllEnabled ? "すべて解除" : "すべて除外"}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
          {chinese.map((airline) => (
            <label
              key={airline.code}
              className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={airline.enabled}
                onChange={() => toggleAirline(airline.code)}
                className="rounded text-blue-600 w-4 h-4"
              />
              <span className="text-sm text-gray-700">
                <span className="font-mono text-gray-400 mr-1">
                  {airline.code}
                </span>
                {airline.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* LCC */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">
            LCC（格安航空会社）
          </h3>
          <button
            onClick={() => toggleCategory("lcc", !lccAllEnabled)}
            className="text-xs text-blue-600 hover:underline"
          >
            {lccAllEnabled ? "すべて解除" : "すべて除外"}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
          {lcc.map((airline) => (
            <label
              key={airline.code}
              className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={airline.enabled}
                onChange={() => toggleAirline(airline.code)}
                className="rounded text-blue-600 w-4 h-4"
              />
              <span className="text-sm text-gray-700">
                <span className="font-mono text-gray-400 mr-1">
                  {airline.code}
                </span>
                {airline.name}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
