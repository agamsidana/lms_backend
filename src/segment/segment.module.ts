import { Module } from '@nestjs/common';
import { SegmentController } from './segment.controller';
import { SegmentService } from './segment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SegmentEntity } from './entity/segment.entity';
import { ProductSegmentEntity } from './entity/product-segment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SegmentEntity, ProductSegmentEntity])],
  controllers: [SegmentController],
  providers: [SegmentService],
  exports: [SegmentService],
})
export class SegmentModule {}
