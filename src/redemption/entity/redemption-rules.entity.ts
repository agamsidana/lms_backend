import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { RedemtionType } from '../enum/redemption-type.enum';
import { UserEligiblity } from '../enum/user-eligiblity.enum';
import { DiscountCouponEntity } from 'src/coupons/entity/discount-coupon.entity';
import { ReccuringType } from '../enum/recurring-type.enum';

@Entity({ name: 'RedemptionRules' })
export class RedemptionRulesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  //Usage-Controll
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

  //Timming
  @Column()
  validDays: string;

  @Column({ type: 'time' })
  validTimeStart: string;

  @Column({ type: 'time' })
  validTimeEnd: string;

  @Column()
  isReccuring: boolean;

  @Column({ nullable: true, type: 'enum', enum: ReccuringType })
  reccuringValidity: ReccuringType;

  @OneToOne(
    () => DiscountCouponEntity,
    (discountCoupon) => discountCoupon.redemption,
    {
      onDelete: 'CASCADE',
    },
  )
  discount: DiscountCouponEntity;
}
