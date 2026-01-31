import { IsArray, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { RuleType } from '../entity/order/enum/ruletype.enum';
import { ShippingMethods } from '../entity/shipping/enum/shipping-methods.enum';

export class FreeShippingRuleDto {
  @IsEnum(RuleType)
  ruleType: RuleType;

  @IsNumber()
  minOrderAmount: number;

  @IsEnum(ShippingMethods)
  shippingMethod: ShippingMethods;

  @IsString()
  countries: string;

  @IsString()
  @IsOptional()
  states: string;

  @IsString()
  @IsOptional()
  cities: string;
}
