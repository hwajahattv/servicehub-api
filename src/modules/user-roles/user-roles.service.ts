import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { UserRolesRepository } from './user-roles.repository';
import { AssignRoleDto } from './dto/assign-role.dto';
import { RemoveRoleDto } from './dto/remove-role.dto';
import { ListUserRolesDto } from './dto/list-user-roles.dto';

@Injectable()
export class UserRolesService {
  constructor(private readonly userRolesRepository: UserRolesRepository) {}

  async assign(dto: AssignRoleDto) {
    const user = await this.userRolesRepository.findUser(dto.userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const role = await this.userRolesRepository.findRole(dto.roleId);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (!role.isActive) {
      throw new ConflictException('Cannot assign an inactive role');
    }

    const existingAssignment = await this.userRolesRepository.findAssignment(
      dto.userId,
      dto.roleId,
    );

    if (existingAssignment) {
      if (!existingAssignment.deletedAt) {
        throw new ConflictException('Role is already assigned to this user');
      }

      return this.userRolesRepository.restoreAssignment(existingAssignment.id);
    }

    return this.userRolesRepository.createAssignment({
      user: {
        connect: {
          id: dto.userId,
        },
      },
      role: {
        connect: {
          id: dto.roleId,
        },
      },
    });
  }

  async remove(dto: RemoveRoleDto) {
    const assignment = await this.userRolesRepository.findAssignment(
      dto.userId,
      dto.roleId,
    );

    if (!assignment || assignment.deletedAt) {
      throw new NotFoundException('Role assignment not found');
    }

    return this.userRolesRepository.softDeleteAssignment(assignment.id);
  }

  async list(dto: ListUserRolesDto) {
    const user = await this.userRolesRepository.findUser(dto.userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.userRolesRepository.listUserRoles(dto.userId);
  }
}
