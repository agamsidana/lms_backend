import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderRuleEntity } from './order-rule.entity';
import { DiscountType } from 'src/coupons/enum/discount-type.enum';

@Entity({ name: 'bulk_purchase' })
export class BulkPurchaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: DiscountType })
  valueType: DiscountType;

  @Column()
  minOrderValue: number;

  @Column()
  noOfItems: number;

  @Column({ nullable: true })
  percent: number;

  @Column({ nullable: true })
  amount: number;

  @OneToOne(() => OrderRuleEntity, (orderRule) => orderRule.bulkPurchase, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  orderRule: OrderRuleEntity;
}
