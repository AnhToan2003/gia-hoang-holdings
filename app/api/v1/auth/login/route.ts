import type { NextRequest } from "next/server";
import { AuthService } from "@/src/backend/auth/auth.service";
import { validate } from "@/src/backend/validators/base.validator";
import { loginSchema } from "@/src/backend/validators/auth.validator";
import { apiOk, ApiErrors } from "@/src/backend/api/response";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body) return ApiErrors.badRequest("Invalid JSON body");

  const v = validate(loginSchema, body);
  if (!v.success) return v.response;

  const session = await AuthService.login(v.data.email, v.data.password);
  if (!session) return ApiErrors.unauthorized();

  return apiOk(session, "Login successful");
}
