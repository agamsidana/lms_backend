import { IsEnum, IsNumber } from "class-validator";
import { RuleType } from "../entity/order/enum/ruletype.enum";

export class FreeShippingRuleDto{

    @IsEnum(RuleType)
    ruleType:RuleType;

    @IsNumber()
    minOrderAmount:number;

}
