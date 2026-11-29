import { Body, Controller, Post } from '@nestjs/common';

import { PermissionsService } from './permissions.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { PermissionDetailDto } from './dto/permission-detail.dto';
import { PermissionDeleteDto } from './dto/permission-delete.dto';

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Post('list')
  findAll() {
    return this.permissionsService.findAll();
  }

  @Post('detail')
  findOne(@Body() dto: PermissionDetailDto) {
    return this.permissionsService.findOne(dto);
  }

  @Post('create')
  create(@Body() dto: CreatePermissionDto) {
    return this.permissionsService.create(dto);
  }

  @Post('update')
  update(@Body() dto: UpdatePermissionDto) {
    return this.permissionsService.update(dto);
  }

  @Post('delete')
  remove(@Body() dto: PermissionDeleteDto) {
    return this.permissionsService.remove(dto);
  }
}
