"use client";

import { useState } from "react";
import type { SelectedLocation } from "@/app/page";
import { majorFires } from "@/data/fires";
import { threatZones, tierColors, tierLabels, calculateRiskScore, type ThreatTier } from "@/data/threatZones";

interface FireMapProps {
  selected: SelectedLocation;
  riskData: ReturnType<typeof calculateRiskScore>;
  showFires: boolean;
  showThreatZones: boolean;
  showUtilities: boolean;
}

export default function FireMap({ selected, riskData, showFires, showThreatZones, showUtilities }: FireMapProps) {
  // SVG-based map — no external token needed
  // California bounding box: lon [-124.5, -114.5], lat [32.5, 42.0]
  const project = (lat: number, lon: number) => {
    const x = ((lon - (-124.5)) / ((-114.0) - (-124.5))) * 900;
    const y = ((42.0 - lat) / (42.0 - 32.5)) * 700;
    return { x, y };
  };

  const selectedCoord = project(selected.lat, selected.lon);
  const riskColor = tierColors[riskData.tier];

  // CA state outline (simplified)
  const caOutline = "M 60,100 L 140,60 L 220,50 L 320,55 L 420,65 L 520,80 L 600,110 L 680,160 L 740,230 L 790,310 L 830,400 L 860,480 L 870,540 L 850,580 L 800,600 L 720,590 L 640,580 L 560,570 L 480,560 L 400,545 L 320,530 L 250,500 L 190,460 L 140,410 L 100,340 L 70,250 L 55,170 Z";

  return (
    <div className="flex-1 relative bg-[#0A0E14] overflow-hidden">
      <svg viewBox="0 0 900 700" className="w-full h-full">
        <defs>
          <radialGradient id="terrain-bg" cx="50%" cy="40%">
            <stop offset="0%" stopColor="#0F1520" />
            <stop offset="100%" stopColor="#0A0E14" />
          </radialGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="3" /></filter>
          <filter id="glow-lg"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>

        <rect width="900" height="700" fill="url(#terrain-bg)" />

        {/* Topographic lines (decorative) */}
        {[100, 200, 300, 400, 500].map((offset) => (
          <path
            key={offset}
            d={`M 0 ${offset} Q 200 ${offset - 30} 450 ${offset + 20} T 900 ${offset - 10}`}
            fill="none"
            stroke="#1A2030"
            strokeWidth="0.5"
            opacity="0.4"
          />
        ))}

        {/* California outline */}
        <path
          d={caOutline}
          fill="#0D1219"
          stroke="#2A3444"
          strokeWidth="2"
          opacity="0.8"
        />

        {/* Threat zones */}
        {showThreatZones &&
          threatZones.map((zone, i) => {
            const points = zone.coordinates
              .map(([lon, lat]) => {
                const { x, y } = project(lat, lon);
                return `${x},${y}`;
              })
              .join(" ");
            return (
              <polygon
                key={`zone-${i}`}
                points={points}
                fill={tierColors[zone.tier]}
                opacity={zone.tier === "tier3" ? 0.12 : 0.07}
                stroke={tierColors[zone.tier]}
                strokeWidth="1"
                strokeOpacity="0.4"
              />
            );
          })}

        {/* Historical fire perimeters */}
        {showFires &&
          majorFires.map((fire) => {
            const points = fire.coordinates
              .map(([lon, lat]) => {
                const { x, y } = project(lat, lon);
                return `${x},${y}`;
              })
              .join(" ");
            const isPowerLine = fire.cause === "Power line";
            const opacity = fire.acres > 100000 ? 0.25 : fire.acres > 40000 ? 0.18 : 0.12;
            return (
              <g key={fire.id}>
                <polygon
                  points={points}
                  fill="#FF6B35"
                  opacity={opacity}
                  stroke="#FF6B35"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />
                {/* Fire label */}
                {(() => {
                  const { x, y } = project(fire.center[1], fire.center[0]);
                  return (
                    <text
                      x={x}
                      y={y - 8}
                      textAnchor="middle"
                      fontSize="9"
                      fill={isPowerLine ? "#F87171" : "#FF6B35"}
                      fontFamily="JetBrains Mono, monospace"
                      opacity="0.7"
                    >
                      {fire.name} '{String(fire.year).slice(2)}
                    </text>
                  );
                })()}
              </g>
            );
          })}

        {/* Selected location */}
        <g>
          {/* Pulse ring */}
          <circle cx={selectedCoord.x} cy={selectedCoord.y} r="8" fill="none" stroke={riskColor} strokeWidth="2">
            <animate attributeName="r" values="8;24;8" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
          {/* Glow */}
          <circle cx={selectedCoord.x} cy={selectedCoord.y} r="12" fill={riskColor} opacity="0.2" filter="url(#glow)" />
          {/* Core */}
          <circle cx={selectedCoord.x} cy={selectedCoord.y} r="5" fill={riskColor} stroke="#fff" strokeWidth="2" />
          {/* Label */}
          <rect
            x={selectedCoord.x - 40}
            y={selectedCoord.y - 32}
            width="80"
            height="16"
            rx="3"
            fill="rgba(10,14,20,0.9)"
          />
          <text
            x={selectedCoord.x}
            y={selectedCoord.y - 20}
            textAnchor="middle"
            fontSize="10"
            fill="#E8EDF2"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
          >
            {selected.name}
          </text>
        </g>

        {/* Risk score indicator */}
        <g transform="translate(30, 650)">
          <text fontSize="11" fill="#8B96A5" fontFamily="Inter, sans-serif" fontWeight="500">
            Risk Score: 
          </text>
          <text x="75" fontSize="14" fill={riskColor} fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {riskData.score}/100
          </text>
          <text x="130" fontSize="10" fill="#8B96A5" fontFamily="Inter, sans-serif">
            ({tierLabels[riskData.tier]})
          </text>
        </g>
      </svg>

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-[#131820]/90 backdrop-blur-sm rounded-lg border border-[#1A2030] p-3">
        <h3 className="text-[10px] font-mono uppercase tracking-wider text-[#8B96A5] mb-2">Legend</h3>
        <div className="space-y-1.5">
          <LegendItem color="#F87171" label="CPUC Tier 3 — Extreme" />
          <LegendItem color="#FBBF24" label="CPUC Tier 2 — Elevated" />
          <LegendItem color="#FF6B35" label="Historical fire perimeter" />
          <LegendItem color="#4ADE80" label="Selected location" />
        </div>
      </div>

      {/* Data source attribution */}
      <div className="absolute bottom-2 right-4 text-[10px] text-[#3A4454]">
        Data: CAL FIRE · CPUC · NOAA · Processed from public sources
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
      <span className="text-[11px] text-[#8B96A5]">{label}</span>
    </div>
  );
}
