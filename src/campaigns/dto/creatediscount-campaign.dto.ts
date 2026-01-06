import { ApiProperty, ApiSchema } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDefined, IsISO8601, IsOptional, IsString, ValidateNested } from "class-validator";
import { DiscountDto } from "src/coupons/dto/discount.dto";
import { DiscountCategory } from "src/coupons/enum/discount-category.enum";

@ApiSchema({name:'CreateDiscountCampaignRequest'})
export class CreateDiscountCampaignDto{

    @ApiProperty({example:'diwali sale'})
    @IsString()
    name:string;

    @ApiProperty({example:'any'})
    @IsString()
    @IsOptional()
    description:string;

    @ApiProperty({example:'2026-01-01T00:00:00Z'})
    @IsISO8601()
    startDate:string;

    @ApiProperty({example:'2026-02-28T23:59:59Z'})
    @IsISO8601()
    endDate:string;

    @ApiProperty({type:DiscountDto,example:{type:'percent',DiscountCategory:'Order discount'}})
    @IsDefined()
    @ValidateNested()
    @Type(()=>DiscountDto)
    discountDetails:DiscountDto;
}