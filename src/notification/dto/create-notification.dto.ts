import { IsEnum, IsOptional, IsString } from 'class-validator';
import { NotificationChannel } from '../enum/notification-channel.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateNotificationDto {
  @ApiProperty({
    enum: NotificationChannel,
    example: `${NotificationChannel.SMS} | ${NotificationChannel.WHATSAPP} | ${NotificationChannel.EMAIL} | ${NotificationChannel.PUSH_NOTIFICATION}`,
  })
  @IsEnum(NotificationChannel)
  notificationChannel: NotificationChannel;

  @ApiProperty()
  @IsString()
  header: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  body: string;

  @ApiProperty({ example: 'optional' })
  @IsString()
  @IsOptional()
  btnName: string;

  @ApiProperty({ example: 'optional' })
  @IsString()
  @IsOptional()
  btnLink: string;
}
