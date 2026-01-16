import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SegmentEntity } from './entity/segment.entity';
import { Repository } from 'typeorm';
import { CreateSegmentDto } from './dto/createSegment.dto';
import { SegmentType } from './enum/segment-type.enum';
import { MemberCriteriaEntity } from './entity/member-criteria.entity';
import { EngagementCriteriaEntity } from './entity/engagement-criteria.entity';
import { TransactionCriteriaEntity } from './entity/transaction-criteria.entity';
import { PriceBasedCriteriaEntity } from './entity/price-based-criteria.entity';
import { PurchaseFrequencyCriteriaEntity } from './entity/purchase-frequency-criteria.entity';
import { StockLevelCriteriaEntity } from './entity/stock-level-criteria.entity';
import { DiscountCriteriaEntity } from './entity/discount-criteria.entity';
import { UserSegmentEntity } from './entity/user-segment.entity';
import { ProductSegmentEntity } from './entity/product-segment.entity';
import { ProductInteractionCriteriaEntity } from './entity/product-interaction-criteria.entity';

@Injectable()
export class SegmentService {

    constructor(@InjectRepository(SegmentEntity) private segmentRepo:Repository<SegmentEntity>){}

   async createSegment(createSegmentDto:CreateSegmentDto){

        // step-1:Create Segment Entity(top-level Container)
        // with only basic details
        const segment=this.segmentRepo.create({
            name:createSegmentDto.name,
            description:createSegmentDto.description,
            type:createSegmentDto.type,
        });

        // throw an error if segment.type did not get matched with provided segment
        if(createSegmentDto.type==SegmentType.USER_SEGMENT && createSegmentDto.productSegment){
            throw new BadRequestException('segment type must match with provided segmentType')
        }
        if(createSegmentDto.type==SegmentType.PRODUCT_SEGMENT && createSegmentDto.type){
            throw new BadRequestException('segment type must match with provided segmentType')
        }

        // throw an error if both userSegment and productSegment is Present
        if(createSegmentDto.userSegment && createSegmentDto.productSegment){
            throw new BadRequestException('Both userSegment and ProductSegment cannot exist together');
        }

        // throw an error if both userSegment and productSegment is not present
        if(!createSegmentDto.userSegment && !createSegmentDto.productSegment){
            throw new BadRequestException('atleast one segment type must be there')
        }

        //Step-2:Assign criterias to its related segment

        //if userSegment is present
        if(segment.type==SegmentType.USER_SEGMENT){

            // firstly create userSegment
            const userSegment=new UserSegmentEntity();

            //if userSegment has memberCriteria
            if(createSegmentDto.userSegment.memberCriteria){
                const memberCriteria=new MemberCriteriaEntity();
                Object.assign(memberCriteria,createSegmentDto.userSegment.memberCriteria);
                userSegment.memberCriteria=memberCriteria;
            }

            //if userSegment has engagementCriteria
            if(createSegmentDto.userSegment.engagementCriteria){
                const engagementCriteria=new EngagementCriteriaEntity();
                Object.assign(engagementCriteria,createSegmentDto.userSegment.engagementCriteria);
                userSegment.engagementCriteria=engagementCriteria;
            }

            //if userSegment has discountCriteria
            if(createSegmentDto.userSegment.discountCriteria){
                const discountCriteria=new DiscountCriteriaEntity();
                Object.assign(discountCriteria,createSegmentDto.userSegment.discountCriteria);
                userSegment.discountCriteria=discountCriteria;
            }

             //if userSegment has transactionCriteria
            if(createSegmentDto.userSegment.transactionCriteria){
                const transactionCriteria=new TransactionCriteriaEntity()
                Object.assign(transactionCriteria,createSegmentDto.userSegment.transactionCriteria);
                userSegment.transactionCriteria=transactionCriteria;
            }

            //attach userSegment to main Segment Entity
            segment.userSegment=userSegment;
        }

        //if productSegment is present
        if(segment.type==SegmentType.PRODUCT_SEGMENT){

            //firstly Create ProductSegment
            const productSegment=new ProductSegmentEntity();

            // if productSegment has priceBasedCriteria
            if(createSegmentDto.productSegment.priceBasedCriteria){
                const priceBasedCriteria=new PriceBasedCriteriaEntity();
                Object.assign(priceBasedCriteria,createSegmentDto.productSegment.priceBasedCriteria);
                productSegment.priceBasedCriteria=priceBasedCriteria;
            }

            //if productSegment has purchaseFrequencyCriteria
            if(createSegmentDto.productSegment.purchaseFrequencyCriteria){
                const purchaseFrequencyCriteria=new PurchaseFrequencyCriteriaEntity();
                Object.assign(purchaseFrequencyCriteria,createSegmentDto.productSegment.purchaseFrequencyCriteria);
                productSegment.purchaseFrequencyCriteria=purchaseFrequencyCriteria;
            }

            //if productSegment has stockLevelCriteria
            if(createSegmentDto.productSegment.stockLevelCriteria){
                const stockLevelCriteria=new StockLevelCriteriaEntity();
                Object.assign(stockLevelCriteria,createSegmentDto.productSegment.stockLevelCriteria);
                productSegment.stockLevelCriteria=stockLevelCriteria
            }

            //if productSegment has productInteractionCriteria
            if(createSegmentDto.productSegment.productInteractionCriteria){
                const productInteractionCriteria=new ProductInteractionCriteriaEntity();
                Object.assign(productInteractionCriteria,createSegmentDto.productSegment.productInteractionCriteria);
                productSegment.productInteractionCriteria=productInteractionCriteria;
            }

            // attach productSegment to main segment entity
            segment.productSegment=productSegment;
        }

        //Step-3:Cascade-save(segment-> userSegment | productSegment -> related Criteria Entities)
        return await this.segmentRepo.save(segment);
   }

   async findSegments(){
    return await this.segmentRepo.find();
   }

   async findOneSegment(id:number){
    return await this.segmentRepo.findOneBy({id});
   }

   async deleteOneSegment(id:number){
    const segment=await this.segmentRepo.findOne({
        where:{id},
        relations:{
            userSegment:{
                memberCriteria:true,
                discountCriteria:true,
                engagementCriteria:true,
                transactionCriteria:true
            },
            productSegment:{
                priceBasedCriteria:true,
                productInteractionCriteria:true,
                purchaseFrequencyCriteria:true,
                stockLevelCriteria:true
            }
        }
    });
    
    if(!segment){
        throw new NotFoundException('segment not found');
    }

    return await this.segmentRepo.remove(segment);

   }
   
}
