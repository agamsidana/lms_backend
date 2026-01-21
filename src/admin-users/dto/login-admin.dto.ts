import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

@ApiSchema({ name: 'LoginAdminRequest' })
export class LoginAdminDto {
  @ApiProperty({ example: 'abc@gmail.com' })
  @IsEmail({}, { message: 'incorrect email format' })
  @IsNotEmpty({ message: 'email should not be empty' })
  email: string;

  @ApiProperty({ example: 'strongpassword@123' })
  @IsString({ message: 'password must be a string' })
  @IsNotEmpty({ message: 'password should not be empty' })
  password: string;
}
