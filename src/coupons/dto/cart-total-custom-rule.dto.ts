import { IsNumber, ValidateIf } from "class-validator";

export class CartTotalCustomRuleDto{

    @IsNumber()
    upto:number;

    @IsNumber()
    orderValue:number;

    @ValidateIf(o=>o.minPercent===undefined && o.maxPercent===undefined)
    @IsNumber()
    minAmount:number;

    @ValidateIf(o=>o.minPercent===undefined && o.maxPercent===undefined)
    @IsNumber()
    maxAmount:number;

    @ValidateIf(o=>o.minAmount===undefined && o.maxAmount===undefined)
    @IsNumber()
    minPercent:number;

    @ValidateIf(o=>o.minAmount===undefined && o.maxAmount===undefined)
    @IsNumber()
    maxPercent:number;
}