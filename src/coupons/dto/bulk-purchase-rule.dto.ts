import { IsNumber, IsOptional, ValidateIf } from "class-validator";

export class BulkPurchaseRuleDto{

    @IsNumber()
    minOrderValue:number;

    @IsNumber()
    noOfItems:number;

    @ValidateIf(o=>o.amount===undefined)
    @IsNumber()
    @IsOptional()
    percent:number;

    @ValidateIf(o=>o.percent===undefined)
    @IsNumber()
    @IsOptional()
    amount:number;
}