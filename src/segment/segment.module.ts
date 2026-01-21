import { Module } from '@nestjs/common';
import { SegmentController } from './segment.controller';
import { SegmentService } from './segment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SegmentEntity } from './entity/segment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SegmentEntity])],
  controllers: [SegmentController],
  providers: [SegmentService],
})
export class SegmentModule {}
