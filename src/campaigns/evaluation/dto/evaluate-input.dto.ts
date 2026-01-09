import { IsNumber } from "class-validator";

export class EvaluateInputDto{

    @IsNumber()
    cartTotal:number;

    @IsNumber()
    itemsCount:number;
    
}