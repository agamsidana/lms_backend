import { IsEnum, IsOptional, IsString, ValidateNested } from "class-validator";
import { SegmentType } from "../enum/segment-type.enum";
import {Type } from "class-transformer";
import { UserSegmentDto } from "./userSegment.dto";
import { ApiProperty } from "@nestjs/swagger";
import { ProductSegmentDto } from "./productSegment.dto";

export class CreateSegmentDto{

    @ApiProperty()
    @IsString()
    name:string;

    @ApiProperty({example:'optional'})
    @IsString()
    @IsOptional()
    description:string;

    @ApiProperty({example:`${SegmentType.USER_SEGMENT} | ${SegmentType.PRODUCT_SEGMENT}`})
    @IsEnum(SegmentType)
    type:SegmentType;

    @ApiProperty({type:()=>UserSegmentDto})
    @IsOptional()
    @ValidateNested()
    @Type(()=>UserSegmentDto)
    userSegment:UserSegmentDto;

    @ApiProperty({type:()=>ProductSegmentDto})
    @IsOptional()
    @ValidateNested()
    @Type(()=>ProductSegmentDto)
    productSegment:ProductSegmentDto
}