import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { RuleType } from "../order/enum/ruletype.enum";
import { DiscountCouponEntity } from "../discount-coupon.entity";

@Entity()
export class ShippingRuleEntity{

    @PrimaryGeneratedColumn()
    id:number;
    
    @Column({type:'enum',enum:RuleType})
    ruleType:RuleType;

    @Column()
    minOrderAmount:number;

    @OneToOne(()=>DiscountCouponEntity,(discountCoupon)=>discountCoupon.shippingRule,{onDelete:'CASCADE'})
    @JoinColumn()
    discountCoupon:DiscountCouponEntity;
}