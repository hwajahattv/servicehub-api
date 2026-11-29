import { IsUUID } from 'class-validator';

export class ListUserRolesDto {
  @IsUUID()
  userId: string;
}
