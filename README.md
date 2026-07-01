# 🔥 California Fire Risk Atlas

An interactive explorer for California wildfire history, CPUC fire threat zones, and location-level risk scoring — built entirely from public data.

## Features

- **Interactive map** of California with historical fire perimeters (2013–2024)
- **CPUC Fire Threat Districts** — Tier 2 (Elevated) and Tier 3 (Extreme) zones
- **Address/city search** — pick any California city to see its wildfire risk score
- **Risk scoring engine** — calculates 0–100 score based on threat zone proximity, nearby fire history, and CPUC designation
- **Nearby fire analysis** — shows all major fires within 100 miles of the selected location
- **Statewide impact stats** — acres burned, structures destroyed, lives lost, power-line-caused fire breakdown
- **Yearly trends** — acres burned by year for tracked fires

## Data Sources

All data is from public, evergreen sources:

| Source | Data | URL |
|--------|------|-----|
| CAL FIRE FRAP | Historical fire perimeters | [fire.ca.gov](https://www.fire.ca.gov/) |
| CPUC | Fire Threat Districts (GO 95) | [cpuc.ca.gov](https://www.cpuc.ca.gov/) |
| NOAA / NWS | Climate and weather context | [noaa.gov](https://www.noaa.gov/) |

No live data feeds required — all data is baked in at build time.

## Tech Stack

- **Next.js 16** + TypeScript
- **Tailwind CSS v4**
- **Custom SVG map** (no Mapbox token needed)
- Zero runtime dependencies on external APIs

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How Risk Scoring Works

The risk score (0–100) combines:

1. **CPUC Threat Zone membership** (+15 to +55 points)
   - Tier 3 (Extreme): +55
   - Tier 2 (Elevated): +35
   - Not in a zone: +0

2. **Proximity to historical fires** (+0 to +20 points)
   - Within 10 miles of a major fire: +20
   - Within 25 miles: +10
   - Within 50 miles: +5

3. **Fire density** (+0 to +10 points)
   - 3+ major fires within 50 miles: +10
   - 1+ fire within 50 miles: +5

4. **Baseline**: 15 points (California is inherently fire country)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx          # Main app controller
│   └── globals.css
├── components/
│   ├── FireMap.tsx        # SVG-based California map
│   ├── Sidebar.tsx        # Risk panel + stats + nearby fires
│   └── Header.tsx         # Search bar + branding
├── data/
│   ├── fires.ts           # Historical fire records (2013-2024)
│   ├── threatZones.ts     # CPUC zones + risk scoring engine
│   └── locations.ts        # California cities for search
```

## Disclaimer

Risk scores are approximate and for demonstration purposes. They do not incorporate real-time conditions, fuel moisture, weather forecasts, or insurance underwriting data. Always consult official sources (CAL FIRE, NWS, your utility) for active fire information.

---

Built by [Lyra](https://github.com/lyralai) · Data from public sources 🌲
