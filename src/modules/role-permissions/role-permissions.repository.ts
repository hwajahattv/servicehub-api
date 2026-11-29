import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class RolePermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findRole(roleId: string) {
    return this.prisma.role.findFirst({
      where: {
        id: roleId,
        deletedAt: null,
      },
    });
  }

  async findPermission(permissionId: string) {
    return this.prisma.permission.findFirst({
      where: {
        id: permissionId,
        deletedAt: null,
      },
    });
  }

  async findAssignment(roleId: string, permissionId: string) {
    return this.prisma.rolePermission.findUnique({
      where: {
        roleId_permissionId: {
          roleId,
          permissionId,
        },
      },
      include: {
        role: true,
        permission: true,
      },
    });
  }

  async createAssignment(data: Prisma.RolePermissionCreateInput) {
    return this.prisma.rolePermission.create({
      data,
      include: {
        role: true,
        permission: true,
      },
    });
  }

  async restoreAssignment(id: string) {
    return this.prisma.rolePermission.update({
      where: {
        id,
      },
      data: {
        deletedAt: null,
        assignedAt: new Date(),
      },
      include: {
        role: true,
        permission: true,
      },
    });
  }

  async listRolePermissions(roleId: string) {
    return this.prisma.rolePermission.findMany({
      where: {
        roleId,
        deletedAt: null,
        permission: {
          deletedAt: null,
        },
      },
      orderBy: {
        assignedAt: 'desc',
      },
      include: {
        permission: true,
      },
    });
  }

  async softDeleteAssignment(id: string) {
    return this.prisma.rolePermission.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
