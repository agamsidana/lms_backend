import { IsEnum, IsNumber,IsOptional,Max,Validate,ValidateIf} from "class-validator";
import { ValidatorConstraint,ValidatorConstraintInterface,ValidationArguments } from "class-validator";
import { DiscountCategory } from "../enum/discount-category.enum";
import { DiscountType } from "../enum/discount-type.enum";

@ValidatorConstraint({name:'wholeCartDiscountLogin',async:false})
class wholeCartDiscountLogicValidator implements ValidatorConstraintInterface{

    validate( _: any, args: ValidationArguments):boolean {

        const o=args.object as WholeCartRuleDto;

        const valueType=o.valueType;

        if(valueType=="PERCENT"){
            if(o.amount) return false;
        }

        if(valueType=="AMOUNT"){
            if(o.percent) return false;
        }

        const hasAmount=o.amount;
        const hasPercent=o.percent;

        if(hasAmount && hasPercent) return false;

        if(!hasAmount && !hasPercent) return false;

        return true;
        
    }

    defaultMessage():string{
        return `Whole cart Rule Invalid: 1) provide either amount or percent 2) Do not combine both amount and percent 3) valueType must match provided fields`
    }

}

export class WholeCartRuleDto{

    @IsEnum(DiscountType)
    valueType:DiscountType;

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