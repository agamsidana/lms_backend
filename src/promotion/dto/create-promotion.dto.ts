import {
  IsEnum,
  IsISO8601,
  IsNumber,
  IsOptional,
  IsString,
  IsArray,
  IsNotEmpty,
  ValidateNested,
  IsDefined,
  Max,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { DiscountType } from 'src/coupons/enum/discount-type.enum';
import { CreateNotificationDto } from 'src/notification/dto/create-notification.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePromotionDto {
  @ApiProperty({ example: 'Summer Sale Promo' })
  @IsString()
  name: string;

  @ApiProperty({ example: '2026-01-01T00:00:00Z' })
  @Transform(({ value }) => new Date(value).toISOString())
  @IsISO8601()
  startDate: string;

  @ApiProperty({ example: '2026-02-28T23:59:59Z' })
  @Transform(({ value }) => new Date(value).toISOString())
  @IsISO8601()
  endDate: string;

  @ApiProperty({ example: `${DiscountType.AMOUNT} | ${DiscountType.PERCENT}` })
  @IsEnum(DiscountType)
  discountType: DiscountType;

  @ApiProperty({ example: [1, 2, 9, 15] })
  @IsArray()
  @IsNumber({},{each:true})
  @IsNotEmpty()
  productSegmentIds: number[];

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Max(100)
  @Min(1)
  @IsOptional()
  percent: number;

  @ApiProperty({ example: 1000 })
  @IsNumber()
  @IsOptional()
  amount: number;

  @ApiProperty({ example: 5000 })
  @IsNumber()
  upto: number;

  @ApiProperty()
  @Type(() => CreateNotificationDto)
  @ValidateNested()
  @IsDefined()
  notification: CreateNotificationDto;
}
