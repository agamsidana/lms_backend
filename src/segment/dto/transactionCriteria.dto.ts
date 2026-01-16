import { IsEnum, IsISO8601, IsNumber } from "class-validator";
import { TransactionCriteriaTriggerType } from "../enum/transaction-criteria-triggerType.enum";
import { Operators } from "../enum/operators.emum";
import { ComparisonOperators } from "../enum/comparison-operators.enum";
import { ApiProperty } from "@nestjs/swagger";

export class TransactionCriteriaDto{

    @ApiProperty({example:`${TransactionCriteriaTriggerType.AVERAGE_ORDER_VALUE} | ${TransactionCriteriaTriggerType.PURCHASE_FREQUENCY} | ${TransactionCriteriaTriggerType.RECENT_PURCHASE_DATE} | ${TransactionCriteriaTriggerType.SPECIFIC_ITEMS_PURCHASED} | ${TransactionCriteriaTriggerType.TOTAL_AMOUNT_SPENT}`})
    @IsEnum(TransactionCriteriaTriggerType)
    triggerType:TransactionCriteriaTriggerType;

    @ApiProperty({example:`${Operators.IS} | ${Operators.ISAFTER} | ${Operators.ISBEFORE} | ${Operators.ISNOT}`})
    @IsEnum(Operators)
    operator:Operators;

    @ApiProperty({example:`${ComparisonOperators.EQUAL_TO} | ${ComparisonOperators.NOT_EQUAL_TO} | ${ComparisonOperators.LESS_THAN} | ${ComparisonOperators.GREATER_THAN} | ${ComparisonOperators.BETWEEN}`})
    @IsEnum(ComparisonOperators)
    comparisonOperator:ComparisonOperators;

    @ApiProperty({example:'2026-01-01T00:00:00Z'})
    @IsISO8601()
    fromDate:string;

    @ApiProperty({example:'2026-02-28T23:59:59Z'})
    @IsISO8601()
    toDate:string;

    @ApiProperty()
    @IsNumber()
    value:number;
}