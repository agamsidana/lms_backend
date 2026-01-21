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

@Entity()
export class ShippingRuleEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: RuleType })
  ruleType: RuleType;

  @Column()
  minOrderAmount: number;

  @Column({ type: 'enum', enum: ShippingMethods })
  shippingMethod: ShippingMethods;

  @Column({ type: 'simple-array' })
  countries: string[];

  @Column({ type: 'simple-array' })
  states: string[];

  @Column({ type: 'simple-array' })
  cities: string[];

  @OneToOne(
    () => DiscountCouponEntity,
    (discountCoupon) => discountCoupon.shippingRule,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  discountCoupon: DiscountCouponEntity;
}
