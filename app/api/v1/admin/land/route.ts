import type { NextRequest } from "next/server";
import { handleAdminListLands, handleAdminCreateLand } from "@/src/backend/admin/admin.api";

export async function GET(request: NextRequest) {
  return handleAdminListLands(request);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return handleAdminCreateLand(request, body);
}
