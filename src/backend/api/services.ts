import type { NextRequest } from "next/server";
import { getAllServices, getServiceById } from "@/src/backend/services/service.service";
import { apiOk, ApiErrors } from "./response";

export async function handleGetServices(request: NextRequest) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? "1");
  const pageSize = Number(url.searchParams.get("pageSize") ?? "10");
  const result = await getAllServices(page, pageSize);
  return apiOk(result.data, "Services retrieved", { page: result.page, pageSize: result.pageSize, total: result.total });
}

export async function handleGetServiceById(id: string) {
  const service = await getServiceById(id);
  if (!service) return ApiErrors.notFound("Service");
  return apiOk(service, "Service retrieved");
}
