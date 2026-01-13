import { ApiProperty } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import { IsDefined, IsISO8601, IsOptional, IsString, ValidateNested } from "class-validator";
import { CreateLoyaltyDto } from "src/loyalty/dto/create-loyalty.dto";
import { CreateNotificationDto } from "src/notification/dto/create-notification.dto";

export class CreateLoyaltyCampaignDto{

    @ApiProperty()
    @IsString()
    name:string;

    @ApiProperty({example:'optional'})
    @IsString()
    @IsOptional()
    description:string;

    @ApiProperty({example:'2026-01-01T00:00:00Z'})
    @Transform(({value})=>new Date(value).toISOString())
    @IsISO8601()
    startDate:string;

    @ApiProperty({example:'2026-02-28T23:59:59Z'})
    @Transform(({value})=>new Date(value).toISOString())
    @IsISO8601()
    endDate:string;

    @ApiProperty({type:()=>CreateLoyaltyDto})
    @IsDefined()
    @ValidateNested()
    @Type(()=>CreateLoyaltyDto)
    loyaltyDetails:CreateLoyaltyDto;

    @ApiProperty({type:()=>CreateNotificationDto})
    @IsDefined()
    @ValidateNested()
    @Type(()=>CreateNotificationDto)
    notification:CreateNotificationDto;

}