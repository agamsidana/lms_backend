import { IsEnum, IsNumber } from "class-validator";
import { FrequencyType } from "../enum/frequency-type.enum";
import { ApiProperty } from "@nestjs/swagger";

export class PurchaseFrequencyCriteriaDto{

    @ApiProperty({example:`${FrequencyType.HIGH_FREQUENCY} | ${FrequencyType.OCCASIONAL} | ${FrequencyType.REAR} | ${FrequencyType.REGULAR}`})
    @IsEnum(FrequencyType)
    frequencyType:FrequencyType;

    @ApiProperty()
    @IsNumber()
    minPurchaseCount:number;

    @ApiProperty()
    @IsNumber()
    timeValue:number;

}