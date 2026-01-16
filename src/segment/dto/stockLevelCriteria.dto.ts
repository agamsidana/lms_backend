import { IsEnum, IsNumber } from "class-validator";
import { stockLevel } from "../enum/stock-level.enum";
import { ApiProperty } from "@nestjs/swagger";

export class StockLevelCriteriaDto{

    @ApiProperty({example:`${stockLevel.LOWSTOCK} | ${stockLevel.OUTOFSTOCK} | ${stockLevel.OVERSTOCKED}`})
    @IsEnum(stockLevel)
    stockLevel:stockLevel;

    @ApiProperty()
    @IsNumber()
    value:number;

    @ApiProperty()
    @IsNumber()
    timePeriod:number
}