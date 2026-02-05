import { IsNumber, IsOptional, IsString, Max } from 'class-validator';

export class ProductBasedRuleDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsNumber()
  @Max(100)
  percent: number;

  @IsOptional()
  @IsNumber()
  amount: number;

  @IsNumber()
  minOrderValue: number;

  @IsNumber()
  upto: number;
}
