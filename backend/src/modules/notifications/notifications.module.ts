import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { DatabaseModule } from '../../database/database.module';
import { EmailModule } from './email/email.module';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { NotificationPreferencesService } from './notification-preferences.service';
import { NotificationPreferencesController } from './notification-preferences.controller';

@Module({
  imports: [DatabaseModule, EventEmitterModule.forRoot(), EmailModule],
  controllers: [NotificationController, NotificationPreferencesController],
  providers: [NotificationService, NotificationPreferencesService],
  exports: [NotificationService, NotificationPreferencesService],
})
export class NotificationsModule {}
