import {
  IsNumber,
  IsOptional,
  IsEnum,
  Max,
  Min,
} from 'class-validator';
import { DiscountType } from '../enum/discount-type.enum';


export class BulkPurchaseRuleDto {
  @IsEnum(DiscountType)
  valueType: DiscountType;

  @IsNumber()
  minOrderValue: number;

  @IsNumber()
  noOfItems: number;

  @IsNumber()
  @Max(100)
  @Min(1)
  @IsOptional()
  percent: number;

  @IsNumber()
  @IsOptional()
  amount: number;
}
