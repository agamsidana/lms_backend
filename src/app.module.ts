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
import { OrderRuleEntity } from './coupons/entity/order/order-rule.entity';
import { WholeCartEntity } from './coupons/entity/order/whole-cart.entity';
import { CartTotalCustomEntity } from './coupons/entity/order/cart-total-custom.entity';
import { BulkPurchaseEntity } from './coupons/entity/order/bulk-purchase.entity';
import { ShippingRuleEntity } from './coupons/entity/shipping/shipping-rule.entity';
import { RedemptionModule } from './redemption/redemption.module';
import { RedemptionRulesEntity } from './redemption/entity/redemption-rules.entity';
import { NotificationModule } from './notification/notification.module';
import { NotificationEntity } from './notification/entity/notification.entity';
import { LoyaltyModule } from './loyalty/loyalty.module';
import { LoyalityEntity } from './loyalty/entity/loyalty.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
    type:'mysql',
    database:'Loyality_mng_sys',
    host:'localhost',
    username:'root',
    password:'agam@1234',
    entities:[AdminUserEntity,CampaignEntity,DiscountCouponEntity,OrderRuleEntity,WholeCartEntity,CartTotalCustomEntity,BulkPurchaseEntity,ShippingRuleEntity,RedemptionRulesEntity,NotificationEntity,LoyalityEntity],
    synchronize:false,
  }), AuthModule, AdminUsersModule, CampaignsModule, CouponsModule, RedemptionModule, NotificationModule, LoyaltyModule,],
  controllers: [ServiceController],
  providers: [],
})
export class AppModule implements OnModuleInit {
  constructor(private adminSeedService:AdminSeedService ){}

 async onModuleInit() {
    await this.adminSeedService.seedSuperAdmin();
  }
}
