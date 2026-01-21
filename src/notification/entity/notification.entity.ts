import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { NotificationChannel } from '../enum/notification-channel.enum';
import { CampaignEntity } from 'src/campaigns/entity/campaign.entity';

@Entity()
export class NotificationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: NotificationChannel })
  notificationChannel: NotificationChannel;

  @Column()
  header: string;

  @Column()
  body: string;

  @Column({ nullable: true })
  btnName: string;

  @Column({ nullable: true })
  btnLink: string;

  @OneToOne(() => CampaignEntity, (campaign) => campaign.notification, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  campaign: CampaignEntity;
}
