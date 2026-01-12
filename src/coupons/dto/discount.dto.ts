import { IsDefined, IsEnum, ValidateNested } from "class-validator";
import { DiscountType } from "../enum/discount-type.enum";
import { Transform, Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { DiscountCategory } from "../enum/discount-category.enum";
import { RuleDto } from "./rule.dto";

export class DiscountDto{

    @ApiProperty({enum:DiscountCategory,example:`${DiscountCategory.ORDER} | ${DiscountCategory.REWARD} | ${DiscountCategory.SHIPPING}`})
    @IsEnum(DiscountCategory)
    discountCategory:DiscountCategory;

    @ApiProperty({type:()=>RuleDto})
    @ValidateNested()
    @IsDefined()
    @Type(()=>RuleDto)
    rule:RuleDto;

}