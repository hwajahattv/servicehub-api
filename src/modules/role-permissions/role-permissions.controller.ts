import { Body, Controller, Post } from '@nestjs/common';

import { RolePermissionsService } from './role-permissions.service';
import { AssignPermissionDto } from './dto/assign-permission.dto';
import { RemovePermissionDto } from './dto/remove-permission.dto';
import { ListRolePermissionsDto } from './dto/list-role-permissions.dto';

@Controller('role-permissions')
export class RolePermissionsController {
  constructor(
    private readonly rolePermissionsService: RolePermissionsService,
  ) {}

  @Post('assign')
  assign(@Body() dto: AssignPermissionDto) {
    return this.rolePermissionsService.assign(dto);
  }

  @Post('remove')
  remove(@Body() dto: RemovePermissionDto) {
    return this.rolePermissionsService.remove(dto);
  }

  @Post('list')
  list(@Body() dto: ListRolePermissionsDto) {
    return this.rolePermissionsService.list(dto);
  }
}
