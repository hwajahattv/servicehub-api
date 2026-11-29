import { Module } from '@nestjs/common';

import { RolePermissionsController } from './role-permissions.controller';
import { RolePermissionsService } from './role-permissions.service';
import { RolePermissionsRepository } from './role-permissions.repository';

@Module({
  controllers: [RolePermissionsController],
  providers: [RolePermissionsService, RolePermissionsRepository],
  exports: [RolePermissionsService, RolePermissionsRepository],
})
export class RolePermissionsModule {}
