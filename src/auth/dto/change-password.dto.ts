import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'ChangePasswordRequest' })
export class ChangePasswordDto {
  @ApiProperty({ example: 'abc@123' })
  @IsString({ message: 'oldPassword must be in string format' })
  oldPassword: string;

  @ApiProperty({ example: 'abc@1234' })
  @IsString({ message: 'newPassword must be in string format' })
  newPassword: string;
}
