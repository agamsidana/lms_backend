import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EngagementCriteriaTriggerType } from '../enum/engagement-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { UserSegmentEntity } from './user-segment.entity';

@Entity({ name: 'engagement_criteria' })
export class EngagementCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: EngagementCriteriaTriggerType })
  triggerType: EngagementCriteriaTriggerType;

  @Column({ type: 'enum', enum: Operators })
  operator: Operators;

  @Column({ type: 'enum', enum: ComparisonOperators })
  comparisonOperator: ComparisonOperators;

  @Column()
  value: number;

  @OneToOne(
    () => UserSegmentEntity,
    (userSegment) => userSegment.engagementCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  userSegment: UserSegmentEntity;
}
