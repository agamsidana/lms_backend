import { EvaluateDiscountDto } from "src/campaigns/evaluation/dto/evaluate-discount.dto";
import { WholeCartEntity } from "src/coupons/entity/order/whole-cart.entity";

export function evaluateWholeCart(wholeCartEntity:WholeCartEntity,evaluateDiscountDto:EvaluateDiscountDto){

    let discountAmount:number=0;

    // if amount present means type is flat 
    if(wholeCartEntity.amount){
        discountAmount=Math.min(wholeCartEntity.amount,wholeCartEntity.upto);
    }

    // if percent present it means type is percent 
    else if(wholeCartEntity.percent){
        const perDiscount=(evaluateDiscountDto.cartTotal)*wholeCartEntity.percent/100;
        console.log(perDiscount);
        discountAmount=Math.min(perDiscount,wholeCartEntity.upto);
    }

    return {eligible:true,discountAmount,freeShipping:false}

}

