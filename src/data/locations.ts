// California cities and notable locations for the search dropdown
export interface CALocation {
  name: string;
  county: string;
  lat: number;
  lon: number;
  notable?: string;
}

export const caLocations: CALocation[] = [
  // North Bay / Wine Country (high risk)
  { name: "Santa Rosa", county: "Sonoma", lat: 38.440, lon: -122.714, notable: "Tubbs Fire 2017" },
  { name: "Petaluma", county: "Sonoma", lat: 38.232, lon: -122.637 },
  { name: "Healdsburg", county: "Sonoma", lat: 38.610, lon: -122.869 },
  { name: "Sonoma", county: "Sonoma", lat: 38.292, lon: -122.458 },
  { name: "Napa", county: "Napa", lat: 38.297, lon: -122.286 },
  { name: "Calistoga", county: "Napa", lat: 38.579, lon: -122.580 },
  { name: "Fairfield", county: "Solano", lat: 38.249, lon: -122.040 },
  { name: "Vacaville", county: "Solano", lat: 38.357, lon: -121.988 },
  { name: "Clearlake", county: "Lake", lat: 38.911, lon: -122.626 },
  { name: "Ukiah", county: "Mendocino", lat: 39.150, lon: -123.208 },

  // Sierra Foothills (extreme risk)
  { name: "Paradise", county: "Butte", lat: 39.760, lon: -121.621, notable: "Camp Fire 2018 — 85 deaths" },
  { name: "Chico", county: "Butte", lat: 39.725, lon: -121.837 },
  { name: "Oroville", county: "Butte", lat: 39.514, lon: -121.558 },
  { name: "Grass Valley", county: "Nevada", lat: 39.219, lon: -121.061 },
  { name: "Nevada City", county: "Nevada", lat: 39.262, lon: -121.016 },
  { name: "Auburn", county: "Placer", lat: 38.897, lon: -121.075 },
  { name: "Placerville", county: "El Dorado", lat: 38.730, lon: -120.799 },
  { name: "Quincy", county: "Plumas", lat: 39.937, lon: -120.948 },
  { name: "Susanville", county: "Lassen", lat: 40.416, lon: -120.646 },
  { name: "Redding", county: "Shasta", lat: 40.587, lon: -122.392 },
  { name: "Red Bluff", county: "Tehama", lat: 40.176, lon: -122.236 },

  // Bay Area
  { name: "San Francisco", county: "San Francisco", lat: 37.774, lon: -122.419 },
  { name: "Oakland", county: "Alameda", lat: 37.805, lon: -122.271 },
  { name: "Berkeley", county: "Alameda", lat: 37.872, lon: -122.273 },
  { name: "Fremont", county: "Alameda", lat: 37.549, lon: -121.989 },
  { name: "San Jose", county: "Santa Clara", lat: 37.338, lon: -121.886 },
  { name: "Santa Cruz", county: "Santa Cruz", lat: 36.974, lon: -122.030 },
  { name: "Walnut Creek", county: "Contra Costa", lat: 37.910, lon: -122.065 },
  { name: "Concord", county: "Contra Costa", lat: 37.978, lon: -122.031 },
  { name: "Vallejo", county: "Solano", lat: 38.104, lon: -122.257 },

  // Central Coast
  { name: "Monterey", county: "Monterey", lat: 36.600, lon: -121.894 },
  { name: "Carmel", county: "Monterey", lat: 36.556, lon: -121.923 },
  { name: "Salinas", county: "Monterey", lat: 36.678, lon: -121.656 },
  { name: "San Luis Obispo", county: "San Luis Obispo", lat: 35.283, lon: -120.654 },
  { name: "Paso Robles", county: "San Luis Obispo", lat: 35.627, lon: -120.689 },
  { name: "Santa Barbara", county: "Santa Barbara", lat: 34.426, lon: -119.714 },
  { name: "Ventura", county: "Ventura", lat: 34.275, lon: -119.228 },
  { name: "Ojai", county: "Ventura", lat: 34.448, lon: -119.243 },
  { name: "Thousand Oaks", county: "Ventura", lat: 34.170, lon: -118.838 },

  // Southern California
  { name: "Los Angeles", county: "Los Angeles", lat: 34.052, lon: -118.244 },
  { name: "Pasadena", county: "Los Angeles", lat: 34.148, lon: -118.145 },
  { name: "Glendale", county: "Los Angeles", lat: 34.143, lon: -118.255 },
  { name: "Lancaster", county: "Los Angeles", lat: 34.697, lon: -118.137 },
  { name: "Palmdale", county: "Los Angeles", lat: 34.579, lon: -118.116 },
  { name: "Malibu", county: "Los Angeles", lat: 34.026, lon: -118.781 },
  { name: "Anaheim", county: "Orange", lat: 33.837, lon: -117.886 },
  { name: "Irvine", county: "Orange", lat: 33.684, lon: -117.827 },

  // Inland Empire / Desert
  { name: "San Bernardino", county: "San Bernardino", lat: 34.108, lon: -117.290 },
  { name: "Riverside", county: "Riverside", lat: 33.953, lon: -117.396 },
  { name: "Palm Springs", county: "Riverside", lat: 33.830, lon: -116.545 },
  { name: "Big Bear Lake", county: "San Bernardino", lat: 34.244, lon: -116.911 },

  // San Diego
  { name: "San Diego", county: "San Diego", lat: 32.716, lon: -117.161 },
  { name: "Escondido", county: "San Diego", lat: 33.119, lon: -117.086 },
  { name: "El Cajon", county: "San Diego", lat: 32.795, lon: -116.963 },
  { name: "Alpine", county: "San Diego", lat: 32.835, lon: -116.766 },
  { name: "Julian", county: "San Diego", lat: 33.071, lon: -116.603 },

  // Central Valley
  { name: "Sacramento", county: "Sacramento", lat: 38.582, lon: -121.494 },
  { name: "Fresno", county: "Fresno", lat: 36.738, lon: -119.787 },
  { name: "Bakersfield", county: "Kern", lat: 35.373, lon: -119.019 },
  { name: "Bishop", county: "Inyo", lat: 37.363, lon: -118.396 },

  // Far North
  { name: "Eureka", county: "Humboldt", lat: 40.802, lon: -124.164 },
  { name: "Yreka", county: "Siskiyou", lat: 41.735, lon: -122.635 },
  { name: "Alturas", county: "Modoc", lat: 41.487, lon: -120.542 },
];
