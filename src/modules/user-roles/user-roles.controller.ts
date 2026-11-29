import { Body, Controller, Post } from '@nestjs/common';

import { UserRolesService } from './user-roles.service';
import { AssignRoleDto } from './dto/assign-role.dto';
import { RemoveRoleDto } from './dto/remove-role.dto';
import { ListUserRolesDto } from './dto/list-user-roles.dto';

@Controller('user-roles')
export class UserRolesController {
  constructor(private readonly userRolesService: UserRolesService) {}

  @Post('assign')
  assign(@Body() dto: AssignRoleDto) {
    return this.userRolesService.assign(dto);
  }

  @Post('remove')
  remove(@Body() dto: RemoveRoleDto) {
    return this.userRolesService.remove(dto);
  }

  @Post('list')
  list(@Body() dto: ListUserRolesDto) {
    return this.userRolesService.list(dto);
  }
}
