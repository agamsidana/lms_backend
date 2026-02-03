import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DiscountCriteriaTriggerType } from '../enum/discount-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { DiscountCriteriaValueType } from '../enum/discount-criteria-value.enum';
import { UserSegmentEntity } from './user-segment.entity';

@Entity({ name: 'discount_criteria' })
export class DiscountCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: DiscountCriteriaTriggerType })
  triggerType: DiscountCriteriaTriggerType;

  @Column({ type: 'enum', enum: Operators })
  operator: Operators;

  @Column({ type: 'enum', enum: ComparisonOperators })
  comparisonOperator: ComparisonOperators;

  @Column({ type: 'enum', enum: DiscountCriteriaValueType })
  value: DiscountCriteriaValueType;

  @OneToOne(
    () => UserSegmentEntity,
    (userSegment) => userSegment.discountCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  userSegment: UserSegmentEntity;
}
