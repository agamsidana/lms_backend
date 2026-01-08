import { EvaluateDiscountDto } from "src/campaigns/evaluation/dto/evaluate-discount.dto";
import { BulkPurchaseEntity } from "src/coupons/entity/order/bulk-purchase.entity";

export function evaluateBulkPurchase(bulkPurchaseEntity:BulkPurchaseEntity,evaluateDiscountDto:EvaluateDiscountDto){
    
    // If amount is present means calculate according to flat
    if(bulkPurchaseEntity.amount){
        if(evaluateDiscountDto.cartTotal>=bulkPurchaseEntity.minOrderValue && evaluateDiscountDto.itemsCount===bulkPurchaseEntity.noOfItems){
            return {eligible:true,discountAmount:bulkPurchaseEntity.amount,freeShipping:false};
        }
        else{
            return {eligible:false,discountAmount:0,freeShipping:false,reason:'Cart does not meet the eligibility criteria for this bulk discount'};
        }
    }

    // if percent is present means calculate according to percent
    else if(bulkPurchaseEntity.percent){
        if(evaluateDiscountDto.cartTotal>=bulkPurchaseEntity.minOrderValue && evaluateDiscountDto.itemsCount===bulkPurchaseEntity.noOfItems){
            const perDiscount=(evaluateDiscountDto.cartTotal)*bulkPurchaseEntity.percent/100;
            return {eligible:true,discountAmount:perDiscount,freeShipping:false};
        }
        else{
             return {eligible:false,discountAmount:0,freeShipping:false,reason:'Cart does not meet the eligibility criteria for this bulk discount'};
        }
    }
}
