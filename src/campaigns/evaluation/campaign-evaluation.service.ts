import { Injectable } from "@nestjs/common";
import { EvaluateDiscountDto } from "./dto/evaluate-discount.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { CampaignEntity } from "../entity/campaign.entity";
import { Repository } from "typeorm";
import { CampaignType } from "../enum/campaign-type.enum";
import { DiscountEvaluationService } from "./discount/discount.evaluation.service";

@Injectable()
export class CampaingEvaluationService{

    constructor(@InjectRepository(CampaignEntity) private campaignRepo:Repository<CampaignEntity>,private discountEvaluationService:DiscountEvaluationService){}

    async evaluate(evaluateDiscountDto:EvaluateDiscountDto){
        //find campaign that matches input campaignId
        const campaign=await this.campaignRepo.findOne({
            where:{id:evaluateDiscountDto.campaignId},
            relations:{
                discount:{
                    orderRule:{
                        wholeCart:true,
                        bulkPurchase:true,
                        cartTotalCustom:true
                    },
                    shippingRule:true
                }
            }
        });

        //if campaign not present means no discount at all
        if(!campaign) return{eligible:false,discountAmount:0,freeShipping:false,reason:'Campaign Not Found'};

        //Time validation
        const now=new Date() //current date

        //campaign ISO string to date
        const start=new Date(campaign.startDate);
        const end=new Date(campaign.endDate);

        //Compare
        if(now<start || now>end){
            return{
                eligible:false,
                discountAmount:0,
                freeShipping:false,
                reason:'Campaign Not Active'
            }
        }

        const campaignType=campaign.type;

        switch(campaignType){
            case CampaignType.DISCOUNT:
               return this.discountEvaluationService.evaluateDiscount(campaign.discount,evaluateDiscountDto);
        }


    }
}