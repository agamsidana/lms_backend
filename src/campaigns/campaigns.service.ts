import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CampaignEntity } from './entity/campaign.entity';
import { Repository } from 'typeorm';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { DiscountCouponEntity } from 'src/coupons/entity/discount-coupon.entity';
import { CampaignType } from './enum/campaign-type.enum';

@Injectable()
export class CampaignsService {
    constructor(@InjectRepository(CampaignEntity) private campaignEntityRepository:Repository<CampaignEntity>){}

    async createDiscountCampaign(createDiscountCampaignDto:CreateDiscountCampaignDto){

        const discountCampaign=this.campaignEntityRepository.create({
            name:createDiscountCampaignDto.name,
            description:createDiscountCampaignDto.description,
            startDate:createDiscountCampaignDto.startDate,
            endDate:createDiscountCampaignDto.endDate,
            type:CampaignType.DISCOUNT
        });


        const discount=new DiscountCouponEntity()
        Object.assign(discount,createDiscountCampaignDto.discountDetails);

        discountCampaign.discount=discount;

       return await this.campaignEntityRepository.save(discountCampaign)
    }
}
