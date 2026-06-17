import { NextResponse } from "next/server";
import type { ApiMeta } from "@/src/shared/types/api";

export function apiOk<T>(data: T, message = "Success", meta?: ApiMeta, status = 200) {
  return NextResponse.json(
    { success: true, data, message, ...(meta && { meta }) },
    { status }
  );
}

export function apiError(code: string, message: string, httpStatus: number) {
  return NextResponse.json(
    { success: false, data: null, message, error: { code, message } },
    { status: httpStatus }
  );
}

export const ApiErrors = {
  notFound:     (resource = "Resource") => apiError("NOT_FOUND",       `${resource} not found`,     404),
  unauthorized: ()                       => apiError("UNAUTHORIZED",    "Authentication required",    401),
  forbidden:    ()                       => apiError("FORBIDDEN",       "Insufficient permissions",   403),
  badRequest:   (msg: string)            => apiError("BAD_REQUEST",     msg,                          400),
  internal:     ()                       => apiError("INTERNAL_ERROR",  "Internal server error",      500),
} as const;
