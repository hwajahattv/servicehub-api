import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class UserRolesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findUser(userId: string) {
    return this.prisma.user.findFirst({
      where: {
        id: userId,
        deletedAt: null,
      },
    });
  }

  async findRole(roleId: string) {
    return this.prisma.role.findFirst({
      where: {
        id: roleId,
        deletedAt: null,
      },
    });
  }

  async findAssignment(userId: string, roleId: string) {
    return this.prisma.userRole.findUnique({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
    });
  }

  async createAssignment(data: Prisma.UserRoleCreateInput) {
    return this.prisma.userRole.create({
      data,
      include: {
        role: true,
      },
    });
  }

  async restoreAssignment(id: string) {
    return this.prisma.userRole.update({
      where: {
        id,
      },
      data: {
        deletedAt: null,
        assignedAt: new Date(),
      },
      include: {
        role: true,
      },
    });
  }

  async listUserRoles(userId: string) {
    return this.prisma.userRole.findMany({
      where: {
        userId,
        deletedAt: null,
        role: {
          deletedAt: null,
        },
      },
      orderBy: {
        assignedAt: 'desc',
      },
      include: {
        role: {
          include: {
            _count: {
              select: {
                rolePermissions: true,
              },
            },
          },
        },
      },
    });
  }

  async softDeleteAssignment(id: string) {
    return this.prisma.userRole.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
