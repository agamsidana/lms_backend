import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { AdminUsersModule } from './admin-users/admin-users.module';
import { AdminUserEntity } from './admin-users/entity/admin-user.entity';
import { AdminSeedService } from './admin-users/admin-seed.service';
import { CampaignsModule } from './campaigns/campaigns.module';
import { CouponsModule } from './coupons/coupons.module';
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
import { SegmentModule } from './segment/segment.module';
import { SegmentEntity } from './segment/entity/segment.entity';
import { UserSegmentEntity } from './segment/entity/user-segment.entity';
import { ProductSegmentEntity } from './segment/entity/product-segment.entity';
import { DiscountCriteriaEntity } from './segment/entity/discount-criteria.entity';
import { EngagementCriteriaEntity } from './segment/entity/engagement-criteria.entity';
import { MemberCriteriaEntity } from './segment/entity/member-criteria.entity';
import { PriceBasedCriteriaEntity } from './segment/entity/price-based-criteria.entity';
import { ProductInteractionCriteriaEntity } from './segment/entity/product-interaction-criteria.entity';
import { PurchaseFrequencyCriteriaEntity } from './segment/entity/purchase-frequency-criteria.entity';
import { StockLevelCriteriaEntity } from './segment/entity/stock-level-criteria.entity';
import { TransactionCriteriaEntity } from './segment/entity/transaction-criteria.entity';
import { MailModule } from './mail/mail.module';
import { ConfigModule } from '@nestjs/config';
import { PromotionModule } from './promotion/promotion.module';
import { PromotionEntity } from './promotion/entity/promotion.entity';
import { CategoryDiscountEntity } from './coupons/entity/order/category-discount.entity';
import { BrandDiscountEntity } from './coupons/entity/order/brand-discount.entity';
import { ProductDiscountEntity } from './coupons/entity/order/product-discount.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      database: process.env.DB_NAME,
      host: process.env.DB_HOST,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      entities: [
        AdminUserEntity,
        CampaignEntity,
        DiscountCouponEntity,
        OrderRuleEntity,
        WholeCartEntity,
        CartTotalCustomEntity,
        BulkPurchaseEntity,
        ShippingRuleEntity,
        RedemptionRulesEntity,
        NotificationEntity,
        SegmentEntity,
        UserSegmentEntity,
        ProductSegmentEntity,
        DiscountCriteriaEntity,
        EngagementCriteriaEntity,
        MemberCriteriaEntity,
        PriceBasedCriteriaEntity,
        ProductInteractionCriteriaEntity,
        PurchaseFrequencyCriteriaEntity,
        StockLevelCriteriaEntity,
        TransactionCriteriaEntity,
        PromotionEntity,
        CategoryDiscountEntity,
        BrandDiscountEntity,
        ProductDiscountEntity
      ],
      synchronize: false,
    }),
    AuthModule,
    AdminUsersModule,
    CampaignsModule,
    CouponsModule,
    RedemptionModule,
    NotificationModule,
    SegmentModule,
    MailModule,
    PromotionModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule implements OnModuleInit {
  constructor(private adminSeedService: AdminSeedService) {}

  async onModuleInit() {
    await this.adminSeedService.seedSuperAdmin();
  }
}
