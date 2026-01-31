import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PromotionEntity } from './entity/promotion.entity';
import { Repository } from 'typeorm';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { SegmentService } from 'src/segment/segment.service';
import { NotificationEntity } from 'src/notification/entity/notification.entity';

@Injectable()
export class PromotionService {
    constructor(@InjectRepository(PromotionEntity) private promotionEntityRepository:Repository<PromotionEntity>,private segmentService:SegmentService){}

   async createPromotion(createPromotionDto:CreatePromotionDto){

        //Step-1-Fetch all productSegments(only selected)
         const SelectedProductSegments=await this.segmentService.findProductSegments(createPromotionDto.productSegmentIds);

         if(!SelectedProductSegments.length) throw new BadRequestException('product segment not found');

        //Step-2-Create promotion 
        const promotion=this.promotionEntityRepository.create({
            name:createPromotionDto.name,
            startDate:createPromotionDto.startDate,
            endDate:createPromotionDto.endDate,
            upto:createPromotionDto.upto,
            amount:createPromotionDto.amount,
            percent:createPromotionDto.percent,
            discountType:createPromotionDto.discountType,
            productSegments:SelectedProductSegments
        });

        //Step-3-Create Notification Entity Instance and attach it to promotion entity
        const notification=new NotificationEntity();
        Object.assign(notification,createPromotionDto.notification);
        promotion.notification=notification;

        //step-4-Save Promotion
        return await this.promotionEntityRepository.save(promotion);
   }

   async findPromotions(page:number,limit:number){
    return await this.promotionEntityRepository.find({
        skip:(page-1)*limit,
        take:limit,
        relations:{
            productSegments:true,
            notification:true
        }
    });
   }

   async deleteOne(id:number){
    const promotion=await this.promotionEntityRepository.findBy({id});
    return await this.promotionEntityRepository.remove(promotion);
   }
}
