import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  Validate,
  IsString,
} from 'class-validator';
import { RedemtionType } from '../enum/redemption-type.enum';
import { UserEligiblity } from '../enum/user-eligiblity.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ReccuringType } from '../enum/recurring-type.enum';

@ValidatorConstraint({ name: 'RedemptionRulesValidator', async: false })
class RedemptionRulesLogicValidator implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments): boolean {
    const o = args.object as RedemptionRulesDto;

    const hasMaxUses = o.maxUses;
    const hasUserLimit = o.userLimit;

    if (o.isUnlimitedUses && hasMaxUses) return false;
    if (hasUserLimit && o.userEligiblity !== UserEligiblity.LIMITUSER)
      return false;

    return true;
  }

  defaultMessage(): string {
    return 'Redemption Rules Invalid: 1) both unlimitedUses and maxUses cannot exist together 2) userLimit can only exist in case of LIMIT USER';
  }
}

export class RedemptionRulesDto {
  @ApiProperty()
  @IsBoolean()
  isUnlimitedUses: boolean;

  @ApiProperty({
    enum: RedemtionType,
    example: `${RedemtionType.INSTANTLY} | ${RedemtionType.ONNEXTORDER}`,
  })
  @IsEnum(RedemtionType)
  redemptionType: RedemtionType;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  maxUses?: number;

  @ApiProperty({
    enum: UserEligiblity,
    example: `${UserEligiblity.OLDUSER} | ${UserEligiblity.NEWUSER} | ${UserEligiblity.LIMITUSER}`,
  })
  @IsEnum(UserEligiblity)
  userEligiblity: UserEligiblity;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  userLimit: number;

  @ApiProperty()
  @IsString()
  validDays: string;

  @ApiProperty()
  @IsString()
  validTimeStart: string;

  @ApiProperty()
  @IsString()
  validTimeEnd: string;

  @ApiProperty()
  @IsBoolean()
  isReccuring: boolean;

  @ApiProperty()
  @IsOptional()
  @IsEnum(ReccuringType)
  reccuringValidity: ReccuringType;

  @Validate(RedemptionRulesLogicValidator)
  private _: any;
}
