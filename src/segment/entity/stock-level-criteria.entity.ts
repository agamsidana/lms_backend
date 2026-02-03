import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { stockLevel } from '../enum/stock-level.enum';
import { ProductSegmentEntity } from './product-segment.entity';

@Entity({ name: 'stock_level_criteria' })
export class StockLevelCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: stockLevel })
  stockLevel: stockLevel;

  @Column()
  value: number;

  @Column()
  timePeriod: number;

  @OneToOne(
    () => ProductSegmentEntity,
    (productSegment) => productSegment.stockLevelCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  productSegment: ProductSegmentEntity;
}
