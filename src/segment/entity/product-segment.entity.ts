import {
  Entity,
  JoinColumn,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SegmentEntity } from './segment.entity';
import { PriceBasedCriteriaEntity } from './price-based-criteria.entity';
import { PurchaseFrequencyCriteriaEntity } from './purchase-frequency-criteria.entity';
import { StockLevelCriteriaEntity } from './stock-level-criteria.entity';
import { ProductInteractionCriteriaEntity } from './product-interaction-criteria.entity';
import { PromotionEntity } from 'src/promotion/entity/promotion.entity';

@Entity({ name: 'product_segment' })
export class ProductSegmentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(
    () => PriceBasedCriteriaEntity,
    (priceBasedCriteria) => priceBasedCriteria.productSegment,
    { cascade: ['insert', 'remove'] },
  )
  priceBasedCriteria: PriceBasedCriteriaEntity;

  @OneToOne(
    () => PurchaseFrequencyCriteriaEntity,
    (purchaseFrequencyCriteria) => purchaseFrequencyCriteria.productSegment,
    { cascade: ['insert', 'remove'] },
  )
  purchaseFrequencyCriteria: PurchaseFrequencyCriteriaEntity;

  @OneToOne(
    () => StockLevelCriteriaEntity,
    (stockLevelCriteria) => stockLevelCriteria.productSegment,
    { cascade: ['insert', 'remove'] },
  )
  stockLevelCriteria: StockLevelCriteriaEntity;

  @OneToOne(
    () => ProductInteractionCriteriaEntity,
    (productInteractionCriteria) => productInteractionCriteria.productSegment,
    { cascade: ['insert', 'remove'] },
  )
  productInteractionCriteria: ProductInteractionCriteriaEntity;

  @OneToOne(() => SegmentEntity, (segment) => segment.productSegment, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  segment: SegmentEntity;

  @ManyToMany(
    () => PromotionEntity,
    (promotionEntity) => promotionEntity.productSegments,
  )
  promotions: PromotionEntity[];
}
