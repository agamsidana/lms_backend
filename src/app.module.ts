import { Module, OnModuleInit } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { AdminUsersModule } from './admin-users/admin-users.module';
import { AdminSeedService } from './admin-users/admin-seed.service';
import { CampaignsModule } from './campaigns/campaigns.module';
import { CouponsModule } from './coupons/coupons.module';
import { RedemptionModule } from './redemption/redemption.module';
import { NotificationModule } from './notification/notification.module';
import { SegmentModule } from './segment/segment.module';
import { MailModule } from './mail/mail.module';
import { ConfigModule } from '@nestjs/config';
import { PromotionModule } from './promotion/promotion.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    AdminUsersModule,
    CampaignsModule,
    CouponsModule,
    RedemptionModule,
    NotificationModule,
    SegmentModule,
    MailModule,
    PromotionModule,
    DatabaseModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule implements OnModuleInit {
  constructor(private adminSeedService: AdminSeedService) {}

  async onModuleInit() {
    await this.adminSeedService.seedSuperAdmin();
  }
}
