import { ShippingRuleEntity } from "src/coupons/entity/shipping/shipping-rule.entity";
import { EvaluateDiscountDto } from "../../dto/evaluate-discount.dto";
import { RuleType } from "src/coupons/entity/order/enum/ruletype.enum";
import { evaluateFreeShipping } from "./evaluators/free-shipping.evaluator";
import { EvaluateInputDto } from "../../dto/evaluate-input.dto";

export function evaluateShippingRule(shippingRuleEntity:ShippingRuleEntity,evaluateInputDto:EvaluateInputDto){

    const ruleType=shippingRuleEntity.ruleType;

    switch(ruleType){
        case RuleType.FREE_SHIPPING:
            return evaluateFreeShipping(shippingRuleEntity,evaluateInputDto);
        default:
            return {eligible:false,discountAmount:0,freeShipping:false}    
    }
}