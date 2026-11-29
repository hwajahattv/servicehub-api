import { IsUUID } from 'class-validator';

export class ListRolePermissionsDto {
  @IsUUID()
  roleId: string;
}
