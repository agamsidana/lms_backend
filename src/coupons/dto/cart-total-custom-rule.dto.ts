import { IsNumber, IsOptional, ValidateIf,ValidatorConstraint,ValidatorConstraintInterface,ValidationArguments, Validate, IsEnum } from "class-validator";
import { DiscountType } from "../enum/discount-type.enum";

@ValidatorConstraint({name:'cartTotalCustomDiscountLogic', async:false})
class cartTotalCustomLogicValidator implements ValidatorConstraintInterface{

    validate( _: any, args: ValidationArguments): boolean {

        console.log('entered');

        const o=args.object as CartTotalCustomRuleDto;

        const valueType=o.valueType;

        if(valueType=="AMOUNT"){
            if(o.minPercent || o.maxPercent) return false;
        }

        if(valueType=="PERCENT"){
            if(o.minAmount || o.maxAmount) return false;
        }

        const hasMinAmount=o.minAmount;
        const hasMaxAmount=o.maxAmount;
        const hasMinPercent=o.minPercent;
        const hasMaxPercent=o.maxPercent;

        if(!hasMinAmount && !hasMaxAmount && !hasMaxPercent && !hasMinPercent) return false;

        if(hasMinAmount && !hasMaxAmount) return false;
        if(hasMaxAmount && !hasMinAmount) return false;

        if(hasMinPercent && !hasMaxPercent) return false;
        if(hasMaxPercent && !hasMinPercent) return false;
        
        if(hasMinAmount && (hasMinPercent || hasMaxPercent)) return false;
        if(hasMaxAmount && (hasMinPercent || hasMaxPercent)) return false;

        if(hasMinPercent && (hasMinAmount || hasMaxAmount)) return false;
        if(hasMaxPercent && (hasMinAmount || hasMaxAmount)) return false;


        return true
    }

    defaultMessage(): string {
        return "Cart Total Custom Rule Invalid: 1) provide either minAmount and maxAmount OR minPercent and maxPercent 2) Do not combine percent fields and amount fields 3) valueType must match provided fields" ;
    }

}




export class CartTotalCustomRuleDto{

    @IsNumber()
    upto:number;

    @IsEnum(DiscountType)
    valueType:DiscountType;

    @IsNumber()
    orderValue:number;

    @ValidateIf(o=>o.minPercent===undefined && o.maxPercent===undefined)
    @IsOptional()
    @IsNumber()
    minAmount:number;

    @ValidateIf(o=>o.minPercent===undefined && o.maxPercent===undefined)
    @IsOptional()
    @IsNumber()
    maxAmount:number;

    @ValidateIf(o=>o.minAmount===undefined && o.maxAmount===undefined)
    @IsOptional()
    @IsNumber()
    minPercent:number;

    @ValidateIf(o=>o.minAmount===undefined && o.maxAmount===undefined)
    @IsOptional()
    @IsNumber()
    maxPercent:number;

    @Validate(cartTotalCustomLogicValidator)
    private _:any;


}