import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { DiscountType } from "../enum/discount-type.enum";
import { CampaignEntity } from "src/campaigns/entity/campaign.entity";

@Entity({name:'discount'})
export class DiscountCouponEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:'enum',enum:DiscountType})
    type:DiscountType;

    @OneToOne(()=>CampaignEntity,(campaign)=> campaign.discount)
    @JoinColumn()
    campaign:CampaignEntity;
}