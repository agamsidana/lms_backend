import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { RedemtionType } from '../enum/redemption-type.enum';
import { UserEligiblity } from '../enum/user-eligiblity.enum';
import { DiscountCouponEntity } from 'src/coupons/entity/discount-coupon.entity';

@Entity({ name: 'RedemptionRules' })
export class RedemptionRulesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  isUnlimitedUses: boolean;

  @Column({ type: 'enum', enum: RedemtionType })
  redemptionType: RedemtionType;

  @Column({ nullable: true })
  maxUses: number;

  @Column({ type: 'enum', enum: UserEligiblity })
  userEligiblity: UserEligiblity;

  @Column({ nullable: true })
  userLimit: number;

  @OneToOne(
    () => DiscountCouponEntity,
    (discountCoupon) => discountCoupon.redemption,{
      onDelete:'CASCADE'
    }
  )
  discount: DiscountCouponEntity;
}
