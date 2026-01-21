import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PointAccumulationEnum } from '../enum/point-accumulation.enum';
import { CampaignEntity } from 'src/campaigns/entity/campaign.entity';

@Entity()
export class LoyalityEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: PointAccumulationEnum })
  ruleType: PointAccumulationEnum;

  @Column({ nullable: true })
  orderSpend: number;

  @Column({ nullable: true })
  days: number;

  @Column()
  pointsEarned: number;

  @OneToOne(() => CampaignEntity, (campaign) => campaign.loyalty, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  campaign: CampaignEntity;
}
