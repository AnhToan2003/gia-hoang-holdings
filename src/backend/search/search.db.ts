import { LandRepository } from "@/src/backend/repositories/land.repository";
import { ServiceRepository } from "@/src/backend/repositories/service.repository";
import { ConstructionRepository } from "@/src/backend/repositories/construction.repository";
import { cacheGet, cacheSet, buildKey, TTL } from "./search.cache";
import type { SearchFilters, SearchResult } from "./search.types";

// Geo bounding-box helper (approximation — use PostGIS for production-grade geo search)
function geoBounds(lat: number, lng: number, radiusKm: number) {
  const latDelta = radiusKm / 111;
  const lngDelta = radiusKm / (111 * Math.cos((lat * Math.PI) / 180));
  return {
    latMin: lat - latDelta, latMax: lat + latDelta,
    lngMin: lng - lngDelta, lngMax: lng + lngDelta,
  };
}

export async function dbSearchLands(filters: SearchFilters): Promise<SearchResult<unknown>> {
  const cacheKey = buildKey("search:land", filters as Record<string, unknown>);
  const cached = await cacheGet<SearchResult<unknown>>(cacheKey);
  if (cached) return cached;

  const geo = filters.lat !== undefined && filters.lng !== undefined && filters.radiusKm !== undefined
    ? geoBounds(filters.lat, filters.lng, filters.radiusKm)
    : {};

  const items = await LandRepository.search({
    keyword:  filters.keyword,
    city:     filters.city,
    district: filters.district,
    priceMin: filters.priceMin,
    priceMax: filters.priceMax,
    ...geo,
  });

  const result: SearchResult<unknown> = { items, total: items.length, filters };
  await cacheSet(cacheKey, result, TTL.search);
  return result;
}

export async function dbSearchServices(filters: SearchFilters): Promise<SearchResult<unknown>> {
  const cacheKey = buildKey("search:service", filters as Record<string, unknown>);
  const cached = await cacheGet<SearchResult<unknown>>(cacheKey);
  if (cached) return cached;

  const items = await ServiceRepository.search({
    keyword:  filters.keyword,
    city:     filters.city,
    district: filters.district,
    priceMin: filters.priceMin,
    priceMax: filters.priceMax,
  });

  const result: SearchResult<unknown> = { items, total: items.length, filters };
  await cacheSet(cacheKey, result, TTL.search);
  return result;
}

export async function dbSearchConstructions(filters: SearchFilters): Promise<SearchResult<unknown>> {
  const cacheKey = buildKey("search:construction", filters as Record<string, unknown>);
  const cached = await cacheGet<SearchResult<unknown>>(cacheKey);
  if (cached) return cached;

  const items = await ConstructionRepository.search({
    keyword:  filters.keyword,
    city:     filters.city,
    district: filters.district,
    priceMin: filters.priceMin,
    priceMax: filters.priceMax,
  });

  const result: SearchResult<unknown> = { items, total: items.length, filters };
  await cacheSet(cacheKey, result, TTL.search);
  return result;
}
