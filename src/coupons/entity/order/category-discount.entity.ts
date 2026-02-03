import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrderRuleEntity } from './order-rule.entity';

@Entity({ name: 'category_discount' })
export class CategoryDiscountEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  percent: number;

  @Column({ nullable: true })
  amount: number;

  @Column()
  minOrderValue: number;

  @Column()
  upto: number;

  @ManyToOne(() => OrderRuleEntity, (orderRule) => orderRule.categoryBased, {
    onDelete: 'CASCADE',
  })
  orderRule: OrderRuleEntity;
}
