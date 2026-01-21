import { EvaluateDiscountDto } from 'src/campaigns/evaluation/dto/evaluate-discount.dto';
import { EvaluateInputDto } from 'src/campaigns/evaluation/dto/evaluate-input.dto';
import { CartTotalCustomEntity } from 'src/coupons/entity/order/cart-total-custom.entity';

export function customCartTotal(
  cartTotalCustomEntity: CartTotalCustomEntity,
  evaluateInputDto: EvaluateInputDto,
) {
  let discountAmount: number = 0;

  // means calculation will be based on amount/flat
  if (cartTotalCustomEntity.minAmount && cartTotalCustomEntity.maxAmount) {
    //run if cartTotal is greater than assigned order value
    if (evaluateInputDto.cartTotal > cartTotalCustomEntity.orderValue) {
      console.log(cartTotalCustomEntity.maxAmount, cartTotalCustomEntity.upto);
      discountAmount = Math.min(
        cartTotalCustomEntity.maxAmount,
        cartTotalCustomEntity.upto,
      );
    }

    //run if cartTotal is lesser than or equal to assigned order value
    else {
      discountAmount = Math.min(
        cartTotalCustomEntity.minAmount,
        cartTotalCustomEntity.upto,
      );
    }
  }

  //means calculation will be based on percent
  else if (
    cartTotalCustomEntity.minPercent &&
    cartTotalCustomEntity.maxPercent
  ) {
    //run if cartTotal is greater than assigned order value
    if (evaluateInputDto.cartTotal > cartTotalCustomEntity.orderValue) {
      const perDiscount =
        (evaluateInputDto.cartTotal * cartTotalCustomEntity.maxPercent) / 100;
      discountAmount = Math.min(perDiscount, cartTotalCustomEntity.upto);
    }

    //run if cartTotal is lesser than or equal to assigned order value
    else {
      const perDiscount =
        (evaluateInputDto.cartTotal * cartTotalCustomEntity.minPercent) / 100;
      discountAmount = Math.min(perDiscount, cartTotalCustomEntity.upto);
    }
  }

  return { eligible: true, discountAmount, freeShipping: false };
}
