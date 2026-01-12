import { IsBoolean, IsEnum, IsNumber, IsOptional, ValidationArguments } from "class-validator";
import { RedemtionType } from "../enum/redemption-type.enum";
import { UserEligiblity } from "../enum/user-eligiblity.enum";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { ValidatorConstraint,ValidatorConstraintInterface,Validate } from "class-validator";

@ValidatorConstraint({name:'RedemptionRulesValidator',async:false})
class RedemptionRulesLogicValidator implements ValidatorConstraintInterface{
    validate( _: any, args: ValidationArguments):boolean {

        const o=args.object as RedemptionRulesDto;

        const hasMaxUses=o.maxUses;
        const hasUserLimit=o.userLimit;

        console.log(o.isUnlimitedUses,hasMaxUses);

        if(o.isUnlimitedUses && hasMaxUses) return false;
        if(hasUserLimit && o.userEligiblity!==UserEligiblity.LIMITUSER) return false;

        return true;

    }

    defaultMessage(): string {

        return 'Redemption Rules Invalid: 1) both unlimitedUses and maxUses cannot exist together 2) userLimit can only exist in case of LIMIT USER'
    }
}

export class RedemptionRulesDto{

    @ApiProperty()
    @IsBoolean()
    isUnlimitedUses:boolean;

    @ApiProperty({enum:RedemtionType,example:`${RedemtionType.INSTANTLY} | ${RedemtionType.ONNEXTORDER}`})
    @IsEnum(RedemtionType)
    redemptionType:RedemtionType;

    @ApiPropertyOptional()
    @IsNumber()
    @IsOptional()
    maxUses?:number;

    @ApiProperty({enum:UserEligiblity,example:`${UserEligiblity.OLDUSER} | ${UserEligiblity.NEWUSER} | ${UserEligiblity.LIMITUSER}`})
    @IsEnum(UserEligiblity)
    userEligiblity:UserEligiblity;

    @ApiProperty()
    @IsNumber()
    @IsOptional()
    userLimit:number;

    @Validate(RedemptionRulesLogicValidator)
    private _:any;

}