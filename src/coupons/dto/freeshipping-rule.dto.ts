import { IsArray, IsEnum, IsNumber } from "class-validator";
import { RuleType } from "../entity/order/enum/ruletype.enum";
import { ShippingMethods } from "../entity/shipping/enum/shipping-methods.enum";

export class FreeShippingRuleDto{

    @IsEnum(RuleType)
    ruleType:RuleType;

    @IsNumber()
    minOrderAmount:number;

    @IsEnum(ShippingMethods)
    shippingMethod:ShippingMethods;

    @IsArray()
    countries:string[];

    @IsArray()
    states:string[];

    @IsArray()
    cities:string[];
    
}
