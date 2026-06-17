// requires: npx prisma generate
import { prisma } from "@/src/shared/database";
import type { Prisma } from "@prisma/client";

export type LandWhere = Prisma.LandWhereInput;

export const LandRepository = {
  async findAll(params: { page?: number; pageSize?: number; where?: LandWhere } = {}) {
    const { page = 1, pageSize = 10, where = { isDeleted: false } } = params;
    const skip = (page - 1) * pageSize;
    const [data, total] = await prisma.$transaction([
      prisma.land.findMany({ where, skip, take: pageSize, orderBy: { createdAt: "desc" } }),
      prisma.land.count({ where }),
    ]);
    return { data, total, page, pageSize };
  },

  async findById(id: string) {
    return prisma.land.findFirst({ where: { id, isDeleted: false } });
  },

  async create(data: Prisma.LandCreateInput) {
    return prisma.land.create({ data });
  },

  async update(id: string, data: Prisma.LandUpdateInput) {
    return prisma.land.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
  },

  async softDelete(id: string) {
    return prisma.land.update({ where: { id }, data: { isDeleted: true } });
  },

  async search(filters: {
    keyword?: string;
    city?: string;
    district?: string;
    priceMin?: number;
    priceMax?: number;
    latMin?: number;
    latMax?: number;
    lngMin?: number;
    lngMax?: number;
  }) {
    const where: LandWhere = { isDeleted: false };

    if (filters.keyword) {
      where.OR = [
        { title:       { contains: filters.keyword, mode: "insensitive" } },
        { description: { contains: filters.keyword, mode: "insensitive" } },
      ];
    }
    if (filters.city)     where.city     = { equals: filters.city,     mode: "insensitive" };
    if (filters.district) where.district = { equals: filters.district, mode: "insensitive" };

    if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
      where.monthlyRent = {
        ...(filters.priceMin !== undefined && { gte: filters.priceMin }),
        ...(filters.priceMax !== undefined && { lte: filters.priceMax }),
      };
    }
    if (filters.latMin !== undefined) where.lat = { gte: filters.latMin, lte: filters.latMax };
    if (filters.lngMin !== undefined) where.lng = { gte: filters.lngMin, lte: filters.lngMax };

    return prisma.land.findMany({ where, orderBy: { createdAt: "desc" } });
  },
};
