import { IsUUID } from 'class-validator';

export class RoleDeleteDto {
  @IsUUID()
  id!: string;
}
