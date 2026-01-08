import { IsNumber } from "class-validator";

export class EvaluateDiscountDto{

    @IsNumber()
    campaignId:number;

    @IsNumber()
    cartTotal:number;

    @IsNumber()
    itemsCount:number;
}