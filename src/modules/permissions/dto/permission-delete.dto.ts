import { IsUUID } from 'class-validator';

export class PermissionDeleteDto {
  @IsUUID()
  id!: string;
}
