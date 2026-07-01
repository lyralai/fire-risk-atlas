"use client";

import type { SelectedLocation } from "@/app/page";
import { tierLabels, tierColors, type ThreatTier } from "@/data/threatZones";
import { fireStats, yearlyStats, type FireRecord } from "@/data/fires";

interface SidebarProps {
  selected: SelectedLocation;
  riskData: {
    score: number;
    tier: ThreatTier;
    nearestFire: { name: string; distance: number; year: number } | null;
    factors: string[];
  };
  nearbyFires: (FireRecord & { distance: number })[];
  fireStats: typeof fireStats;
  yearlyStats: typeof yearlyStats;
  layers: {
    showFires: boolean;
    setShowFires: (v: boolean) => void;
    showThreatZones: boolean;
    setShowThreatZones: (v: boolean) => void;
    showUtilities: boolean;
    setShowUtilities: (v: boolean) => void;
  };
}

export default function Sidebar({
  selected,
  riskData,
  nearbyFires,
  fireStats: stats,
  yearlyStats: yearly,
  layers,
}: SidebarProps) {
  const riskColor = tierColors[riskData.tier];

  return (
    <aside className="w-[400px] bg-[#131820] border-l border-[#1A2030] overflow-y-auto flex-shrink-0">
      {/* Location header */}
      <div className="px-5 py-4 border-b border-[#1A2030]">
        <h2 className="text-xl font-bold text-[#E8EDF2]">{selected.name}</h2>
        <p className="text-xs text-[#8B96A5]">{selected.county} County, California</p>
        {selected.notable && (
          <p className="text-xs text-[#F87171] mt-2 font-mono">⚠ {selected.notable}</p>
        )}
      </div>

      {/* Risk score */}
      <div className="px-5 py-4 border-b border-[#1A2030]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#8B96A5]">
            Wildfire Risk Assessment
          </h3>
        </div>

        <div className="flex items-center gap-4 mb-4">
          {/* Score gauge */}
          <div className="relative w-20 h-20 flex-shrink-0">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#1A2030" strokeWidth="6" />
              <circle
                cx="40" cy="40" r="34" fill="none" stroke={riskColor} strokeWidth="6"
                strokeDasharray={`${(riskData.score / 100) * 213.6} 213.6`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold font-mono" style={{ color: riskColor }}>
                {riskData.score}
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold" style={{ color: riskColor }}>
              {tierLabels[riskData.tier]}
            </p>
            <p className="text-xs text-[#8B96A5]">
              {riskData.score >= 75 ? "Severe risk — PSPS likely" :
               riskData.score >= 50 ? "High risk — PSPS possible" :
               riskData.score >= 30 ? "Moderate risk" :
               "Lower risk"}
            </p>
          </div>
        </div>

        {/* Risk factors */}
        <div className="space-y-1.5">
          {riskData.factors.length > 0 ? (
            riskData.factors.map((factor, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-[#8B96A5]">
                <span className="text-[#4A5568] mt-0.5">•</span>
                <span>{factor}</span>
              </div>
            ))
          ) : (
            <p className="text-xs text-[#4A5568]">No major risk factors detected in this area.</p>
          )}
        </div>

        {riskData.nearestFire && (
          <div className="mt-3 p-3 bg-[#0A0E14] rounded">
            <p className="text-[10px] text-[#8B96A5] uppercase tracking-wider mb-1">Nearest Major Fire</p>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[#FF6B35]">
                {riskData.nearestFire.name} ({riskData.nearestFire.year})
              </span>
              <span className="text-xs font-mono text-[#8B96A5]">
                {riskData.nearestFire.distance.toFixed(0)} mi
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Nearby fires */}
      <div className="px-5 py-4 border-b border-[#1A2030]">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#8B96A5] mb-3">
          Fires Within 100 Miles
        </h3>
        {nearbyFires.length > 0 ? (
          <div className="space-y-2">
            {nearbyFires.slice(0, 6).map((fire) => (
              <div key={fire.id} className="flex items-center justify-between bg-[#0A0E14] rounded px-3 py-2">
                <div>
                  <span className="text-sm font-medium text-[#E8EDF2]">{fire.name}</span>
                  <span className="text-xs text-[#4A5568] ml-2 font-mono">{fire.year}</span>
                  {fire.cause === "Power line" && (
                    <span className="ml-2 text-[10px] text-[#F87171] font-mono">⚡ power line</span>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono text-[#8B96A5]">{fire.distance.toFixed(0)} mi</p>
                  <p className="text-[10px] text-[#4A5568]">{fire.acres.toLocaleString()} ac</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#4A5568]">No major tracked fires within 100 miles.</p>
        )}
      </div>

      {/* Map layers */}
      <div className="px-5 py-4 border-b border-[#1A2030]">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#8B96A5] mb-3">Map Layers</h3>
        <div className="space-y-2">
          <LayerToggle label="Historical fire perimeters" active={layers.showFires} onClick={() => layers.setShowFires(!layers.showFires)} color="#FF6B35" />
          <LayerToggle label="CPUC threat zones" active={layers.showThreatZones} onClick={() => layers.setShowThreatZones(!layers.showThreatZones)} color="#F87171" />
          <LayerToggle label="Utility territories" active={layers.showUtilities} onClick={() => layers.setShowUtilities(!layers.showUtilities)} color="#60A5FA" />
        </div>
      </div>

      {/* Statewide stats */}
      <div className="px-5 py-4 border-b border-[#1A2030]">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#8B96A5] mb-3">
          Statewide Impact (Tracked Fires)
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <StatBox label="Acres burned" value={formatLarge(stats.totalAcresBurned)} unit="acres" />
          <StatBox label="Structures destroyed" value={stats.totalStructuresDestroyed.toLocaleString()} />
          <StatBox label="Lives lost" value={stats.totalDeaths.toString()} danger />
          <StatBox label="Fires tracked" value={stats.totalFiresTracked.toString()} />
        </div>

        {/* Power line specific */}
        <div className="mt-3 p-3 bg-[#F87171]/5 border border-[#F87171]/15 rounded">
          <p className="text-xs text-[#F87171] font-medium mb-1">
            ⚡ Power Line Fires
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-[#8B96A5]">{stats.powerLineFires} of {stats.totalFiresTracked} tracked fires</span>
            <span className="text-xs font-mono text-[#F87171]">
              {stats.powerLineStructures.toLocaleString()} structures
            </span>
          </div>
        </div>
      </div>

      {/* Yearly chart */}
      <div className="px-5 py-4">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#8B96A5] mb-3">
          Acres Burned by Year (tracked)
        </h3>
        <div className="space-y-1.5">
          {yearly.map((y) => {
            const maxAcres = Math.max(...yearly.map((y2) => y2.acres));
            const widthPct = (y.acres / maxAcres) * 100;
            return (
              <div key={y.year} className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#4A5568] w-8">{y.year}</span>
                <div className="flex-1 h-4 bg-[#0A0E14] rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FF6B35]/40 to-[#FF6B35] rounded-sm transition-all duration-500"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-[#8B96A5] w-16 text-right">
                  {formatLarge(y.acres)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-[#1A2030]">
        <p className="text-[10px] text-[#3A4454] text-center leading-relaxed">
          Built by <a href="https://github.com/lyralai" className="text-[#4A5568] hover:text-[#8B96A5]">Lyra</a> ·
          Data from CAL FIRE, CPUC, and NOAA public sources ·
          For demonstration purposes
        </p>
      </div>
    </aside>
  );
}

function LayerToggle({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2 rounded transition-colors ${
        active ? "bg-[#0A0E14]" : "bg-[#0A0E14]/40"
      }`}
    >
      <span className={`text-xs ${active ? "text-[#E8EDF2]" : "text-[#4A5568]"}`}>
        {label}
      </span>
      <div
        className={`w-8 h-4 rounded-full transition-colors relative ${active ? "" : "bg-[#1A2030]"}`}
        style={{ backgroundColor: active ? color : undefined }}
      >
        <div
          className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${
            active ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </div>
    </button>
  );
}

function StatBox({ label, value, unit, danger }: { label: string; value: string; unit?: string; danger?: boolean }) {
  return (
    <div className="bg-[#0A0E14] rounded px-3 py-2">
      <p className="text-[10px] text-[#8B96A5] uppercase tracking-wider">{label}</p>
      <p className={`text-lg font-mono font-bold ${danger ? "text-[#F87171]" : "text-[#E8EDF2]"}`}>
        {value}
      </p>
      {unit && <p className="text-[10px] text-[#4A5568]">{unit}</p>}
    </div>
  );
}

function formatLarge(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
}
