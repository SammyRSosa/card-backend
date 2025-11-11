import { IsString, IsEnum, IsArray, ArrayMinSize, IsInt } from 'class-validator';

export class CreateTrustGroupDto {
  @IsString()
  name: string;

  @IsEnum(['friendly', 'relationship'])
  type: 'friendly' | 'relationship';

  @IsArray()
  @ArrayMinSize(2)
  @IsInt({ each: true })
  userIds: number[];
}
