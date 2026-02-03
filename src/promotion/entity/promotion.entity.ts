import { DiscountType } from 'src/coupons/enum/discount-type.enum';
import { NotificationEntity } from 'src/notification/entity/notification.entity';
import { ProductSegmentEntity } from 'src/segment/entity/product-segment.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'promotion' })
export class PromotionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column({ type: 'enum', enum: DiscountType })
  discountType: DiscountType;

  @Column({ nullable: true })
  percent: number;

  @Column({ nullable: true })
  amount: number;

  @Column()
  upto: number;

  @ManyToMany(
    () => ProductSegmentEntity,
    (ProductSegmentEntity) => ProductSegmentEntity.promotions,
  )
  @JoinTable({ name: 'promotion_product_segments' })
  productSegments: ProductSegmentEntity[];

  @OneToOne(
    () => NotificationEntity,
    (notificationEntity) => notificationEntity.promotion,
    { cascade: ['insert', 'remove'] },
  )
  notification: NotificationEntity;
}
