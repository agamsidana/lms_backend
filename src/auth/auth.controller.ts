import { Body, Controller, Post, Put, Req, UseGuards } from '@nestjs/common';
import { LoginAdminDto } from 'src/admin-users/dto/login-admin.dto';
import { AuthService } from './auth.service';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { ChangePasswordDto } from './dto/change-password.dto';
import { AuthGaurd } from './gaurd/auth.gaurd';
import { ForgotPasswordDto } from './dto/forgot-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @ApiBody({ type: LoginAdminDto })
  @ApiOperation({ summary: 'Admin Login' })
  @Post('/login')
  async login(@Body() loginAdminDto: LoginAdminDto) {
    const adminUser = await this.authService.validateAdmin(
      loginAdminDto.email,
      loginAdminDto.password,
    );
    return adminUser;
  }

  @ApiBody({ type: ChangePasswordDto })
  @ApiOperation({ summary: 'Change Admin Password' })
  @Put('/change-password')
  @UseGuards(AuthGaurd)
  async changePassword(
    @Body() changePasswordDto: ChangePasswordDto,
    @Req() request: any,
  ) {
    return await this.authService.changePassword(
      changePasswordDto.oldPassword,
      changePasswordDto.newPassword,
      request.user.sub,
    );
  }

  @ApiBody({ type: ForgotPasswordDto })
  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return await this.authService.forgotPassword(forgotPasswordDto.email);
  }
}
