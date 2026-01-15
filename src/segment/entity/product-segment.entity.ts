import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProductSegmentCriteria } from "../enum/product-segment-criteria.enum";
import { SegmentEntity } from "./segment.entity";
import { PriceBasedCriteriaEntity } from "./price-based-criteria.entity";
import { PurchaseFrequencyCriteriaEntity } from "./purchase-frequency-criteria.entity";
import { StockLevelCriteriaEntity } from "./stock-level-criteria.entity";
import { ProductInteractionCriteriaEntity } from "./product-interaction-criteria.entity";


@Entity()
export class ProductSegmentEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:'enum',enum:ProductSegmentCriteria})
    criteria:ProductSegmentCriteria;

    @OneToOne(()=>PriceBasedCriteriaEntity,(priceBasedCriteria)=>priceBasedCriteria.productSegment,{cascade:['insert','remove']})
    priceBasedCriteria:PriceBasedCriteriaEntity;

    @OneToOne(()=>PurchaseFrequencyCriteriaEntity,(purchaseFrequencyCriteria)=>purchaseFrequencyCriteria.productSegment,{cascade:['insert','remove']})
    purchaseFrequencyCriteria:PurchaseFrequencyCriteriaEntity;

    @OneToOne(()=>StockLevelCriteriaEntity,(stockLevelCriteria)=>stockLevelCriteria.productSegment,{cascade:['insert','remove']})
    stockLevelCriteria:StockLevelCriteriaEntity;

    @OneToOne(()=>ProductInteractionCriteriaEntity,(productInteractionCriteria)=>productInteractionCriteria.productSegment,{cascade:['insert','remove']})
    productInteractionCriteria:ProductInteractionCriteriaEntity;

    @OneToOne(()=>SegmentEntity,(segment)=>segment.productSegment)
    @JoinColumn()
    segment:SegmentEntity;
    
}