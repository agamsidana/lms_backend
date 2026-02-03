import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderRuleEntity } from './order-rule.entity';
import { DiscountType } from 'src/coupons/enum/discount-type.enum';

@Entity({ name: 'cart_total_custom' })
export class CartTotalCustomEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: DiscountType })
  valueType: DiscountType;

  @Column()
  upto: number;

  @Column()
  orderValue: number;

  @Column({ nullable: true })
  minAmount: number;

  @Column({ nullable: true })
  maxAmount: number;

  @Column({ nullable: true })
  minPercent: number;

  @Column({ nullable: true })
  maxPercent: number;

  @OneToOne(() => OrderRuleEntity, (orderRule) => orderRule.cartTotalCustom, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  orderRule: OrderRuleEntity;
}
