import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
import { ShippingRuleEntity } from 'src/coupons/entity/shipping/shipping-rule.entity';
import { FreeShippingRuleDto } from 'src/coupons/dto/freeshipping-rule.dto';
import { DiscountCategory } from 'src/coupons/enum/discount-category.enum';
import { RedemptionRulesEntity } from 'src/redemption/entity/redemption-rules.entity';
import { NotificationEntity } from 'src/notification/entity/notification.entity';
import { CategoryBasedRuleDto } from 'src/coupons/dto/category-based-rule.dto';
import { CategoryDiscountEntity } from 'src/coupons/entity/order/category-discount.entity';
import { BrandBasedRuleDto } from 'src/coupons/dto/brand-based-rule.dto';
import { BrandDiscountEntity } from 'src/coupons/entity/order/brand-discount.entity';
import { ProductBasedRuleDto } from 'src/coupons/dto/product-based-rule.dto';
import { ProductDiscountEntity } from 'src/coupons/entity/order/product-discount.entity';
import { validateRedemptionRules } from 'src/redemption/validation/redemption-rules.validation';
import { validateWholeCart } from 'src/coupons/validation/whole-cart.validation';
import { validatecartTotalCustom } from 'src/coupons/validation/cart-total-custom.validation';
import { validateBulkPurchase } from 'src/coupons/validation/bulk-purchase.validation';
import { UpdateDiscountCampaignDto } from './dto/updateDiscount-campaign.dto';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(CampaignEntity)
    private campaignEntityRepository: Repository<CampaignEntity>,
  ) {}

  async createDiscountCampaign(
    createDiscountCampaignDto: CreateDiscountCampaignDto,
  ) {
    // Step-1- Create Campaign(top-level container) it only
    // knows basic info plus type
    const discountCampaign = this.campaignEntityRepository.create({
      name: createDiscountCampaignDto.name,
      description: createDiscountCampaignDto.description,
      startDate: createDiscountCampaignDto.startDate,
      endDate: createDiscountCampaignDto.endDate,
      type: CampaignType.DISCOUNT,
    });

    //create notificationEntity instance and attach it to discountCampaign
    const notification = new NotificationEntity();
    Object.assign(notification, createDiscountCampaignDto.notification);
    discountCampaign.notification = notification;

    //step-2- Create RedemptionRules
    validateRedemptionRules(createDiscountCampaignDto.redemptionRules);
    const redemption = new RedemptionRulesEntity();
    Object.assign(redemption, createDiscountCampaignDto.redemptionRules);

    // Step-3- Create Discount Coupon
    // discount defines:1) category-order/shipping 2) redemption rules for discountCampaign
    const discount = new DiscountCouponEntity();
    discount.discountCategory =
      createDiscountCampaignDto.discountDetails.discountCategory;
    discount.redemption = redemption;

    //Step-4- Extract Rule Dto
    // Rule Dto decides which rule applies
    const ruleDto = createDiscountCampaignDto.discountDetails.rule;
    //Rule category must match discount category
    if (ruleDto.category !== discount.discountCategory) {
      throw new BadRequestException(
        'Discount category and rule Category must match',
      );
    }

    //Step-5 Order-based Rules
    //orderRule exists Only for Order Category
    const orderRule = new OrderRuleEntity();
    orderRule.ruleType = ruleDto.ruleType;

    switch (ruleDto.ruleType) {
      //WholeCartDiscount
      case RuleType.WHOLE_CART: {
        //validate ruleConfig against Dto
        const validated = validateWithDto(WholeCartRuleDto, ruleDto.ruleConfig);
        validateWholeCart(validated);

        //map validated config to entity
        const wholeCart = new WholeCartEntity();
        Object.assign(wholeCart, validated);

        //attach rule implementation
        orderRule.wholeCart = wholeCart;
        break;
      }

      //CartTotalCustom
      case RuleType.CART_CUSTOM: {
        const validated = validateWithDto(
          CartTotalCustomRuleDto,
          ruleDto.ruleConfig,
        );
        validatecartTotalCustom(validated);

        const cartCustom = new CartTotalCustomEntity();
        Object.assign(cartCustom, validated);

        orderRule.cartTotalCustom = cartCustom;
        break;
      }

      //BulkPurchase
      case RuleType.BULK: {
        const validated = validateWithDto(
          BulkPurchaseRuleDto,
          ruleDto.ruleConfig,
        );
        validateBulkPurchase(validated);

        const bulk = new BulkPurchaseEntity();
        Object.assign(bulk, validated);

        orderRule.bulkPurchase = bulk;
        break;
      }

      //Category-based
      case RuleType.CATEGORY: {
        const arrayValue = Object.values(ruleDto.ruleConfig as object).find(
          (value) => Array.isArray(value),
        );
        const validatedArray: CategoryBasedRuleDto[] = [];

        arrayValue?.forEach((category) => {
          validatedArray.push(validateWithDto(CategoryBasedRuleDto, category));
        });

        const categoryEntities = validatedArray.map((dto) => {
          const entity = new CategoryDiscountEntity();
          Object.assign(entity, dto);
          return entity;
        });

        orderRule.categoryBased = categoryEntities;
        break;
      }

      //Brand-based
      case RuleType.BRAND: {
        const arrayValue = Object.values(ruleDto.ruleConfig as object).find(
          (value) => Array.isArray(value),
        );
        const validatedArray: BrandBasedRuleDto[] = [];

        arrayValue?.forEach((brand) => {
          validatedArray.push(validateWithDto(BrandBasedRuleDto, brand));
        });

        const brandEntities = validatedArray.map((dto) => {
          const entity = new BrandDiscountEntity();
          Object.assign(entity, dto);
          return entity;
        });

        orderRule.brandBased = brandEntities;
        break;
      }

      //Product-based
      case RuleType.PRODUCT: {
        const arrayValue = Object.values(ruleDto.ruleConfig as object).find(
          (value) => Array.isArray(value),
        );
        const validatedArray: ProductBasedRuleDto[] = [];

        arrayValue?.forEach((product) => {
          validatedArray.push(validateWithDto(ProductBasedRuleDto, product));
        });

        const productEntities = validatedArray.map((dto) => {
          const entity = new ProductDiscountEntity();
          Object.assign(entity, dto);
          return entity;
        });

        orderRule.productBased = productEntities;

        break;
      }

      //FreeShipping
      case RuleType.FREE_SHIPPING: {
        const validate = validateWithDto(
          FreeShippingRuleDto,
          ruleDto.ruleConfig,
        );

        //shipping has its own rule entity(not orderRule)
        const shippingRule = new ShippingRuleEntity();
        shippingRule.ruleType = RuleType.FREE_SHIPPING;

        Object.assign(shippingRule, validate);

        //Link shipping Rule to Discount
        discount.shippingRule = shippingRule;
        break;
      }

      default: {
        throw new BadRequestException(
          `Unsupported rule type: ${ruleDto.ruleType}`,
        );
      }
    }

    // we have created orderRule entity every time but attached/save only when Order Category
    if (discount.discountCategory === DiscountCategory.ORDER)
      discount.orderRule = orderRule;
    //Campaign->Discount
    discountCampaign.discount = discount;
    //Cascade saves:Campaign->Discount->Rule->Concrete Rule
    return await this.campaignEntityRepository.save(discountCampaign);
  }

  async findCampaigns(page: number, limit: number) {
    return await this.campaignEntityRepository.find({
      skip: (page - 1) * limit,
      take: limit,
      relations: {
        notification: true,
        discount:{
          orderRule:{
            cartTotalCustom:true,
            bulkPurchase:true,
            wholeCart:true
          },
          shippingRule:true,
          redemption:true,
        }
      },
    });
  }

  async findOneCampaign(id: number) {
    const campaign = await this.campaignEntityRepository.findOneBy({ id });
    if (!campaign) throw new NotFoundException('campaign not found');
    return campaign;
  }


  private buildDiscountGraph(dto:UpdateDiscountCampaignDto) {

    validateRedemptionRules(dto.redemptionRules);
    const redemption = new RedemptionRulesEntity();
    Object.assign(redemption, dto.redemptionRules);


    const discount = new DiscountCouponEntity();
    discount.discountCategory = dto.discountDetails.discountCategory;
    discount.redemption = redemption;


    const ruleDto = dto.discountDetails.rule;

    if (ruleDto.category !== discount.discountCategory) {
      throw new BadRequestException(
        'Discount category and rule Category must match',
      );
    }

    const orderRule = new OrderRuleEntity();
    orderRule.ruleType = ruleDto.ruleType;

    switch (ruleDto.ruleType) {
      case RuleType.WHOLE_CART: {
        const validated = validateWithDto(WholeCartRuleDto, ruleDto.ruleConfig);
        validateWholeCart(validated);

        const wholeCart = new WholeCartEntity();
        Object.assign(wholeCart, validated);

        orderRule.wholeCart = wholeCart;
        break;
      }

      case RuleType.CART_CUSTOM: {
        const validated = validateWithDto(
          CartTotalCustomRuleDto,
          ruleDto.ruleConfig,
        );
        validatecartTotalCustom(validated);

        const cartCustom = new CartTotalCustomEntity();
        Object.assign(cartCustom, validated);

        orderRule.cartTotalCustom = cartCustom;
        break;
      }

      case RuleType.BULK: {
        const validated = validateWithDto(
          BulkPurchaseRuleDto,
          ruleDto.ruleConfig,
        );
        validateBulkPurchase(validated);

        const bulk = new BulkPurchaseEntity();
        Object.assign(bulk, validated);

        orderRule.bulkPurchase = bulk;
        break;
      }

      case RuleType.CATEGORY: {
        const arrayValue = Object.values(ruleDto.ruleConfig as object).find(
          (value) => Array.isArray(value),
        );

        const validatedArray: CategoryBasedRuleDto[] = [];

        arrayValue?.forEach((category) => {
          validatedArray.push(validateWithDto(CategoryBasedRuleDto, category));
        });

        orderRule.categoryBased = validatedArray.map((dto) => {
          const entity = new CategoryDiscountEntity();
          Object.assign(entity, dto);
          return entity;
        });

        break;
      }

      case RuleType.BRAND: {
        const arrayValue = Object.values(ruleDto.ruleConfig as object).find(
          (value) => Array.isArray(value),
        );

        const validatedArray: BrandBasedRuleDto[] = [];

        arrayValue?.forEach((brand) => {
          validatedArray.push(validateWithDto(BrandBasedRuleDto, brand));
        });

        orderRule.brandBased = validatedArray.map((dto) => {
          const entity = new BrandDiscountEntity();
          Object.assign(entity, dto);
          return entity;
        });

        break;
      }

      case RuleType.PRODUCT: {
        const arrayValue = Object.values(ruleDto.ruleConfig as object).find(
          (value) => Array.isArray(value),
        );

        const validatedArray: ProductBasedRuleDto[] = [];

        arrayValue?.forEach((product) => {
          validatedArray.push(validateWithDto(ProductBasedRuleDto, product));
        });

        orderRule.productBased = validatedArray.map((dto) => {
          const entity = new ProductDiscountEntity();
          Object.assign(entity, dto);
          return entity;
        });

        break;
      }

      case RuleType.FREE_SHIPPING: {
        const validate = validateWithDto(
          FreeShippingRuleDto,
          ruleDto.ruleConfig,
        );

        const shippingRule = new ShippingRuleEntity();
        shippingRule.ruleType = RuleType.FREE_SHIPPING;

        Object.assign(shippingRule, validate);

        discount.shippingRule = shippingRule;
        break;
      }

      default:
        throw new BadRequestException(
          `Unsupported rule type: ${ruleDto.ruleType}`,
        );
    }

    if (discount.discountCategory === DiscountCategory.ORDER) {
      discount.orderRule = orderRule;
    }

    return discount;
}

  async updateCampaign(id:number,updateDiscountCampaignDto:UpdateDiscountCampaignDto){

    const campaign=await this.campaignEntityRepository.findOne({
      where:{
        id
      },
      relations:{
        notification:true,
        discount:true
      }
    });

    if(!campaign){
      throw new NotFoundException('campaign not found');
    }

    //1.Update basic Campaign fields
    Object.assign(campaign,{
      name:updateDiscountCampaignDto.name,
      description:updateDiscountCampaignDto.description,
      startDate:updateDiscountCampaignDto.startDate,
      endDate:updateDiscountCampaignDto.endDate
   });


    //2.update notifications
    if(updateDiscountCampaignDto.notification){
      Object.assign(campaign.notification,updateDiscountCampaignDto.notification);
    }

    //3.Discount Rebuild
    await this.campaignEntityRepository.manager.remove(campaign.discount);
    const discount=this.buildDiscountGraph(updateDiscountCampaignDto);
    campaign.discount=discount;

    const updatedCampaign=await this.campaignEntityRepository.save(campaign);

    return updatedCampaign;

  }

  async deleteOneCampaign(id: number) {
    const campaign = await this.campaignEntityRepository.findOneBy({ id });
    if (!campaign) {
      throw new NotFoundException('campaign not found');
    }
    return await this.campaignEntityRepository.remove(campaign);
  }
}
