import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DiscountType } from '../enum/discount-type.enum';
import { CampaignEntity } from 'src/campaigns/entity/campaign.entity';
import { DiscountCategory } from '../enum/discount-category.enum';
import { OrderRuleEntity } from './order/order-rule.entity';
import { ShippingRuleEntity } from './shipping/shipping-rule.entity';
import { RedemptionRulesEntity } from 'src/redemption/entity/redemption-rules.entity';

@Entity({ name: 'discount' })
export class DiscountCouponEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: DiscountCategory })
  discountCategory: DiscountCategory;

  @OneToOne(() => OrderRuleEntity, (orderRule) => orderRule.discountCoupon, {
    cascade: ['insert', 'remove'],
  })
  orderRule: OrderRuleEntity;

  @OneToOne(() => ShippingRuleEntity, (shipping) => shipping.discountCoupon, {
    cascade: ['insert', 'remove'],
  })
  shippingRule: ShippingRuleEntity;

  @OneToOne(() => RedemptionRulesEntity, (redemption) => redemption.discount, {
    cascade: ['insert', 'remove'],
  })
  @JoinColumn()
  redemption: RedemptionRulesEntity;

  @OneToOne(() => CampaignEntity, (campaign) => campaign.discount, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  campaign: CampaignEntity;
}
