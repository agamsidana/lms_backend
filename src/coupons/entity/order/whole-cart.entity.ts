import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { OrderRuleEntity } from "./order-rule.entity";

@Entity()
export class WholeCartEntity{

    @PrimaryGeneratedColumn()
    id:number

    @Column({nullable:true})
    percent:number;

    @Column()
    upto:number;

    @Column({nullable:true})
    amount:number

    @OneToOne(()=>OrderRuleEntity,(orderRule)=>orderRule.wholeCart)
    @JoinColumn()
    orderRule:OrderRuleEntity;
}