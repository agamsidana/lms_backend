import { BadRequestException } from "@nestjs/common";
import { BulkPurchaseRuleDto } from "../dto/bulk-purchase-rule.dto";
import { DiscountType } from "../enum/discount-type.enum";

export function validateBulkPurchase(dto:BulkPurchaseRuleDto){

    //throw an exception if fields are not according to valueType 'AMOUNT'
    if(dto.valueType===DiscountType.AMOUNT){
        if(!dto.amount) throw new BadRequestException(`amount is required for valueType ${DiscountType.AMOUNT}`);
        if(dto.percent) throw new BadRequestException(`percent must not be provided for valueType ${DiscountType.AMOUNT}`);
    }

    //throw an exception if fields are not according to valueType 'PERCENT'
    if(dto.valueType===DiscountType.PERCENT){
        if(!dto.percent) throw new BadRequestException(`percent is required for valueType ${DiscountType.PERCENT}`);
        if(dto.amount) throw new BadRequestException(`amount must not be provided for valueType ${DiscountType.PERCENT}`);
    }
}