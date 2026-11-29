import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AuthorizationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findUserPermissions(userId: string): Promise<string[]> {
    const now = new Date();

    const userRoles = await this.prisma.userRole.findMany({
      where: {
        userId,
        deletedAt: null,

        OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],

        role: {
          isActive: true,
          deletedAt: null,
        },
      },
      select: {
        role: {
          select: {
            rolePermissions: {
              where: {
                deletedAt: null,
                permission: {
                  deletedAt: null,
                },
              },
              select: {
                permission: {
                  select: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const permissions = userRoles.flatMap((userRole) =>
      userRole.role.rolePermissions.map(
        (rolePermission) => rolePermission.permission.name,
      ),
    );

    return [...new Set(permissions)];
  }
}
