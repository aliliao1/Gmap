import { Station } from '../types';

const GEOCODE_CACHE_KEY = 'youbike_geocode_cache_v2';

interface CachedCoord {
  lat: number;
  lng: number;
}

function getCache(): Record<string, CachedCoord> {
  try {
    const raw = localStorage.getItem(GEOCODE_CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function setCacheItem(name: string, coord: CachedCoord) {
  try {
    const cache = getCache();
    cache[name] = coord;
    localStorage.setItem(GEOCODE_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota issues
  }
}

/**
 * Clean string for geocoding search query
 */
function buildSearchQueries(cleanName: string): string[] {
  const queries: string[] = [];
  // Standardize name
  const name = cleanName
    .replace(/^YouBike微笑單車\s*[12]\.0:\s*/i, '')
    .replace(/捷運/g, '')
    .replace(/\([0-9]+號出口\)/g, '')
    .replace(/\([A-Za-z0-9\-_號出口及街名]+\)/g, '')
    .trim();

  // Query 1: Direct YouBike search in Taiwan
  queries.push(`台灣 台北 YouBike ${name}`);
  // Query 2: Direct address/landmark in Taiwan
  queries.push(`台灣 ${name}`);

  // Query 3: If contains intersection (/ or 與), try first road or second road
  if (name.includes('/') || name.includes('與') || name.includes('和')) {
    const parts = name.split(/[/與和_]/).map((p) => p.trim());
    if (parts[0] && parts[0].length >= 3) {
      queries.push(`台灣 台北市 ${parts[0]}`);
    }
  }

  return queries;
}

/**
 * Asynchronously resolve real GPS coordinates for any station that wasn't an exact dictionary match
 */
export async function geocodeUnknownStations(
  stations: Station[],
  onProgress?: (completed: number, total: number) => void
): Promise<{ updatedStations: Station[]; geocodedCount: number }> {
  const cache = getCache();
  const updatedStations = [...stations];
  let geocodedCount = 0;

  // Count how many need geocoding
  const toGeocodeIndices: number[] = [];
  updatedStations.forEach((st, idx) => {
    // If in cache, apply cached coordinate immediately
    if (cache[st.cleanName]) {
      updatedStations[idx] = {
        ...st,
        lat: cache[st.cleanName].lat,
        lng: cache[st.cleanName].lng,
        isExact: true,
        isGeocoded: true,
      };
    } else if (!st.isExact) {
      toGeocodeIndices.push(idx);
    }
  });

  if (toGeocodeIndices.length === 0) {
    return { updatedStations, geocodedCount: 0 };
  }

  for (let i = 0; i < toGeocodeIndices.length; i++) {
    const targetIdx = toGeocodeIndices[i];
    const st = updatedStations[targetIdx];
    const queries = buildSearchQueries(st.cleanName);

    let found = false;
    for (const query of queries) {
      if (found) break;
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=1&countrycodes=tw`;

        const resp = await fetch(url, {
          headers: {
            'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
          },
        });

        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data) && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);

            // Verify coordinate is within Taiwan bounds (Lat ~21-26, Lng ~119-123)
            if (lat >= 21.0 && lat <= 26.0 && lng >= 119.0 && lng <= 123.0) {
              const coord = { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
              setCacheItem(st.cleanName, coord);
              updatedStations[targetIdx] = {
                ...st,
                lat: coord.lat,
                lng: coord.lng,
                isExact: true,
                isGeocoded: true,
              };
              geocodedCount++;
              found = true;
            }
          }
        }
      } catch {
        // Ignore network errors and continue
      }
      // Be polite to Nominatim API
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    if (onProgress) {
      onProgress(i + 1, toGeocodeIndices.length);
    }
  }

  return { updatedStations, geocodedCount };
}
