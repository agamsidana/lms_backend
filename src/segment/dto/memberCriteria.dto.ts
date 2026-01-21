import {
  IsEnum,
  IsISO8601,
  IsOptional,
  IsString,
  ValidationArguments,
} from 'class-validator';
import { MemberCriteriaTriggerType } from '../enum/member-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { ApiProperty } from '@nestjs/swagger';
import {
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'MemberCriteriaLogicValidator', async: false })
class MemberCriteriaLogicValidator implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments): boolean {
    const o = args.object as MemberCriteriaDto;

    const hasFromDate = o.fromDate;
    const hasToDate = o.toDate;
    const hasValue = o.value;

    if (
      o.comparisonOperator !== ComparisonOperators.BETWEEN &&
      (hasFromDate || hasToDate)
    )
      return false;
    if (
      o.comparisonOperator === ComparisonOperators.BETWEEN &&
      (!hasFromDate || !hasToDate)
    )
      return false;

    if (o.comparisonOperator === ComparisonOperators.BETWEEN && hasValue)
      return false;

    return true;
  }
  defaultMessage(): string {
    return 'Invalid fields Selection in MemberCriteria';
  }
}

export class MemberCriteriaDto {
  @ApiProperty({
    example: `${MemberCriteriaTriggerType.ANNIVERSARY} | ${MemberCriteriaTriggerType.BIRTHDAY} | ${MemberCriteriaTriggerType.LOYALTY_ENROLLED_DATE} | ${MemberCriteriaTriggerType.LOYALTY_TIER}`,
  })
  @IsEnum(MemberCriteriaTriggerType)
  triggerType: MemberCriteriaTriggerType;

  @ApiProperty({
    example: `${Operators.IS} | ${Operators.ISAFTER} | ${Operators.ISBEFORE} | ${Operators.ISNOT}`,
  })
  @IsEnum(Operators)
  operator: Operators;

  @ApiProperty({
    example: `${ComparisonOperators.EQUAL_TO} | ${ComparisonOperators.NOT_EQUAL_TO} | ${ComparisonOperators.LESS_THAN} | ${ComparisonOperators.GREATER_THAN} | ${ComparisonOperators.BETWEEN}`,
  })
  @IsEnum(ComparisonOperators)
  comparisonOperator: ComparisonOperators;

  @ApiProperty({ example: '2026-01-01T00:00:00Z' })
  @IsISO8601()
  @IsOptional()
  fromDate: string;

  @ApiProperty({ example: '2026-02-28T23:59:59Z' })
  @IsISO8601()
  @IsOptional()
  toDate: string;

  @ApiProperty({ example: '2026-02-28T23:59:59Z' })
  @IsISO8601()
  @IsOptional()
  date: Date;

  @ApiProperty()
  @IsString()
  @IsOptional()
  value: string;

  @Validate(MemberCriteriaLogicValidator)
  private _: any;
}
