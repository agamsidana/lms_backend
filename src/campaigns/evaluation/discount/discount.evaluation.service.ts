import { Injectable } from "@nestjs/common";
import { DiscountCouponEntity } from "src/coupons/entity/discount-coupon.entity";
import { EvaluateDiscountDto } from "../dto/evaluate-discount.dto";
import { DiscountCategory } from "src/coupons/enum/discount-category.enum";
import { evaluateOrderRule } from "./order/order-rule.evaluator";
import { evaluateShippingRule } from "./shipping/shipping-rule.evaluator";

@Injectable()
export class DiscountEvaluationService{

    evaluateDiscount(discountEntity:DiscountCouponEntity,evaluateDiscountDto:EvaluateDiscountDto){
        
        const discountCategory=discountEntity.discountCategory;

        switch(discountCategory){
            case DiscountCategory.ORDER:
                return evaluateOrderRule(discountEntity.orderRule,evaluateDiscountDto);
                break;
                
            case DiscountCategory.SHIPPING:
                return evaluateShippingRule(discountEntity.shippingRule,evaluateDiscountDto);
                break;    
        }
    }
}