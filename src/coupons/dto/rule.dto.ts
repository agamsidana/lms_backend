import { IsDefined, IsEnum } from "class-validator";
import { DiscountCategory } from "../enum/discount-category.enum";
import { RuleType } from "../entity/order/enum/ruletype.enum";
import { ApiProperty } from "@nestjs/swagger";

export class RuleDto{

    @ApiProperty()
    @IsEnum(DiscountCategory)
    category:DiscountCategory;

    @ApiProperty()
    @IsEnum(RuleType)
    ruleType:RuleType;

    @ApiProperty()
    @IsDefined()
    ruleConfig:unknown;
}