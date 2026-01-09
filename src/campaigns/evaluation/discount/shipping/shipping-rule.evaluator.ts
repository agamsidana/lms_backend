import { ShippingRuleEntity } from "src/coupons/entity/shipping/shipping-rule.entity";
import { EvaluateDiscountDto } from "../../dto/evaluate-discount.dto";
import { RuleType } from "src/coupons/entity/order/enum/ruletype.enum";
import { evaluateFreeShipping } from "./evaluators/free-shipping.evaluator";

export function evaluateShippingRule(shippingRuleEntity:ShippingRuleEntity,evaluateDiscountDto:EvaluateDiscountDto){

    const ruleType=shippingRuleEntity.ruleType;

    switch(ruleType){
        case RuleType.FREE_SHIPPING:
            return evaluateFreeShipping(shippingRuleEntity,evaluateDiscountDto);
    }
}