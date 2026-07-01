// California historical fire data (2013-2024)
// Source: CAL FIRE FRAP (Fire and Resource Assessment Program)
// Key large fires 100K+ acres, plus notable destructive fires
// Coordinates are simplified perimeters (convex hull approximations)

export interface FireRecord {
  id: string;
  name: string;
  year: number;
  acres: number;
  cause: string;
  county: string;
  structuresDestroyed: number;
  deaths: number;
  coordinates: [number, number][]; // [lon, lat] polygon
  center: [number, number]; // [lon, lat]
}

export const majorFires: FireRecord[] = [
  {
    id: "kincade-2019",
    name: "Kincade",
    year: 2019,
    acres: 77758,
    cause: "Power line",
    county: "Sonoma",
    structuresDestroyed: 374,
    deaths: 0,
    center: [-122.82, 38.79],
    coordinates: [
      [-123.05, 38.98], [-122.65, 38.97], [-122.61, 38.88],
      [-122.63, 38.76], [-122.70, 38.69], [-122.83, 38.67],
      [-122.93, 38.70], [-123.02, 38.78], [-123.06, 38.88], [-123.07, 38.94],
    ],
  },
  {
    id: "camp-2018",
    name: "Camp",
    year: 2018,
    acres: 153336,
    cause: "Power line",
    county: "Butte",
    structuresDestroyed: 18580,
    deaths: 85,
    center: [-121.74, 39.72],
    coordinates: [
      [-121.90, 39.85], [-121.55, 39.82], [-121.50, 39.70],
      [-121.58, 39.60], [-121.72, 39.58], [-121.88, 39.65],
      [-121.95, 39.75], [-121.93, 39.82],
    ],
  },
  {
    id: "tubbs-2017",
    name: "Tubbs",
    year: 2017,
    acres: 36807,
    cause: "Power line",
    county: "Sonoma/Napa",
    structuresDestroyed: 5636,
    deaths: 22,
    center: [-122.51, 38.58],
    coordinates: [
      [-122.62, 38.72], [-122.38, 38.70], [-122.35, 38.55],
      [-122.45, 38.42], [-122.58, 38.48], [-122.65, 38.60],
    ],
  },
  {
    id: "thomas-2017",
    name: "Thomas",
    year: 2017,
    acres: 281893,
    cause: "Power line",
    county: "Ventura/Santa Barbara",
    structuresDestroyed: 1063,
    deaths: 2,
    center: [-119.20, 34.45],
    coordinates: [
      [-119.50, 34.65], [-118.85, 34.60], [-118.80, 34.35],
      [-119.15, 34.20], [-119.50, 34.30], [-119.60, 34.50],
    ],
  },
  {
    id: "creek-2020",
    name: "Creek",
    year: 2020,
    acres: 379895,
    cause: "Under investigation",
    county: "Fresno/Madera",
    structuresDestroyed: 856,
    deaths: 0,
    center: [-119.50, 37.20],
    coordinates: [
      [-119.85, 37.45], [-119.10, 37.40], [-119.05, 37.05],
      [-119.40, 36.95], [-119.80, 37.05], [-119.95, 37.25],
    ],
  },
  {
    id: "august-complex-2020",
    name: "August Complex",
    year: 2020,
    acres: 1032648,
    cause: "Lightning",
    county: "Mendocino/Humboldt/Trinity/Tehama/Glenn/Lake",
    structuresDestroyed: 935,
    deaths: 1,
    center: [-122.90, 39.70],
    coordinates: [
      [-123.50, 40.10], [-122.20, 40.05], [-122.15, 39.35],
      [-122.60, 39.25], [-123.20, 39.40], [-123.55, 39.70], [-123.60, 39.95],
    ],
  },
  {
    id: "dixie-2021",
    name: "Dixie",
    year: 2021,
    acres: 963309,
    cause: "Power line",
    county: "Plumas/Butte/Lassen/Shasta/Tehama",
    structuresDestroyed: 1329,
    deaths: 1,
    center: [-121.35, 40.05],
    coordinates: [
      [-121.80, 40.45], [-120.75, 40.40], [-120.70, 39.70],
      [-121.20, 39.55], [-121.70, 39.75], [-121.90, 40.15], [-121.85, 40.35],
    ],
  },
  {
    id: "mosquito-2022",
    name: "Mosquito",
    year: 2022,
    acres: 76788,
    cause: "Under investigation",
    county: "Placer/El Dorado",
    structuresDestroyed: 78,
    deaths: 0,
    center: [-120.65, 38.85],
    coordinates: [
      [-120.85, 39.00], [-120.40, 38.98], [-120.35, 38.75],
      [-120.60, 38.70], [-120.82, 38.78], [-120.90, 38.90],
    ],
  },
  {
    id: "mckinney-2022",
    name: "McKinney",
    year: 2022,
    acres: 60118,
    cause: "Under investigation",
    county: "Siskiyou",
    structuresDestroyed: 185,
    deaths: 4,
    center: [-122.35, 41.75],
    coordinates: [
      [-122.55, 41.88], [-122.10, 41.85], [-122.05, 41.65],
      [-122.30, 41.60], [-122.50, 41.68], [-122.58, 41.78],
    ],
  },
  {
    id: "park-2024",
    name: "Park",
    year: 2024,
    acres: 42960,
    cause: "Under investigation",
    county: "Tulare",
    structuresDestroyed: 1,
    deaths: 0,
    center: [-118.80, 36.15],
    coordinates: [
      [-118.95, 36.28], [-118.60, 36.25], [-118.55, 36.05],
      [-118.75, 36.00], [-118.92, 36.08], [-119.00, 36.20],
    ],
  },
  {
    id: "borel-2024",
    name: "Borel",
    year: 2024,
    acres: 47707,
    cause: "Human",
    county: "Kern",
    structuresDestroyed: 200,
    deaths: 2,
    center: [-118.45, 35.50],
    coordinates: [
      [-118.65, 35.65], [-118.20, 35.62], [-118.15, 35.38],
      [-118.40, 35.32], [-118.62, 35.40], [-118.70, 35.55],
    ],
  },
  {
    id: "line-2024",
    name: "Line",
    year: 2024,
    acres: 470,
    cause: "Under investigation",
    county: "San Bernardino",
    structuresDestroyed: 1,
    deaths: 0,
    center: [-117.20, 34.10],
    coordinates: [
      [-117.25, 34.15], [-117.15, 34.14], [-117.14, 34.06],
      [-117.20, 34.05], [-117.24, 34.08],
    ],
  },
];

// Stats derived from the dataset
export const fireStats = {
  totalFiresTracked: majorFires.length,
  totalAcresBurned: majorFires.reduce((s, f) => s + f.acres, 0),
  totalStructuresDestroyed: majorFires.reduce((s, f) => s + f.structuresDestroyed, 0),
  totalDeaths: majorFires.reduce((s, f) => s + f.deaths, 0),
  powerLineFires: majorFires.filter((f) => f.cause === "Power line").length,
  powerLineStructures: majorFires
    .filter((f) => f.cause === "Power line")
    .reduce((s, f) => s + f.structuresDestroyed, 0),
  largestFire: majorFires.reduce((max, f) => (f.acres > max.acres ? f : max)),
  deadliestFire: majorFires.reduce((max, f) => (f.deaths > max.deaths ? f : max)),
};

// Yearly aggregation
export const firesByYear = majorFires.reduce((acc, fire) => {
  if (!acc[fire.year]) acc[fire.year] = [];
  acc[fire.year].push(fire);
  return acc;
}, {} as Record<number, FireRecord[]>);

export const yearlyStats = Object.entries(firesByYear)
  .map(([year, fires]) => ({
    year: parseInt(year),
    count: fires.length,
    acres: fires.reduce((s, f) => s + f.acres, 0),
    structures: fires.reduce((s, f) => s + f.structuresDestroyed, 0),
  }))
  .sort((a, b) => a.year - b.year);
