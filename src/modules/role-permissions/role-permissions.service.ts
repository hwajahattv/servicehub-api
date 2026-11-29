import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { RolePermissionsRepository } from './role-permissions.repository';
import { AssignPermissionDto } from './dto/assign-permission.dto';
import { RemovePermissionDto } from './dto/remove-permission.dto';
import { ListRolePermissionsDto } from './dto/list-role-permissions.dto';

@Injectable()
export class RolePermissionsService {
  constructor(
    private readonly rolePermissionsRepository: RolePermissionsRepository,
  ) {}

  private ensureRoleCanBeModified(role: { name: string; isSystem: boolean }) {
    if (role.isSystem && role.name === 'Super Administrator') {
      throw new ConflictException(
        'Permissions assigned to Super Administrator are managed by the seed process',
      );
    }
  }

  async assign(dto: AssignPermissionDto) {
    const role = await this.rolePermissionsRepository.findRole(dto.roleId);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (!role.isActive) {
      throw new ConflictException(
        'Cannot assign permissions to an inactive role',
      );
    }

    this.ensureRoleCanBeModified(role);

    const permission = await this.rolePermissionsRepository.findPermission(
      dto.permissionId,
    );

    if (!permission) {
      throw new NotFoundException('Permission not found');
    }

    const existingAssignment =
      await this.rolePermissionsRepository.findAssignment(
        dto.roleId,
        dto.permissionId,
      );

    if (existingAssignment) {
      if (!existingAssignment.deletedAt) {
        throw new ConflictException(
          'Permission is already assigned to this role',
        );
      }

      return this.rolePermissionsRepository.restoreAssignment(
        existingAssignment.id,
      );
    }

    try {
      return await this.rolePermissionsRepository.createAssignment({
        role: {
          connect: {
            id: dto.roleId,
          },
        },
        permission: {
          connect: {
            id: dto.permissionId,
          },
        },
      });
    } catch (error) {
      // Protect against concurrent requests attempting
      // to create the same assignment.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Permission is already assigned to this role',
        );
      }

      throw error;
    }
  }

  async remove(dto: RemovePermissionDto) {
    const role = await this.rolePermissionsRepository.findRole(dto.roleId);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    this.ensureRoleCanBeModified(role);

    const assignment = await this.rolePermissionsRepository.findAssignment(
      dto.roleId,
      dto.permissionId,
    );

    if (!assignment || assignment.deletedAt) {
      throw new NotFoundException('Permission assignment not found');
    }

    return this.rolePermissionsRepository.softDeleteAssignment(assignment.id);
  }

  async list(dto: ListRolePermissionsDto) {
    const role = await this.rolePermissionsRepository.findRole(dto.roleId);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return this.rolePermissionsRepository.listRolePermissions(dto.roleId);
  }
}
