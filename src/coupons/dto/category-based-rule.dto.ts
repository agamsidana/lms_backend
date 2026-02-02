import { IsNumber, IsOptional, IsString } from "class-validator";

export class CategoryBasedRuleDto{

    @IsString()
    name:string;

    @IsNumber()
    @IsOptional()
    percent:number;

    @IsNumber()
    @IsOptional()
    amount:number;

    @IsNumber()
    minOrderValue:number;

    @IsNumber()
    upto:number;

}