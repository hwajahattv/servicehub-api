import { Module } from '@nestjs/common';

import { PermissionGuard } from './guards/permission.guard';
import { AuthorizationRepository } from './repositories/authorization.repository';

@Module({
  providers: [PermissionGuard, AuthorizationRepository],
  exports: [PermissionGuard, AuthorizationRepository],
})
export class AuthorizationModule {}
