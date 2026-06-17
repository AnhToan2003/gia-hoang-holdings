import type { NextRequest } from "next/server";
import { handleGetLands } from "@/src/backend/api/land";

export async function GET(request: NextRequest) {
  return handleGetLands(request);
}
