import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { RuleType } from '../order/enum/ruletype.enum';
import { DiscountCouponEntity } from '../discount-coupon.entity';
import { ShippingMethods } from './enum/shipping-methods.enum';

@Entity({ name: 'shipping_rule' })
export class ShippingRuleEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: RuleType })
  ruleType: RuleType;

  @Column()
  minOrderAmount: number;

  @Column({ type: 'enum', enum: ShippingMethods })
  shippingMethod: ShippingMethods;

  @Column()
  countries: string;

  @Column({ nullable: true })
  states: string;

  @Column({ nullable: true })
  cities: string;

  @OneToOne(
    () => DiscountCouponEntity,
    (discountCoupon) => discountCoupon.shippingRule,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  discountCoupon: DiscountCouponEntity;
}
