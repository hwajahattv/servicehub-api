import { IsUUID } from 'class-validator';

export class RoleDetailDto {
  @IsUUID()
  id!: string;
}
