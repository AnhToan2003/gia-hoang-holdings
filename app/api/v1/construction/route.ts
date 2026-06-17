import type { NextRequest } from "next/server";
import { handleGetConstructions } from "@/src/backend/api/construction";

export async function GET(request: NextRequest) {
  return handleGetConstructions(request);
}
