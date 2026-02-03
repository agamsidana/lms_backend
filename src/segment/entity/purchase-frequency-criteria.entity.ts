import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { FrequencyType } from '../enum/frequency-type.enum';
import { ProductSegmentEntity } from './product-segment.entity';

@Entity({ name: 'purchase_frequency_criteria' })
export class PurchaseFrequencyCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: FrequencyType })
  frequencyType: FrequencyType;

  @Column()
  minPurchaseCount: number;

  @Column()
  timeValue: number;

  @OneToOne(
    () => ProductSegmentEntity,
    (productSegment) => productSegment.purchaseFrequencyCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  productSegment: ProductSegmentEntity;
}
