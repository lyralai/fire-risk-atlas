"use client";

import { useState, useMemo } from "react";
import FireMap from "@/components/FireMap";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { caLocations } from "@/data/locations";
import { calculateRiskScore } from "@/data/threatZones";
import { majorFires, fireStats, yearlyStats } from "@/data/fires";

export interface SelectedLocation {
  name: string;
  county: string;
  lat: number;
  lon: number;
  notable?: string;
}

export default function Home() {
  const [selected, setSelected] = useState<SelectedLocation>({
    name: "Paradise",
    county: "Butte",
    lat: 39.76,
    lon: -121.621,
    notable: "Camp Fire 2018 — 85 deaths",
  });

  const [showFires, setShowFires] = useState(true);
  const [showThreatZones, setShowThreatZones] = useState(true);
  const [showUtilities, setShowUtilities] = useState(false);

  const riskData = useMemo(
    () => calculateRiskScore(selected.lat, selected.lon),
    [selected.lat, selected.lon]
  );

  // Nearby fires within 50 miles
  const nearbyFires = useMemo(() => {
    return majorFires
      .map((f) => {
        const dist = haversine(selected.lat, selected.lon, f.center[1], f.center[0]);
        return { ...f, distance: dist };
      })
      .filter((f) => f.distance < 100)
      .sort((a, b) => a.distance - b.distance);
  }, [selected.lat, selected.lon]);

  return (
    <main className="flex flex-col h-screen w-screen overflow-hidden">
      <Header
        selected={selected}
        onSelect={setSelected}
        locations={caLocations}
      />

      <div className="flex flex-1 overflow-hidden">
        <FireMap
          selected={selected}
          riskData={riskData}
          showFires={showFires}
          showThreatZones={showThreatZones}
          showUtilities={showUtilities}
        />
        <Sidebar
          selected={selected}
          riskData={riskData}
          nearbyFires={nearbyFires}
          fireStats={fireStats}
          yearlyStats={yearlyStats}
          layers={{ showFires, setShowFires, showThreatZones, setShowThreatZones, showUtilities, setShowUtilities }}
        />
      </div>
    </main>
  );
}

function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
