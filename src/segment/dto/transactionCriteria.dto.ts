import {
  IsEnum,
  IsISO8601,
  IsNumber,
  IsOptional,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { TransactionCriteriaTriggerType } from '../enum/transaction-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { ApiProperty } from '@nestjs/swagger';

@ValidatorConstraint({
  name: 'TransactionCriteriaLogicValidator',
  async: false,
})
class TransactionCriteriaLogicValidator implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments): boolean {
    const o = args.object as TransactionCriteriaDto;

    const hasFromDate = o.fromDate;
    const hasToDate = o.toDate;

    if (
      o.comparisonOperator === ComparisonOperators.BETWEEN &&
      (!hasFromDate || !hasToDate)
    )
      return false;
    if (
      o.comparisonOperator !== ComparisonOperators.BETWEEN &&
      (hasFromDate || hasToDate)
    )
      return false;

    return true;
  }
  defaultMessage(): string {
    return 'Invalid fields Selection in TransactionCriteria';
  }
}

export class TransactionCriteriaDto {
  @ApiProperty({
    example: `${TransactionCriteriaTriggerType.AVERAGE_ORDER_VALUE} | ${TransactionCriteriaTriggerType.PURCHASE_FREQUENCY} | ${TransactionCriteriaTriggerType.RECENT_PURCHASE_DATE} | ${TransactionCriteriaTriggerType.SPECIFIC_ITEMS_PURCHASED} | ${TransactionCriteriaTriggerType.TOTAL_AMOUNT_SPENT}`,
  })
  @IsEnum(TransactionCriteriaTriggerType)
  triggerType: TransactionCriteriaTriggerType;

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
  @IsOptional()
  @IsISO8601()
  fromDate: string;

  @ApiProperty({ example: '2026-02-28T23:59:59Z' })
  @IsOptional()
  @IsISO8601()
  toDate: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  value: number;

  @Validate(TransactionCriteriaLogicValidator)
  private _: any;
}
