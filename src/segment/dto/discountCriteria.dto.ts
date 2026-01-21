import { IsEnum } from 'class-validator';
import { DiscountCriteriaTriggerType } from '../enum/discount-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { DiscountCriteriaValueType } from '../enum/discount-criteria-value.enum';
import { ApiProperty } from '@nestjs/swagger';

export class DiscountCriteriaDto {
  @ApiProperty({
    example: `${DiscountCriteriaTriggerType.COUPON_USED} | ${DiscountCriteriaTriggerType.DISCOUNT_AVAILED} | ${DiscountCriteriaTriggerType.DISCOUNT_TYPE}`,
  })
  @IsEnum(DiscountCriteriaTriggerType)
  triggerType: DiscountCriteriaTriggerType;

  @ApiProperty({
    example: `${Operators.IS} | ${Operators.ISAFTER} | ${Operators.ISBEFORE} | ${Operators.ISNOT}`,
  })
  @IsEnum(Operators)
  operator: Operators;

  @ApiProperty({
    example: `${ComparisonOperators.EQUAL_TO} | ${ComparisonOperators.NOT_EQUAL_TO} | ${ComparisonOperators.LESS_THAN} | ${ComparisonOperators.GREATER_THAN} | ${ComparisonOperators.BETWEEN}`,
  })
  @IsEnum(ComparisonOperators)
  comparisonOperator: ComparisonOperators;

  @ApiProperty({
    example: `${DiscountCriteriaValueType.FREE_SHIPPING} | ${DiscountCriteriaValueType.ORDER_BASED_DISCOUNT}`,
  })
  @IsEnum(DiscountCriteriaValueType)
  value: DiscountCriteriaValueType;
}
