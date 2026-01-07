import { IsEnum } from "class-validator";
import { RuleType } from "../entity/order/enum/ruletype.enum";
import { Column } from "typeorm";

export class FreeShippingRuleDto{

    @IsEnum(RuleType)
    ruleType:RuleType;

    @Column()
    minOrderAmount:number;

}
