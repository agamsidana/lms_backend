import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { AdminUsersModule } from './admin-users/admin-users.module';
import { AdminUserEntity } from './admin-users/entity/admin-user.entity';
import { AdminSeedService } from './admin-users/admin-seed.service';
import { CampaignsModule } from './campaigns/campaigns.module';
import { CouponsModule } from './coupons/coupons.module';
import { ServiceController } from './service/service.controller';
import { CampaignEntity } from './campaigns/entity/campaign.entity';
import { DiscountCouponEntity } from './coupons/entity/discount-coupon.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
    type:'mysql',
    database:'Loyality_mng_sys',
    host:'localhost',
    username:'root',
    password:'agam@1234',
    entities:[AdminUserEntity,CampaignEntity,DiscountCouponEntity],
    synchronize:false,
  }), AuthModule, AdminUsersModule, CampaignsModule, CouponsModule,],
  controllers: [ServiceController],
  providers: [],
})
export class AppModule implements OnModuleInit {
  constructor(private adminSeedService:AdminSeedService ){}

 async onModuleInit() {
    await this.adminSeedService.seedSuperAdmin();
  }
}
