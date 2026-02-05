import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PromotionEntity } from './entity/promotion.entity';
import { Repository } from 'typeorm';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { SegmentService } from 'src/segment/segment.service';
import { NotificationEntity } from 'src/notification/entity/notification.entity';
import { validateCreatePromotion } from './validation/promotion.validation';

@Injectable()
export class PromotionService {
  constructor(
    @InjectRepository(PromotionEntity)
    private promotionRepository: Repository<PromotionEntity>,
    private segmentService: SegmentService,
  ) {}

  async createPromotion(createPromotionDto: CreatePromotionDto) {
    //Step-1-Fetch all productSegments(only selected)
    const selectedProductSegments =
      await this.segmentService.findProductSegments(
        createPromotionDto.productSegmentIds,
      );

    //Step-2-validate
    validateCreatePromotion(createPromotionDto, selectedProductSegments);

    //Step-3-Create promotion
    const promotion = this.promotionRepository.create({
      name: createPromotionDto.name,
      startDate: createPromotionDto.startDate,
      endDate: createPromotionDto.endDate,
      upto: createPromotionDto.upto,
      amount: createPromotionDto.amount,
      percent: createPromotionDto.percent,
      discountType: createPromotionDto.discountType,
      productSegments: selectedProductSegments,
    });

    //Step-4-Create Notification Entity Instance and attach it to promotion entity
    const notification = new NotificationEntity();
    Object.assign(notification, createPromotionDto.notification);
    promotion.notification = notification;

    //step-5-Save Promotion
    return await this.promotionRepository.save(promotion);
  }

  async findPromotions(page: number, limit: number) {
    return await this.promotionRepository.find({
      skip: (page - 1) * limit,
      take: limit,
      relations: {
        productSegments: true,
        notification: true,
      },
    });
  }

  async deleteOne(id: number) {
    const promotion = await this.promotionRepository.findOneBy({ id });
    if (!promotion) {
      throw new NotFoundException('promotion not found');
    }
    return await this.promotionRepository.remove(promotion);
  }
}
