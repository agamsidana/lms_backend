import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AdminUsersModule } from 'src/admin-users/admin-users.module';
import { JwtModule } from '@nestjs/jwt';
import { MailModule } from 'src/mail/mail.module';

@Module({
  imports:[AdminUsersModule,JwtModule.register({global:true,secret:'agam@123',signOptions:{expiresIn:'30min'}})],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
