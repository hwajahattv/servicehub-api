import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PermissionsRepository } from './permissions.repository';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { PermissionDetailDto } from './dto/permission-detail.dto';
import { PermissionDeleteDto } from './dto/permission-delete.dto';

@Injectable()
export class PermissionsService {
  constructor(private readonly permissionsRepository: PermissionsRepository) {}

  async create(dto: CreatePermissionDto) {
    const existingPermission = await this.permissionsRepository.findByName(
      dto.name,
    );

    if (existingPermission) {
      throw new ConflictException('Permission already exists');
    }

    return this.permissionsRepository.create({
      resource: dto.resource,
      action: dto.action,
      name: dto.name,
      description: dto.description,
      isSystem: false,
    });
  }

  async findAll() {
    return this.permissionsRepository.findAll();
  }

  async findOne(dto: PermissionDetailDto) {
    const permission = await this.permissionsRepository.findById(dto.id);

    if (!permission) {
      throw new NotFoundException('Permission not found');
    }

    return permission;
  }

  async update(dto: UpdatePermissionDto) {
    const permission = await this.permissionsRepository.findById(dto.id);

    if (!permission) {
      throw new NotFoundException('Permission not found');
    }

    if (permission.isSystem) {
      throw new ConflictException('System permissions cannot be modified');
    }

    if (dto.name && dto.name !== permission.name) {
      const existingPermission = await this.permissionsRepository.findByName(
        dto.name,
      );

      if (existingPermission) {
        throw new ConflictException('Permission already exists');
      }
    }

    return this.permissionsRepository.update(dto.id, {
      ...(dto.resource !== undefined && {
        resource: dto.resource,
      }),

      ...(dto.action !== undefined && {
        action: dto.action,
      }),

      ...(dto.name !== undefined && {
        name: dto.name,
      }),

      ...(dto.description !== undefined && {
        description: dto.description,
      }),
    });
  }

  async remove(dto: PermissionDeleteDto) {
    const permission = await this.permissionsRepository.findById(dto.id);

    if (!permission) {
      throw new NotFoundException('Permission not found');
    }

    if (permission.isSystem) {
      throw new ConflictException('System permissions cannot be deleted');
    }

    return this.permissionsRepository.softDelete(dto.id);
  }
}
