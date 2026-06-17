import { z } from "zod";

export const createConstructionSchema = z.object({
  title:          z.string().min(3).max(200),
  description:    z.string().min(10).max(2000),
  type:           z.enum(["NEW_BUILD", "RENOVATION", "FIT_OUT", "INTERIOR"]),
  address:        z.string().min(5),
  city:           z.string().min(2),
  district:       z.string().min(2),
  lat:            z.number().min(-90).max(90),
  lng:            z.number().min(-180).max(180),
  area:           z.number().positive().optional(),
  estimatedCost:  z.number().positive().optional(),
  currency:       z.enum(["VND", "USD"]).default("VND"),
  pricePerSqm:    z.number().positive().optional(),
  negotiable:     z.boolean().default(false),
  duration:       z.string().max(100).optional(),
  status:         z.enum(["PLANNING", "IN_PROGRESS", "COMPLETED", "ON_HOLD"]).default("PLANNING"),
  images:         z.array(z.string()).default([]),
  projectOwnerId: z.string().cuid(),
});

export const updateConstructionSchema = createConstructionSchema.partial().omit({ projectOwnerId: true });

export type CreateConstructionInput = z.infer<typeof createConstructionSchema>;
export type UpdateConstructionInput = z.infer<typeof updateConstructionSchema>;
