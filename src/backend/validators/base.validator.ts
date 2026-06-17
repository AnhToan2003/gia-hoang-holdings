// requires: npm install zod
import { z } from "zod";
import { NextResponse } from "next/server";

export function validate<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; response: NextResponse } {
  const result = schema.safeParse(data);
  if (!result.success) {
    const message = result.error.errors
      .map((e) => `${e.path.join(".")}: ${e.message}`)
      .join(", ");
    return {
      success: false,
      response: NextResponse.json(
        { success: false, data: null, message,
          error: { code: "VALIDATION_ERROR", message } },
        { status: 400 }
      ),
    };
  }
  return { success: true, data: result.data };
}

export const paginationSchema = z.object({
  page:     z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});

export type PaginationInput = z.infer<typeof paginationSchema>;
