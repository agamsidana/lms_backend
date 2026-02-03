import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { RuleType } from './enum/ruletype.enum';
import { DiscountCouponEntity } from '../discount-coupon.entity';
import { WholeCartEntity } from './whole-cart.entity';
import { CartTotalCustomEntity } from './cart-total-custom.entity';
import { BulkPurchaseEntity } from './bulk-purchase.entity';
import { CategoryDiscountEntity } from './category-discount.entity';
import { BrandDiscountEntity } from './brand-discount.entity';
import { ProductDiscountEntity } from './product-discount.entity';

@Entity({ name: 'order_rule' })
export class OrderRuleEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: RuleType })
  ruleType: RuleType;

  @OneToOne(() => WholeCartEntity, (wholeCart) => wholeCart.orderRule, {
    cascade: ['insert', 'remove'],
  })
  wholeCart: WholeCartEntity;

  @OneToOne(() => CartTotalCustomEntity, (cartcustom) => cartcustom.orderRule, {
    cascade: ['insert', 'remove'],
  })
  cartTotalCustom: CartTotalCustomEntity;

  @OneToOne(
    () => BulkPurchaseEntity,
    (bulkPurchase) => bulkPurchase.orderRule,
    { cascade: ['insert', 'remove'] },
  )
  bulkPurchase: BulkPurchaseEntity;

  @OneToMany(
    () => CategoryDiscountEntity,
    (categoryDiscount) => categoryDiscount.orderRule,
    { cascade: ['insert', 'remove'] },
  )
  categoryBased: CategoryDiscountEntity[];

  @OneToMany(
    () => BrandDiscountEntity,
    (brandDiscount) => brandDiscount.orderRule,
    { cascade: ['insert', 'remove'] },
  )
  brandBased: BrandDiscountEntity[];

  @OneToMany(
    () => ProductDiscountEntity,
    (productDiscount) => productDiscount.orderRule,
    { cascade: ['insert', 'remove'] },
  )
  productBased: ProductDiscountEntity[];

  @OneToOne(
    () => DiscountCouponEntity,
    (DiscountCoupon) => DiscountCoupon.orderRule,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  discountCoupon: DiscountCouponEntity;
}
