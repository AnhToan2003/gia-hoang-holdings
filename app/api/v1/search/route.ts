import type { NextRequest } from "next/server";
import { handleSearch } from "@/src/backend/search/search.api";

export function GET(request: NextRequest) {
  return handleSearch(request);
}
