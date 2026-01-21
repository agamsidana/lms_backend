import { Module } from '@nestjs/common';
import { CampaignsController } from './campaigns.controller';
import { CampaignsService } from './campaigns.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampaignEntity } from './entity/campaign.entity';
import { CampaingEvaluationService } from './evaluation/campaign-evaluation.service';
import { DiscountEvaluationService } from './evaluation/discount/discount.evaluation.service';

@Module({
  imports: [TypeOrmModule.forFeature([CampaignEntity])],
  controllers: [CampaignsController],
  providers: [
    CampaignsService,
    CampaingEvaluationService,
    DiscountEvaluationService,
  ],
})
export class CampaignsModule {}
