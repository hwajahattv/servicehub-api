import { Module } from '@nestjs/common';

import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';
import { UsersController } from './user.controller';
import { AuthorizationModule } from '../../common/authorization.module';
import { PermissionGuard } from '../../common/guards/permission.guard';

@Module({
  imports: [AuthorizationModule],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository, PermissionGuard],
  exports: [UsersRepository],
})
export class UsersModule {}
