import { Module } from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { PromotionController } from './promotion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromotionEntity } from './entity/promotion.entity';
import { SegmentModule } from 'src/segment/segment.module';

@Module({
  imports: [TypeOrmModule.forFeature([PromotionEntity]), SegmentModule],
  providers: [PromotionService],
  controllers: [PromotionController],
})
export class PromotionModule {}
