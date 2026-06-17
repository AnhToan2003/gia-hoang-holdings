import type { Land } from "@/src/shared/types/domain/Land";
import type { Service } from "@/src/shared/types/domain/Service";
import type { Construction } from "@/src/shared/types/domain/Construction";
import type { SearchFilters, SearchResult } from "./search.types";
import { getAllLands } from "@/src/backend/services/land.service";
import { getAllServices } from "@/src/backend/services/service.service";
import { getAllConstructions } from "@/src/backend/services/construction.service";

function matchesKeyword(fields: string[], keyword: string): boolean {
  const kw = keyword.toLowerCase();
  return fields.some((f) => f.toLowerCase().includes(kw));
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function withinRadius(
  itemLat: number,
  itemLng: number,
  filters: SearchFilters
): boolean {
  if (filters.lat === undefined || filters.lng === undefined || filters.radiusKm === undefined)
    return true;
  return haversineKm(filters.lat, filters.lng, itemLat, itemLng) <= filters.radiusKm;
}

export async function searchLands(filters: SearchFilters): Promise<SearchResult<Land>> {
  let items = (await getAllLands(1, 1000)).data;

  if (filters.keyword)
    items = items.filter((l) =>
      matchesKeyword([l.title, l.description], filters.keyword!)
    );
  if (filters.city)     items = items.filter((l) => l.location.city === filters.city);
  if (filters.district) items = items.filter((l) => l.location.district === filters.district);
  if (filters.priceMin !== undefined)
    items = items.filter((l) => l.pricing.monthlyRent >= filters.priceMin!);
  if (filters.priceMax !== undefined)
    items = items.filter((l) => l.pricing.monthlyRent <= filters.priceMax!);

  items = items.filter((l) => withinRadius(l.location.lat, l.location.lng, filters));

  return { items, total: items.length, filters };
}

export async function searchServices(filters: SearchFilters): Promise<SearchResult<Service>> {
  let items = (await getAllServices(1, 1000)).data;

  if (filters.keyword)
    items = items.filter((s) =>
      matchesKeyword([s.title, s.description], filters.keyword!)
    );
  if (filters.city)     items = items.filter((s) => s.location.city === filters.city);
  if (filters.district) items = items.filter((s) => s.location.district === filters.district);
  if (filters.priceMin !== undefined)
    items = items.filter((s) => s.pricing.startingFrom >= filters.priceMin!);
  if (filters.priceMax !== undefined)
    items = items.filter((s) => s.pricing.startingFrom <= filters.priceMax!);

  items = items.filter((s) => withinRadius(s.location.lat, s.location.lng, filters));

  return { items, total: items.length, filters };
}

export async function searchConstructions(filters: SearchFilters): Promise<SearchResult<Construction>> {
  let items = (await getAllConstructions(1, 1000)).data;

  if (filters.keyword)
    items = items.filter((c) =>
      matchesKeyword([c.title, c.description], filters.keyword!)
    );
  if (filters.city)     items = items.filter((c) => c.location.city === filters.city);
  if (filters.district) items = items.filter((c) => c.location.district === filters.district);
  if (filters.priceMin !== undefined)
    items = items.filter((c) => (c.pricing.estimatedCost ?? 0) >= filters.priceMin!);
  if (filters.priceMax !== undefined)
    items = items.filter((c) => (c.pricing.estimatedCost ?? Infinity) <= filters.priceMax!);

  items = items.filter((c) => withinRadius(c.location.lat, c.location.lng, filters));

  return { items, total: items.length, filters };
}
