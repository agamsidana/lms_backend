import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { OrderRuleEntity } from "./order-rule.entity";

@Entity()
export class BulkPurchaseEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    minOrderValue:number;

    @Column()
    noOfItems:number;

    @Column({nullable:true})
    percent:number;

    @Column({nullable:true})
    amount:number;

    @OneToOne(()=>OrderRuleEntity,(orderRule)=>orderRule.bulkPurchase)
    @JoinColumn()
    orderRule:OrderRuleEntity;

}