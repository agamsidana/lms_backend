import { IsNumber, IsOptional, IsString } from "class-validator";

export class BrandBasedRuleDto{

    @IsString()
    name:string;

    @IsOptional()
    @IsNumber()
    percent:number;

    @IsOptional()
    @IsNumber()
    amount:number;

    @IsNumber()
    minOrderValue:number;

    @IsNumber()
    upto:number;
    
}