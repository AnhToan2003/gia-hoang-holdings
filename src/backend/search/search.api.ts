import type { NextRequest } from "next/server";
import { searchLands, searchServices, searchConstructions } from "./search.engine";
import type { SearchFilters } from "./search.types";
import { apiOk } from "@/src/backend/api/response";

function parseFilters(url: URL): SearchFilters {
  const get = (key: string) => url.searchParams.get(key) ?? undefined;
  const getNum = (key: string) =>
    url.searchParams.has(key) ? Number(url.searchParams.get(key)) : undefined;

  return {
    keyword:  get("keyword"),
    city:     get("city"),
    district: get("district"),
    category: get("category") as SearchFilters["category"],
    priceMin: getNum("priceMin"),
    priceMax: getNum("priceMax"),
    lat:      getNum("lat"),
    lng:      getNum("lng"),
    radiusKm: getNum("radiusKm"),
  };
}

export async function handleSearch(request: NextRequest) {
  const filters = parseFilters(new URL(request.url));

  if (filters.category === "land") {
    const r = await searchLands(filters);
    return apiOk(r.items, "Search complete", { total: r.total });
  }
  if (filters.category === "service") {
    const r = await searchServices(filters);
    return apiOk(r.items, "Search complete", { total: r.total });
  }
  if (filters.category === "construction") {
    const r = await searchConstructions(filters);
    return apiOk(r.items, "Search complete", { total: r.total });
  }

  const [lands, services, constructions] = await Promise.all([
    searchLands(filters),
    searchServices(filters),
    searchConstructions(filters),
  ]);
  const total = lands.total + services.total + constructions.total;

  return apiOk(
    { lands: lands.items, services: services.items, constructions: constructions.items },
    "Search complete",
    { total }
  );
}
