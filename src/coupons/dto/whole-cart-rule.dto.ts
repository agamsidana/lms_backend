import {
  IsEnum,
  IsNumber,
  IsOptional,
  Max,
  Min,
} from 'class-validator';
import { DiscountType } from '../enum/discount-type.enum';

export class WholeCartRuleDto {
  @IsEnum(DiscountType)
  valueType: DiscountType;

  @IsOptional()
  @Max(100)
  @Min(1)
  @IsNumber()
  percent: number;

  @IsNumber()
  upto: number;

  @IsNumber()
  @IsOptional()
  amount: number;
}
