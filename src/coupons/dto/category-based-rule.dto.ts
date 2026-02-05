import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class CategoryBasedRuleDto {
  @IsString()
  name: string;

  @IsNumber()
  @Max(100)
  @Min(1)
  @IsOptional()
  percent: number;

  @IsNumber()
  @IsOptional()
  amount: number;

  @IsNumber()
  minOrderValue: number;

  @IsNumber()
  upto: number;
}
