import type { NextRequest } from "next/server";
import { getAllConstructions, getConstructionById } from "@/src/backend/services/construction.service";
import { apiOk, ApiErrors } from "./response";

export async function handleGetConstructions(request: NextRequest) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? "1");
  const pageSize = Number(url.searchParams.get("pageSize") ?? "10");
  const result = await getAllConstructions(page, pageSize);
  return apiOk(result.data, "Projects retrieved", { page: result.page, pageSize: result.pageSize, total: result.total });
}

export async function handleGetConstructionById(id: string) {
  const construction = await getConstructionById(id);
  if (!construction) return ApiErrors.notFound("Construction");
  return apiOk(construction, "Project retrieved");
}
