import { Injectable } from "@nestjs/common";
import { DiscountCouponEntity } from "src/coupons/entity/discount-coupon.entity";
import { EvaluateDiscountDto } from "../dto/evaluate-discount.dto";
import { DiscountCategory } from "src/coupons/enum/discount-category.enum";
import { evaluateOrderRule } from "./order/order-rule.evaluator";
import { evaluateShippingRule } from "./shipping/shipping-rule.evaluator";
import { EvaluateInputDto } from "../dto/evaluate-input.dto";

@Injectable()
export class DiscountEvaluationService{

    evaluateDiscount(discountEntity:DiscountCouponEntity,evaluateInputDto:EvaluateInputDto){
        
        const discountCategory=discountEntity.discountCategory;

        switch(discountCategory){
            case DiscountCategory.ORDER:
                return  evaluateOrderRule(discountEntity.orderRule,evaluateInputDto);
                break;
                
            case DiscountCategory.SHIPPING:
                return evaluateShippingRule(discountEntity.shippingRule,evaluateInputDto);
                break;
                
            default:
                return {eligible:false,discountAmount:0,freeShipping:false}
        }
    }
}