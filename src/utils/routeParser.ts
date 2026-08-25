import { Station, RouteGroup } from '../types';
import { getStationCoords } from '../data/taipeiStations';

// Example Google Maps URL provided by user
export const EXAMPLE_GOOGLE_MAPS_URL =
  'https://www.google.com/maps/dir//YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%85%89%E5%BE%A9%E5%8D%97%E8%B7%AF22%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%BE%A9%E7%9B%9B%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%9C%8B%E5%9C%9F%E7%AE%A1%E7%90%86%E7%BD%B2/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%95%A6%E5%8C%96%E5%85%AB%E5%BE%B7%E8%B7%AF%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E8%87%BA%E5%B8%82%E8%97%9D%E6%96%87%E6%8E%A8%E5%BB%A3%E8%99%95/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%85%89%E5%BE%A9%E5%8C%97%E8%B7%AF11%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%85%AB%E5%BE%B7%E8%B7%AF%E5%9B%9B%E6%AE%B5652%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E8%87%BA%E5%B8%82%E7%94%B0%E5%BE%91%E5%A0%B4/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%8D%B7%E9%81%8B%E6%9D%BE%E5%B1%B1%E7%AB%99(4%E8%99%9F%E5%87%BA%E5%8F%A3)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%A1%94%E6%82%A0%E5%85%AB%E5%BE%B7%E8%B7%AF%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%8D%B7%E9%81%8B%E6%9D%BE%E5%B1%B1%E7%AB%99(2%E8%99%9F%E5%87%BA%E5%8F%A3)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E4%B8%AD%E5%B4%99%E9%AB%98%E4%B8%AD%E5%81%9C%E8%BB%8A%E5%A0%B4/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%9D%BE%E5%B1%B1%E5%9C%8B%E5%B0%8F(%E6%9D%B1%E5%8C%97%E5%81%B4)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%8D%97%E4%BA%AC%E5%85%89%E5%BE%A9%E8%B7%AF%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E9%A5%92%E6%B2%B3%E7%96%8F%E6%95%A3%E9%96%80(%E5%9F%BA%E5%9B%9B%E8%99%9F%E7%96%8F%E6%95%A3%E9%96%80)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%8D%97%E4%BA%AC%E6%9D%B1%E8%88%88%E8%B7%AF%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%8D%B7%E9%81%8B%E5%B0%8F%E5%B7%A8%E8%9B%8B%E7%AB%99(3%E8%99%9F%E5%87%BA%E5%8F%A3)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%8D%97%E4%BA%AC%E6%9D%B1%E8%B7%AF%E4%B8%89%E6%AE%B5338%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%8D%B7%E9%81%8B%E5%8D%97%E4%BA%AC%E5%BE%A9%E8%88%88%E7%AB%99(5%E8%99%9F%E5%87%BA%E5%8F%A3)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%AF%B6%E6%B8%85%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%95%A6%E5%8C%96%E5%8D%97%E4%BA%AC%E8%B7%AF%E5%8F%A3(%E6%9D%B1%E5%8C%97%E5%81%B4)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%8D%B7%E9%81%8B%E5%8D%97%E4%BA%AC%E5%BE%A9%E8%88%88%E7%AB%99(7%E8%99%9F%E5%87%BA%E5%8F%A3)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%9D%BE%E5%B1%B1%E6%96%B0%E5%9F%8E/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%95%A6%E5%8C%96%E9%95%B7%E6%98%A5%E8%B7%AF%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E9%95%B7%E5%A3%BD%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%81%A5%E5%BA%B7%E6%96%B0%E5%9F%8E/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%95%A6%E5%8C%96%E5%8C%97%E8%B7%AF155%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%81%A5%E5%BA%B7%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E9%95%B7%E6%98%A5%E6%85%B6%E5%9F%8E%E8%A1%97%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E9%BE%8D%E5%9F%8E%E5%B8%82%E5%A0%B4/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%9D%BE%E5%9F%BA%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E9%B5%AC%E7%A8%8B%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%B9%B3%E5%AE%89%E6%96%B0%E5%9F%8E/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E8%A5%BF%E6%9D%BE%E9%AB%98%E4%B8%AD(%E5%81%A5%E5%BA%B7%E8%B7%AF325%E5%B7%B7)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E7%94%9F%E6%9D%B1%E8%B7%AF%E4%B8%89%E6%AE%B5140%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%95%A6%E5%8C%96%E5%8C%97%E6%85%B6%E5%9F%8E%E8%A1%97%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E4%BB%8B%E5%A3%BD%E5%9C%8B%E4%B8%AD/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%96%B0%E6%9D%B1%E5%BB%B6%E5%A3%BD%E8%A1%97%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E7%94%9F%E6%95%A6%E5%8C%96%E8%B7%AF%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E7%94%9F%E6%9D%B1%E8%B7%AF%E5%9B%9B%E6%AE%B597%E5%B7%B7/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E7%94%9F%E6%B4%BB%E5%8B%95%E4%B8%AD%E5%BF%83/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E7%94%9F%E6%9D%B1%E8%B7%AF%E4%BA%94%E6%AE%B5177%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%96%B0%E6%9D%B1%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E6%9C%89%E4%B8%80%E8%99%9F%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%95%A6%E5%8C%96%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%96%B0%E6%9D%B1%E8%A1%9751%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E6%AC%8A%E6%95%A6%E5%8C%96%E8%B7%AF%E5%8F%A3(%E8%A5%BF%E5%8C%97%E5%81%B4)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E6%AC%8A%E9%81%8B%E5%8B%95%E5%85%AC%E5%9C%92(%E5%8C%97%E5%81%B4)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E6%AC%8A%E9%81%8B%E5%8B%95%E5%85%AC%E5%9C%92/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%B0%91%E6%AC%8A%E6%9D%B1%E8%B7%AF%E4%B8%89%E6%AE%B5175%E5%B7%B7%E5%8F%A3/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E4%B8%89%E6%B0%91%E5%9C%8B%E5%B0%8F(%E6%92%AB%E9%81%A0%E8%A1%97)/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E5%A1%94%E6%82%A0%E7%96%8F%E6%95%A3%E9%96%80/YouBike%E5%BE%AE%E7%AC%91%E5%96%AE%E8%BB%8A%202.0:%20%E6%92%AB%E9%81%A0%E8%A1%97403%E5%B7%B7';

export const DEFAULT_START_LINK = '板橋區和平路14巷5號';

/**
 * Clean up a station name for UI display
 */
export function cleanStationName(name: string): string {
  let clean = name.trim();

  // Decode URI encoding if present
  try {
    clean = decodeURIComponent(clean);
  } catch {
    // ignore
  }

  // Remove common YouBike prefix for cleaner UI cards
  clean = clean.replace(/^YouBike微笑單車\s*2\.0:\s*/i, '');
  clean = clean.replace(/^YouBike微笑單車\s*1\.0:\s*/i, '');
  return clean.trim();
}

/**
 * Parse Google Maps URL or raw text list into station array
 */
export function parseStationsFromInput(input: string): Station[] {
  if (!input || !input.trim()) return [];

  let rawTokens: string[] = [];

  const trimmed = input.trim();

  // Check if it's a Google Maps URL containing /dir/
  if (trimmed.includes('/dir/')) {
    const dirPart = trimmed.split('/dir/')[1];
    if (dirPart) {
      // Split by slash and remove query parameters/hash
      const segments = dirPart.split('?')[0].split('#')[0].split('/');
      rawTokens = segments.filter((s) => s && s.trim().length > 0 && s !== 'data=');
    }
  }

  // If not a URL or couldn't parse URL segments, split by lines or commas
  if (rawTokens.length === 0) {
    rawTokens = trimmed
      .split(/\r?\n|,|;/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  // Map to Station objects with coordinates
  const stations: Station[] = rawTokens.map((rawName, idx) => {
    let decoded = rawName;
    try {
      decoded = decodeURIComponent(rawName);
    } catch {
      // keep rawName
    }

    const cleanName = cleanStationName(decoded);
    const coords = getStationCoords(cleanName);

    return {
      id: `station-${idx}-${Date.now()}`,
      name: decoded,
      cleanName,
      lat: coords.lat,
      lng: coords.lng,
      isExact: coords.isExact,
      originalIndex: idx,
    };
  });

  return stations;
}

/**
 * Build a Google Maps Direction link from a starting location, a list of stations, and an optional end location
 */
export function buildGoogleMapsUrl(
  startLocation: string,
  stations: Station[],
  endLocation?: string
): string {
  if (stations.length === 0 && !endLocation) return 'https://www.google.com/maps';

  const parts: string[] = [];

  if (startLocation && startLocation.trim()) {
    parts.push(encodeURIComponent(startLocation.trim()));
  }

  stations.forEach((s) => {
    parts.push(encodeURIComponent(s.name));
  });

  if (endLocation && endLocation.trim()) {
    parts.push(encodeURIComponent(endLocation.trim()));
  }

  return `https://www.google.com/maps/dir/${parts.join('/')}`;
}

/**
 * Generate GPX file content for GPS apps / Garmin / Google My Maps
 */
export function generateGpx(group: RouteGroup): string {
  const waypoints = group.stations.map((s, idx) => `
  <wpt lat="${s.lat || 25.05}" lon="${s.lng || 121.55}">
    <name>${idx + 1}. ${s.cleanName}</name>
    <desc>Stop ${idx + 1} of Group ${group.groupIndex}: ${s.name}</desc>
  </wpt>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Google Maps Route Optimizer" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${group.title}</name>
    <desc>Start: ${group.startLocation}</desc>
  </metadata>
  ${waypoints}
</gpx>`;
}

/**
 * Generate KML file content for Google Earth / Google My Maps
 */
export function generateKml(group: RouteGroup): string {
  const placemarks = group.stations.map((s, idx) => `
    <Placemark>
      <name>${idx + 1}. ${s.cleanName}</name>
      <description>Stop ${idx + 1} in Group ${group.groupIndex}</description>
      <Point>
        <coordinates>${s.lng || 121.55},${s.lat || 25.05},0</coordinates>
      </Point>
    </Placemark>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${group.title}</name>
    <description>Start: ${group.startLocation}</description>
    ${placemarks}
  </Document>
</kml>`;
}

/**
 * Calculate total Haversine distance for a route group
 */
export function calculateGroupDistance(startLocation: string, stations: Station[]): number {
  if (stations.length === 0) return 0;

  const startCoords = getStationCoords(startLocation);
  let totalKm = 0;

  let prevLat = startCoords.lat;
  let prevLng = startCoords.lng;

  for (const s of stations) {
    if (s.lat && s.lng) {
      totalKm += haversineKm(prevLat, prevLng, s.lat, s.lng);
      prevLat = s.lat;
      prevLng = s.lng;
    }
  }

  return Math.round(totalKm * 10) / 10;
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
