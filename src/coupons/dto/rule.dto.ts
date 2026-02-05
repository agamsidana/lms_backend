import { IsDefined, IsEnum } from 'class-validator';
import { DiscountCategory } from '../enum/discount-category.enum';
import { RuleType } from '../entity/order/enum/ruletype.enum';
import { ApiProperty } from '@nestjs/swagger';

export class RuleDto {
  @ApiProperty({
    enum: DiscountCategory,
    example: `${DiscountCategory.ORDER} | ${DiscountCategory.REWARD} | ${DiscountCategory.SHIPPING}`,
  })
  @IsEnum(DiscountCategory)
  category: DiscountCategory;

  @ApiProperty({
    enum: RuleType,
    example: `${RuleType.WHOLE_CART} | ${RuleType.CART_CUSTOM} | ${RuleType.BULK} | ${RuleType.FREE_SHIPPING} | ${RuleType.BRAND} | ${RuleType.CATEGORY} | ${RuleType.PRODUCT}`,
  })
  @IsEnum(RuleType)
  ruleType: RuleType;

  @ApiProperty()
  @IsDefined()
  ruleConfig: unknown;
}
