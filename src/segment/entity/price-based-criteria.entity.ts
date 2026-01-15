import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProductSegmentEntity } from "./product-segment.entity";

@Entity()
export class PriceBasedCriteriaEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    minPrice:number;

    @Column()
    maxPrice:number;

    @OneToOne(()=>ProductSegmentEntity,(productSegment)=>productSegment.priceBasedCriteria)
    productSegment:ProductSegmentEntity;
}