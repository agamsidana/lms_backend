import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminUserEntity } from '../admin-users/entity/admin-user.entity';
import { CampaignEntity } from '../campaigns/entity/campaign.entity';
import { DiscountCouponEntity } from '../coupons/entity/discount-coupon.entity';
import { OrderRuleEntity } from '../coupons/entity/order/order-rule.entity';
import { WholeCartEntity } from '../coupons/entity/order/whole-cart.entity';
import { CartTotalCustomEntity } from '../coupons/entity/order/cart-total-custom.entity';
import { BulkPurchaseEntity } from '../coupons/entity/order/bulk-purchase.entity';
import { ShippingRuleEntity } from '../coupons/entity/shipping/shipping-rule.entity';
import { RedemptionRulesEntity } from '../redemption/entity/redemption-rules.entity';
import { NotificationEntity } from '../notification/entity/notification.entity';
import { SegmentEntity } from '../segment/entity/segment.entity';
import { UserSegmentEntity } from '../segment/entity/user-segment.entity';
import { ProductSegmentEntity } from '../segment/entity/product-segment.entity';
import { DiscountCriteriaEntity } from '../segment/entity/discount-criteria.entity';
import { EngagementCriteriaEntity } from '../segment/entity/engagement-criteria.entity';
import { MemberCriteriaEntity } from '../segment/entity/member-criteria.entity';
import { PriceBasedCriteriaEntity } from '../segment/entity/price-based-criteria.entity';
import { ProductInteractionCriteriaEntity } from '../segment/entity/product-interaction-criteria.entity';
import { PurchaseFrequencyCriteriaEntity } from '../segment/entity/purchase-frequency-criteria.entity';
import { StockLevelCriteriaEntity } from '../segment/entity/stock-level-criteria.entity';
import { TransactionCriteriaEntity } from '../segment/entity/transaction-criteria.entity';
import { PromotionEntity } from '../promotion/entity/promotion.entity';
import { CategoryDiscountEntity } from '../coupons/entity/order/category-discount.entity';
import { BrandDiscountEntity } from '../coupons/entity/order/brand-discount.entity';
import { ProductDiscountEntity } from '../coupons/entity/order/product-discount.entity';
import { ConfigModule,ConfigService } from '@nestjs/config';


@Module({
    imports:[
        TypeOrmModule.forRootAsync({
            imports:[ConfigModule],
            inject:[ConfigService],
            useFactory:(config:ConfigService)=>({
              type: 'mysql',
              database: config.get('DB_NAME'),
              host: config.get('DB_HOST'),
              username: config.get('DB_USERNAME'),
              password: config.get('DB_PASSWORD'),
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
        }),
    ],
})


export class DatabaseModule {}
