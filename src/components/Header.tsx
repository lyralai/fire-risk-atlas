"use client";

import { useState, useRef, useEffect } from "react";
import type { SelectedLocation } from "@/app/page";
import type { CALocation } from "@/data/locations";

interface HeaderProps {
  selected: SelectedLocation;
  onSelect: (loc: SelectedLocation) => void;
  locations: CALocation[];
}

export default function Header({ selected, onSelect, locations }: HeaderProps) {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query
    ? locations
        .filter(
          (l) =>
            l.name.toLowerCase().includes(query.toLowerCase()) ||
            l.county.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 8)
    : [];

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-[#0A0E14] border-b border-[#1A2030] z-20">
      {/* Logo */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="text-xl">🔥</div>
        <div>
          <h1 className="text-sm font-bold text-[#E8EDF2] tracking-tight">
            California Fire Risk Atlas
          </h1>
          <p className="text-[10px] text-[#4A5568] font-mono">
            Historical data · Public sources · Evergreen
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-md mx-8">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A5568] text-sm">
            📍
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
            placeholder="Search California city or county..."
            className="w-full bg-[#131820] border border-[#1A2030] rounded-lg pl-9 pr-4 py-2 text-sm text-[#E8EDF2]
              placeholder-[#4A5568] focus:outline-none focus:border-[#FF6B35]/40 transition-colors"
          />
        </div>

        {showResults && filtered.length > 0 && (
          <div className="absolute top-full mt-1 left-0 right-0 bg-[#131820] border border-[#1A2030] rounded-lg shadow-xl overflow-hidden z-50">
            {filtered.map((loc) => (
              <button
                key={`${loc.name}-${loc.county}`}
                onClick={() => {
                  onSelect({
                    name: loc.name,
                    county: loc.county,
                    lat: loc.lat,
                    lon: loc.lon,
                    notable: loc.notable,
                  });
                  setQuery("");
                  setShowResults(false);
                  inputRef.current?.blur();
                }}
                className="w-full text-left px-4 py-2 hover:bg-[#1A2030] transition-colors border-b border-[#0A0E14] last:border-0"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-[#E8EDF2]">{loc.name}</span>
                    <span className="text-xs text-[#4A5568] ml-2">{loc.county} County</span>
                  </div>
                  {loc.notable && (
                    <span className="text-[10px] text-[#F87171] font-mono">{loc.notable}</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Current location display */}
      <div className="flex items-center gap-2 text-xs text-[#8B96A5] flex-shrink-0">
        <span className="font-mono">
          {selected.lat.toFixed(3)}, {selected.lon.toFixed(3)}
        </span>
      </div>

      {/* GitHub link */}
      <a
        href="https://github.com/lyralai/fire-risk-atlas"
        target="_blank"
        rel="noopener noreferrer"
        className="ml-4 text-[#4A5568] hover:text-[#E8EDF2] transition-colors flex-shrink-0"
        title="View on GitHub"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      </a>
    </header>
  );
}
