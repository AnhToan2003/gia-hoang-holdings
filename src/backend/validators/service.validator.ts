import { z } from "zod";

export const createServiceSchema = z.object({
  title:        z.string().min(3).max(200),
  description:  z.string().min(10).max(2000),
  category:     z.enum(["CAFE", "RESTAURANT", "SHOP", "SPORTS"]),
  address:      z.string().min(5),
  city:         z.string().min(2),
  district:     z.string().min(2),
  lat:          z.number().min(-90).max(90),
  lng:          z.number().min(-180).max(180),
  startingFrom: z.number().positive(),
  currency:     z.enum(["VND", "USD"]).default("VND"),
  unit:         z.enum(["month", "year", "project"]).default("project"),
  status:       z.enum(["ACTIVE", "INACTIVE", "COMING_SOON"]).default("ACTIVE"),
  features:     z.array(z.string()).default([]),
  images:       z.array(z.string()).default([]),
  providerId:   z.string().cuid(),
});

export const updateServiceSchema = createServiceSchema.partial().omit({ providerId: true });

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
