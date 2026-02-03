import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SegmentType } from '../enum/segment-type.enum';
import { UserSegmentEntity } from './user-segment.entity';
import { ProductSegmentEntity } from './product-segment.entity';

@Entity({ name: 'segment' })
export class SegmentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'enum', enum: SegmentType })
  type: SegmentType;

  @CreateDateColumn()
  createdAt: Date;

  @OneToOne(() => UserSegmentEntity, (userSegment) => userSegment.segment, {
    cascade: ['insert', 'remove'],
  })
  userSegment: UserSegmentEntity;

  @OneToOne(
    () => ProductSegmentEntity,
    (productSegment) => productSegment.segment,
    { cascade: ['insert', 'remove'] },
  )
  productSegment: ProductSegmentEntity;
}
