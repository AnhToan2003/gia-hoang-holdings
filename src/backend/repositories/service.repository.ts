import { prisma } from "@/src/shared/database";
import type { Prisma } from "@prisma/client";

export type ServiceWhere = Prisma.ServiceWhereInput;

export const ServiceRepository = {
  async findAll(params: { page?: number; pageSize?: number; where?: ServiceWhere } = {}) {
    const { page = 1, pageSize = 10, where = { isDeleted: false } } = params;
    const skip = (page - 1) * pageSize;
    const [data, total] = await prisma.$transaction([
      prisma.service.findMany({ where, skip, take: pageSize, orderBy: { createdAt: "desc" } }),
      prisma.service.count({ where }),
    ]);
    return { data, total, page, pageSize };
  },

  async findById(id: string) {
    return prisma.service.findFirst({ where: { id, isDeleted: false } });
  },

  async create(data: Prisma.ServiceCreateInput) {
    return prisma.service.create({ data });
  },

  async update(id: string, data: Prisma.ServiceUpdateInput) {
    return prisma.service.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
  },

  async softDelete(id: string) {
    return prisma.service.update({ where: { id }, data: { isDeleted: true } });
  },

  async search(filters: { keyword?: string; city?: string; district?: string; priceMin?: number; priceMax?: number }) {
    const where: ServiceWhere = { isDeleted: false };

    if (filters.keyword) {
      where.OR = [
        { title:       { contains: filters.keyword, mode: "insensitive" } },
        { description: { contains: filters.keyword, mode: "insensitive" } },
      ];
    }
    if (filters.city)     where.city     = { equals: filters.city,     mode: "insensitive" };
    if (filters.district) where.district = { equals: filters.district, mode: "insensitive" };
    if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
      where.startingFrom = {
        ...(filters.priceMin !== undefined && { gte: filters.priceMin }),
        ...(filters.priceMax !== undefined && { lte: filters.priceMax }),
      };
    }

    return prisma.service.findMany({ where, orderBy: { createdAt: "desc" } });
  },
};
