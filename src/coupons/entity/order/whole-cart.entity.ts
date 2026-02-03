import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderRuleEntity } from './order-rule.entity';
import { DiscountType } from 'src/coupons/enum/discount-type.enum';

@Entity({ name: 'whole_cart' })
export class WholeCartEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: DiscountType })
  valueType: DiscountType;

  @Column({ nullable: true })
  percent: number;

  @Column()
  upto: number;

  @Column({ nullable: true })
  amount: number;

  @OneToOne(() => OrderRuleEntity, (orderRule) => orderRule.wholeCart, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  orderRule: OrderRuleEntity;
}
