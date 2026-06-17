import { prisma } from "@/src/shared/database";
import type { Prisma } from "@prisma/client";

export const UserRepository = {
  async findByEmail(email: string) {
    return prisma.user.findFirst({ where: { email, isDeleted: false } });
  },

  async findById(id: string) {
    return prisma.user.findFirst({ where: { id, isDeleted: false } });
  },

  async create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data });
  },

  async updateRole(id: string, role: Prisma.EnumRoleFilter["equals"]) {
    return prisma.user.update({ where: { id }, data: { role } });
  },

  async softDelete(id: string) {
    return prisma.user.update({ where: { id }, data: { isDeleted: true } });
  },
};
