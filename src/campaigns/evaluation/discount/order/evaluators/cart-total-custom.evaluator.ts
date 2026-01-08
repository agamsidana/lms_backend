import { EvaluateDiscountDto } from "src/campaigns/evaluation/dto/evaluate-discount.dto";
import { CartTotalCustomEntity } from "src/coupons/entity/order/cart-total-custom.entity";

export function customCartTotal(cartTotalCustomEntity:CartTotalCustomEntity,evaluateDiscountDto:EvaluateDiscountDto){

    let discountAmount:number=0;

    // means calculation will be based on amount/flat
    if(cartTotalCustomEntity.minAmount && cartTotalCustomEntity.maxAmount){

        //run if cartTotal is greater than assigned order value
        if(evaluateDiscountDto.cartTotal > cartTotalCustomEntity.orderValue){
            console.log(cartTotalCustomEntity.maxAmount,cartTotalCustomEntity.upto);
           discountAmount=Math.min(cartTotalCustomEntity.maxAmount,cartTotalCustomEntity.upto);
        }

        //run if cartTotal is lesser than or equal to assigned order value
        else{
            discountAmount=Math.min(cartTotalCustomEntity.minAmount,cartTotalCustomEntity.upto);
        }
    }

    //means calculation will be based on percent
    else if(cartTotalCustomEntity.minPercent && cartTotalCustomEntity.maxPercent){

        //run if cartTotal is greater than assigned order value
        if(evaluateDiscountDto.cartTotal>cartTotalCustomEntity.orderValue){
            let perDiscount=(evaluateDiscountDto.cartTotal)*cartTotalCustomEntity.maxPercent/100;
            discountAmount=Math.min(perDiscount,cartTotalCustomEntity.upto);
        }
        
        //run if cartTotal is lesser than or equal to assigned order value
        else{
            let perDiscount=(evaluateDiscountDto.cartTotal)*cartTotalCustomEntity.minPercent/100;
            discountAmount=Math.min(perDiscount,cartTotalCustomEntity.upto);
        }
    }


    return {eligible:true,discountAmount,freeShipping:false}
}
