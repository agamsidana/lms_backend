import { ProductSegmentEntity } from 'src/segment/entity/product-segment.entity';
import { CreatePromotionDto } from '../dto/create-promotion.dto';
import { BadRequestException } from '@nestjs/common';
import { DiscountType } from 'src/coupons/enum/discount-type.enum';

export function validateCreatePromotion(
  dto: CreatePromotionDto,
  productSegments: ProductSegmentEntity[],
): void {

  //throw exception if any productSegment not found
  if (productSegments.length !== dto.productSegmentIds.length)
    throw new BadRequestException('one or more product segments not found');

  //throw exception if fields are not according to type 'AMOUNT'
  if (dto.discountType === DiscountType.AMOUNT) {
    if (!dto.amount)
      throw new BadRequestException('amount is required for amount discount');
    if (dto.percent)
      throw new BadRequestException(
        'percent must not be provided for amount discount',
      );
  }

  //throw exception if fields are not according to type 'PERCENT'
  if (dto.discountType === DiscountType.PERCENT) {
    if (!dto.percent)
      throw new BadRequestException('percent is required for percent discount');
    if (dto.amount)
      throw new BadRequestException(
        'amount must not be provided for percent discount',
      );
  }

  //throw exception if startDate is in future and endDate is in past
  if (dto.startDate >= dto.endDate) {
    throw new BadRequestException('startDate must be before endDate');
  }
}
