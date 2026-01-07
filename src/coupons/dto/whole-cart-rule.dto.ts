import { IsNumber,IsOptional,ValidateIf} from "class-validator";

export class WholeCartRuleDto{

    @ValidateIf(o=> o.amount===undefined)
    @IsOptional()
    @IsNumber()
    percent:number;

    @IsNumber()
    upto:number;

    @ValidateIf(o=>o.percent===undefined)
    @IsNumber()
    amount:number;
}