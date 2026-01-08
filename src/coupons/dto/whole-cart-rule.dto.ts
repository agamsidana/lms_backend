import { IsNumber,IsOptional,Max,Validate,ValidateIf} from "class-validator";
import { ValidatorConstraint,ValidatorConstraintInterface,ValidationArguments } from "class-validator";

@ValidatorConstraint({name:'wholeCartDiscountLogin',async:false})
class wholeCartDiscountLogicValidator implements ValidatorConstraintInterface{

    validate( _: any, args: ValidationArguments):boolean {

        const o=args.object as WholeCartRuleDto;

        const hasAmount=o.amount;
        const hasPercent=o.percent;

        if(hasAmount && hasPercent) return false;

        if(!hasAmount && !hasPercent) return false;

        return true;
        
    }

    defaultMessage():string{
        return `Whole cart Rule Invalid: 1) provide either amount or percent 2) Do not combine both amount and percent`
    }

}

export class WholeCartRuleDto{

    @ValidateIf(o=> o.amount===undefined)
    @IsOptional()
    @Max(100)
    @IsNumber()
    percent:number;

    @IsNumber()
    upto:number;

    @ValidateIf(o=>o.percent===undefined)
    @IsNumber()
    @IsOptional()
    amount:number;

    @Validate(wholeCartDiscountLogicValidator)
    private _:any;
}