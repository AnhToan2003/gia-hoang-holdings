import { prisma } from "@/src/shared/database";
import type { Prisma } from "@prisma/client";
import { cacheDelete } from "@/src/backend/search/search.cache";

// Invalidate search caches when admin mutates data
async function bust(prefix: string) {
  await cacheDelete(`${prefix}:*`).catch(() => {});
}

export const AdminRepository = {
  land: {
    async create(data: Prisma.LandCreateInput) {
      const result = await prisma.land.create({ data });
      await bust("search:land");
      return result;
    },
    async update(id: string, data: Prisma.LandUpdateInput) {
      const result = await prisma.land.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
      await bust("search:land");
      return result;
    },
    async softDelete(id: string) {
      const result = await prisma.land.update({ where: { id }, data: { isDeleted: true } });
      await bust("search:land");
      return result;
    },
    async findAll(page = 1, pageSize = 20) {
      const skip = (page - 1) * pageSize;
      const [data, total] = await prisma.$transaction([
        prisma.land.findMany({ where: { isDeleted: false }, skip, take: pageSize, orderBy: { createdAt: "desc" } }),
        prisma.land.count({ where: { isDeleted: false } }),
      ]);
      return { data, total, page, pageSize };
    },
  },

  service: {
    async create(data: Prisma.ServiceCreateInput) {
      const result = await prisma.service.create({ data });
      await bust("search:service");
      return result;
    },
    async update(id: string, data: Prisma.ServiceUpdateInput) {
      const result = await prisma.service.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
      await bust("search:service");
      return result;
    },
    async softDelete(id: string) {
      const result = await prisma.service.update({ where: { id }, data: { isDeleted: true } });
      await bust("search:service");
      return result;
    },
  },

  construction: {
    async create(data: Prisma.ConstructionCreateInput) {
      const result = await prisma.construction.create({ data });
      await bust("search:construction");
      return result;
    },
    async update(id: string, data: Prisma.ConstructionUpdateInput) {
      const result = await prisma.construction.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
      await bust("search:construction");
      return result;
    },
    async softDelete(id: string) {
      const result = await prisma.construction.update({ where: { id }, data: { isDeleted: true } });
      await bust("search:construction");
      return result;
    },
  },
};
