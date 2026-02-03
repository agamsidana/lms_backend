import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MemberCriteriaTriggerType } from '../enum/member-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { UserSegmentEntity } from './user-segment.entity';

@Entity({ name: 'member_criteria' })
export class MemberCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: MemberCriteriaTriggerType })
  triggerType: MemberCriteriaTriggerType;

  @Column({ type: 'enum', enum: Operators })
  operator: Operators;

  @Column({ type: 'enum', enum: ComparisonOperators })
  comparisonOperator: ComparisonOperators;

  @Column({ nullable: true })
  fromDate: Date;

  @Column({ nullable: true })
  toDate: Date;

  @Column({ nullable: true })
  date: Date;

  @Column({ nullable: true })
  value: string;

  @OneToOne(
    () => UserSegmentEntity,
    (userSegement) => userSegement.memberCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  userSegment: UserSegmentEntity;
}
