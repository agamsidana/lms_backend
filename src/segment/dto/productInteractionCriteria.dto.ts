import { IsEnum, IsNumber } from 'class-validator';
import { ProductInteractionPattern } from '../enum/product-interaction-pattern.enum';
import { ApiProperty } from '@nestjs/swagger';

export class ProductInteractionCriteriaDto {
  @ApiProperty({
    example: `${ProductInteractionPattern.ADDED_TO_CART_BUT_NOT_PURCHASED} | ${ProductInteractionPattern.PRODUCT_VIEWED_BUT_NOT_PURCHASED} | ${ProductInteractionPattern.REACHED_CHECKOUT_BUT_ABANDONED}`,
  })
  @IsEnum(ProductInteractionPattern)
  productInteractionPattern: ProductInteractionPattern;

  @ApiProperty()
  @IsNumber()
  timePeriod: number;
}
