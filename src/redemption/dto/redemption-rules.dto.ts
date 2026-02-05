import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { RedemtionType } from '../enum/redemption-type.enum';
import { UserEligiblity } from '../enum/user-eligiblity.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ReccuringType } from '../enum/recurring-type.enum';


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
  userLimit?: number;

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
  reccuringValidity?: ReccuringType;
}
