import { IsEnum, IsNumber, IsOptional, ValidationArguments } from "class-validator";
import { PointAccumulationEnum } from "../enum/point-accumulation.enum";
import { Validate,ValidatorConstraint,ValidatorConstraintInterface } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

@ValidatorConstraint({name:'LoyaltyValidator',async:false})
class LoyaltyLogicValidator implements ValidatorConstraintInterface{

    validate( _: any, args: ValidationArguments):boolean {
        const o=args.object as CreateLoyaltyDto;

        const ruleType=o.ruleType;

        switch(ruleType){
            case PointAccumulationEnum.POINTS_ON_FIRST_PURCHASE:
                return(
                    typeof o.pointsEarned==="number"
                    && typeof o.days==='undefined'
                    && typeof o.orderSpend==='undefined'
                )
            case PointAccumulationEnum.POINTS_PER_RUPEE_SPENT:
                return(
                    typeof o.orderSpend==='number'
                    && typeof o.pointsEarned==='number'
                    && typeof o.days==='undefined'
                )   
            case PointAccumulationEnum.DAILY_LOGIN_STREAKS:
                return(
                    typeof o.days==='number'
                    && typeof o.pointsEarned==='number'
                    && typeof o.orderSpend==='undefined'
                )
            default:
                return false;    
        }
    }

    defaultMessage(): string {
        return "Invalid Loyalty Rule Configration"
    }
}

export class CreateLoyaltyDto{

    @ApiProperty({example:`${PointAccumulationEnum.DAILY_LOGIN_STREAKS} | ${PointAccumulationEnum.POINTS_ON_FIRST_PURCHASE} | ${PointAccumulationEnum.POINTS_PER_RUPEE_SPENT}`})
    @IsEnum(PointAccumulationEnum)
    ruleType:PointAccumulationEnum;

    @ApiProperty({example:100})
    @IsNumber()
    @IsOptional()
    orderSpend:number;

    @ApiProperty({example:5})
    @IsNumber()
    @IsOptional()
    days:number;

    @ApiProperty({example:50})
    @IsNumber()
    pointsEarned:number;

    @Validate(LoyaltyLogicValidator)
    private _:any;
}