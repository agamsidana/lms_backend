import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CampaignEntity } from './entity/campaign.entity';
import { Repository } from 'typeorm';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { DiscountCouponEntity } from 'src/coupons/entity/discount-coupon.entity';
import { CampaignType } from './enum/campaign-type.enum';
import { OrderRuleEntity } from 'src/coupons/entity/order/order-rule.entity';
import { RuleType } from 'src/coupons/entity/order/enum/ruletype.enum';
import { validateWithDto } from 'src/common/utils/validate-with-dto.util';
import { WholeCartEntity } from 'src/coupons/entity/order/whole-cart.entity';
import { CartTotalCustomEntity } from 'src/coupons/entity/order/cart-total-custom.entity';
import { BulkPurchaseEntity } from 'src/coupons/entity/order/bulk-purchase.entity';
import { WholeCartRuleDto } from 'src/coupons/dto/whole-cart-rule.dto';
import { CartTotalCustomRuleDto } from 'src/coupons/dto/cart-total-custom-rule.dto';
import { BulkPurchaseRuleDto } from 'src/coupons/dto/bulk-purchase-rule.dto';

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
        discount.type=createDiscountCampaignDto.discountDetails.type;
        discount.discountCategory=createDiscountCampaignDto.discountDetails.discountCategory;

        const ruleDto=createDiscountCampaignDto.discountDetails.rule;
        if(ruleDto.category!==discount.discountCategory){
            throw new BadRequestException('Discount category and rule Category must match');
        }

        const orderRule=new OrderRuleEntity();
        orderRule.ruleType=ruleDto.ruleType;

        switch(ruleDto.ruleType){
            case RuleType.WHOLE_CART:{
               const validated=validateWithDto(WholeCartRuleDto,ruleDto.ruleConfig);

               const wholeCart=new WholeCartEntity();
               Object.assign(wholeCart,validated);

               orderRule.wholeCart=wholeCart;
               break;
            }

            case RuleType.CART_CUSTOM:{
                const validated=validateWithDto(CartTotalCustomRuleDto,ruleDto.ruleConfig);

                const cartCustom=new CartTotalCustomEntity();
                Object.assign(cartCustom,validated);

                orderRule.cartTotalCustom=cartCustom;
                break;
            }

            case RuleType.BULK:{
                const validated=validateWithDto(BulkPurchaseRuleDto,ruleDto.ruleConfig)

                const bulk=new BulkPurchaseEntity();
                Object.assign(bulk,validated);

                orderRule.bulkPurchase=bulk;
                break;
            }

        }
       discount.orderRule=orderRule;
       discountCampaign.discount=discount;
       return await this.campaignEntityRepository.save(discountCampaign)
    }
}
