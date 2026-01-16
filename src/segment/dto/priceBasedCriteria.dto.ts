import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class PriceBasedCriteriaDto{

    @ApiProperty()
    @IsNumber()
    minPrice:number;

    @ApiProperty()
    @IsNumber()
    maxPrice:number
}