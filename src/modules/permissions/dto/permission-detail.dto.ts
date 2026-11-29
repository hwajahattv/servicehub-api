import { IsUUID } from 'class-validator';

export class PermissionDetailDto {
  @IsUUID()
  id!: string;
}
