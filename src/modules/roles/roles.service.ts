import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { RolesRepository } from './roles.repository';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleDetailDto } from './dto/role-detail.dto';
import { RoleDeleteDto } from './dto/role-delete.dto';

@Injectable()
export class RolesService {
  constructor(private readonly rolesRepository: RolesRepository) {}

  async create(dto: CreateRoleDto) {
    const existingRole = await this.rolesRepository.findByName(dto.name);

    if (existingRole) {
      throw new ConflictException('Role already exists');
    }

    return this.rolesRepository.create({
      name: dto.name,
      description: dto.description,
      isSystem: false,
      isActive: dto.isActive ?? true,
    });
  }

  async findAll() {
    return this.rolesRepository.findAll();
  }

  async findOne(dto: RoleDetailDto) {
    const role = await this.rolesRepository.findById(dto.id);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  async update(dto: UpdateRoleDto) {
    const role = await this.rolesRepository.findById(dto.id);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (role.isSystem) {
      throw new ConflictException('System roles cannot be modified');
    }

    if (dto.name && dto.name !== role.name) {
      const existingRole = await this.rolesRepository.findByName(dto.name);

      if (existingRole) {
        throw new ConflictException('Role already exists');
      }
    }

    return this.rolesRepository.update(dto.id, {
      ...(dto.name !== undefined && {
        name: dto.name,
      }),
      ...(dto.description !== undefined && {
        description: dto.description,
      }),
      ...(dto.isActive !== undefined && {
        isActive: dto.isActive,
      }),
    });
  }

  async remove(dto: RoleDeleteDto) {
    const role = await this.rolesRepository.findById(dto.id);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (role.isSystem) {
      throw new ConflictException('System roles cannot be deleted');
    }

    return this.rolesRepository.softDelete(dto.id);
  }
}
