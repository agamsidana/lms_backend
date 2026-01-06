import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { RuleType } from "./enum/ruletype.enum";
import { DiscountCouponEntity } from "../discount-coupon.entity";
import { WholeCartEntity } from "./whole-cart.entity";
import { CartTotalCustomEntity } from "./cart-total-custom.entity";
import { BulkPurchaseEntity } from "./bulk-purchase.entity";


@Entity()
export class OrderRuleEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:'enum',enum:RuleType})
    ruleType:RuleType;

    @OneToOne(()=>WholeCartEntity,(wholeCart)=>wholeCart.orderRule,{cascade:true})
    wholeCart:WholeCartEntity;

    @OneToOne(()=>CartTotalCustomEntity,(cartcustom)=>cartcustom.orderRule,{cascade:true})
    cartTotalCustom:CartTotalCustomEntity;

    @OneToOne(()=>BulkPurchaseEntity,(bulkPurchase)=>bulkPurchase.orderRule,{cascade:true})
    bulkPurchase:BulkPurchaseEntity;

    @OneToOne(()=>DiscountCouponEntity,(DiscountCoupon)=>DiscountCoupon.orderRule)
    @JoinColumn()
    discountCoupon:DiscountCouponEntity;
}