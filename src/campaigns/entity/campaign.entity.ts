import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CampaignType } from '../enum/campaign-type.enum';
import { DiscountCouponEntity } from 'src/coupons/entity/discount-coupon.entity';
import { NotificationEntity } from 'src/notification/entity/notification.entity';
import { LoyalityEntity } from 'src/loyalty/entity/loyalty.entity';

@Entity()
export class CampaignEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'enum', enum: CampaignType })
  type: CampaignType;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  startDate: Date;

  @Column({ nullable: true })
  endDate: Date;

  @OneToOne(() => DiscountCouponEntity, (discount) => discount.campaign, {
    cascade: ['insert', 'remove'],
  })
  discount: DiscountCouponEntity;

  @OneToOne(() => LoyalityEntity, (loyalty) => loyalty.campaign, {
    cascade: ['insert', 'remove'],
  })
  loyalty: LoyalityEntity;

  @OneToOne(() => NotificationEntity, (notification) => notification.campaign, {
    cascade: ['insert', 'remove'],
  })
  notification: NotificationEntity;
}
