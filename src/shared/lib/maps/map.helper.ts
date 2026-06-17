import type { MapCoordinates, MapConfig, MapMarker } from "./map.types";

export const DEFAULT_CENTER: MapCoordinates = { lat: 10.7769, lng: 106.7009 };
export const DEFAULT_ZOOM = 13;

export function buildGoogleMapsUrl(coords: MapCoordinates, label?: string): string {
  const query = label
    ? encodeURIComponent(label)
    : `${coords.lat},${coords.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function buildStaticMapUrl(
  coords: MapCoordinates,
  zoom = 15,
  size = "600x400"
): string {
  // Requires NEXT_PUBLIC_GOOGLE_MAPS_API_KEY — integrated in Phase 6
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "API_KEY_PLACEHOLDER";
  return `https://maps.googleapis.com/maps/api/staticmap?center=${coords.lat},${coords.lng}&zoom=${zoom}&size=${size}&key=${apiKey}`;
}

export function buildMapConfig(markers: MapMarker[]): MapConfig {
  return {
    center: markers.length > 0 ? markers[0].coordinates : DEFAULT_CENTER,
    zoom: DEFAULT_ZOOM,
    markers,
  };
}

export function coordsToString(coords: MapCoordinates): string {
  return `${coords.lat},${coords.lng}`;
}
