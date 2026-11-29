import { Body, Controller, Post } from '@nestjs/common';

import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleDetailDto } from './dto/role-detail.dto';
import { RoleDeleteDto } from './dto/role-delete.dto';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post('list')
  findAll() {
    return this.rolesService.findAll();
  }

  @Post('detail')
  findOne(@Body() dto: RoleDetailDto) {
    return this.rolesService.findOne(dto);
  }

  @Post('create')
  create(@Body() dto: CreateRoleDto) {
    return this.rolesService.create(dto);
  }

  @Post('update')
  update(@Body() dto: UpdateRoleDto) {
    return this.rolesService.update(dto);
  }

  @Post('delete')
  remove(@Body() dto: RoleDeleteDto) {
    return this.rolesService.remove(dto);
  }
}
