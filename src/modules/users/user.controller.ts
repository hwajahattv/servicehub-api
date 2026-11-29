import { Controller, Post, UseGuards } from '@nestjs/common';

import { RequirePermissions } from '../../common/decorators/require-permissions.decorator';
import { PermissionGuard } from '../../common/guards/permission.guard';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard'; // Adjust the import path as necessary

// Import your existing JWT guard here.

@Controller('users')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class UsersController {
  //   @RequirePermissions('users.read')
  //   @Post('list')
  //   listUsers() {
  //     return this.UsersService.list();
  //   }

  @RequirePermissions('users.read', 'reports.read')
  @Post('test')
  testPermissions() {
    return { message: 'Access granted' };
  }
}
