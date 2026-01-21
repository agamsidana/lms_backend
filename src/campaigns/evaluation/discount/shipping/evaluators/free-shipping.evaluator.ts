import { EvaluateDiscountDto } from 'src/campaigns/evaluation/dto/evaluate-discount.dto';
import { EvaluateInputDto } from 'src/campaigns/evaluation/dto/evaluate-input.dto';
import { ShippingRuleEntity } from 'src/coupons/entity/shipping/shipping-rule.entity';

export function evaluateFreeShipping(
  shippingRuleEntity: ShippingRuleEntity,
  evaluateInputDto: EvaluateInputDto,
) {
  if (evaluateInputDto.cartTotal >= shippingRuleEntity.minOrderAmount) {
    return { eligible: true, discountAmount: 0, freeShipping: true };
  } else {
    return {
      eligible: false,
      discountAmount: 0,
      freeShipping: false,
      reason: 'Cart does not meet the minimum amount for free shipping.',
    };
  }
}
