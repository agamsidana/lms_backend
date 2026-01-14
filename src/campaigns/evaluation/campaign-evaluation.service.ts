import { Injectable } from "@nestjs/common";
import { EvaluateDiscountDto } from "./dto/evaluate-discount.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { CampaignEntity } from "../entity/campaign.entity";
import { Repository } from "typeorm";
import { CampaignType } from "../enum/campaign-type.enum";
import { DiscountEvaluationService } from "./discount/discount.evaluation.service";
import { EvaluateInputDto } from "./dto/evaluate-input.dto";

@Injectable()
export class CampaingEvaluationService{

    constructor(@InjectRepository(CampaignEntity) private campaignRepo:Repository<CampaignEntity>,private discountEvaluationService:DiscountEvaluationService){}

    evaluateCampaign(campaign:CampaignEntity,evaluateInputDto:EvaluateInputDto){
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
               return this.discountEvaluationService.evaluateDiscount(campaign.discount,evaluateInputDto);

            default:
                return {eligible:false,discountAmount:0,freeShipping:false}
        }

    }

    async evaluateDiscount(evaluateDiscountDto:EvaluateDiscountDto){
        //find campaign that matches input campaignId
        const campaign=await this.campaignRepo.findOne({
            where:{id:evaluateDiscountDto.campaignId,type:CampaignType.DISCOUNT},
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
        if(!campaign) return{eligible:false,discountAmount:0,freeShipping:false,reason:'Discount Campaign Not Found'};

        return this.evaluateCampaign(campaign,evaluateDiscountDto);
    }

    async evaluateAllDiscount(evaluateInputDto:EvaluateInputDto){

        //Find All Active Campaigns
        const activeCampaigns=await this.campaignRepo.find({
            where:{isActive:true,type:CampaignType.DISCOUNT},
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

        // evaluate and get all discount results
        const results=activeCampaigns.map((campaign)=>this.evaluateCampaign(campaign,evaluateInputDto));

        // filter out only eligible ones 
        const eligible=results.filter((r)=>r?.eligible);

        // if there is no eligible at all directly return with a reason
        if(eligible.length===0) return{eligible:false,discountAmount:0,freeShipping:false,reason:"No Applicable campaign"};

        // find best suited discount for the user
        const best=eligible.reduce((best,current)=>{
            if(best && current && best.discountAmount>=current?.discountAmount) return best;
            else return current;
        });

        return best;
        
    }
}