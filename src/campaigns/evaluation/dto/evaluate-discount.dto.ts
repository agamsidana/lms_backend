import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class EvaluateDiscountDto{

    @ApiProperty()
    @IsNumber()
    campaignId:number;

    @ApiProperty()
    @IsNumber()
    cartTotal:number;

    @ApiProperty()
    @IsNumber()
    itemsCount:number;
}