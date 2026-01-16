import { IsEnum, ValidateNested } from "class-validator";
import { UserSegmentCriteria } from "../enum/user-segment-criteria.enum";
import { MemberCriteriaDto } from "./memberCriteria.dto";
import { Type } from "class-transformer";
import { EngagementCriteriaDto } from "./engagementCriteria.dto";
import { DiscountCriteriaDto } from "./discountCriteria.dto";
import { TransactionCriteriaDto } from "./transactionCriteria.dto";
import { ApiProperty } from "@nestjs/swagger";

export class UserSegmentDto{

    @ApiProperty()
    @ValidateNested()
    @Type(()=>MemberCriteriaDto)
    memberCriteria:MemberCriteriaDto;

    @ApiProperty()
    @ValidateNested()
    @Type(()=>EngagementCriteriaDto)
    engagementCriteria:EngagementCriteriaDto;

    @ApiProperty()
    @ValidateNested()
    @Type(()=>DiscountCriteriaDto)
    discountCriteria:DiscountCriteriaDto;

    @ApiProperty()
    @ValidateNested()
    @Type(()=>TransactionCriteriaDto)
    transactionCriteria:TransactionCriteriaDto;


}