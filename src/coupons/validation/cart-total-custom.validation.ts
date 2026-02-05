import { BadRequestException } from "@nestjs/common";
import { CartTotalCustomRuleDto } from "../dto/cart-total-custom-rule.dto";
import { DiscountType } from "../enum/discount-type.enum";

export function validatecartTotalCustom(dto:CartTotalCustomRuleDto){

    //throw an exception if fields are not according to valueType 'AMOUNT'
    if(dto.valueType===DiscountType.AMOUNT){
        if(!dto.minAmount || !dto.maxAmount) throw new BadRequestException(`minAmount and maxAmount must be provided for the valueType ${DiscountType.AMOUNT}`);
        if(dto.minPercent || dto.maxPercent) throw new BadRequestException(`minPercent and maxPercent must not be provided for the valueType ${DiscountType.AMOUNT}`);
    }

     //throw an exception if fields are not according to valueType 'PERCENT'
    if(dto.valueType===DiscountType.PERCENT){
        if(!dto.minPercent || !dto.maxPercent) throw new BadRequestException(`minPercent and maxPercent must be provided for the valueType ${DiscountType.PERCENT}`);
        if(dto.minAmount || dto.maxAmount) throw new BadRequestException(`minAmount and maxAmount must not be provided for the valueType ${DiscountType.AMOUNT}`);
    }
}