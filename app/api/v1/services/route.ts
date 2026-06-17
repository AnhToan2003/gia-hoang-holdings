import type { NextRequest } from "next/server";
import { handleGetServices } from "@/src/backend/api/services";

export async function GET(request: NextRequest) {
  return handleGetServices(request);
}
