import type { NextRequest } from "next/server";
import { AuthService } from "@/src/backend/auth/auth.service";
import { validate } from "@/src/backend/validators/base.validator";
import { refreshSchema } from "@/src/backend/validators/auth.validator";
import { apiOk, ApiErrors } from "@/src/backend/api/response";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body) return ApiErrors.badRequest("Invalid JSON body");

  const v = validate(refreshSchema, body);
  if (!v.success) return v.response;

  const tokens = await AuthService.refresh(v.data.refreshToken);
  if (!tokens) return ApiErrors.unauthorized();

  return apiOk(tokens, "Token refreshed");
}
