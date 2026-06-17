import type { Land as DomainLand } from "@/src/shared/types/domain/Land";
import type { Land as PrismaLand } from "@prisma/client";
import { Role } from "@/src/backend/auth/auth.types";
import { hasPermission } from "@/src/backend/auth/rbac";
import { AdminRepository } from "./admin.repository";

function assertRole(role: Role, resource: "admin" | "land", action: string) {
  const ok = hasPermission(role, resource as "admin", action as "access");
  if (!ok) throw Object.assign(new Error("Insufficient permissions"), { code: "FORBIDDEN" });
}

function toDomain(row: PrismaLand): DomainLand {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    location: {
      address: row.address,
      city: row.city,
      district: row.district,
      lat: row.lat,
      lng: row.lng,
    },
    images: row.images,
    pricing: {
      monthlyRent: row.monthlyRent,
      currency: row.currency as "VND" | "USD",
      negotiable: row.negotiable,
      ...(row.depositMonths != null && { depositMonths: row.depositMonths }),
    },
    status: row.status.toLowerCase() as DomainLand["status"],
    purpose: (row.purpose as string[]).map((p) => p.toLowerCase()) as DomainLand["purpose"],
    area: row.area,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

type CreateLandBody = {
  title: string;
  description: string;
  address: string;
  city: string;
  district: string;
  lat?: number;
  lng?: number;
  area: number;
  monthlyRent: number;
  currency?: string;
  negotiable?: boolean;
  depositMonths?: number;
  status?: string;
  purpose?: string[];
  images?: string[];
};

export const AdminService = {
  async listLands(role: Role): Promise<DomainLand[]> {
    assertRole(role, "admin", "access");
    const { data } = await AdminRepository.land.findAll(1, 100);
    return data.map(toDomain);
  },

  async createLand(role: Role, body: CreateLandBody): Promise<DomainLand> {
    assertRole(role, "land", "create");
    const row = await AdminRepository.land.create({
      title:         body.title,
      description:   body.description,
      address:       body.address,
      city:          body.city,
      district:      body.district,
      lat:           body.lat ?? 0,
      lng:           body.lng ?? 0,
      area:          body.area,
      monthlyRent:   body.monthlyRent,
      currency:      body.currency ?? "VND",
      negotiable:    body.negotiable ?? false,
      ...(body.depositMonths != null && { depositMonths: body.depositMonths }),
      status:        (body.status?.toUpperCase() ?? "AVAILABLE") as never,
      purpose:       (body.purpose ?? []).map((p) => p.toUpperCase()) as never,
      images:        body.images ?? [],
    });
    return toDomain(row);
  },

  async updateLand(role: Role, id: string, patch: Partial<CreateLandBody>): Promise<DomainLand> {
    assertRole(role, "land", "update");
    const updateData: Record<string, unknown> = {};
    if (patch.title)       updateData.title       = patch.title;
    if (patch.description) updateData.description = patch.description;
    if (patch.address)     updateData.address     = patch.address;
    if (patch.city)        updateData.city        = patch.city;
    if (patch.district)    updateData.district    = patch.district;
    if (patch.lat != null) updateData.lat         = patch.lat;
    if (patch.lng != null) updateData.lng         = patch.lng;
    if (patch.area != null)        updateData.area        = patch.area;
    if (patch.monthlyRent != null) updateData.monthlyRent = patch.monthlyRent;
    if (patch.currency)    updateData.currency    = patch.currency;
    if (patch.negotiable != null)  updateData.negotiable  = patch.negotiable;
    if (patch.status)      updateData.status      = patch.status.toUpperCase();
    if (patch.purpose)     updateData.purpose     = patch.purpose.map((p) => p.toUpperCase());
    if (patch.images)      updateData.images      = patch.images;
    const row = await AdminRepository.land.update(id, updateData as never);
    return toDomain(row);
  },

  async deleteLand(role: Role, id: string): Promise<void> {
    assertRole(role, "land", "delete");
    await AdminRepository.land.softDelete(id);
  },
};
