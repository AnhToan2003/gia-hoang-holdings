import type { Service as DomainService, ServiceCategory, ServiceStatus } from "@/src/shared/types/domain/Service";
import type { PaginatedResponse } from "@/src/shared/types";
import type { Service as PrismaService } from "@prisma/client";
import { ServiceRepository } from "@/src/backend/repositories/service.repository";

function toRecord(row: PrismaService): DomainService {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category.toLowerCase() as ServiceCategory,
    location: {
      address: row.address,
      city: row.city,
      district: row.district,
      lat: row.lat,
      lng: row.lng,
    },
    images: row.images,
    pricing: {
      startingFrom: row.startingFrom,
      currency: row.currency as "VND" | "USD",
      unit: row.unit as "month" | "year" | "project",
    },
    status: row.status.toLowerCase() as ServiceStatus,
    features: row.features,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function getAllServices(page = 1, pageSize = 10): Promise<PaginatedResponse<DomainService>> {
  const { data, total } = await ServiceRepository.findAll({ page, pageSize });
  return { data: data.map(toRecord), total, page, pageSize, status: 200 };
}

export async function getServiceById(id: string): Promise<DomainService | undefined> {
  const row = await ServiceRepository.findById(id);
  return row ? toRecord(row) : undefined;
}

export async function getServicesByCategory(category: ServiceCategory): Promise<DomainService[]> {
  const rows = await ServiceRepository.search({});
  return rows.filter((r) => r.category.toLowerCase() === category).map(toRecord);
}

export async function getActiveServices(): Promise<DomainService[]> {
  const { data } = await ServiceRepository.findAll({ where: { isDeleted: false, status: "ACTIVE" } });
  return data.map(toRecord);
}
