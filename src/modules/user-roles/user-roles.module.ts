import { Module } from '@nestjs/common';

import { UserRolesController } from './user-roles.controller';
import { UserRolesService } from './user-roles.service';
import { UserRolesRepository } from './user-roles.repository';

@Module({
  controllers: [UserRolesController],
  providers: [UserRolesService, UserRolesRepository],
  exports: [UserRolesService, UserRolesRepository],
})
export class UserRolesModule {}
