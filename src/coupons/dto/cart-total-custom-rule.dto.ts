import {
  IsNumber,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { DiscountType } from '../enum/discount-type.enum';


export class CartTotalCustomRuleDto {
  @IsNumber()
  upto: number;

  @IsEnum(DiscountType)
  valueType: DiscountType;

  @IsNumber()
  orderValue: number;

  @IsOptional()
  @IsNumber()
  minAmount: number;

  @IsOptional()
  @IsNumber()
  maxAmount: number;

  @IsOptional()
  @IsNumber()
  minPercent: number;

  @IsOptional()
  @IsNumber()
  maxPercent: number;
}
