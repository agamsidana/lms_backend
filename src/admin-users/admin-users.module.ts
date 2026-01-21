import { Module } from '@nestjs/common';
import { AdminUsersController } from './admin-users.controller';
import { AdminUsersService } from './admin-users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminUserEntity } from './entity/admin-user.entity';
import { AdminSeedService } from './admin-seed.service';
import { MailModule } from 'src/mail/mail.module';

@Module({
  imports: [TypeOrmModule.forFeature([AdminUserEntity]), MailModule],
  controllers: [AdminUsersController],
  providers: [AdminUsersService, AdminSeedService],
  exports: [AdminUsersService, AdminSeedService],
})
export class AdminUsersModule {}
