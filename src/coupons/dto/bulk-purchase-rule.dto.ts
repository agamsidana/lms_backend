import { IsNumber, IsOptional, ValidateIf,ValidatorConstraint,ValidatorConstraintInterface,ValidationArguments, Validate, IsEnum} from "class-validator";
import { DiscountType } from "../enum/discount-type.enum";

@ValidatorConstraint({name:'bulkPurchaseDiscountLogic',async:false})
class bulkPurchaseDiscountLogicValidator implements ValidatorConstraintInterface{
    validate( _: any, args: ValidationArguments):boolean {

        const o=args.object as BulkPurchaseRuleDto;

        const valueType=o.valueType;

        if(valueType=="PERCENT"){
            if(o.amount) return false;
        }

        if(valueType=="AMOUNT"){
            if(o.percent) return false;  
        }

        const hasPercent=o.percent;
        const hasAmount=o.amount;

        if(!hasPercent && !hasAmount) return false;
        if(hasPercent && hasAmount) return false;

        return true;
    }

    defaultMessage(): string {
        return "Bulk Purchase Rule Invalid: 1) provide either amount or percent. 2) Do not combine both amount and percent 3) valueType must match provided fields"
    }
}

export class BulkPurchaseRuleDto{

    @IsEnum(DiscountType)
    valueType:DiscountType;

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

    @Validate(bulkPurchaseDiscountLogicValidator)
    private _:any;
}