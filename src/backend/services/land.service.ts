import type { Land as DomainLand, LandStatus, LandPurpose } from "@/src/shared/types/domain/Land";
import type { PaginatedResponse } from "@/src/shared/types";
import type { Land as PrismaLand } from "@prisma/client";
import { LandRepository } from "@/src/backend/repositories/land.repository";

function toRecord(row: PrismaLand): DomainLand {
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
    status: row.status.toLowerCase() as LandStatus,
    purpose: (row.purpose as string[]).map((p) => p.toLowerCase()) as LandPurpose[],
    area: row.area,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function getAllLands(page = 1, pageSize = 10): Promise<PaginatedResponse<DomainLand>> {
  const { data, total } = await LandRepository.findAll({ page, pageSize });
  return { data: data.map(toRecord), total, page, pageSize, status: 200 };
}

export async function getLandById(id: string): Promise<DomainLand | undefined> {
  const row = await LandRepository.findById(id);
  return row ? toRecord(row) : undefined;
}

export async function getLandsByPurpose(purpose: LandPurpose): Promise<DomainLand[]> {
  const rows = await LandRepository.search({});
  return rows.filter((r) => (r.purpose as string[]).some((p) => p.toLowerCase() === purpose)).map(toRecord);
}

export async function getAvailableLands(): Promise<DomainLand[]> {
  const { data } = await LandRepository.findAll({ where: { isDeleted: false, status: "AVAILABLE" } });
  return data.map(toRecord);
}
