import type { NextRequest } from "next/server";
import { handleAdminUpdateLand, handleAdminDeleteLand } from "@/src/backend/admin/admin.api";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  return handleAdminUpdateLand(request, id, body);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return handleAdminDeleteLand(request, id);
}
