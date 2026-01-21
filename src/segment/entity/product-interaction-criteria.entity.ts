import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProductInteractionPattern } from '../enum/product-interaction-pattern.enum';
import { ProductSegmentEntity } from './product-segment.entity';

@Entity()
export class ProductInteractionCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: ProductInteractionPattern })
  productInteractionPattern: ProductInteractionPattern;

  @Column()
  timePeriod: number;

  @OneToOne(
    () => ProductSegmentEntity,
    (productSegment) => productSegment.productInteractionCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  productSegment: ProductSegmentEntity;
}
