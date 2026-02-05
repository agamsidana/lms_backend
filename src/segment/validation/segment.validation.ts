import { BadRequestException } from '@nestjs/common';
import { CreateSegmentDto } from '../dto/createSegment.dto';
import { SegmentType } from '../enum/segment-type.enum';

export function validateCreateSegment(dto: CreateSegmentDto): void {
  if (dto.type === SegmentType.USER_SEGMENT) {
    if (!dto.userSegment)
      throw new BadRequestException(
        'user segment must be provided for type user segment',
      );
    if (dto.productSegment)
      throw new BadRequestException(
        'product segment must not be provided for type user segment',
      );
  }

  if (dto.type === SegmentType.PRODUCT_SEGMENT) {
    if (!dto.productSegment)
      throw new BadRequestException(
        'product segment must be provided for type product segment',
      );
    if (dto.userSegment)
      throw new BadRequestException(
        'user segment must not be provided for type product segment',
      );
  }
}
