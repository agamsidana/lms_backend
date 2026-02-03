import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { NotificationChannel } from '../enum/notification-channel.enum';
import { CampaignEntity } from 'src/campaigns/entity/campaign.entity';
import { PromotionEntity } from 'src/promotion/entity/promotion.entity';

@Entity({ name: 'notification' })
export class NotificationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: NotificationChannel })
  notificationChannel: NotificationChannel;

  @Column()
  header: string;

  @Column({ nullable: true })
  body: string;

  @Column({ nullable: true })
  btnName: string;

  @Column({ nullable: true })
  btnLink: string;

  @OneToOne(() => CampaignEntity, (campaign) => campaign.notification, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  campaign: CampaignEntity;

  @OneToOne(
    () => PromotionEntity,
    (promotionEntity) => promotionEntity.notification,
    { onDelete: 'CASCADE', nullable: true },
  )
  @JoinColumn()
  promotion: PromotionEntity;
}
