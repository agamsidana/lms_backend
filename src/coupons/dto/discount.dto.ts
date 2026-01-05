import { IsEnum } from "class-validator";
import { DiscountType } from "../enum/discount-type.enum";
import { Transform } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

export class DiscountDto{

    @ApiProperty()
    @Transform(({value})=> value.toUpperCase())
    @IsEnum(DiscountType)
    type:DiscountType;
}