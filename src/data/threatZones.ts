// CPUC Fire Threat Districts — simplified Tier 2 and Tier 3 zones
// Source: CPUC Fire Threat Map / GO 95 Rule 48.1
// These are approximate regional representations of the designated high-risk areas

export type ThreatTier = "tier3" | "tier2" | "elevated" | "moderate";

export interface ThreatZone {
  tier: ThreatTier;
  name: string;
  description: string;
  coordinates: [number, number][]; // [lon, lat]
}

export const tierLabels: Record<ThreatTier, string> = {
  tier3: "Tier 3 — Extreme",
  tier2: "Tier 2 — Elevated",
  elevated: "Elevated Risk",
  moderate: "Moderate Risk",
};

export const tierColors: Record<ThreatTier, string> = {
  tier3: "#F87171",
  tier2: "#FBBF24",
  elevated: "#60A5FA",
  moderate: "#4ADE80",
};

// Simplified CPUC threat zones — real data is much more granular
// These represent the major high-risk regions
export const threatZones: ThreatZone[] = [
  // Tier 3 — Extreme Risk Zones
  {
    tier: "tier3",
    name: "Sierra Foothills — North",
    description: "Butte, Plumas, Yuba, Nevada, Placer foothills",
    coordinates: [
      [-121.8, 39.9], [-120.5, 39.8], [-120.3, 39.0], [-120.8, 38.7],
      [-121.5, 38.8], [-121.9, 39.3], [-122.0, 39.7],
    ],
  },
  {
    tier: "tier3",
    name: "North Bay Interior",
    description: "Sonoma, Napa, Lake — wildland-urban interface",
    coordinates: [
      [-123.0, 38.9], [-122.3, 38.8], [-122.2, 38.3], [-122.6, 38.2],
      [-123.1, 38.4], [-123.2, 38.7],
    ],
  },
  {
    tier: "tier3",
    name: "Santa Cruz Mountains",
    description: "Santa Cruz, San Mateo mountains",
    coordinates: [
      [-122.2, 37.3], [-121.6, 37.2], [-121.5, 36.9], [-122.0, 36.8],
      [-122.3, 37.0], [-122.3, 37.2],
    ],
  },
  {
    tier: "tier3",
    name: "Big Sur Coast",
    description: "Monterey coastal mountains",
    coordinates: [
      [-121.9, 36.4], [-121.2, 36.3], [-121.0, 35.9], [-121.5, 35.8],
      [-121.9, 36.0], [-122.0, 36.2],
    ],
  },
  {
    tier: "tier3",
    name: "Southern Sierra — Sequoia",
    description: "Fresno, Tulare, Kern mountain areas",
    coordinates: [
      [-119.0, 37.1], [-118.2, 37.0], [-118.0, 35.8], [-118.5, 35.5],
      [-119.0, 35.8], [-119.2, 36.5],
    ],
  },
  {
    tier: "tier3",
    name: "Los Padres — Ventura",
    description: "Ventura, Santa Barbara backcountry",
    coordinates: [
      [-119.4, 34.7], [-118.7, 34.6], [-118.5, 34.2], [-119.0, 34.0],
      [-119.5, 34.2], [-119.6, 34.5],
    ],
  },
  {
    tier: "tier3",
    name: "San Diego Backcountry",
    description: "San Diego inland mountains",
    coordinates: [
      [-117.1, 33.3], [-116.3, 33.2], [-116.2, 32.7], [-116.7, 32.5],
      [-117.1, 32.7], [-117.3, 33.0],
    ],
  },

  // Tier 2 — Elevated Risk Zones
  {
    tier: "tier2",
    name: "Shasta / Trinity",
    description: "Northern interior mountains",
    coordinates: [
      [-122.8, 41.0], [-121.8, 40.9], [-121.5, 40.2], [-122.2, 39.9],
      [-122.9, 40.3], [-123.1, 40.7],
    ],
  },
  {
    tier: "tier2",
    name: "Mendocino Coast Range",
    description: "Inland Mendocino, Lake County",
    coordinates: [
      [-123.5, 39.7], [-122.6, 39.6], [-122.4, 39.0], [-123.0, 38.8],
      [-123.6, 39.2], [-123.7, 39.5],
    ],
  },
  {
    tier: "tier2",
    name: "Diablo Range — East Bay",
    description: "Contra Costa, Alameda interior hills",
    coordinates: [
      [-122.1, 37.9], [-121.3, 37.8], [-121.1, 37.2], [-121.6, 37.0],
      [-122.0, 37.3], [-122.2, 37.6],
    ],
  },
  {
    tier: "tier2",
    name: "Central Coast — San Luis Obispo",
    description: "SLO, Santa Barbara interior",
    coordinates: [
      [-121.0, 35.7], [-120.0, 35.6], [-119.7, 34.9], [-120.3, 34.7],
      [-120.9, 35.0], [-121.1, 35.4],
    ],
  },
  {
    tier: "tier2",
    name: "San Gabriel / San Bernardino Mtns",
    description: "LA, San Bernardino mountain front",
    coordinates: [
      [-118.2, 34.4], [-117.0, 34.3], [-116.8, 33.7], [-117.4, 33.5],
      [-118.1, 33.8], [-118.3, 34.1],
    ],
  },
];

// Utility company service territories (approximate)
export interface UtilityTerritory {
  name: string;
  shortName: string;
  coordinates: [number, number][];
}

export const utilityTerritories: UtilityTerritory[] = [
  {
    name: "Pacific Gas & Electric",
    shortName: "PG&E",
    coordinates: [
      [-124.5, 41.0], [-120.0, 41.0], [-119.5, 39.0], [-120.0, 36.0],
      [-121.0, 35.5], [-122.0, 35.0], [-123.0, 35.5], [-124.0, 37.0],
      [-124.5, 39.0],
    ],
  },
  {
    name: "Southern California Edison",
    shortName: "SCE",
    coordinates: [
      [-120.5, 36.0], [-117.0, 35.5], [-116.0, 34.0], [-117.5, 32.8],
      [-119.0, 33.0], [-120.0, 34.0], [-120.5, 35.0],
    ],
  },
  {
    name: "San Diego Gas & Electric",
    shortName: "SDG&E",
    coordinates: [
      [-117.3, 33.5], [-116.0, 33.5], [-116.0, 32.5], [-117.1, 32.5],
      [-117.3, 32.8],
    ],
  },
];

// Risk scoring function for a given lat/lon
export function calculateRiskScore(lat: number, lon: number): {
  score: number; // 0-100
  tier: ThreatTier;
  nearestFire: { name: string; distance: number; year: number } | null;
  factors: string[];
} {
  const factors: string[] = [];

  // Check if point is in any threat zone
  let highestTier: ThreatTier = "moderate" as ThreatTier;
  for (const zone of threatZones) {
    if (pointInPolygon([lon, lat], zone.coordinates)) {
      if (zone.tier === "tier3") {
        highestTier = "tier3" as ThreatTier;
        factors.push(`Located in CPUC ${tierLabels[zone.tier]} zone (${zone.name})`);
        break;
      } else if (zone.tier === "tier2" && highestTier === "moderate") {
        highestTier = "tier2" as ThreatTier;
        factors.push(`Located in CPUC ${tierLabels[zone.tier]} zone (${zone.name})`);
      }
    }
  }

  // Find nearest major fire
  let nearestDist = Infinity;
  let nearestFire = null;
  for (const fire of majorFiresRef) {
    const dist = haversine(lat, lon, fire.center[1], fire.center[0]);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearestFire = fire;
    }
  }

  // Nearby fires within 50 miles
  const nearbyFires = majorFiresRef.filter(
    (f) => haversine(lat, lon, f.center[1], f.center[0]) < 50
  );
  if (nearbyFires.length > 0) {
    factors.push(
      `${nearbyFires.length} major fire${nearbyFires.length > 1 ? "s" : ""} within 50 miles since 2013`
    );
  }

  if (nearestFire && nearestDist < 25) {
    factors.push(
      `${nearestFire.name} Fire (${nearestFire.year}) burned ${nearestDist.toFixed(0)} miles away`
    );
  }

  // Calculate score
  let score = 15; // baseline
  const tier: ThreatTier = highestTier as ThreatTier;
  if (tier === "tier3") score += 55;
  else if (tier === "tier2") score += 35;
  else if (tier === "elevated") score += 15;

  if (nearestDist < 10) score += 20;
  else if (nearestDist < 25) score += 10;
  else if (nearestDist < 50) score += 5;

  if (nearbyFires.length >= 3) score += 10;
  else if (nearbyFires.length >= 1) score += 5;

  score = Math.min(100, score);

  return {
    score,
    tier: highestTier,
    nearestFire: nearestFire
      ? { name: nearestFire.name, distance: nearestDist, year: nearestFire.year }
      : null,
    factors,
  };
}

// Import the fire data for risk calc
import { majorFires } from "./fires";
const majorFiresRef = majorFires;

// Helper: point in polygon (ray casting)
function pointInPolygon(point: [number, number], polygon: [number, number][]): boolean {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Helper: haversine distance in miles
function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Earth radius in miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
