import { ApiProperty, ApiPropertyOptional, ApiSchema } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import { IsDefined, IsISO8601, IsOptional, IsString, ValidateNested } from "class-validator";
import { DiscountDto } from "src/coupons/dto/discount.dto";
import { DiscountCategory } from "src/coupons/enum/discount-category.enum";
import { CreateNotificationDto } from "src/notification/dto/create-notification.dto";
import { RedemptionRulesDto } from "src/redemption/dto/redemption-rules.dto";

@ApiSchema({name:'CreateDiscountCampaignRequest'})
export class CreateDiscountCampaignDto{

    @ApiProperty({example:'diwali sale'})
    @IsString()
    name:string;

    @ApiPropertyOptional({example:'optional'})
    @IsString()
    @IsOptional()
    description?:string;

    @ApiProperty({example:'2026-01-01T00:00:00Z'})
    @Transform(({value})=>new Date(value).toISOString())
    @IsISO8601()
    startDate:string;

    @ApiProperty({example:'2026-02-28T23:59:59Z'})
    @IsISO8601()
    endDate:string;
    
    @ApiProperty({type:()=>DiscountDto})
    @IsDefined()
    @ValidateNested()
    @Type(()=>DiscountDto)
    discountDetails:DiscountDto;

    @ApiProperty({type:()=>RedemptionRulesDto})
    @IsDefined()
    @ValidateNested()
    @Type(()=>RedemptionRulesDto)
    redemptionRules:RedemptionRulesDto;

    @ApiProperty({type:()=>CreateNotificationDto})
    @IsDefined()
    @ValidateNested()
    @Type(()=>CreateNotificationDto)
    notification:CreateNotificationDto;
}