import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TransactionCriteriaTriggerType } from '../enum/transaction-criteria-triggerType.enum';
import { Operators } from '../enum/operators.emum';
import { ComparisonOperators } from '../enum/comparison-operators.enum';
import { UserSegmentEntity } from './user-segment.entity';

@Entity({ name: 'transaction_criteria' })
export class TransactionCriteriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: TransactionCriteriaTriggerType })
  triggerType: TransactionCriteriaTriggerType;

  @Column({ type: 'enum', enum: Operators })
  operator: Operators;

  @Column({ type: 'enum', enum: ComparisonOperators })
  comparisonOperator: ComparisonOperators;

  @Column({ nullable: true })
  fromDate: Date;

  @Column({ nullable: true })
  toDate: Date;

  @Column({ nullable: true })
  value: number;

  @OneToOne(
    () => UserSegmentEntity,
    (userSegment) => userSegment.transactionCriteria,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn()
  userSegment: UserSegmentEntity;
}
