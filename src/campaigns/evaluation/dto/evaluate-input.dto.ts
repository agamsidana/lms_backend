import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class EvaluateInputDto{

    @ApiProperty()
    @IsNumber()
    cartTotal:number;

    @ApiProperty()
    @IsNumber()
    itemsCount:number;
    
}