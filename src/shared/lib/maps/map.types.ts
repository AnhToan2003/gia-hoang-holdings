export interface MapCoordinates {
  lat: number;
  lng: number;
}

export interface MapMarker {
  id: string;
  coordinates: MapCoordinates;
  title: string;
  description?: string;
  category?: string;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface MapConfig {
  center: MapCoordinates;
  zoom: number;
  markers?: MapMarker[];
}
