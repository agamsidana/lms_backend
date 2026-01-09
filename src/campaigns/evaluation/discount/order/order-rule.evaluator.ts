import { OrderRuleEntity } from "src/coupons/entity/order/order-rule.entity";
import { EvaluateDiscountDto } from "../../dto/evaluate-discount.dto";
import { RuleType } from "src/coupons/entity/order/enum/ruletype.enum";
import { evaluateWholeCart } from "./evaluators/whole-cart.evaluator";
import { evaluateBulkPurchase } from "./evaluators/bulk-purchase.evaluator";
import { customCartTotal } from "./evaluators/cart-total-custom.evaluator";
import { EvaluateInputDto } from "../../dto/evaluate-input.dto";

export function evaluateOrderRule(orderRuleEntity:OrderRuleEntity,evaluateInputDto:EvaluateInputDto){

    const ruleType=orderRuleEntity.ruleType;

    switch(ruleType){

        case RuleType.WHOLE_CART:
            return evaluateWholeCart(orderRuleEntity.wholeCart,evaluateInputDto);
            break;
        case RuleType.BULK:
            return evaluateBulkPurchase(orderRuleEntity.bulkPurchase,evaluateInputDto);
            break;
        case RuleType.CART_CUSTOM:
            return customCartTotal(orderRuleEntity.cartTotalCustom,evaluateInputDto);
            break;
        default:
            return {eligible:false,discountAmount:0,freeShipping:false}    
            
    }

}