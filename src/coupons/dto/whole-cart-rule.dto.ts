import { IsNumber,ValidateIf} from "class-validator";

export class WholeCartRuleDto{

    @ValidateIf(o=> o.amount===undefined)
    @IsNumber()
    percent:number;

    @IsNumber()
    upto:number;

    @ValidateIf(o=>o.percent===undefined)
    @IsNumber()
    amount:number;
}