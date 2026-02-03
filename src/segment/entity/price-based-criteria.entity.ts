import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProductSegmentEntity } from './product-segment.entity';

@Entity({ name: 'price_based_criteria' })
export class PriceBasedCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  minPrice: number;

  @Column()
  maxPrice: number;

  @OneToOne(
    () => ProductSegmentEntity,
    (productSegment) => productSegment.priceBasedCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  productSegment: ProductSegmentEntity;
}
