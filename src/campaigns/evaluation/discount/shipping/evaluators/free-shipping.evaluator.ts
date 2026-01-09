import { EvaluateDiscountDto } from "src/campaigns/evaluation/dto/evaluate-discount.dto";
import { ShippingRuleEntity } from "src/coupons/entity/shipping/shipping-rule.entity";

export function evaluateFreeShipping(shippingRuleEntity:ShippingRuleEntity,evaluateDiscountDto:EvaluateDiscountDto){

    if(evaluateDiscountDto.cartTotal>=shippingRuleEntity.minOrderAmount){
        return {eligible:true,discountAmount:0,freeShipping:true};
    }
    else{
        return{eligible:false,discountAmount:0,freeShipping:false,reason:'Cart does not meet the minimum amount for free shipping.'}
    }
}