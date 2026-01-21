import { IsEnum, IsNumber } from 'class-validator';
import { EngagementCriteriaTriggerType } from '../enum/engagement-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { ApiProperty } from '@nestjs/swagger';

export class EngagementCriteriaDto {
  @ApiProperty({
    example: `${EngagementCriteriaTriggerType.ANY_COMMUNICATION} | ${EngagementCriteriaTriggerType.ANY_EMAIL} | ${EngagementCriteriaTriggerType.ANY_PUSHNOTIFICATION} | ${EngagementCriteriaTriggerType.ANY_SMS} | ${EngagementCriteriaTriggerType.ANY_WHATSAPP}`,
  })
  @IsEnum(EngagementCriteriaTriggerType)
  triggerType: EngagementCriteriaTriggerType;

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

  @ApiProperty()
  @IsNumber()
  value: number;
}
