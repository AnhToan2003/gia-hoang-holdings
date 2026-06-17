export interface SearchFilters {
  keyword?:   string;
  city?:      string;
  district?:  string;
  category?:  "land" | "service" | "construction";
  priceMin?:  number;
  priceMax?:  number;
  lat?:       number;
  lng?:       number;
  radiusKm?:  number;
}

export interface SearchResult<T> {
  items:   T[];
  total:   number;
  filters: SearchFilters;
}

export interface UnifiedSearchResult {
  lands:         import("@/src/shared/types/domain/Land").Land[];
  services:      import("@/src/shared/types/domain/Service").Service[];
  constructions: import("@/src/shared/types/domain/Construction").Construction[];
  total:         number;
}
