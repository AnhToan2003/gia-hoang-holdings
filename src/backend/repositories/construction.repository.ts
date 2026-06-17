import { prisma } from "@/src/shared/database";
import type { Prisma } from "@prisma/client";

export type ConstructionWhere = Prisma.ConstructionWhereInput;

export const ConstructionRepository = {
  async findAll(params: { page?: number; pageSize?: number; where?: ConstructionWhere } = {}) {
    const { page = 1, pageSize = 10, where = { isDeleted: false } } = params;
    const skip = (page - 1) * pageSize;
    const [data, total] = await prisma.$transaction([
      prisma.construction.findMany({ where, skip, take: pageSize, orderBy: { createdAt: "desc" } }),
      prisma.construction.count({ where }),
    ]);
    return { data, total, page, pageSize };
  },

  async findById(id: string) {
    return prisma.construction.findFirst({ where: { id, isDeleted: false } });
  },

  async create(data: Prisma.ConstructionCreateInput) {
    return prisma.construction.create({ data });
  },

  async update(id: string, data: Prisma.ConstructionUpdateInput) {
    return prisma.construction.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
  },

  async softDelete(id: string) {
    return prisma.construction.update({ where: { id }, data: { isDeleted: true } });
  },

  async search(filters: { keyword?: string; city?: string; district?: string; priceMin?: number; priceMax?: number }) {
    const where: ConstructionWhere = { isDeleted: false };

    if (filters.keyword) {
      where.OR = [
        { title:       { contains: filters.keyword, mode: "insensitive" } },
        { description: { contains: filters.keyword, mode: "insensitive" } },
      ];
    }
    if (filters.city)     where.city     = { equals: filters.city,     mode: "insensitive" };
    if (filters.district) where.district = { equals: filters.district, mode: "insensitive" };
    if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
      where.estimatedCost = {
        ...(filters.priceMin !== undefined && { gte: filters.priceMin }),
        ...(filters.priceMax !== undefined && { lte: filters.priceMax }),
      };
    }

    return prisma.construction.findMany({ where, orderBy: { createdAt: "desc" } });
  },
};
