import { IsEnum, ValidateNested } from "class-validator";
import { ProductSegmentCriteria } from "../enum/product-segment-criteria.enum";
import { PriceBasedCriteriaDto } from "./priceBasedCriteria.dto";
import { Type } from "class-transformer";
import { PurchaseFrequencyCriteriaDto } from "./purchaseFrequencyCriteria.dto";
import { StockLevelCriteriaDto } from "./stockLevelCriteria.dto";
import { ProductInteractionCriteriaDto } from "./productInteractionCriteria.dto";
import { ApiProperty } from "@nestjs/swagger";

export class ProductSegmentDto{

    @ApiProperty()
    @ValidateNested()
    @Type(()=>PriceBasedCriteriaDto)
    priceBasedCriteria:PriceBasedCriteriaDto;

    @ApiProperty()
    @ValidateNested()
    @Type(()=>PurchaseFrequencyCriteriaDto)
    purchaseFrequencyCriteria:PurchaseFrequencyCriteriaDto;

    @ApiProperty()
    @ValidateNested()
    @Type(()=>StockLevelCriteriaDto)
    stockLevelCriteria:StockLevelCriteriaDto;

    @ApiProperty()
    @ValidateNested()
    @Type(()=>ProductInteractionCriteriaDto)
    productInteractionCriteria:ProductInteractionCriteriaDto;

}