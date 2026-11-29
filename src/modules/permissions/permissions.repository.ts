import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class PermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.PermissionCreateInput) {
    return this.prisma.permission.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.permission.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: [
        {
          resource: 'asc',
        },
        {
          action: 'asc',
        },
      ],
      include: {
        _count: {
          select: {
            rolePermissions: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.permission.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        rolePermissions: {
          where: {
            deletedAt: null,
          },
          include: {
            role: true,
          },
        },
        _count: {
          select: {
            rolePermissions: true,
          },
        },
      },
    });
  }

  async findByName(name: string) {
    return this.prisma.permission.findFirst({
      where: {
        name,
        deletedAt: null,
      },
    });
  }

  async update(id: string, data: Prisma.PermissionUpdateInput) {
    return this.prisma.permission.update({
      where: {
        id,
      },
      data,
    });
  }

  async softDelete(id: string) {
    return this.prisma.permission.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
