import type { NextRequest } from "next/server";
import { getAllLands, getLandById } from "@/src/backend/services/land.service";
import { apiOk, ApiErrors } from "./response";

export async function handleGetLands(request: NextRequest) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? "1");
  const pageSize = Number(url.searchParams.get("pageSize") ?? "10");
  const result = await getAllLands(page, pageSize);
  return apiOk(result.data, "Lands retrieved", { page: result.page, pageSize: result.pageSize, total: result.total });
}

export async function handleGetLandById(id: string) {
  const land = await getLandById(id);
  if (!land) return ApiErrors.notFound("Land");
  return apiOk(land, "Land retrieved");
}
