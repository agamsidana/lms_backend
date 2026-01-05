import { Module } from '@nestjs/common';
import { AdminUsersController } from './admin-users.controller';
import { AdminUsersService } from './admin-users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminUserEntity } from './entity/admin-user.entity';
import { AdminSeedService } from './admin-seed.service';

@Module({
  imports:[TypeOrmModule.forFeature([AdminUserEntity])],
  controllers: [AdminUsersController],
  providers: [AdminUsersService,AdminSeedService],
  exports:[AdminUsersService,AdminSeedService]
})
export class AdminUsersModule {}

