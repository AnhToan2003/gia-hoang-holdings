import type { Construction as DomainConstruction, ConstructionType, ConstructionStatus } from "@/src/shared/types/domain/Construction";
import type { PaginatedResponse } from "@/src/shared/types";
import type { Construction as PrismaConstruction } from "@prisma/client";
import { ConstructionRepository } from "@/src/backend/repositories/construction.repository";

function toRecord(row: PrismaConstruction): DomainConstruction {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    type: row.type.toLowerCase() as ConstructionType,
    location: {
      address: row.address,
      city: row.city,
      district: row.district,
      lat: row.lat,
      lng: row.lng,
    },
    images: row.images,
    pricing: {
      currency: row.currency as "VND" | "USD",
      negotiable: row.negotiable,
      ...(row.estimatedCost != null && { estimatedCost: row.estimatedCost }),
      ...(row.pricePerSqm != null && { pricePerSqm: row.pricePerSqm }),
    },
    status: row.status.toLowerCase() as ConstructionStatus,
    ...(row.area != null && { area: row.area }),
    ...(row.duration != null && { duration: row.duration }),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function getAllConstructions(page = 1, pageSize = 10): Promise<PaginatedResponse<DomainConstruction>> {
  const { data, total } = await ConstructionRepository.findAll({ page, pageSize });
  return { data: data.map(toRecord), total, page, pageSize, status: 200 };
}

export async function getConstructionById(id: string): Promise<DomainConstruction | undefined> {
  const row = await ConstructionRepository.findById(id);
  return row ? toRecord(row) : undefined;
}

export async function getConstructionsByStatus(status: ConstructionStatus): Promise<DomainConstruction[]> {
  const rows = await ConstructionRepository.search({});
  return rows.filter((r) => r.status.toLowerCase() === status).map(toRecord);
}
