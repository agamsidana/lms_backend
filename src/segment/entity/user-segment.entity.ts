import { Column, Entity,JoinColumn,OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserSegmentCriteria } from "../enum/user-segment-criteria.enum";
import { SegmentEntity } from "./segment.entity";
import { MemberCriteriaEntity } from "./member-criteria.entity";
import { EngagementCriteriaEntity } from "./engagement-criteria.entity";
import { DiscountCriteriaEntity } from "./discount-criteria.entity";
import { TransactionCriteriaEntity } from "./transaction-criteria.entity";

@Entity()
export class UserSegmentEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:'enum',enum:UserSegmentCriteria})
    criteria:UserSegmentCriteria;

    @OneToOne(()=>MemberCriteriaEntity,(memeberCriteria)=>memeberCriteria.userSegment,{cascade:['insert','remove']})
    memberCriteria:MemberCriteriaEntity;

    @OneToOne(()=>EngagementCriteriaEntity,(engagementCriteria)=>engagementCriteria.userSegment,{cascade:['insert','remove']})
    engagementCriteria:EngagementCriteriaEntity;

    @OneToOne(()=>DiscountCriteriaEntity,(discountCriteria)=>discountCriteria.userSegment,{cascade:['insert','remove']})
    discountCriteria:DiscountCriteriaEntity;

    @OneToOne(()=>TransactionCriteriaEntity,(transactionCriteria)=>transactionCriteria.userSegment,{cascade:['insert','remove']})
    transactionCriteria:TransactionCriteriaEntity;

    @OneToOne(()=>SegmentEntity,(segment)=>segment.userSegment,)
    @JoinColumn()
    segment:SegmentEntity;
    
}