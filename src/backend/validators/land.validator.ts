import { z } from "zod";

const purposeValues = ["RESTAURANT", "CAFE", "SHOP", "SPORTS", "OFFICE", "OTHER"] as const;
const statusValues  = ["AVAILABLE", "LEASED", "RESERVED"] as const;

export const createLandSchema = z.object({
  title:         z.string().min(3).max(200),
  description:   z.string().min(10).max(2000),
  address:       z.string().min(5),
  city:          z.string().min(2),
  district:      z.string().min(2),
  lat:           z.number().min(-90).max(90),
  lng:           z.number().min(-180).max(180),
  area:          z.number().positive(),
  monthlyRent:   z.number().positive(),
  currency:      z.enum(["VND", "USD"]).default("VND"),
  negotiable:    z.boolean().default(false),
  depositMonths: z.number().int().positive().optional(),
  status:        z.enum(statusValues).default("AVAILABLE"),
  purpose:       z.array(z.enum(purposeValues)).min(1),
  images:        z.array(z.string()).default([]),
  ownerId:       z.string().cuid(),
});

export const updateLandSchema = createLandSchema.partial().omit({ ownerId: true });

export const landSearchSchema = z.object({
  keyword:  z.string().max(200).optional(),
  city:     z.string().optional(),
  district: z.string().optional(),
  priceMin: z.coerce.number().positive().optional(),
  priceMax: z.coerce.number().positive().optional(),
  lat:      z.coerce.number().min(-90).max(90).optional(),
  lng:      z.coerce.number().min(-180).max(180).optional(),
  radiusKm: z.coerce.number().positive().max(500).optional(),
  page:     z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateLandInput  = z.infer<typeof createLandSchema>;
export type UpdateLandInput  = z.infer<typeof updateLandSchema>;
export type LandSearchInput  = z.infer<typeof landSearchSchema>;
